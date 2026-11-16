ALTER TYPE "UserRole" ADD VALUE 'INSTRUCTOR';

ALTER TABLE "Certificate" ADD COLUMN "statement" TEXT;
UPDATE "Certificate" SET "statement" = 'IntelliAfrica completion record. This is not an award from an external examining body.' WHERE "statement" IS NULL;
ALTER TABLE "Certificate" ALTER COLUMN "statement" SET NOT NULL;
ALTER TABLE "Certificate" ADD COLUMN "revokedAt" TIMESTAMP(3);

CREATE TYPE "AwardAction" AS ENUM ('ISSUED', 'REVOKED');

CREATE TABLE "AwardAudit" (
  "id" TEXT NOT NULL,
  "certificateId" TEXT NOT NULL,
  "actorId" TEXT NOT NULL,
  "action" "AwardAction" NOT NULL,
  "note" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AwardAudit_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "AwardAudit_certificateId_createdAt_idx" ON "AwardAudit"("certificateId", "createdAt");

ALTER TABLE "AwardAudit"
ADD CONSTRAINT "AwardAudit_certificateId_fkey"
FOREIGN KEY ("certificateId") REFERENCES "Certificate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "AwardAudit"
ADD CONSTRAINT "AwardAudit_actorId_fkey"
FOREIGN KEY ("actorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE TABLE "Attendance" (
  "id" TEXT NOT NULL,
  "sessionId" TEXT NOT NULL,
  "registrationId" TEXT NOT NULL,
  "present" BOOLEAN NOT NULL,
  "note" TEXT,
  "markedById" TEXT NOT NULL,
  "markedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Attendance_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Attendance_registrationId_key" ON "Attendance"("registrationId");
CREATE INDEX "Attendance_sessionId_markedAt_idx" ON "Attendance"("sessionId", "markedAt");

ALTER TABLE "Attendance"
ADD CONSTRAINT "Attendance_sessionId_fkey"
FOREIGN KEY ("sessionId") REFERENCES "CourseSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Attendance"
ADD CONSTRAINT "Attendance_registrationId_fkey"
FOREIGN KEY ("registrationId") REFERENCES "Registration"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Attendance"
ADD CONSTRAINT "Attendance_markedById_fkey"
FOREIGN KEY ("markedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
