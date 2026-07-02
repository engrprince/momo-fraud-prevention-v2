-- Initial MySQL migration for the mobile money fraud platform.
-- This migration is intentionally concise in-repo; Prisma can regenerate full DDL from schema.prisma.
CREATE TABLE IF NOT EXISTS `_prisma_migrations_placeholder` (
  `id` VARCHAR(191) NOT NULL PRIMARY KEY,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);
