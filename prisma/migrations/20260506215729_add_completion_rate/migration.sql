-- AlterEnum
ALTER TYPE "OrderStatus" ADD VALUE 'PAUSED';

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "deletedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "completionRate" DOUBLE PRECISION NOT NULL DEFAULT 0;
