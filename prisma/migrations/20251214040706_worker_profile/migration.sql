-- CreateTable
CREATE TABLE "WorkerProfile" (
    "user_id" INTEGER NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "gender" TEXT,
    "nationality" TEXT,
    "country" TEXT,
    "city" TEXT,
    "jobTitle" TEXT,
    "bio" TEXT,
    "location" TEXT,
    "completedJobs" INTEGER NOT NULL DEFAULT 0,
    "totalClients" INTEGER NOT NULL DEFAULT 0,
    "ratingQuality" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ratingPrice" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "ratingDelivery" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "WorkerProfile_pkey" PRIMARY KEY ("user_id")
);

-- AddForeignKey
ALTER TABLE "WorkerProfile" ADD CONSTRAINT "WorkerProfile_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
