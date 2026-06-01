/*
  Warnings:

  - You are about to drop the column `paymentId` on the `Order` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "OrderAttachment" DROP CONSTRAINT "OrderAttachment_orderId_fkey";

-- DropForeignKey
ALTER TABLE "OrderRequiredSkill" DROP CONSTRAINT "OrderRequiredSkill_orderId_fkey";

-- DropForeignKey
ALTER TABLE "OrderRequiredSkill" DROP CONSTRAINT "OrderRequiredSkill_skillId_fkey";

-- DropIndex
DROP INDEX "Order_paymentId_key";

-- DropIndex
DROP INDEX "OrderRequiredSkill_orderId_skillId_key";

-- AlterTable
ALTER TABLE "Order" DROP COLUMN "paymentId",
ALTER COLUMN "budget" DROP NOT NULL,
ALTER COLUMN "expectedDuration" DROP NOT NULL;

-- AlterTable
ALTER TABLE "OrderAttachment" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "fileType" "AttachmentType" NOT NULL DEFAULT 'FILE';

-- AlterTable
ALTER TABLE "OrderRequiredSkill" ADD COLUMN     "subSkillId" INTEGER,
ALTER COLUMN "skillId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Order_status_idx" ON "Order"("status");

-- CreateIndex
CREATE INDEX "Order_customerId_idx" ON "Order"("customerId");

-- CreateIndex
CREATE INDEX "OrderAttachment_orderId_idx" ON "OrderAttachment"("orderId");

-- CreateIndex
CREATE INDEX "OrderRequiredSkill_orderId_idx" ON "OrderRequiredSkill"("orderId");

-- CreateIndex
CREATE INDEX "OrderRequiredSkill_skillId_idx" ON "OrderRequiredSkill"("skillId");

-- CreateIndex
CREATE INDEX "OrderRequiredSkill_subSkillId_idx" ON "OrderRequiredSkill"("subSkillId");

-- AddForeignKey
ALTER TABLE "OrderRequiredSkill" ADD CONSTRAINT "OrderRequiredSkill_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderRequiredSkill" ADD CONSTRAINT "OrderRequiredSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderRequiredSkill" ADD CONSTRAINT "OrderRequiredSkill_subSkillId_fkey" FOREIGN KEY ("subSkillId") REFERENCES "SubSkill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderAttachment" ADD CONSTRAINT "OrderAttachment_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
