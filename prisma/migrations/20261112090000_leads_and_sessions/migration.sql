CREATE TYPE "LeadKind" AS ENUM ('GENERAL', 'CORPORATE', 'EXECUTIVE', 'CONSULTING', 'PARTNERSHIP');
CREATE TYPE "LeadStage" AS ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'WON', 'LOST', 'ARCHIVED');

CREATE TABLE "Lead" (
  "id" TEXT NOT NULL,
  "kind" "LeadKind" NOT NULL,
  "stage" "LeadStage" NOT NULL DEFAULT 'NEW',
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "organisation" TEXT,
  "country" TEXT,
  "message" TEXT NOT NULL,
  "details" TEXT,
  "consent" BOOLEAN NOT NULL,
  "source" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Lead_stage_createdAt_idx" ON "Lead"("stage", "createdAt");
CREATE INDEX "Lead_kind_createdAt_idx" ON "Lead"("kind", "createdAt");

CREATE TABLE "CourseSession" (
  "id" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "delivery" TEXT NOT NULL,
  "location" TEXT NOT NULL,
  "startsAt" TIMESTAMP(3) NOT NULL,
  "endsAt" TIMESTAMP(3) NOT NULL,
  "cutoffAt" TIMESTAMP(3),
  "instructor" TEXT,
  "capacity" INTEGER,
  "placesLeft" INTEGER,
  "confirmed" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "CourseSession_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "CourseSession_confirmed_startsAt_idx" ON "CourseSession"("confirmed", "startsAt");
