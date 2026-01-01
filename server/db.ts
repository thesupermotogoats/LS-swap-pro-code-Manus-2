import { eq, desc, and, inArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  vehicles, InsertVehicle, Vehicle,
  engines, InsertEngine, Engine,
  swapGuides, InsertSwapGuide, SwapGuide,
  parts, InsertPart, Part,
  guideParts, InsertGuidePart,
  purchases, InsertPurchase, Purchase,
  affiliateCommissions, InsertAffiliateCommission,
  swapProjects, InsertSwapProject, SwapProject,
  chatConversations, InsertChatConversation,
  chatMessages, InsertChatMessage,
  notifications, InsertNotification
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ===== USER OPERATIONS =====

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "subscriptionId", "stripeCustomerId", "affiliateCode"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }
    if (user.subscriptionStatus !== undefined) {
      values.subscriptionStatus = user.subscriptionStatus;
      updateSet.subscriptionStatus = user.subscriptionStatus;
    }
    if (user.subscriptionEndsAt !== undefined) {
      values.subscriptionEndsAt = user.subscriptionEndsAt;
      updateSet.subscriptionEndsAt = user.subscriptionEndsAt;
    }
    if (user.isAffiliate !== undefined) {
      values.isAffiliate = user.isAffiliate;
      updateSet.isAffiliate = user.isAffiliate;
    }
    if (user.affiliateApproved !== undefined) {
      values.affiliateApproved = user.affiliateApproved;
      updateSet.affiliateApproved = user.affiliateApproved;
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserSubscription(userId: number, data: {
  subscriptionStatus: "free" | "active" | "cancelled" | "expired";
  subscriptionId?: string;
  stripeCustomerId?: string;
  subscriptionEndsAt?: Date | null;
}) {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set(data).where(eq(users.id, userId));
}

export async function getUserByAffiliateCode(code: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.affiliateCode, code)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function resetUserGuideCount(userId: number, monthKey: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set({ guideGenerationsThisMonth: 0, lastGenerationMonth: monthKey }).where(eq(users.id, userId));
}

export async function incrementUserGuideCount(userId: number) {
  const db = await getDb();
  if (!db) return;
  const user = await getUserById(userId);
  if (!user) return;
  await db.update(users).set({ guideGenerationsThisMonth: (user.guideGenerationsThisMonth || 0) + 1 }).where(eq(users.id, userId));
}

export async function getUserGeneratedGuides(userId: number): Promise<SwapGuide[]> {
  const db = await getDb();
  if (!db) return [];
  // Get guides that were created for this user's vehicles
  const userVehicles = await getUserVehicles(userId);
  const vehicleIds = userVehicles.map(v => v.id);
  if (vehicleIds.length === 0) return [];
  return await db.select().from(swapGuides).where(inArray(swapGuides.recipientVehicleId, vehicleIds)).orderBy(desc(swapGuides.createdAt));
}

// ===== VEHICLE OPERATIONS =====

export async function createVehicle(vehicle: InsertVehicle) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(vehicles).values(vehicle);
  return Number((result as any).insertId);
}

export async function getUserVehicles(userId: number): Promise<Vehicle[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(vehicles).where(eq(vehicles.userId, userId)).orderBy(desc(vehicles.createdAt));
}

