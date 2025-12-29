import { Request, Response } from "express";
import Stripe from "stripe";
import { 
  updateUserSubscription, 
  createPurchase, 
  updatePurchaseStatus,
  createAffiliateCommission,
  getUserByAffiliateCode,
  createNotification
} from "./db";
import { AFFILIATE_COMMISSION_RATES } from "./products";
import { notifyOwner } from "./_core/notification";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
});

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers["stripe-signature"];

  if (!sig) {
    console.error("[Webhook] Missing stripe-signature header");
    return res.status(400).send("Missing signature");
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error("[Webhook] Signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle test events
  if (event.id.startsWith('evt_test_')) {
    console.log("[Webhook] Test event detected, returning verification response");
    return res.json({ 
      verified: true,
    });
  }

  console.log(`[Webhook] Received event: ${event.type} (${event.id})`);

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await handleCheckoutCompleted(session);
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionUpdate(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await handleSubscriptionCancelled(subscription);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaid(invoice);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        await handleInvoicePaymentFailed(invoice);
        break;
      }

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error("[Webhook] Error processing event:", error);
    res.status(500).json({ error: "Webhook processing failed" });
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  console.log("[Webhook] Processing checkout.session.completed");

  const userId = session.metadata?.user_id;
  const itemType = session.metadata?.item_type; // "subscription" or "guide"
  const guideId = session.metadata?.guide_id;
  const affiliateCode = session.metadata?.affiliate_code;

  if (!userId) {
    console.error("[Webhook] Missing user_id in session metadata");
    return;
  }

  const userIdNum = parseInt(userId);
  const amount = (session.amount_total || 0) / 100; // Convert cents to dollars

  // Handle affiliate commission
  let affiliateUserId: number | undefined;
  if (affiliateCode) {
    const affiliate = await getUserByAffiliateCode(affiliateCode);
    if (affiliate && affiliate.affiliateApproved) {
      affiliateUserId = affiliate.id;
      const commissionRate = itemType === "subscription" 
        ? AFFILIATE_COMMISSION_RATES.SUBSCRIPTION 
        : AFFILIATE_COMMISSION_RATES.GUIDE;
      const commissionAmount = amount * commissionRate;

      // Create purchase record
      const purchaseId = await createPurchase({
        userId: userIdNum,
        itemType: itemType === "subscription" ? "subscription" : "guide",
        itemId: guideId ? parseInt(guideId) : null,
        amount: amount.toString(),
        stripePaymentId: session.payment_intent as string,
        status: "completed",
        affiliateUserId,
        affiliateCommission: commissionAmount.toString()
      });

      // Create commission record
      if (purchaseId) {
        await createAffiliateCommission({
          affiliateUserId,
          purchaseId,
          commissionType: itemType === "subscription" ? "subscription" : "guide",
          amount: commissionAmount.toString(),
          status: "pending"
        });

        // Notify affiliate
        await createNotification({
          userId: affiliateUserId,
          type: "affiliate_sale",
          title: "New Commission Earned",
          message: `You earned $${commissionAmount.toFixed(2)} from a ${itemType} sale!`,
          isRead: false
        });
      }
    }
  } else {
    // No affiliate, just create purchase record
    await createPurchase({
      userId: userIdNum,
      itemType: itemType === "subscription" ? "subscription" : "guide",
      itemId: guideId ? parseInt(guideId) : null,
      amount: amount.toString(),
      stripePaymentId: session.payment_intent as string,
      status: "completed"
    });
  }

  // Send email notification to owner about new purchase
  await notifyOwner({
    title: `💰 New ${itemType === "subscription" ? "Subscription" : "Guide Purchase"}!`,
    content: `**Customer:** ${session.customer_email}\n**Amount:** $${amount.toFixed(2)}\n**Type:** ${itemType === "subscription" ? "Monthly/Yearly Subscription" : "One-time Guide Purchase"}\n${affiliateCode ? `**Affiliate Code:** ${affiliateCode}\n` : ''}\n---\nPurchase completed at: ${new Date().toLocaleString()}`
  });

  // Notify user
  await createNotification({
    userId: userIdNum,
    type: "purchase",
    title: "Purchase Successful",
    message: itemType === "subscription" 
      ? "Your subscription is now active! Enjoy unlimited guide generations."
      : "Your guide purchase is complete. Access it from your dashboard.",
    isRead: false
  });

  console.log("[Webhook] Checkout completed successfully");
}

async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  console.log("[Webhook] Processing subscription update");

  const customerId = subscription.customer as string;
  
  // Get customer to find user
  const customer = await stripe.customers.retrieve(customerId);
  if (customer.deleted) return;

  const userId = customer.metadata?.user_id;
  if (!userId) {
    console.error("[Webhook] Missing user_id in customer metadata");
    return;
  }

  const status = subscription.status;
  let subscriptionStatus: "free" | "active" | "cancelled" | "expired";

  if (status === "active" || status === "trialing") {
    subscriptionStatus = "active";
  } else if (status === "canceled") {
    subscriptionStatus = "cancelled";
  } else if (status === "past_due" || status === "unpaid") {
    subscriptionStatus = "expired";
  } else {
    subscriptionStatus = "free";
  }

  await updateUserSubscription(parseInt(userId), {
    subscriptionStatus,
    subscriptionId: subscription.id,
    stripeCustomerId: customerId,
    subscriptionEndsAt: (subscription as any).current_period_end 
      ? new Date((subscription as any).current_period_end * 1000) 
      : null
  });

  console.log("[Webhook] Subscription updated successfully");
}

async function handleSubscriptionCancelled(subscription: Stripe.Subscription) {
  console.log("[Webhook] Processing subscription cancellation");

  const customerId = subscription.customer as string;
  const customer = await stripe.customers.retrieve(customerId);
  if (customer.deleted) return;

  const userId = customer.metadata?.user_id;
  if (!userId) return;

  await updateUserSubscription(parseInt(userId), {
    subscriptionStatus: "cancelled",
    subscriptionEndsAt: (subscription as any).current_period_end 
      ? new Date((subscription as any).current_period_end * 1000) 
      : new Date()
  });

  // Notify user
  await createNotification({
    userId: parseInt(userId),
    type: "subscription",
    title: "Subscription Cancelled",
    message: "Your subscription has been cancelled. You'll have access until the end of your billing period.",
    isRead: false
  });

  console.log("[Webhook] Subscription cancelled successfully");
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  console.log("[Webhook] Processing invoice.paid");
  
  // Subscription renewals are handled by subscription.updated
  // This is mainly for logging
  console.log(`[Webhook] Invoice ${invoice.id} paid successfully`);
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log("[Webhook] Processing invoice.payment_failed");

  const customerId = invoice.customer as string;
  const customer = await stripe.customers.retrieve(customerId);
  if (customer.deleted) return;

  const userId = customer.metadata?.user_id;
  if (!userId) return;

  // Notify user about payment failure
  await createNotification({
    userId: parseInt(userId),
    type: "subscription",
    title: "Payment Failed",
    message: "Your subscription payment failed. Please update your payment method to continue your subscription.",
    isRead: false
  });

  // Notify owner
  await notifyOwner({
    title: "Payment Failed",
    content: `Payment failed for user ${customer.email || userId}. Invoice: ${invoice.id}`
  });

  console.log("[Webhook] Invoice payment failure handled");
}
