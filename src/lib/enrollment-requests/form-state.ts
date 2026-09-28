export type CreateEnrollmentRequestState = {
  status: "idle" | "success" | "error";
  message: string;
  requestId?: string;
  notify?: Record<string, string>;
};

export const initialCreateEnrollmentRequestState: CreateEnrollmentRequestState = {
  status: "idle",
  message: "",
};

