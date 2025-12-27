ALTER TABLE `users` ADD `subscriptionStartedAt` timestamp;--> statement-breakpoint
ALTER TABLE `users` ADD `guideGenerationsThisMonth` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `lastGenerationMonth` int;