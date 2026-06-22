import type { SubmissionAdapter } from "./types";

/**
 * Production adapter seam. Implement with firebase-admin on the server only:
 * - Firestore for inquiry records
 * - Storage for resumes
 * - App Check verification before sensitive writes
 * Never import Firebase Admin credentials into client components.
 */
export function createFirebaseAdapter(): SubmissionAdapter {
  throw new Error("Firebase adapter is not configured. See README.md.");
}
