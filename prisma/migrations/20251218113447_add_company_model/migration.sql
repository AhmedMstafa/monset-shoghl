/*
  Warnings:

  - You are about to drop the column `district` on the `CustomerProfile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "CustomerProfile" DROP COLUMN "district";

-- CreateTable
CREATE TABLE "CompanyDetails" (
    "user_id" INTEGER NOT NULL,
    "companyName" TEXT NOT NULL,
    "shortDescription" TEXT,
    "about" TEXT,
    "commercialRecordNumber" TEXT,
    "nationality" TEXT,
    "country" TEXT,
    "city" TEXT,
    "district" TEXT,
    "logo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CompanyDetails_pkey" PRIMARY KEY ("user_id")
);

-- AddForeignKey
ALTER TABLE "CompanyDetails" ADD CONSTRAINT "CompanyDetails_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
