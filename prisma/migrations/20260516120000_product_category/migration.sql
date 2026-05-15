-- AlterTable
ALTER TABLE "Product" ADD COLUMN "category" TEXT NOT NULL DEFAULT '';

-- Усі поточні позиції в магазині — кросівки / взуття
UPDATE "Product" SET "category" = 'Обувь' WHERE "category" = '';
