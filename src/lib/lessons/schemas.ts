import { z } from "zod";

export const markLessonCompleteSchema = z.object({
  lessonId: z.string().cuid(),
});
