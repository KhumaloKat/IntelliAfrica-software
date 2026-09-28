import "server-only";

import { redirect } from "next/navigation";
import type { ZodError } from "zod";
import { assertAdmin } from "@/lib/auth/guards";
import type { AdminFormState } from "@/lib/admin/form-state";

export type { AdminFormState };
export { initialAdminFormState } from "@/lib/admin/form-state";

export async function requireAdminActor() {
  const result = await assertAdmin();
  if (!result.ok) {
    if (result.unauthenticated) {
      redirect("/login?callbackUrl=/admin/dashboard");
    }
    redirect("/student/dashboard");
  }
  return result.user;
}

export function firstZodError(error: ZodError): AdminFormState {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return {
    error: error.issues[0]?.message ?? "Please correct the highlighted fields.",
    fieldErrors,
  };
}

export function getStringList(formData: FormData, name: string) {
  return formData
    .getAll(name)
    .map((value) => String(value).trim())
    .filter(Boolean);
}

export function checkboxValue(formData: FormData, name: string) {
  const value = formData.get(name);
  return value === "on" || value === "true";
}
