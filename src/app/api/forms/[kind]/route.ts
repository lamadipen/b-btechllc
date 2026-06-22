import { NextResponse } from "next/server";
import { getSubmissionAdapter } from "@/lib/integrations";
import { serverSchemas, type FormKind } from "@/lib/forms/schemas";

const allowed = Object.keys(serverSchemas) as FormKind[];

export async function POST(
  request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  const { kind } = await params;
  if (!allowed.includes(kind as FormKind))
    return NextResponse.json({ message: "Unknown form." }, { status: 404 });
  const contentType = request.headers.get("content-type") ?? "";
  let raw: Record<string, unknown>;
  if (contentType.includes("multipart/form-data")) {
    const data = await request.formData();
    raw = Object.fromEntries(data.entries());
    raw.consent = raw.consent === "true";
    const file = data.get("resume");
    raw.resumeName = file instanceof File ? file.name : undefined;
    delete raw.resume;
  } else raw = await request.json();
  const parsed = serverSchemas[kind as FormKind].safeParse(raw);
  if (!parsed.success)
    return NextResponse.json(
      {
        message: "Please correct the highlighted fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  const result = await getSubmissionAdapter().save({
    kind: kind as FormKind,
    payload: parsed.data,
    createdAt: new Date().toISOString(),
  });
  if (!result.configured)
    return NextResponse.json(
      {
        message:
          "Your information passed validation, but this development site is not connected to a submission service. Please contact B&BTech directly after the owner adds verified contact details.",
        configured: false,
      },
      { status: 503 },
    );
  return NextResponse.json({
    message: "Thank you. Your request has been received.",
    reference: result.reference,
  });
}
