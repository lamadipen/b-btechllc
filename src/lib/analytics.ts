export type AnalyticsEvent =
  | "hire_talent_click"
  | "start_project_click"
  | "careers_click"
  | "staffing_form_started"
  | "staffing_form_submitted"
  | "project_form_started"
  | "project_form_submitted"
  | "candidate_application_started"
  | "candidate_application_submitted"
  | "phone_click"
  | "email_click";

export function track(
  event: AnalyticsEvent,
  properties: Record<string, string | number | boolean> = {},
) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("bbtech:analytics", { detail: { event, properties } }),
  );
}
