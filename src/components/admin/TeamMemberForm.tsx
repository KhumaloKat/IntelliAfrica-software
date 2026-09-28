"use client";

import { useActionState } from "react";
import {
  initialAdminFormState,
  type AdminFormState,
} from "@/lib/admin/form-state";

type TeamMemberFormValues = {
  name: string;
  slug: string;
  kind: "PERSON" | "DEPARTMENT";
  role: string;
  image: string;
  bio: string;
  sortOrder: number;
  reportsToId: string;
};

export function TeamMemberForm({
  action,
  managers,
  defaults,
  submitLabel,
  memberId,
}: {
  action: (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  managers: { id: string; name: string; role: string; kind?: string }[];
  defaults: TeamMemberFormValues;
  submitLabel: string;
  memberId?: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialAdminFormState);

  return (
    <form action={formAction} className="admin-form">
      {memberId ? <input type="hidden" name="memberId" value={memberId} /> : null}
      {state.error ? (
        <p className="admin-alert" role="alert">
          {state.error}
        </p>
      ) : null}
      <label>
        Type
        <select name="kind" defaultValue={defaults.kind}>
          <option value="PERSON">Person</option>
          <option value="DEPARTMENT">Department</option>
        </select>
      </label>
      <label>
        Name
        <input name="name" defaultValue={defaults.name} required />
        {state.fieldErrors?.name ? <span>{state.fieldErrors.name}</span> : null}
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={defaults.slug} placeholder="Generated from name if left blank" />
        {state.fieldErrors?.slug ? <span>{state.fieldErrors.slug}</span> : null}
      </label>
      <label>
        Role
        <input name="role" defaultValue={defaults.role} placeholder="Department, or a job title" />
        {state.fieldErrors?.role ? <span>{state.fieldErrors.role}</span> : null}
      </label>
      <label>
        Photo path or URL
        <input name="image" defaultValue={defaults.image} />
        {state.fieldErrors?.image ? <span>{state.fieldErrors.image}</span> : null}
      </label>
      <label>
        Reports to
        <select name="reportsToId" defaultValue={defaults.reportsToId}>
          <option value="">None (top of organogram)</option>
          {managers.map((manager) => (
            <option key={manager.id} value={manager.id}>
              {manager.name}
              {manager.kind === "DEPARTMENT" ? " (department)" : ` — ${manager.role}`}
            </option>
          ))}
        </select>
        {state.fieldErrors?.reportsToId ? <span>{state.fieldErrors.reportsToId}</span> : null}
      </label>
      <label>
        Sort order
        <input name="sortOrder" type="number" min={0} defaultValue={defaults.sortOrder} />
      </label>
      <label>
        Bio (optional)
        <textarea name="bio" rows={4} defaultValue={defaults.bio} />
      </label>
      <button type="submit" className="admin-btn" disabled={pending}>
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
