-- Cloud AI catalogue fields. Existing course rows keep empty strings until seed or admin edit.
ALTER TABLE "Course" ADD COLUMN "level" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Course" ADD COLUMN "platform" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Course" ADD COLUMN "durationLabel" TEXT NOT NULL DEFAULT '';

CREATE TABLE "LearningPath" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "skills" TEXT[],
    "progression" TEXT[],
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "LearningPath_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LearningPath_slug_key" ON "LearningPath"("slug");

CREATE TABLE "LearningPathCourse" (
    "id" TEXT NOT NULL,
    "pathId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,

    CONSTRAINT "LearningPathCourse_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "LearningPathCourse_pathId_courseId_key" ON "LearningPathCourse"("pathId", "courseId");
CREATE INDEX "LearningPathCourse_pathId_sortOrder_idx" ON "LearningPathCourse"("pathId", "sortOrder");

ALTER TABLE "LearningPathCourse" ADD CONSTRAINT "LearningPathCourse_pathId_fkey" FOREIGN KEY ("pathId") REFERENCES "LearningPath"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearningPathCourse" ADD CONSTRAINT "LearningPathCourse_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
