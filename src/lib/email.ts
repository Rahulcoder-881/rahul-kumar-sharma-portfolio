import { Resend } from "resend";
import { getContactRecipient, getContactSender, isResendConfigured } from "@/lib/env";
import { escapeHtml } from "@/lib/utils";

interface SendContactEmailParams {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

function stripHeaderBreaks(input: string): string {
  return input.replace(/[\r\n\0]+/g, " ").trim();
}

export async function sendContactEmail(
  params: SendContactEmailParams
): Promise<{ sent: boolean; reason?: string }> {
  if (!isResendConfigured()) {
    return { sent: false, reason: "RESEND_API_KEY is not configured." };
  }

  const recipient = getContactRecipient();
  if (!recipient) {
    return { sent: false, reason: "CONTACT_TO_EMAIL is not configured." };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const cleanName = stripHeaderBreaks(params.fullName);
  const cleanEmail = stripHeaderBreaks(params.email);
  const cleanSubject = stripHeaderBreaks(params.subject);

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(params.message).replace(/\n/g, "<br/>");

  const html = `
    <div style="font-family: Inter, Arial, sans-serif; background:#08090F; color:#F8FAFC; padding:24px; border-radius:12px;">
      <div style="max-width:600px; margin:0 auto; background:#151827; border:1px solid #2b2f47; border-radius:12px; padding:24px;">
        <p style="font-size:12px; letter-spacing:0.1em; color:#8B5CF6; margin:0 0 8px;">PORTFOLIO CONTACT NOTIFICATION</p>
        <h2 style="margin:0 0 16px; color:#F8FAFC;">${safeSubject}</h2>
        <p style="margin:0 0 6px; color:#A1A1AA;"><strong style="color:#F8FAFC;">From:</strong> ${safeName}</p>
        <p style="margin:0 0 18px; color:#A1A1AA;"><strong style="color:#F8FAFC;">Email:</strong> ${safeEmail}</p>
        <div style="background:#10121C; border:1px solid #23263B; border-radius:8px; padding:16px; color:#F8FAFC; line-height:1.6;">
          ${safeMessage}
        </div>
      </div>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: getContactSender(),
      to: [recipient],
      replyTo: cleanEmail,
      subject: `[Portfolio] ${cleanSubject}`,
      html,
      text: `From: ${cleanName} <${cleanEmail}>\nSubject: ${cleanSubject}\n\n${params.message}`,
    });

    if (error) {
      return { sent: false, reason: error.message };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "Failed to send email notification.",
    };
  }
}
