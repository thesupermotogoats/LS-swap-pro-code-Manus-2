import { z } from "zod";
import { TRPCError } from "@trpc/server";
import Stripe from "stripe";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";
import { decodeVIN, checkLSCompatibility } from "./vin-decoder";
import { generateSwapGuide } from "./guide-generator";
import { SUBSCRIPTION_PLANS, ONE_TIME_GUIDE_PRICE } from "./products";
import { invokeLLM } from "./_core/llm";
import { notifyOwner } from "./_core/notification";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2025-12-15.clover" });

// Owner (admin) gets full access to all features for testing
const subscriberProcedure = protectedProcedure.use(({ ctx, next }) => {
  // Admin/Owner bypass - full access for testing all functions
  if (ctx.user.role === 'admin') return next({ ctx });
  if (ctx.user.subscriptionStatus !== 'active') throw new TRPCError({ code: 'FORBIDDEN', message: 'Subscription required. Please subscribe to generate guides.' });
  return next({ ctx });
});

// Check monthly guide generation limit (1 per month for subscribers)
const checkGuideLimit = async (userId: number): Promise<{ canGenerate: boolean; remaining: number; resetDate: Date }> => {
  const user = await db.getUserById(userId);
  if (!user) return { canGenerate: false, remaining: 0, resetDate: new Date() };
  
  // Admin bypass
  if (user.role === 'admin') return { canGenerate: true, remaining: 999, resetDate: new Date() };
  
  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();
  const monthKey = currentYear * 100 + currentMonth;
  
  // Reset counter if new month
  if (user.lastGenerationMonth !== monthKey) {
    await db.resetUserGuideCount(userId, monthKey);
    return { canGenerate: true, remaining: 1, resetDate: getNextMonthStart() };
  }
  
  const remaining = Math.max(0, 1 - (user.guideGenerationsThisMonth || 0));
  return { canGenerate: remaining > 0, remaining, resetDate: getNextMonthStart() };
};

