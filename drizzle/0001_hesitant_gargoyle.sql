CREATE TABLE `affiliateCommissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`affiliateUserId` int NOT NULL,
	`purchaseId` int NOT NULL,
	`commissionType` enum('subscription','guide','part') NOT NULL,
	`amount` decimal(10,2) NOT NULL,
	`status` enum('pending','paid','cancelled') NOT NULL DEFAULT 'pending',
	`paidAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `affiliateCommissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatConversations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`projectId` int,
	`title` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `chatConversations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatMessages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`conversationId` int NOT NULL,
	`role` enum('user','assistant') NOT NULL,
	`content` text NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `chatMessages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `engines` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`series` varchar(50) NOT NULL,
	`displacement` varchar(50),
	`horsepower` int,
	`torque` int,
	`yearStart` int,
	`yearEnd` int,
	`specifications` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `engines_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `guideParts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`guideId` int NOT NULL,
	`partId` int NOT NULL,
	`quantity` int NOT NULL DEFAULT 1,
	`isRequired` boolean NOT NULL DEFAULT true,
	`notes` text,
	CONSTRAINT `guideParts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notifications` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`type` enum('purchase','subscription','new_guide','affiliate_sale','system') NOT NULL,
	`title` varchar(255) NOT NULL,
	`message` text NOT NULL,
	`isRead` boolean NOT NULL DEFAULT false,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notifications_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `parts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100) NOT NULL,
	`description` text,
	`manufacturer` varchar(100),
	`partNumber` varchar(100),
	`affiliateLink` text,
	`affiliateProgram` varchar(100),
	`estimatedPrice` decimal(10,2),
	`compatibility` text,
	`isRecommended` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `parts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `purchases` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itemType` enum('guide','part','subscription') NOT NULL,
	`itemId` int,
	`amount` decimal(10,2) NOT NULL,
	`stripePaymentId` varchar(255),
	`status` enum('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
	`affiliateUserId` int,
	`affiliateCommission` decimal(10,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `purchases_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `swapGuides` (
	`id` int AUTO_INCREMENT NOT NULL,
	`recipientVehicleId` int,
	`donorVehicleId` int,
	`engineId` int,
	`title` varchar(255) NOT NULL,
	`description` text,
	`difficulty` enum('beginner','intermediate','advanced','expert'),
	`estimatedTime` varchar(100),
	`estimatedCost` varchar(100),
	`content` text NOT NULL,
	`wiringInfo` text,
	`technicalSpecs` text,
	`isPremium` boolean NOT NULL DEFAULT true,
	`isPublished` boolean NOT NULL DEFAULT false,
	`generatedBy` enum('ai','manual','hybrid') NOT NULL DEFAULT 'ai',
	`version` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `swapGuides_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `swapProjects` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`recipientVehicleId` int,
	`donorVehicleId` int,
	`engineId` int,
	`guideId` int,
	`status` enum('planning','in_progress','completed','paused') NOT NULL DEFAULT 'planning',
	`notes` text,
	`budget` decimal(10,2),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `swapProjects_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vehicles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`vin` varchar(17),
	`year` int,
	`make` varchar(100),
	`model` varchar(100),
	`trim` varchar(100),
	`engineType` varchar(100),
	`transmission` varchar(100),
	`manufacturer` varchar(100),
	`vehicleType` enum('donor','recipient') NOT NULL,
	`specifications` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vehicles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionStatus` enum('free','active','cancelled','expired') DEFAULT 'free' NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionId` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `stripeCustomerId` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionEndsAt` timestamp;--> statement-breakpoint
ALTER TABLE `users` ADD `isAffiliate` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `affiliateCode` varchar(32);--> statement-breakpoint
ALTER TABLE `users` ADD `affiliateApproved` boolean DEFAULT false NOT NULL;--> statement-breakpoint
CREATE INDEX `affiliate_user_id_idx` ON `affiliateCommissions` (`affiliateUserId`);--> statement-breakpoint
CREATE INDEX `status_idx` ON `affiliateCommissions` (`status`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `chatConversations` (`userId`);--> statement-breakpoint
CREATE INDEX `conversation_id_idx` ON `chatMessages` (`conversationId`);--> statement-breakpoint
CREATE INDEX `series_idx` ON `engines` (`series`);--> statement-breakpoint
CREATE INDEX `guide_id_idx` ON `guideParts` (`guideId`);--> statement-breakpoint
CREATE INDEX `part_id_idx` ON `guideParts` (`partId`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `notifications` (`userId`);--> statement-breakpoint
CREATE INDEX `is_read_idx` ON `notifications` (`isRead`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `parts` (`category`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `purchases` (`userId`);--> statement-breakpoint
CREATE INDEX `affiliate_user_id_idx` ON `purchases` (`affiliateUserId`);--> statement-breakpoint
CREATE INDEX `recipient_vehicle_idx` ON `swapGuides` (`recipientVehicleId`);--> statement-breakpoint
CREATE INDEX `engine_idx` ON `swapGuides` (`engineId`);--> statement-breakpoint
CREATE INDEX `published_idx` ON `swapGuides` (`isPublished`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `swapProjects` (`userId`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `vehicles` (`userId`);--> statement-breakpoint
CREATE INDEX `vin_idx` ON `vehicles` (`vin`);--> statement-breakpoint
CREATE INDEX `affiliate_code_idx` ON `users` (`affiliateCode`);