import { mockAdapter } from "./mock";
import type { SubmissionAdapter } from "./types";

export function getSubmissionAdapter(): SubmissionAdapter {
  // Add production adapters here after credentials and data-retention rules are approved.
  return mockAdapter;
}
