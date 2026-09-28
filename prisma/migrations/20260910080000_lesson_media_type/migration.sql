-- CreateEnum
CREATE TYPE "LessonMediaType" AS ENUM ('VIDEO', 'PDF_SLIDES');

-- AlterTable
ALTER TABLE "Lesson" ADD COLUMN "mediaType" "LessonMediaType" NOT NULL DEFAULT 'VIDEO';
ALTER TABLE "Lesson" ADD COLUMN "pdfUrl" TEXT;
ALTER TABLE "Lesson" ADD COLUMN "pdfPageCount" INTEGER;
