import type { FormKind } from "@/lib/forms/schemas";

export type Submission = {
  kind: FormKind;
  payload: Record<string, unknown>;
  createdAt: string;
};
export type SubmissionResult = { configured: boolean; reference?: string };

export interface SubmissionAdapter {
  save(submission: Submission): Promise<SubmissionResult>;
  uploadResume?(file: File): Promise<{ storagePath: string }>;
}
