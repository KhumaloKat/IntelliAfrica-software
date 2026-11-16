CREATE TYPE "VatTreatment" AS ENUM ('INCLUDED', 'EXCLUDED');

CREATE TYPE "RegistrationStatus" AS ENUM ('PENDING_PAYMENT', 'INVOICE_REQUESTED', 'PAID', 'REFUND_DUE', 'CANCELLED');

ALTER TABLE "CourseSession"
ADD COLUMN "feeCents" INTEGER,
ADD COLUMN "vatTreatment" "VatTreatment",
ADD COLUMN "examIncluded" BOOLEAN,
ADD COLUMN "refundTerms" TEXT,
ADD COLUMN "checkoutEnabled" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "Registration" (
  "id" TEXT NOT NULL,
  "sessionId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "organisation" TEXT,
  "consent" BOOLEAN NOT NULL,
  "status" "RegistrationStatus" NOT NULL,
  "amountCents" INTEGER NOT NULL,
  "vatTreatment" "VatTreatment" NOT NULL,
  "examIncluded" BOOLEAN NOT NULL,
  "gatewayPaymentId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Registration_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Registration_sessionId_status_idx" ON "Registration"("sessionId", "status");
CREATE INDEX "Registration_email_createdAt_idx" ON "Registration"("email", "createdAt");

ALTER TABLE "Registration"
ADD CONSTRAINT "Registration_sessionId_fkey"
FOREIGN KEY ("sessionId") REFERENCES "CourseSession"("id") ON DELETE CASCADE ON UPDATE CASCADE;
