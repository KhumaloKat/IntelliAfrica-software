"use client";

import { useActionState } from "react";
import {
  markLessonComplete,
  type MarkLessonCompleteState,
} from "@/lib/lessons/actions";

const initialState: MarkLessonCompleteState = {
  status: "idle",
  message: "",
};

export function MarkLessonCompleteButton({
  lessonId,
  completed,
}: {
  lessonId: string;
  completed: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    markLessonComplete,
    initialState,
  );

  if (
    completed ||
    state.status === "completed" ||
    state.status === "already-complete"
  ) {
    return (
      <p className="lms-complete-status" role="status">
        Completed
      </p>
    );
  }

  return (
    <form action={formAction} className="lms-complete-form">
      <input type="hidden" name="lessonId" value={lessonId} />
      <div className="main-button-red">
        <button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Mark Complete"}
        </button>
      </div>
      {state.status === "error" ? (
        <p className="lms-action-error" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