export async function getVehicleById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(vehicles).where(eq(vehicles.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function deleteVehicle(id: number, userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(vehicles).where(and(eq(vehicles.id, id), eq(vehicles.userId, userId)));
}

// ===== ENGINE OPERATIONS =====

export async function createEngine(engine: InsertEngine) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(engines).values(engine);
  return Number((result as any).insertId);
}

export async function getAllEngines(): Promise<Engine[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(engines).orderBy(engines.series, engines.name);
}

export async function getEngineById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(engines).where(eq(engines.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function searchEngines(series?: string) {
  const db = await getDb();
  if (!db) return [];
  if (series) {
    return await db.select().from(engines).where(eq(engines.series, series));
  }
  return await db.select().from(engines);
}

// ===== SWAP GUIDE OPERATIONS =====

export async function createSwapGuide(guide: InsertSwapGuide) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(swapGuides).values(guide);
  return Number((result as any).insertId);
}

export async function getSwapGuideById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(swapGuides).where(eq(swapGuides.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getPublishedGuides(): Promise<SwapGuide[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(swapGuides)
    .where(eq(swapGuides.isPublished, true))
    .orderBy(desc(swapGuides.createdAt));
}

export async function getSampleGuides(): Promise<SwapGuide[]> {
  const db = await getDb();
  if (!db) return [];
  // Return first 3 published guides as samples for non-subscribers
  return await db.select().from(swapGuides)
    .where(eq(swapGuides.isPublished, true))
    .orderBy(desc(swapGuides.createdAt))
    .limit(3);
}

export async function searchGuides(filters: {
  recipientVehicleId?: number;
  engineId?: number;
  isPremium?: boolean;
}) {
  const db = await getDb();
  if (!db) return [];
  
  const conditions = [eq(swapGuides.isPublished, true)];
  if (filters.recipientVehicleId) conditions.push(eq(swapGuides.recipientVehicleId, filters.recipientVehicleId));
  if (filters.engineId) conditions.push(eq(swapGuides.engineId, filters.engineId));
  if (filters.isPremium !== undefined) conditions.push(eq(swapGuides.isPremium, filters.isPremium));
  
  return await db.select().from(swapGuides).where(and(...conditions));
}

export async function updateSwapGuide(id: number, data: Partial<InsertSwapGuide>) {
  const db = await getDb();
  if (!db) return;
  await db.update(swapGuides).set(data).where(eq(swapGuides.id, id));
}

// ===== PARTS OPERATIONS =====

export async function createPart(part: InsertPart) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(parts).values(part);
  return Number((result as any).insertId);
}

export async function getPartById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(parts).where(eq(parts.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllParts(): Promise<Part[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(parts).orderBy(parts.category, parts.name);
}

export async function getPartsByCategory(category: string): Promise<Part[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(parts).where(eq(parts.category, category));
}

export async function getGuidePartsList(guideId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select({
    guidePart: guideParts,
    part: parts
  })
  .from(guideParts)
  .leftJoin(parts, eq(guideParts.partId, parts.id))
  .where(eq(guideParts.guideId, guideId));
}

export async function addPartToGuide(data: InsertGuidePart) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(guideParts).values(data);
  return Number((result as any).insertId);
}

// ===== PURCHASE OPERATIONS =====

export async function createPurchase(purchase: InsertPurchase) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(purchases).values(purchase);
  return Number((result as any).insertId);
}

export async function getUserPurchases(userId: number): Promise<Purchase[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(purchases)
    .where(eq(purchases.userId, userId))
    .orderBy(desc(purchases.createdAt));
}

export async function getPurchaseById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(purchases).where(eq(purchases.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updatePurchaseStatus(id: number, status: "pending" | "completed" | "failed" | "refunded") {
  const db = await getDb();
  if (!db) return;
  await db.update(purchases).set({ status }).where(eq(purchases.id, id));
}

export async function hasUserPurchasedGuide(userId: number, guideId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;
  const result = await db.select().from(purchases)
    .where(and(
      eq(purchases.userId, userId),
      eq(purchases.itemType, "guide"),
      eq(purchases.itemId, guideId),
      eq(purchases.status, "completed")
    ))
    .limit(1);
  return result.length > 0;
}

// ===== AFFILIATE OPERATIONS =====

export async function createAffiliateCommission(commission: InsertAffiliateCommission) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(affiliateCommissions).values(commission);
  return Number((result as any).insertId);
}

export async function getAffiliateCommissions(affiliateUserId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(affiliateCommissions)
    .where(eq(affiliateCommissions.affiliateUserId, affiliateUserId))
    .orderBy(desc(affiliateCommissions.createdAt));
}

export async function getAffiliateTotalEarnings(affiliateUserId: number) {
  const db = await getDb();
  if (!db) return { total: 0, pending: 0, paid: 0 };
  
  const result = await db.select({
    status: affiliateCommissions.status,
    total: sql<number>`SUM(${affiliateCommissions.amount})`
  })
  .from(affiliateCommissions)
  .where(eq(affiliateCommissions.affiliateUserId, affiliateUserId))
  .groupBy(affiliateCommissions.status);
  
  const earnings = { total: 0, pending: 0, paid: 0 };
  result.forEach(row => {
    const amount = Number(row.total) || 0;
    earnings.total += amount;
    if (row.status === 'pending') earnings.pending = amount;
    if (row.status === 'paid') earnings.paid = amount;
  });
  
  return earnings;
}

// ===== SWAP PROJECT OPERATIONS =====

export async function createSwapProject(project: InsertSwapProject) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(swapProjects).values(project);
  return Number((result as any).insertId);
}

export async function getUserProjects(userId: number): Promise<SwapProject[]> {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(swapProjects)
    .where(eq(swapProjects.userId, userId))
    .orderBy(desc(swapProjects.updatedAt));
}

export async function getProjectById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(swapProjects).where(eq(swapProjects.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateProject(id: number, userId: number, data: Partial<InsertSwapProject>) {
  const db = await getDb();
  if (!db) return;
  await db.update(swapProjects).set(data).where(and(eq(swapProjects.id, id), eq(swapProjects.userId, userId)));
}

export async function deleteProject(id: number, userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.delete(swapProjects).where(and(eq(swapProjects.id, id), eq(swapProjects.userId, userId)));
}

// ===== CHAT OPERATIONS =====

export async function createChatConversation(conversation: InsertChatConversation) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(chatConversations).values(conversation);
  return Number((result as any).insertId);
}

export async function getUserConversations(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(chatConversations)
    .where(eq(chatConversations.userId, userId))
    .orderBy(desc(chatConversations.updatedAt));
}

export async function getConversationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(chatConversations).where(eq(chatConversations.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createChatMessage(message: InsertChatMessage) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(chatMessages).values(message);
  // Update conversation timestamp
  await db.update(chatConversations)
    .set({ updatedAt: new Date() })
    .where(eq(chatConversations.id, message.conversationId));
  return Number((result as any).insertId);
}

export async function getConversationMessages(conversationId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(chatMessages)
    .where(eq(chatMessages.conversationId, conversationId))
    .orderBy(chatMessages.createdAt);
}

// ===== NOTIFICATION OPERATIONS =====

export async function createNotification(notification: InsertNotification) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.insert(notifications).values(notification);
  return Number((result as any).insertId);
}

export async function getUserNotifications(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(notifications)
    .where(eq(notifications.userId, userId))
    .orderBy(desc(notifications.createdAt));
}

export async function markNotificationAsRead(id: number, userId: number) {
  const db = await getDb();
  if (!db) return;
  await db.update(notifications)
    .set({ isRead: true })
    .where(and(eq(notifications.id, id), eq(notifications.userId, userId)));
}

export async function getUnreadNotificationCount(userId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const result = await db.select({ count: sql<number>`COUNT(*)` })
    .from(notifications)
    .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)));
  return result[0]?.count || 0;
}

// ===== CONTACT FORM OPERATIONS =====

export async function createContactMessage(data: { name: string; email: string; subject: string; message: string }) {
  const db = await getDb();
  if (!db) return null;
  // For now, store in a simple table or log - you can create a contactMessages table later
  console.log('[Contact Form]', data);
  return true;
}

// ===== BLOG OPERATIONS =====

export async function getBlogArticles() {
  // Return sample blog articles for now
  return [
    {
      id: 1,
      slug: 'ls1-into-s10-swap-guide',
      title: 'Complete LS1 into S10 Swap Guide',
      excerpt: 'Learn how to successfully swap an LS1 engine into a Chevy S10 with detailed wiring and mounting instructions.',
      content: 'This comprehensive guide covers everything you need to know about performing an LS1 engine swap into a Chevy S10...',
      author: 'LS Swap Pro',
      publishedAt: new Date('2024-01-15'),
      readTime: 12,
      category: 'LS Swaps'
    },
    {
      id: 2,
      slug: 'ls3-vs-ls7-comparison',
      title: 'LS3 vs LS7: Which Engine is Right for Your Build?',
      excerpt: 'Compare the LS3 and LS7 engines to determine which is best for your specific swap project.',
      content: 'The LS3 and LS7 are two of the most popular LS engines for swaps. Here\'s a detailed comparison...',
      author: 'LS Swap Pro',
      publishedAt: new Date('2024-01-10'),
      readTime: 8,
      category: 'Engine Comparison'
    },
    {
      id: 3,
      slug: 'common-ls-swap-mistakes',
      title: 'Top 10 Common LS Swap Mistakes to Avoid',
      excerpt: 'Avoid costly mistakes with these tips from experienced LS swap builders.',
      content: 'We\'ve compiled the most common mistakes people make when performing LS swaps...',
      author: 'LS Swap Pro',
      publishedAt: new Date('2024-01-05'),
      readTime: 10,
      category: 'Tips & Tricks'
    }
  ];
}

export async function getBlogArticleBySlug(slug: string) {
  const articles = await getBlogArticles();
  return articles.find(a => a.slug === slug);
}

// ===== ADMIN CONTENT MANAGEMENT =====

export async function createBlogArticle(data: { title: string; slug: string; excerpt?: string; content: string; category: string }) {
  const db = await getDb();
  if (!db) return null;
  // For now, we'll store in memory or you can create a blogArticles table
  console.log('[Admin] Creating blog article:', data);
  return 1; // Return mock ID
}

export async function createTestimonial(data: { name: string; vehicle: string; engine: string; quote: string; rating: number }) {
  const db = await getDb();
  if (!db) return null;
  // For now, we'll store in memory or you can create a testimonials table
  console.log('[Admin] Creating testimonial:', data);
  return 1; // Return mock ID
}

export async function createSampleGuide(data: { title: string; recipientVehicle: string; donorVehicle: string; excerpt?: string }) {
  const db = await getDb();
  if (!db) return null;
  // Create a sample guide entry
  const result = await db.insert(swapGuides).values({
    title: data.title,
    content: `# ${data.title}\n\n**Recipient Vehicle:** ${data.recipientVehicle}\n**Donor Vehicle:** ${data.donorVehicle}\n\n${data.excerpt || 'Sample guide content...'}`,
    description: data.excerpt,
    isPublished: true,
    isPremium: false,
  });
  return Number((result as any).insertId);
}

// ===== GUIDE RATINGS OPERATIONS =====

export async function addGuideRating(rating: { guideId: number; userId: number; rating: number; review: string | null; wasHelpful: boolean }): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const { guideRatings } = await import("../drizzle/schema");
  
  const result = await db.insert(guideRatings).values({
    guideId: rating.guideId,
    userId: rating.userId,
    rating: rating.rating,
    review: rating.review,
    wasHelpful: rating.wasHelpful,
  });
  
  return Number((result as any).insertId);
}

export async function getGuideRatings(guideId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const { guideRatings } = await import("../drizzle/schema");
  
  const ratings = await db.select().from(guideRatings).where(eq(guideRatings.guideId, guideId));
  return ratings;
}

export async function getAverageGuideRating(guideId: number): Promise<{ average: number; count: number }> {
  const db = await getDb();
  if (!db) return { average: 0, count: 0 };
  
  const { guideRatings } = await import("../drizzle/schema");
  
  const ratings = await db.select().from(guideRatings).where(eq(guideRatings.guideId, guideId));
  
  if (ratings.length === 0) return { average: 0, count: 0 };
  
  const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
  const average = sum / ratings.length;
  
  return { average: Math.round(average * 10) / 10, count: ratings.length };
}
