-- Order PK: cuid TEXT → SERIAL INT (публичный номер заказа 1, 2, 3…).
-- Старые UUID нельзя сопоставить с последовательностью — строки очищаются.

ALTER TABLE "OrderLine" DROP CONSTRAINT IF EXISTS "OrderLine_orderId_fkey";

TRUNCATE TABLE "OrderLine";
TRUNCATE TABLE "Order";

ALTER TABLE "Order" DROP CONSTRAINT "Order_pkey";
ALTER TABLE "Order" DROP COLUMN "id";
ALTER TABLE "Order" ADD COLUMN "id" SERIAL NOT NULL;
ALTER TABLE "Order" ADD CONSTRAINT "Order_pkey" PRIMARY KEY ("id");

ALTER TABLE "OrderLine" DROP COLUMN "orderId";
ALTER TABLE "OrderLine" ADD COLUMN "orderId" INTEGER NOT NULL;

CREATE INDEX "OrderLine_orderId_idx" ON "OrderLine"("orderId");

ALTER TABLE "OrderLine" ADD CONSTRAINT "OrderLine_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
