-- AlterTable
ALTER TABLE "WorkerProfileDetail" ADD COLUMN     "subSkillId" INTEGER;

-- AddForeignKey
ALTER TABLE "WorkerProfileDetail" ADD CONSTRAINT "WorkerProfileDetail_subSkillId_fkey" FOREIGN KEY ("subSkillId") REFERENCES "SubSkill"("id") ON DELETE SET NULL ON UPDATE CASCADE;
