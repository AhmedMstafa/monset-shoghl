-- CreateEnum
CREATE TYPE "VerificationType" AS ENUM ('EMAIL', 'FREELANCE_DOCUMENT');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- CreateTable
CREATE TABLE "WorkerProfileDetail" (
    "id" SERIAL NOT NULL,
    "workerId" INTEGER NOT NULL,
    "skillId" INTEGER,
    "skillProficiency" DOUBLE PRECISION,
    "specializationId" INTEGER,
    "languageId" INTEGER,
    "languageProficiency" DOUBLE PRECISION,
    "tagId" INTEGER,
    "portfolioId" INTEGER,
    "verificationId" INTEGER,
    "workerExternalProfileId" INTEGER,

    CONSTRAINT "WorkerProfileDetail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SubSkill" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "skillId" INTEGER NOT NULL,

    CONSTRAINT "SubSkill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Specialization" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Specialization_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Language" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Language_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT,

    CONSTRAINT "Tag_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PortfolioImage" (
    "id" SERIAL NOT NULL,
    "url" TEXT NOT NULL,
    "title" TEXT,
    "detail" TEXT,

    CONSTRAINT "PortfolioImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Verification" (
    "id" SERIAL NOT NULL,
    "type" "VerificationType" NOT NULL,
    "documentNumber" TEXT,
    "documentUrl" TEXT,
    "email" TEXT,
    "status" "VerificationStatus" NOT NULL,
    "reviewedAt" TIMESTAMP(3),

    CONSTRAINT "Verification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WorkerExternalProfile" (
    "id" SERIAL NOT NULL,
    "workerProfileDetailId" INTEGER NOT NULL,
    "platform" TEXT NOT NULL,
    "profileUrl" TEXT NOT NULL,
    "logoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkerExternalProfile_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Specialization_name_key" ON "Specialization"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Language_name_key" ON "Language"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_name_key" ON "Tag"("name");

-- CreateIndex
CREATE UNIQUE INDEX "WorkerExternalProfile_workerProfileDetailId_platform_profil_key" ON "WorkerExternalProfile"("workerProfileDetailId", "platform", "profileUrl");

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_workerId_fkey" FOREIGN KEY ("workerId") REFERENCES "WorkerProfile"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_specializationId_fkey" FOREIGN KEY ("specializationId") REFERENCES "Specialization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_languageId_fkey" FOREIGN KEY ("languageId") REFERENCES "Language"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_tagId_fkey" FOREIGN KEY ("tagId") REFERENCES "Tag"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_portfolioId_fkey" FOREIGN KEY ("portfolioId") REFERENCES "PortfolioImage"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_verificationId_fkey" FOREIGN KEY ("verificationId") REFERENCES "Verification"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_workerExternalProfileId_fkey" FOREIGN KEY ("workerExternalProfileId") REFERENCES "WorkerExternalProfile"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SubSkill" ADD CONSTRAINT "SubSkill_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "Skill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
