CREATE TABLE `users` (
    `id` BIGINT NOT NULL AUTO_INCREMENT,
    `order` VARCHAR(32) NOT NULL,
    `select` TEXT,
    `email` VARCHAR(255) DEFAULT '',
    `note` VARCHAR(255) DEFAULT '   ',
    `qty` INT DEFAULT 0,
    `flag` TINYINT(1) DEFAULT 0,
    `code` VARCHAR(8) DEFAULT '0',
    `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    `price` DECIMAL(10,2) DEFAULT 0.00,
    `status` VARCHAR(16) DEFAULT 'active',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uq_users_email` (`email`),
    KEY `idx_users_status_code` (`status`, `code`),
    CONSTRAINT `ck_users_qty` CHECK (`qty` >= 0),
    CONSTRAINT `ck_users_price` CHECK (`price` > 0 AND `qty` >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `orders` (
    `tenant_id` INT NOT NULL,
    `order_id` INT NOT NULL,
    `user_id` BIGINT NOT NULL,
    PRIMARY KEY (`tenant_id`, `order_id`),
    CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE `order_items` (
    `tenant_id` INT NOT NULL,
    `order_id` INT NOT NULL,
    `sku` VARCHAR(64) NOT NULL,
    PRIMARY KEY (`tenant_id`, `order_id`, `sku`),
    CONSTRAINT `fk_items_order` FOREIGN KEY (`tenant_id`, `order_id`)
        REFERENCES `orders` (`tenant_id`, `order_id`)
        ON DELETE CASCADE ON UPDATE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE `accounts` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `parent_id` INT NULL,
    `owner_id` BIGINT NOT NULL,
    `reviewer_id` BIGINT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `fk_accounts_parent` FOREIGN KEY (`parent_id`) REFERENCES `accounts` (`id`) ON DELETE SET NULL,
    CONSTRAINT `fk_accounts_owner` FOREIGN KEY (`owner_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
    CONSTRAINT `fk_accounts_reviewer` FOREIGN KEY (`reviewer_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE `用户` (
    `编号` INT NOT NULL,
    `名称` VARCHAR(100) DEFAULT 'café',
    PRIMARY KEY (`编号`)
) ENGINE=InnoDB;
