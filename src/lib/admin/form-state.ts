export type AdminFormState = {
  error: string;
  message?: string;
  fieldErrors?: Record<string, string>;
};

export const initialAdminFormState: AdminFormState = { error: "" };
