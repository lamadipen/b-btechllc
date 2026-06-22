import { z } from "zod";

const email = z.string().email("Enter a valid email address.");
const required = (label: string) =>
  z.string().trim().min(1, `${label} is required.`);
const optional = z.string().trim().optional();
const common = {
  name: required("Name"),
  company: required("Company"),
  email,
  phone: optional,
  website: z.string().max(0, "Spam check failed.").optional(),
};

export const staffingSchema = z.object({
  ...common,
  rolesNeeded: required("Roles needed"),
  resourceCount: required("Number of resources"),
  skills: required("Required skills"),
  engagementModel: required("Engagement model"),
  arrangement: required("Work arrangement"),
  location: optional,
  startDate: optional,
  duration: optional,
  details: optional,
});
export const projectSchema = z.object({
  ...common,
  projectType: required("Project type"),
  summary: required("Project summary").min(
    20,
    "Please share at least 20 characters.",
  ),
  platforms: optional,
  timeline: required("Expected timeline"),
  budget: required("Budget range"),
  productStage: required("Product stage"),
  details: optional,
});
export const contactSchema = z.object({
  name: required("Name"),
  company: optional,
  email,
  phone: optional,
  subject: required("Contact path"),
  message: required("Message").min(20, "Please share at least 20 characters."),
  website: z.string().max(0).optional(),
});
export const candidateSchema = z.object({
  firstName: required("First name"),
  lastName: required("Last name"),
  email,
  phone: required("Phone"),
  location: required("Current location"),
  arrangement: required("Work arrangement"),
  role: required("Primary role"),
  experience: required("Years of experience"),
  skills: required("Skills"),
  linkedin: z
    .string()
    .url("Enter a valid LinkedIn URL.")
    .optional()
    .or(z.literal("")),
  portfolio: z
    .string()
    .url("Enter a valid portfolio URL.")
    .optional()
    .or(z.literal("")),
  authorization: required("Work authorization"),
  message: optional,
  consent: z.literal(true, { error: "Consent is required." }),
  website: z.string().max(0).optional(),
  resume: z.any().optional(),
});

export const serverSchemas = {
  staffing: staffingSchema,
  project: projectSchema,
  contact: contactSchema,
  candidate: candidateSchema
    .omit({ resume: true })
    .extend({ resumeName: optional }),
};

export type FormKind = keyof typeof serverSchemas;
