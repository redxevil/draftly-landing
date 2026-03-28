import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    const body = await request.json();
    const email = body?.email?.trim()?.toLowerCase();

    if (!email || !emailPattern.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!resend) {
      return NextResponse.json(
        {
          error:
            "Waitlist email is not configured yet. Add RESEND_API_KEY to enable confirmations.",
        },
        { status: 500 },
      );
    }

    const from = process.env.RESEND_FROM_EMAIL || "Draftly <onboarding@resend.dev>";

    await resend.emails.send({
      from,
      to: email,
      subject: "You’re on the Draftly waitlist",
      html: `
        <div style="background:#0a0a0a;padding:32px;font-family:Arial,sans-serif;color:#f5f7ff">
          <div style="max-width:560px;margin:0 auto;border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:32px;background:#12131a">
            <p style="margin:0 0 12px;font-size:12px;letter-spacing:0.24em;text-transform:uppercase;color:#9aa3ff">Draftly</p>
            <h1 style="margin:0 0 16px;font-size:28px;line-height:1.2">You’re officially in.</h1>
            <p style="margin:0 0 16px;font-size:16px;line-height:1.7;color:#cfd3ea">
              Thanks for joining the Draftly waitlist. We’ll reach out as soon as early access opens.
            </p>
            <p style="margin:0 0 24px;font-size:16px;line-height:1.7;color:#cfd3ea">
              First 500 users get lifetime 40% off, so keep an eye on your inbox.
            </p>
            <div style="display:inline-block;padding:12px 18px;border-radius:999px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;font-weight:600">
              Write less. Ship more.
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Waitlist signup failed", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again in a moment." },
      { status: 500 },
    );
  }
}
