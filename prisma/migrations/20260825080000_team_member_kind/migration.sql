-- CreateEnum
CREATE TYPE "TeamMemberKind" AS ENUM ('PERSON', 'DEPARTMENT');

-- AlterTable
ALTER TABLE "TeamMember" ADD COLUMN "kind" "TeamMemberKind" NOT NULL DEFAULT 'PERSON';
ALTER TABLE "TeamMember" ALTER COLUMN "image" SET DEFAULT '';
