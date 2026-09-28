"use client";

import { useActionState } from "react";
import {
  initialAdminFormState,
  type AdminFormState,
} from "@/lib/admin/form-state";

export function AdminForm({
  action,
  children,
  submitLabel,
}: {
  action: (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;
  children: React.ReactNode;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, initialAdminFormState);

  return (
    <form action={formAction} className="admin-form">
      {state.error ? (
        <p className="admin-alert" role="alert">
          {state.error}
        </p>
      ) : null}
      {state.message ? (
        <p className="admin-empty" role="status">
          {state.message}
        </p>
      ) : null}
      {children}
      <button type="submit" className="admin-btn" disabled={pending}>
        {pending ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
