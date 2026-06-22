import type { SubmissionAdapter } from "./types";

export const mockAdapter: SubmissionAdapter = {
  async save() {
    // Safe development behavior: validate, but do not persist personal data.
    return { configured: false };
  },
};
