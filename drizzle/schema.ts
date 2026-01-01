import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, index } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  subscriptionStatus: mysqlEnum("subscriptionStatus", ["free", "active", "cancelled", "expired"]).default("free").notNull(),
  subscriptionId: varchar("subscriptionId", { length: 255 }),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }),
  subscriptionEndsAt: timestamp("subscriptionEndsAt"),
  subscriptionStartedAt: timestamp("subscriptionStartedAt"),
  guideGenerationsThisMonth: int("guideGenerationsThisMonth").default(0).notNull(),
  lastGenerationMonth: int("lastGenerationMonth"),
  isAffiliate: boolean("isAffiliate").default(false).notNull(),
  affiliateCode: varchar("affiliateCode", { length: 32 }),
  affiliateApproved: boolean("affiliateApproved").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
}, (table) => ({
  affiliateCodeIdx: index("affiliate_code_idx").on(table.affiliateCode),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Vehicles decoded from VIN or manually added
 */
export const vehicles = mysqlTable("vehicles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  vin: varchar("vin", { length: 17 }),
  year: int("year"),
  make: varchar("make", { length: 100 }),
  model: varchar("model", { length: 100 }),
  trim: varchar("trim", { length: 100 }),
  engineType: varchar("engineType", { length: 100 }),
  transmission: varchar("transmission", { length: 100 }),
  manufacturer: varchar("manufacturer", { length: 100 }),
  vehicleType: mysqlEnum("vehicleType", ["donor", "recipient"]).notNull(),
  specifications: text("specifications"), // JSON string with detailed specs
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  vinIdx: index("vin_idx").on(table.vin),
}));

export type Vehicle = typeof vehicles.$inferSelect;
export type InsertVehicle = typeof vehicles.$inferInsert;

/**
 * LS/Vortec engine specifications and compatibility data
 */
export const engines = mysqlTable("engines", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  series: varchar("series", { length: 50 }).notNull(), // LS1, LS2, LS3, Vortec, etc.
  displacement: varchar("displacement", { length: 50 }),
  horsepower: int("horsepower"),
  torque: int("torque"),
  yearStart: int("yearStart"),
  yearEnd: int("yearEnd"),
  specifications: text("specifications"), // JSON string with detailed specs
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  seriesIdx: index("series_idx").on(table.series),
}));

export type Engine = typeof engines.$inferSelect;
export type InsertEngine = typeof engines.$inferInsert;

/**
 * Swap guides generated for specific vehicle-engine combinations
 */
export const swapGuides = mysqlTable("swapGuides", {
  id: int("id").autoincrement().primaryKey(),
  recipientVehicleId: int("recipientVehicleId"),
  donorVehicleId: int("donorVehicleId"),
  engineId: int("engineId"),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  difficulty: mysqlEnum("difficulty", ["beginner", "intermediate", "advanced", "expert"]),
  estimatedTime: varchar("estimatedTime", { length: 100 }),
  estimatedCost: varchar("estimatedCost", { length: 100 }),
  content: text("content").notNull(), // Full guide content in markdown
  wiringInfo: text("wiringInfo"), // Wiring harness specific information
  technicalSpecs: text("technicalSpecs"), // JSON string with technical details
  isPremium: boolean("isPremium").default(true).notNull(),
  isPublished: boolean("isPublished").default(false).notNull(),
  generatedBy: mysqlEnum("generatedBy", ["ai", "manual", "hybrid"]).default("ai").notNull(),
  version: int("version").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  recipientVehicleIdx: index("recipient_vehicle_idx").on(table.recipientVehicleId),
  engineIdx: index("engine_idx").on(table.engineId),
  publishedIdx: index("published_idx").on(table.isPublished),
}));

export type SwapGuide = typeof swapGuides.$inferSelect;
export type InsertSwapGuide = typeof swapGuides.$inferInsert;

/**
 * Parts database with affiliate links
 */
export const parts = mysqlTable("parts", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }).notNull(), // Engine mounts, wiring, cooling, etc.
  description: text("description"),
  manufacturer: varchar("manufacturer", { length: 100 }),
  partNumber: varchar("partNumber", { length: 100 }),
  affiliateLink: text("affiliateLink"),
  affiliateProgram: varchar("affiliateProgram", { length: 100 }), // Which affiliate program
  estimatedPrice: decimal("estimatedPrice", { precision: 10, scale: 2 }),
  compatibility: text("compatibility"), // JSON string with compatible engines/vehicles
  isRecommended: boolean("isRecommended").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  categoryIdx: index("category_idx").on(table.category),
}));

export type Part = typeof parts.$inferSelect;
export type InsertPart = typeof parts.$inferInsert;

