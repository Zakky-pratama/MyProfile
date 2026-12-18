import { Resend } from "resend";

export function getResendConfig(): {
  client: Resend;
  receiverEmail: string;
  fromEmail: string;
} | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();

  if (!apiKey || !receiverEmail) {
    return null;
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "MyProfile Contact <onboarding@resend.dev>";

  return {
    client: new Resend(apiKey),
    receiverEmail,
    fromEmail,
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
