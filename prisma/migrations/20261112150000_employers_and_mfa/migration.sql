ALTER TYPE "UserRole" ADD VALUE 'EMPLOYER';
ALTER TYPE "EmailVerificationPurpose" ADD VALUE 'ADMIN_MFA';

CREATE TABLE "Organisation" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "ownerId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Organisation_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Organisation_ownerId_key" ON "Organisation"("ownerId");

ALTER TABLE "Organisation"
ADD CONSTRAINT "Organisation_ownerId_fkey"
FOREIGN KEY ("ownerId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "OrganisationMember" (
  "id" TEXT NOT NULL,
  "organisationId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "OrganisationMember_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "OrganisationMember_organisationId_userId_key" ON "OrganisationMember"("organisationId", "userId");
CREATE INDEX "OrganisationMember_userId_idx" ON "OrganisationMember"("userId");

ALTER TABLE "OrganisationMember"
ADD CONSTRAINT "OrganisationMember_organisationId_fkey"
FOREIGN KEY ("organisationId") REFERENCES "Organisation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "OrganisationMember"
ADD CONSTRAINT "OrganisationMember_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
