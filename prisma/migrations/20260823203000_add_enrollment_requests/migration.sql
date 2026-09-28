-- CreateEnum
CREATE TYPE "EnrollmentRequestStatus" AS ENUM ('NEW', 'CONTACTED', 'QUOTED', 'APPROVED', 'APPROVED_PENDING_ACCOUNT', 'REJECTED', 'ARCHIVED');

-- CreateTable
CREATE TABLE "EnrollmentRequest" (
    "id" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "userId" TEXT,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "organization" TEXT,
    "country" TEXT,
    "trainingType" TEXT NOT NULL,
    "preferredDate" TIMESTAMP(3),
    "preferredLocation" TEXT,
    "numberOfParticipants" INTEGER NOT NULL,
    "experienceLevel" TEXT,
    "message" TEXT,
    "status" "EnrollmentRequestStatus" NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "reviewedAt" TIMESTAMP(3),
    "reviewedById" TEXT,
    "adminNotes" TEXT,
    "quoteAmount" DECIMAL(12,2),
    "quoteCurrency" TEXT,
    "quoteSentAt" TIMESTAMP(3),
    "quoteMessage" TEXT,
    "approvedAt" TIMESTAMP(3),
    "rejectedAt" TIMESTAMP(3),
    "notificationSentAt" TIMESTAMP(3),
    "notificationError" TEXT,

    CONSTRAINT "EnrollmentRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EnrollmentRequest_status_createdAt_idx" ON "EnrollmentRequest"("status", "createdAt");

-- CreateIndex
CREATE INDEX "EnrollmentRequest_email_courseId_idx" ON "EnrollmentRequest"("email", "courseId");

-- AddForeignKey
ALTER TABLE "EnrollmentRequest" ADD CONSTRAINT "EnrollmentRequest_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EnrollmentRequest" ADD CONSTRAINT "EnrollmentRequest_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EnrollmentRequest" ADD CONSTRAINT "EnrollmentRequest_reviewedById_fkey" FOREIGN KEY ("reviewedById") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
