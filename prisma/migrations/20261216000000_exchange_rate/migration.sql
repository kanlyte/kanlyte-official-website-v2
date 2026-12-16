CREATE TABLE `exchangerate` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `ugxperusd` DECIMAL(12, 2) NOT NULL,
  `changedby` VARCHAR(191) NULL,
  `createdat` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `exchangerate` (`ugxperusd`) VALUES (3800.00);
