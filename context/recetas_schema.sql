CREATE TABLE IF NOT EXISTS `users` (
	`user_id` INTEGER AUTO_INCREMENT,
	`username` VARCHAR(50) NOT NULL UNIQUE,
	`email` VARCHAR(100) NOT NULL UNIQUE,
	`password_hash` VARCHAR(255) NOT NULL,
	`created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY(`user_id`)
);


CREATE TABLE IF NOT EXISTS `categories` (
	`category_id` INTEGER AUTO_INCREMENT,
	`name` VARCHAR(50) NOT NULL UNIQUE,
	PRIMARY KEY(`category_id`)
);


CREATE TABLE IF NOT EXISTS `recipes` (
	`recipe_id` INTEGER AUTO_INCREMENT,
	`title` VARCHAR(150) NOT NULL,
	`description` TEXT,
	`total_prep_time` INTEGER NOT NULL,
	`author_id` INTEGER NOT NULL,
	`category_id` INTEGER NOT NULL,
	`view_count` INTEGER NOT NULL DEFAULT 0,
	`is_premium` BOOLEAN NOT NULL DEFAULT false,
	`price` DECIMAL(10,2) NOT NULL,
	`created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY(`recipe_id`)
);


CREATE INDEX `idx_recipes_author`
ON `recipes` (`author_id`);
CREATE INDEX `idx_recipes_category`
ON `recipes` (`category_id`);
CREATE TABLE IF NOT EXISTS `ingredients` (
	`ingredient_id` INTEGER AUTO_INCREMENT,
	`name` VARCHAR(100) NOT NULL UNIQUE,
	PRIMARY KEY(`ingredient_id`)
);


CREATE TABLE IF NOT EXISTS `recipe_ingredients` (
	`recipe_ingredient_id` INTEGER AUTO_INCREMENT,
	`recipe_id` INTEGER NOT NULL,
	`ingredient_id` INTEGER NOT NULL,
	`quantity` VARCHAR(50) NOT NULL,
	`unit` VARCHAR(50) NOT NULL,
	PRIMARY KEY(`recipe_ingredient_id`)
);


CREATE INDEX `idx_recipe_ingredients_recipe`
ON `recipe_ingredients` (`recipe_id`);
CREATE INDEX `idx_recipe_ingredients_ing`
ON `recipe_ingredients` (`ingredient_id`);
CREATE TABLE IF NOT EXISTS `steps` (
	`step_id` INTEGER AUTO_INCREMENT,
	`recipe_id` INTEGER NOT NULL,
	`step_number` INTEGER NOT NULL,
	`description` TEXT NOT NULL,
	`step_time` INTEGER NOT NULL,
	PRIMARY KEY(`step_id`)
);


CREATE INDEX `idx_steps_recipe`
ON `steps` (`recipe_id`);
CREATE TABLE IF NOT EXISTS `ratings` (
	`rating_id` INTEGER AUTO_INCREMENT,
	`recipe_id` INTEGER NOT NULL,
	`user_id` INTEGER NOT NULL,
	`score` INTEGER NOT NULL,
	`comment` TEXT,
	`created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY(`rating_id`)
);


CREATE INDEX `idx_ratings_recipe`
ON `ratings` (`recipe_id`);
CREATE INDEX `idx_ratings_user`
ON `ratings` (`user_id`);
CREATE TABLE IF NOT EXISTS `user_purchases` (
	`purchase_id` INTEGER AUTO_INCREMENT,
	`user_id` INTEGER NOT NULL,
	`recipe_id` INTEGER NOT NULL,
	`purchase_date` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`amount_paid` DECIMAL(10,2) NOT NULL,
	PRIMARY KEY(`purchase_id`)
);


CREATE INDEX `idx_purchases_user`
ON `user_purchases` (`user_id`);
CREATE INDEX `idx_purchases_recipe`
ON `user_purchases` (`recipe_id`);
CREATE TABLE IF NOT EXISTS `edit_proposals` (
	`proposal_id` INTEGER AUTO_INCREMENT,
	`recipe_id` INTEGER NOT NULL,
	`proposer_id` INTEGER NOT NULL,
	`proposed_changes` JSON NOT NULL,
	`status` ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
	`created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY(`proposal_id`)
);


CREATE INDEX `idx_edit_proposals_recipe`
ON `edit_proposals` (`recipe_id`);
CREATE INDEX `idx_edit_proposals_user`
ON `edit_proposals` (`proposer_id`);
CREATE INDEX `idx_edit_proposals_status`
ON `edit_proposals` (`status`);
ALTER TABLE `recipes`
ADD FOREIGN KEY(`author_id`) REFERENCES `users`(`user_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `recipes`
ADD FOREIGN KEY(`category_id`) REFERENCES `categories`(`category_id`)
ON UPDATE NO ACTION ON DELETE RESTRICT;
ALTER TABLE `recipe_ingredients`
ADD FOREIGN KEY(`recipe_id`) REFERENCES `recipes`(`recipe_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `recipe_ingredients`
ADD FOREIGN KEY(`ingredient_id`) REFERENCES `ingredients`(`ingredient_id`)
ON UPDATE NO ACTION ON DELETE RESTRICT;
ALTER TABLE `steps`
ADD FOREIGN KEY(`recipe_id`) REFERENCES `recipes`(`recipe_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `ratings`
ADD FOREIGN KEY(`recipe_id`) REFERENCES `recipes`(`recipe_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `ratings`
ADD FOREIGN KEY(`user_id`) REFERENCES `users`(`user_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `user_purchases`
ADD FOREIGN KEY(`user_id`) REFERENCES `users`(`user_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `user_purchases`
ADD FOREIGN KEY(`recipe_id`) REFERENCES `recipes`(`recipe_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `edit_proposals`
ADD FOREIGN KEY(`recipe_id`) REFERENCES `recipes`(`recipe_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
ALTER TABLE `edit_proposals`
ADD FOREIGN KEY(`proposer_id`) REFERENCES `users`(`user_id`)
ON UPDATE NO ACTION ON DELETE CASCADE;
