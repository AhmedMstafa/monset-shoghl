/*
  Warnings:

  - Made the column `gender` on table `CustomerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nationality` on table `CustomerProfile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `nationality` on table `WorkerProfile` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "CustomerProfile" ALTER COLUMN "gender" SET NOT NULL,
ALTER COLUMN "nationality" SET NOT NULL;

-- AlterTable
ALTER TABLE "WorkerProfile" ADD COLUMN     "nationalId" TEXT,
ALTER COLUMN "nationality" SET NOT NULL;
