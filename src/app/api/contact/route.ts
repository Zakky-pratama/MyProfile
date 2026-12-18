import { NextResponse, type NextRequest } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { escapeHtml, getResendConfig } from "@/lib/resend";
import { contactSchema, type ContactSubject } from "@/lib/validators";

const SUBJECT_LABELS: Record<ContactSubject, string> = {
  project_collaboration: "Project Collaboration",
  job_opportunity: "Job Opportunity",
  general_inquiry: "General Inquiry",
};

function getAllowedOrigin(request: NextRequest): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.NODE_ENV === "development") {
    return request.nextUrl.origin;
  }
  return "http://localhost:3000";
}

function corsHeaders(allowedOrigin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export async function OPTIONS(request: NextRequest) {
  const allowedOrigin = getAllowedOrigin(request);
  const requestOrigin = request.headers.get("origin");

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return new NextResponse(null, { status: 403 });
  }

  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders(allowedOrigin),
  });
}

export async function POST(request: NextRequest) {
  const allowedOrigin = getAllowedOrigin(request);
  const headers = corsHeaders(allowedOrigin);
  const requestOrigin = request.headers.get("origin");

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return NextResponse.json(
      { error: "Origin not allowed." },
      { status: 403, headers }
    );
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(`contact:${clientIp}`);
  if (!limit.allowed) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((limit.resetAt - Date.now()) / 1000)
    );
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          ...headers,
          "Retry-After": String(retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400, headers }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const honeypotTriggered = parsed.error.issues.some(
      (issue) => issue.path[0] === "website"
    );
    if (honeypotTriggered) {
      return NextResponse.json(
        { error: "Invalid form submission." },
        { status: 400, headers }
      );
    }

    return NextResponse.json(
      {
        error: "Validation failed.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path[0] ?? "form",
          code: issue.message,
        })),
      },
      { status: 400, headers }
    );
  }

  const resendConfig = getResendConfig();
  if (!resendConfig) {
    return NextResponse.json(
      { error: "Email delivery service is not configured yet." },
      { status: 503, headers }
    );
  }

  const { name, email, subject, message } = parsed.data;
  const subjectLabel = SUBJECT_LABELS[subject];

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  try {
    const { error } = await resendConfig.client.emails.send({
      from: resendConfig.fromEmail,
      to: [resendConfig.receiverEmail],
      replyTo: email,
      subject: `[MyProfile] ${subjectLabel} from ${name}`,
      text: [
        `Subject: ${subjectLabel}`,
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: [
        `<p><strong>Subject:</strong> ${escapeHtml(subjectLabel)}</p>`,
        `<p><strong>Name:</strong> ${safeName}</p>`,
        `<p><strong>Email:</strong> ${safeEmail}</p>`,
        `<hr />`,
        `<p>${safeMessage}</p>`,
      ].join(""),
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to send message. Please try again later." },
        { status: 502, headers }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200, headers });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while sending message." },
      { status: 500, headers }
    );
  }
}
