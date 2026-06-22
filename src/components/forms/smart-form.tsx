"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { type Resolver, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  candidateSchema,
  contactSchema,
  projectSchema,
  staffingSchema,
  type FormKind,
} from "@/lib/forms/schemas";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export type Field = {
  name: string;
  label: string;
  type?:
    | "text"
    | "email"
    | "tel"
    | "date"
    | "url"
    | "number"
    | "textarea"
    | "select"
    | "file"
    | "checkbox";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  wide?: boolean;
};
const schemas = {
  staffing: staffingSchema,
  project: projectSchema,
  contact: contactSchema,
  candidate: candidateSchema,
};

type FormValues = Record<string, string | boolean | FileList | undefined>;

export function SmartForm({
  kind,
  fields,
  title,
  intro,
}: {
  kind: FormKind;
  fields: Field[];
  title: string;
  intro: string;
}) {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });
  const schema = schemas[kind];
  const resolver = zodResolver(
    schema as typeof candidateSchema,
  ) as unknown as Resolver<FormValues>;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver,
    defaultValues: kind === "candidate" ? { consent: false } : undefined,
  });
  const onSubmit = async (values: FormValues) => {
    setStatus({ type: "idle" });
    track(
      kind === "staffing"
        ? "staffing_form_started"
        : kind === "project"
          ? "project_form_started"
          : kind === "candidate"
            ? "candidate_application_started"
            : "careers_click",
    );
    try {
      let body: BodyInit;
      const headers: HeadersInit = {};
      if (kind === "candidate") {
        const data = new FormData();
        Object.entries(values).forEach(([key, value]) => {
          if (value instanceof FileList) {
            if (value[0]) data.append(key, value[0]);
          } else data.append(key, String(value));
        });
        body = data;
      } else {
        body = JSON.stringify(values);
        headers["Content-Type"] = "application/json";
      }
      const response = await fetch(`/api/forms/${kind}`, {
        method: "POST",
        headers,
        body,
      });
      const result = await response.json();
      setStatus({
        type: response.ok ? "success" : "error",
        message: result.message,
      });
      if (response.ok && kind !== "contact")
        track(
          `${kind === "candidate" ? "candidate_application" : `${kind}_form`}_submitted` as Parameters<
            typeof track
          >[0],
        );
    } catch {
      setStatus({
        type: "error",
        message: "The request could not be sent. Please try again later.",
      });
    }
  };
  return (
    <div className="card p-6 md:p-9">
      <h2 className="text-2xl font-bold text-navy">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">{intro}</p>
      <form
        className="mt-8 grid gap-5 sm:grid-cols-2"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        {fields.map((field) => {
          const error = errors[field.name]?.message as string | undefined;
          const id = `${kind}-${field.name}`;
          return (
            <div
              key={field.name}
              className={cn(
                field.wide && "sm:col-span-2",
                field.type === "checkbox" && "flex gap-3",
              )}
            >
              {field.type === "checkbox" ? (
                <>
                  <input
                    id={id}
                    type="checkbox"
                    className="mt-1 size-5"
                    {...register(field.name)}
                  />
                  <label
                    htmlFor={id}
                    className="text-sm leading-6 text-slate-700"
                  >
                    {field.label}
                  </label>
                </>
              ) : (
                <>
                  <label
                    htmlFor={id}
                    className="mb-2 block text-sm font-bold text-navy"
                  >
                    {field.label}
                    {field.required && (
                      <span aria-hidden="true" className="text-red-600">
                        {" "}
                        *
                      </span>
                    )}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={id}
                      rows={5}
                      placeholder={field.placeholder}
                      aria-invalid={!!error}
                      aria-describedby={error ? `${id}-error` : undefined}
                      className="w-full rounded-xl border bg-white px-4 py-3"
                      {...register(field.name)}
                    />
                  ) : field.type === "select" ? (
                    <select
                      id={id}
                      aria-invalid={!!error}
                      aria-describedby={error ? `${id}-error` : undefined}
                      className="min-h-12 w-full rounded-xl border bg-white px-4"
                      {...register(field.name)}
                    >
                      <option value="">Select one</option>
                      {field.options?.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={id}
                      type={field.type ?? "text"}
                      placeholder={field.placeholder}
                      aria-invalid={!!error}
                      aria-describedby={error ? `${id}-error` : undefined}
                      accept={
                        field.type === "file" ? ".pdf,.doc,.docx" : undefined
                      }
                      className="min-h-12 w-full rounded-xl border bg-white px-4"
                      {...register(field.name)}
                    />
                  )}
                </>
              )}
              {error && (
                <p
                  id={`${id}-error`}
                  role="alert"
                  className="mt-2 text-sm font-semibold text-red-700"
                >
                  {error}
                </p>
              )}
            </div>
          );
        })}
        <input
          tabIndex={-1}
          autoComplete="off"
          className="absolute left-[-9999px]"
          aria-hidden="true"
          {...register("website")}
        />
        <div className="sm:col-span-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Submit securely"}
          </Button>
          {status.message && (
            <p
              role="status"
              className={cn(
                "mt-4 rounded-xl p-4 text-sm leading-6",
                status.type === "success"
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-amber-50 text-amber-900",
              )}
            >
              {status.message}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