const getNextMonthStart = (): Date => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 1);
};

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN' });
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      ctx.res.clearCookie(COOKIE_NAME, { ...getSessionCookieOptions(ctx.req), maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  vehicles: router({
    decodeVIN: protectedProcedure.input(z.object({ vin: z.string() })).mutation(async ({ input }) => {
      const spec = await decodeVIN(input.vin);
      if (spec.errorCode) throw new TRPCError({ code: 'BAD_REQUEST', message: spec.errorText });
      return { spec, compatibility: checkLSCompatibility(spec) };
    }),
    create: protectedProcedure.input(z.object({ vin: z.string().optional(), year: z.number().optional(), make: z.string().optional(), model: z.string().optional(), vehicleType: z.enum(['donor', 'recipient']), specifications: z.string().optional() })).mutation(async ({ ctx, input }) => {
      return { id: await db.createVehicle({ ...input, userId: ctx.user.id }) };
    }),
    list: protectedProcedure.query(async ({ ctx }) => db.getUserVehicles(ctx.user.id)),
    delete: protectedProcedure.input(z.object({ id: z.number() })).mutation(async ({ ctx, input }) => {
      await db.deleteVehicle(input.id, ctx.user.id);
      return { success: true };
    }),
  }),
  engines: router({
    list: publicProcedure.query(() => db.getAllEngines()),
  }),
  guides: router({
    generate: subscriberProcedure.input(z.object({ 
      recipientVehicleId: z.number().optional(), 
      engineId: z.number().optional(),
      recipientVIN: z.string().optional(),
      donorVIN: z.string().optional(),
      customEngine: z.string().optional(),
      customTransmission: z.string().optional(),
      customRearEnd: z.string().optional(),
      recipientSpecs: z.any().optional(),
      donorSpecs: z.any().optional()
    })).mutation(async ({ ctx, input }) => {
      // Check monthly generation limit (admin bypass built into checkGuideLimit)
      const limitCheck = await checkGuideLimit(ctx.user.id);
      if (!limitCheck.canGenerate) {
        throw new TRPCError({ 
          code: 'FORBIDDEN', 
          message: `Monthly guide limit reached. You can generate ${limitCheck.remaining} more guide(s) this month. Limit resets on ${limitCheck.resetDate.toLocaleDateString()}.`
        });
      }
      // Handle VIN-to-VIN generation or traditional vehicle/engine selection
      let recipientSpecs = input.recipientSpecs;
      let targetEngine: any = null;
      
      if (input.recipientVehicleId && input.engineId) {
        // Traditional flow
        const vehicle = await db.getVehicleById(input.recipientVehicleId);
        if (!vehicle || vehicle.userId !== ctx.user.id) throw new TRPCError({ code: 'NOT_FOUND' });
        recipientSpecs = JSON.parse(vehicle.specifications || '{}');
        targetEngine = await db.getEngineById(input.engineId);
        if (!targetEngine) throw new TRPCError({ code: 'NOT_FOUND' });
      } else if (input.recipientSpecs) {
        // VIN-to-VIN flow
        recipientSpecs = input.recipientSpecs;
        if (input.customEngine) {
          const engines = await db.getAllEngines();
          targetEngine = engines.find(e => e.name === input.customEngine) || engines[0];
        } else if (input.donorSpecs) {
          targetEngine = { name: input.donorSpecs.engine || 'LS Engine', displacement: input.donorSpecs.engineDisplacement || '5.3L', horsepower: input.donorSpecs.engineHP || '300HP' };
        }
      }
      
      if (!recipientSpecs) throw new TRPCError({ code: 'BAD_REQUEST', message: 'No vehicle specifications provided' });
      
      const guide = await generateSwapGuide({ 
        recipientVehicle: recipientSpecs, 
        targetEngine: targetEngine || { name: 'LS Engine', displacement: '5.3L', horsepower: '300HP' },
        donorVehicle: input.donorSpecs,
        customTransmission: input.customTransmission,
        customRearEnd: input.customRearEnd
      });
      
      const guideId = await db.createSwapGuide({ 
        recipientVehicleId: input.recipientVehicleId || null, 
        engineId: input.engineId || null, 
        title: guide.title, 
        description: guide.description, 
        difficulty: guide.difficulty, 
        estimatedTime: guide.estimatedTime, 
        estimatedCost: guide.estimatedCost, 
        content: guide.content, 
        wiringInfo: guide.wiringInfo, 
        technicalSpecs: JSON.stringify(guide.technicalSpecs), 
        isPremium: true, 
        isPublished: true, 
        generatedBy: 'ai' 
      });
      
      // Increment user's monthly guide count (skip for admin)
      if (ctx.user.role !== 'admin') {
        await db.incrementUserGuideCount(ctx.user.id);
      }
      
      return { guideId, guide };
    }),
    getById: protectedProcedure.input(z.object({ id: z.number() })).query(async ({ ctx, input }) => {
      const guide = await db.getSwapGuideById(input.id);
      if (!guide) throw new TRPCError({ code: 'NOT_FOUND' });
      if (ctx.user.subscriptionStatus !== 'active' && !(await db.hasUserPurchasedGuide(ctx.user.id, input.id))) throw new TRPCError({ code: 'FORBIDDEN' });
      return guide;
    }),
    list: publicProcedure.query(() => db.getPublishedGuides()),
    sampleGuides: publicProcedure.query(() => db.getSampleGuides()),
    myGuides: protectedProcedure.query(({ ctx }) => db.getUserGeneratedGuides(ctx.user.id)),
    checkLimit: protectedProcedure.query(async ({ ctx }) => checkGuideLimit(ctx.user.id)),
  }),
  subscription: router({
    info: protectedProcedure.query(async ({ ctx }) => {
      const user = await db.getUserById(ctx.user.id);
      if (!user) throw new TRPCError({ code: 'NOT_FOUND' });
      return {
        status: user.subscriptionStatus,
        startedAt: user.subscriptionStartedAt,
        endsAt: user.subscriptionEndsAt,
        guidesThisMonth: user.guideGenerationsThisMonth || 0,
        guidesRemaining: user.role === 'admin' ? 999 : Math.max(0, 1 - (user.guideGenerationsThisMonth || 0)),
        isAdmin: user.role === 'admin'
      };
    }),
  }),
  payments: router({
    createSubscriptionCheckout: protectedProcedure.input(z.object({ plan: z.enum(['MONTHLY', 'YEARLY']), affiliateCode: z.string().optional() })).mutation(async ({ ctx, input }) => {
      const session = await stripe.checkout.sessions.create({
        customer_email: ctx.user.email || undefined,
        metadata: { user_id: ctx.user.id.toString(), item_type: 'subscription', affiliate_code: input.affiliateCode || '' },
        line_items: [{ price: SUBSCRIPTION_PLANS[input.plan].priceId, quantity: 1 }],
        mode: 'subscription',
        allow_promotion_codes: true,
        success_url: `${ctx.req.headers.origin}/dashboard`,
        cancel_url: `${ctx.req.headers.origin}/pricing`,
      });
      return { url: session.url };
    }),
    history: protectedProcedure.query(({ ctx }) => db.getUserPurchases(ctx.user.id)),
  }),
  projects: router({
    create: protectedProcedure.input(z.object({ name: z.string(), recipientVehicleId: z.number().optional(), engineId: z.number().optional() })).mutation(async ({ ctx, input }) => ({ id: await db.createSwapProject({ ...input, userId: ctx.user.id }) })),
    list: protectedProcedure.query(({ ctx }) => db.getUserProjects(ctx.user.id)),
  }),
  chat: router({
    createConversation: subscriberProcedure.input(z.object({ title: z.string().optional() })).mutation(async ({ ctx, input }) => ({ id: await db.createChatConversation({ ...input, userId: ctx.user.id }) })),
    getMessages: subscriberProcedure.input(z.object({ conversationId: z.number() })).query(async ({ input }) => db.getConversationMessages(input.conversationId)),
    sendMessage: subscriberProcedure.input(z.object({ conversationId: z.number(), message: z.string() })).mutation(async ({ ctx, input }) => {
      await db.createChatMessage({ conversationId: input.conversationId, role: 'user', content: input.message });
      const messages = await db.getConversationMessages(input.conversationId);
      const response = await invokeLLM({ messages: [{ role: 'system', content: 'You are an LS swap expert.' }, ...messages.map(m => ({ role: m.role, content: m.content }))] });
      const content = typeof response.choices[0]?.message?.content === 'string' ? response.choices[0].message.content : '';
      await db.createChatMessage({ conversationId: input.conversationId, role: 'assistant', content });
      return { response: content };
    }),
  }),
  affiliate: router({
    signup: protectedProcedure.mutation(async ({ ctx }) => {
      const code = `LS${ctx.user.id}${Date.now().toString(36)}`;
      await db.upsertUser({ openId: ctx.user.openId, isAffiliate: true, affiliateCode: code });
      return { code };
    }),
    dashboard: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user.isAffiliate) throw new TRPCError({ code: 'FORBIDDEN' });
      return { commissions: await db.getAffiliateCommissions(ctx.user.id), earnings: await db.getAffiliateTotalEarnings(ctx.user.id), code: ctx.user.affiliateCode };
    }),
  }),
  notifications: router({
    list: protectedProcedure.query(({ ctx }) => db.getUserNotifications(ctx.user.id)),
    unreadCount: protectedProcedure.query(({ ctx }) => db.getUnreadNotificationCount(ctx.user.id)),
  }),
  contact: router({
    submit: publicProcedure.input(z.object({ name: z.string(), email: z.string().email(), subject: z.string(), message: z.string() })).mutation(async ({ input }) => {
      await db.createContactMessage(input);
      // Send email notification to owner
      await notifyOwner({ 
        title: `🔔 New Contact Form Submission from ${input.name}`, 
        content: `**From:** ${input.name} (${input.email})\n**Subject:** ${input.subject}\n\n**Message:**\n${input.message}\n\n---\nSubmitted at: ${new Date().toLocaleString()}` 
      });
      return { success: true };
    }),
  }),
  blog: router({
    list: publicProcedure.query(() => db.getBlogArticles()),
    getBySlug: publicProcedure.input(z.object({ slug: z.string() })).query(({ input }) => db.getBlogArticleBySlug(input.slug)),
  }),
  admin: router({
    createBlogArticle: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN' });
      return next({ ctx });
    }).input(z.object({
      title: z.string(),
      slug: z.string(),
      excerpt: z.string().optional(),
      content: z.string(),
      category: z.string(),
    })).mutation(async ({ input }) => {
      const id = await db.createBlogArticle(input);
      return { id };
    }),
    createTestimonial: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN' });
      return next({ ctx });
    }).input(z.object({
      name: z.string(),
      vehicle: z.string(),
      engine: z.string(),
      quote: z.string(),
      rating: z.number().min(1).max(5),
    })).mutation(async ({ input }) => {
      const id = await db.createTestimonial(input);
      return { id };
    }),
    createSampleGuide: protectedProcedure.use(({ ctx, next }) => {
      if (ctx.user.role !== 'admin') throw new TRPCError({ code: 'FORBIDDEN' });
      return next({ ctx });
    }).input(z.object({
      title: z.string(),
      recipientVehicle: z.string(),
      donorVehicle: z.string(),
      excerpt: z.string().optional(),
    })).mutation(async ({ input }) => {
      const id = await db.createSampleGuide(input);
      return { id };
    }),
  }),

  // Guide ratings and reviews
  ratings: router({
    addRating: protectedProcedure.input(z.object({
      guideId: z.number(),
      rating: z.number().min(1).max(5),
      review: z.string().optional(),
      wasHelpful: z.boolean().optional(),
    })).mutation(async ({ ctx, input }) => {
      const id = await db.addGuideRating({
        guideId: input.guideId,
        userId: ctx.user.id,
        rating: input.rating,
        review: input.review || null,
        wasHelpful: input.wasHelpful ?? true,
      });
      return { id };
    }),
    getGuideRatings: publicProcedure.input(z.object({
      guideId: z.number(),
    })).query(async ({ input }) => {
      return await db.getGuideRatings(input.guideId);
    }),
    getAverageRating: publicProcedure.input(z.object({
      guideId: z.number(),
    })).query(async ({ input }) => {
      return await db.getAverageGuideRating(input.guideId);
    }),
  }),
});

export type AppRouter = typeof appRouter;