/**
 * Guide-Parts relationship (which parts are needed for each guide)
 */
export const guideParts = mysqlTable("guideParts", {
  id: int("id").autoincrement().primaryKey(),
  guideId: int("guideId").notNull(),
  partId: int("partId").notNull(),
  quantity: int("quantity").default(1).notNull(),
  isRequired: boolean("isRequired").default(true).notNull(),
  notes: text("notes"),
}, (table) => ({
  guideIdIdx: index("guide_id_idx").on(table.guideId),
  partIdIdx: index("part_id_idx").on(table.partId),
}));

export type GuidePart = typeof guideParts.$inferSelect;
export type InsertGuidePart = typeof guideParts.$inferInsert;

/**
 * User purchases (guides and parts)
 */
export const purchases = mysqlTable("purchases", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  itemType: mysqlEnum("itemType", ["guide", "part", "subscription"]).notNull(),
  itemId: int("itemId"), // Guide ID or Part ID
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  stripePaymentId: varchar("stripePaymentId", { length: 255 }),
  status: mysqlEnum("status", ["pending", "completed", "failed", "refunded"]).default("pending").notNull(),
  affiliateUserId: int("affiliateUserId"), // Which affiliate referred this sale
  affiliateCommission: decimal("affiliateCommission", { precision: 10, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  affiliateUserIdIdx: index("affiliate_user_id_idx").on(table.affiliateUserId),
}));

export type Purchase = typeof purchases.$inferSelect;
export type InsertPurchase = typeof purchases.$inferInsert;

/**
 * Affiliate commissions tracking
 */
export const affiliateCommissions = mysqlTable("affiliateCommissions", {
  id: int("id").autoincrement().primaryKey(),
  affiliateUserId: int("affiliateUserId").notNull(),
  purchaseId: int("purchaseId").notNull(),
  commissionType: mysqlEnum("commissionType", ["subscription", "guide", "part"]).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: mysqlEnum("status", ["pending", "paid", "cancelled"]).default("pending").notNull(),
  paidAt: timestamp("paidAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  affiliateUserIdIdx: index("affiliate_user_id_idx").on(table.affiliateUserId),
  statusIdx: index("status_idx").on(table.status),
}));

export type AffiliateCommission = typeof affiliateCommissions.$inferSelect;
export type InsertAffiliateCommission = typeof affiliateCommissions.$inferInsert;

/**
 * User saved swap projects
 */
export const swapProjects = mysqlTable("swapProjects", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  recipientVehicleId: int("recipientVehicleId"),
  donorVehicleId: int("donorVehicleId"),
  engineId: int("engineId"),
  guideId: int("guideId"),
  status: mysqlEnum("status", ["planning", "in_progress", "completed", "paused"]).default("planning").notNull(),
  notes: text("notes"),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
}));

export type SwapProject = typeof swapProjects.$inferSelect;
export type InsertSwapProject = typeof swapProjects.$inferInsert;

/**
 * Chat conversations for AI assistance
 */
export const chatConversations = mysqlTable("chatConversations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  projectId: int("projectId"), // Optional link to swap project
  title: varchar("title", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
}));

export type ChatConversation = typeof chatConversations.$inferSelect;
export type InsertChatConversation = typeof chatConversations.$inferInsert;

/**
 * Chat messages within conversations
 */
export const chatMessages = mysqlTable("chatMessages", {
  id: int("id").autoincrement().primaryKey(),
  conversationId: int("conversationId").notNull(),
  role: mysqlEnum("role", ["user", "assistant"]).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  conversationIdIdx: index("conversation_id_idx").on(table.conversationId),
}));

export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = typeof chatMessages.$inferInsert;

/**
 * Notification preferences and history
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["purchase", "subscription", "new_guide", "affiliate_sale", "system"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  message: text("message").notNull(),
  isRead: boolean("isRead").default(false).notNull(),
  metadata: text("metadata"), // JSON string with additional data
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("user_id_idx").on(table.userId),
  isReadIdx: index("is_read_idx").on(table.isRead),
}));

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Guide ratings and reviews from users
 */
export const guideRatings = mysqlTable("guideRatings", {
  id: int("id").autoincrement().primaryKey(),
  guideId: int("guideId").notNull(),
  userId: int("userId").notNull(),
  rating: int("rating").notNull(), // 1-5 stars
  review: text("review"),
  wasHelpful: boolean("wasHelpful").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (table) => ({
  guideIdIdx: index("guide_id_idx").on(table.guideId),
  userIdIdx: index("user_id_idx").on(table.userId),
}));

export type GuideRating = typeof guideRatings.$inferSelect;
export type InsertGuideRating = typeof guideRatings.$inferInsert;
