CREATE TABLE `guideRatings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`guideId` int NOT NULL,
	`userId` int NOT NULL,
	`rating` int NOT NULL,
	`review` text,
	`wasHelpful` boolean NOT NULL DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `guideRatings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `guide_id_idx` ON `guideRatings` (`guideId`);--> statement-breakpoint
CREATE INDEX `user_id_idx` ON `guideRatings` (`userId`);