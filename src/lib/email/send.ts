/**
 * Email Service
 * Uses Resend API if RESEND_API_KEY is set, otherwise logs to console.
 * To enable: sign up at resend.com (free tier: 100 emails/day), add RESEND_API_KEY to .env.local
 */

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

const FROM_EMAIL = process.env.EMAIL_FROM || "ProtoLaunch <noreply@protolaunch.com>";
const RESEND_API_KEY = process.env.RESEND_API_KEY;

export async function sendEmail(opts: SendEmailOptions): Promise<boolean> {
  if (!RESEND_API_KEY) {
    console.log(`[EMAIL] (no RESEND_API_KEY set — logging only)`);
    console.log(`  To: ${opts.to}`);
    console.log(`  Subject: ${opts.subject}`);
    console.log(`  Body: ${opts.html.substring(0, 200)}...`);
    return true;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("[EMAIL] Send failed:", err);
      return false;
    }

    console.log(`[EMAIL] Sent to ${opts.to}: ${opts.subject}`);
    return true;
  } catch (error) {
    console.error("[EMAIL] Error:", error);
    return false;
  }
}

/** Send welcome email when a lead submits their idea */
export async function sendWelcomeEmail(to: string, name: string, previewUrl: string) {
  return sendEmail({
    to,
    subject: "We're building your prototype — ProtoLaunch",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 24px; font-weight: 700; color: #111;">Hi ${name},</h1>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Thanks for submitting your idea! Our AI is generating your custom prototype right now.
          It should be ready in a few minutes.
        </p>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          You can watch it being built in real-time:
        </p>
        <a href="${previewUrl}" style="display: inline-block; background: linear-gradient(135deg, #7c3aed, #d946ef); color: white; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 16px 0;">
          View Your Prototype →
        </a>
        <p style="font-size: 14px; color: #999; margin-top: 32px;">
          — The ProtoLaunch Team
        </p>
      </div>
    `,
  });
}

/** Send notification when prototype is ready */
export async function sendPrototypeReadyEmail(to: string, name: string, previewUrl: string) {
  return sendEmail({
    to,
    subject: "Your prototype is ready! — ProtoLaunch",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 24px; font-weight: 700; color: #111;">Your prototype is live, ${name}!</h1>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Our AI has finished building your custom website prototype. It includes multiple pages,
          working navigation, and a polished UI — all based on your idea.
        </p>
        <a href="${previewUrl}" style="display: inline-block; background: linear-gradient(135deg, #7c3aed, #d946ef); color: white; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 16px 0;">
          View Your Prototype →
        </a>
        <p style="font-size: 16px; color: #555; line-height: 1.6; margin-top: 20px;">
          Like what you see? Click "I'm Interested" on the preview page to start a conversation
          about turning this into production software.
        </p>
        <p style="font-size: 14px; color: #999; margin-top: 32px;">
          This preview expires in 7 days.<br/>
          — The ProtoLaunch Team
        </p>
      </div>
    `,
  });
}

/** Notify admin when a lead shows interest */
export async function sendInterestNotification(
  leadName: string,
  leadEmail: string,
  company: string,
  message: string
) {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@protolaunch.com";
  return sendEmail({
    to: adminEmail,
    subject: `🔥 ${leadName} is interested — ProtoLaunch`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 24px; font-weight: 700; color: #111;">New Interest from ${leadName}</h1>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr><td style="padding: 8px 0; color: #999; font-size: 14px;">Name</td><td style="padding: 8px 0; font-size: 14px; font-weight: 600;">${leadName}</td></tr>
          <tr><td style="padding: 8px 0; color: #999; font-size: 14px;">Email</td><td style="padding: 8px 0; font-size: 14px;">${leadEmail}</td></tr>
          <tr><td style="padding: 8px 0; color: #999; font-size: 14px;">Company</td><td style="padding: 8px 0; font-size: 14px;">${company || "N/A"}</td></tr>
          ${message ? `<tr><td style="padding: 8px 0; color: #999; font-size: 14px;">Message</td><td style="padding: 8px 0; font-size: 14px;">${message}</td></tr>` : ""}
        </table>
        <p style="font-size: 14px; color: #555;">Follow up ASAP — they've seen the prototype and want to move forward.</p>
      </div>
    `,
  });
}
