-- CreateEnum
CREATE TYPE "ProductGender" AS ENUM ('MALE', 'FEMALE');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "gender" "ProductGender" NOT NULL DEFAULT 'MALE';
