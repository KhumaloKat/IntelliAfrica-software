import { notFound } from "next/navigation";
import { saveLessonQuiz } from "@/lib/learning/quiz-actions";
import { prisma } from "@/lib/db";

export default async function AdminQuizPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      quiz: { include: { _count: { select: { attempts: true } }, questions: { include: { options: true } } } },
      module: { select: { course: { select: { title: true } } } },
    },
  });
  if (!lesson) {
    notFound();
  }
  const locked = (lesson.quiz?._count.attempts ?? 0) > 0;

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>{lesson.title}</h1>
          <p>{lesson.module.course.title}. One correct option per question. Editing stops after the first attempt.</p>
        </div>
      </div>
      {locked ? (
        <p className="admin-empty">This quiz already has attempts, so the questions stay as they were.</p>
      ) : (
        <form action={saveLessonQuiz} className="admin-form admin-card">
          <input type="hidden" name="lessonId" value={lesson.id} />
          <label>
            Title
            <input name="title" required defaultValue={lesson.quiz?.title ?? `${lesson.title} check`} />
          </label>
          <label>
            Pass mark percent
            <input name="passPercent" type="number" min={1} max={100} defaultValue={lesson.quiz?.passPercent ?? 70} required />
          </label>
          {[1, 2, 3].map((index) => (
            <fieldset key={index}>
              <legend>Question {index}</legend>
              <label>
                Prompt
                <input name={`prompt${index}`} />
              </label>
              {["a", "b", "c", "d"].map((key) => (
                <label key={key}>
                  Option {key.toUpperCase()}
                  <input name={`q${index}${key}`} />
                </label>
              ))}
              <label>
                Correct option
                <select name={`correct${index}`} defaultValue="a">
                  <option value="a">A</option>
                  <option value="b">B</option>
                  <option value="c">C</option>
                  <option value="d">D</option>
                </select>
              </label>
            </fieldset>
          ))}
          <button className="admin-btn" type="submit">
            Save quiz
          </button>
        </form>
      )}
    </>
  );
}
