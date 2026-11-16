"use client";

import { useActionState } from "react";
import { initialContactFormState } from "@/lib/contact/form-state";
import { submitQuiz } from "@/lib/learning/quiz-actions";

type QuizQuestion = {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
};

export function LessonQuiz({
  quizId,
  title,
  passPercent,
  questions,
}: {
  quizId: string;
  title: string;
  passPercent: number;
  questions: QuizQuestion[];
}) {
  const [state, action, pending] = useActionState(submitQuiz, initialContactFormState);

  return (
    <form className="ge-form" action={action}>
      <h3>{title}</h3>
      <p className="ge-muted">Pass mark {passPercent}%. This result stays inside IntelliAfrica.</p>
      <input type="hidden" name="quizId" value={quizId} />
      {questions.map((question) => (
        <fieldset key={question.id}>
          <legend>{question.prompt}</legend>
          {question.options.map((option) => (
            <label key={option.id} className="ia-consent">
              <input type="radio" name={`q-${question.id}`} value={option.id} required />
              <span>{option.text}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <button type="submit" disabled={pending}>
        {pending ? "Submitting…" : "Submit assessment"}
      </button>
      {state.status !== "idle" ? (
        <p className={state.status === "error" ? "contact-form-error" : "contact-form-success"} role={state.status === "error" ? "alert" : "status"}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
