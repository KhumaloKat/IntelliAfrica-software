"use client";

import { useActionState } from "react";
import { updateLearningPath } from "@/lib/admin/learning-path-actions";
import { initialAdminFormState } from "@/lib/admin/form-state";

export function LearningPathForm({
  path,
}: {
  path: {
    id: string;
    title: string;
    summary: string;
    skills: string[];
    progression: string[];
    courseSlugs: string[];
  };
}) {
  const [state, action, pending] = useActionState(updateLearningPath, initialAdminFormState);

  return (
    <form action={action} className="admin-form">
      <input type="hidden" name="pathId" value={path.id} />
      {state.error ? <p className="admin-alert">{state.error}</p> : null}
      <label>
        Role title
        <input name="title" defaultValue={path.title} required />
      </label>
      <label>
        Summary
        <textarea name="summary" rows={4} defaultValue={path.summary} required />
      </label>
      <label>
        Skills (one per line)
        <textarea name="skills" rows={5} defaultValue={path.skills.join("\n")} />
      </label>
      <label>
        Progression (one step per line)
        <textarea name="progression" rows={5} defaultValue={path.progression.join("\n")} />
      </label>
      <label>
        Course slugs in order (one per line)
        <textarea name="courseSlugs" rows={8} defaultValue={path.courseSlugs.join("\n")} />
      </label>
      <button className="admin-btn" type="submit" disabled={pending}>
        {pending ? "Saving..." : "Save learning path"}
      </button>
    </form>
  );
}
