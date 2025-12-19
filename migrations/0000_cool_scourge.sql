CREATE TABLE `animes` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`title` varchar(255) NOT NULL,
	`studio` varchar(255) NOT NULL,
	`rating` tinyint unsigned NOT NULL,
	CONSTRAINT `animes_id` PRIMARY KEY(`id`),
	CONSTRAINT `idx_animes_title_unique` UNIQUE(`title`)
);
--> statement-breakpoint
CREATE TABLE `comments` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`userId` int unsigned,
	`AnimeID` int unsigned,
	`commentText` text NOT NULL,
	`datePosted` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
	CONSTRAINT `comments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	CONSTRAINT `users_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `comments` ADD CONSTRAINT `comments_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `comments` ADD CONSTRAINT `comments_AnimeID_animes_id_fk` FOREIGN KEY (`AnimeID`) REFERENCES `animes`(`id`) ON DELETE cascade ON UPDATE no action;