/*
  Warnings:

  - You are about to drop the column `logo` on the `CompanyDetails` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `WorkerProfile` table. All the data in the column will be lost.
  - Made the column `country` on table `CompanyDetails` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city` on table `CompanyDetails` required. This step will fail if there are existing NULL values in that column.
  - Made the column `country` on table `CustomerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city` on table `CustomerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `country` on table `WorkerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city` on table `WorkerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `jobTitle` on table `WorkerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `bio` on table `WorkerProfile` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "CompanyDetails" DROP COLUMN "logo",
ALTER COLUMN "country" SET NOT NULL,
ALTER COLUMN "city" SET NOT NULL;

-- AlterTable
ALTER TABLE "CustomerProfile" ADD COLUMN     "district" TEXT,
ALTER COLUMN "gender" DROP NOT NULL,
ALTER COLUMN "country" SET NOT NULL,
ALTER COLUMN "city" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "image" TEXT,
ALTER COLUMN "entityType" DROP NOT NULL,
ALTER COLUMN "isOnline" SET DEFAULT false,
ALTER COLUMN "lastSeen" DROP NOT NULL,
ALTER COLUMN "lastSeen" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "WorkerProfile" DROP COLUMN "location",
ADD COLUMN     "district" TEXT,
ALTER COLUMN "country" SET NOT NULL,
ALTER COLUMN "city" SET NOT NULL,
ALTER COLUMN "jobTitle" SET NOT NULL,
ALTER COLUMN "bio" SET NOT NULL;

-- CreateTable
CREATE TABLE "_WorkerSkills" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_WorkerSkills_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_WorkerSkills_B_index" ON "_WorkerSkills"("B");

-- AddForeignKey
ALTER TABLE "_WorkerSkills" ADD CONSTRAINT "_WorkerSkills_A_fkey" FOREIGN KEY ("A") REFERENCES "Skill"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_WorkerSkills" ADD CONSTRAINT "_WorkerSkills_B_fkey" FOREIGN KEY ("B") REFERENCES "WorkerProfile"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;
