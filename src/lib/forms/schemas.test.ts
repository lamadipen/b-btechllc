import { describe, expect, it } from "vitest";
import { contactSchema, projectSchema, staffingSchema } from "./schemas";

describe("form schemas", () => {
  it("rejects incomplete staffing inquiries", () => {
    expect(staffingSchema.safeParse({ name: "A" }).success).toBe(false);
  });
  it("requires a useful project summary", () => {
    const result = projectSchema.safeParse({
      name: "A",
      company: "B",
      email: "a@example.com",
      projectType: "Web",
      summary: "Too short",
      timeline: "Q3",
      budget: "Exploring",
      productStage: "New",
    });
    expect(result.success).toBe(false);
  });
  it("accepts a valid general inquiry", () => {
    expect(
      contactSchema.safeParse({
        name: "Alex",
        email: "alex@example.com",
        subject: "General Question",
        message: "I have a detailed question about your services.",
      }).success,
    ).toBe(true);
  });
  it("blocks a filled honeypot", () => {
    expect(
      contactSchema.safeParse({
        name: "Bot",
        email: "bot@example.com",
        subject: "Spam",
        message: "This is a sufficiently long spam message.",
        website: "spam",
      }).success,
    ).toBe(false);
  });
});
