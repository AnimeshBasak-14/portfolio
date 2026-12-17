import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

// Initialize Resend client safely if API key is present
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

// Target recipient email
const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "basakanimesh49@gmail.com";

// The honeypot is checked here only: people never see the field, bots fill it in.
const requestSchema = contactSchema.extend({ website_hp: z.string().optional() });

// Simple in-memory token bucket / sliding window rate limiter
// Keyed by client IP. Limits to 5 requests per 10 minutes.
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  rateLimitMap.forEach((entry, key) => {
    if (now > entry.expiresAt) rateLimitMap.delete(key);
  });
  const record = rateLimitMap.get(ip);

  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    // 1. IP identification for rate limiting
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      "unknown-ip";

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: "You've sent several messages in a short time. Wait ten minutes, then send this one.",
        },
        { status: 429 }
      );
    }

    // 2. Parse and validate JSON request body
    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, error: "The message didn't arrive in a readable form. Reload the page and send it again." },
        { status: 400 }
      );
    }

    const validationResult = requestSchema.safeParse(body);
    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0]?.message || "Validation failed";
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    const { name, email, message, website_hp } = validationResult.data;

    // 3. Honeypot check: If the hidden input is filled, silently discard spam
    if (website_hp && website_hp.length > 0) {
      console.warn("Contact form: honeypot triggered");
      // Pretend success so bot doesn't retry with altered payload
      return NextResponse.json({ success: true, message: "Message dispatched" });
    }

    // 4. Send email via Resend
    if (resend) {
      const { data, error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [TO_EMAIL],
        replyTo: email,
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #000000; color: #FFFFFF; border-radius: 12px; border: 1px solid rgba(255,255,255,0.15);">
            <h2 style="color: #FFFFFF; margin-top: 0;">New Inquiry from Animesh Basak Portfolio</h2>
            <div style="background-color: #0D0D0D; padding: 16px; border-radius: 8px; margin-bottom: 20px; border: 1px solid rgba(255,255,255,0.1);">
              <p style="margin: 6px 0;"><strong>Sender Name:</strong> ${escapeHtml(name)}</p>
              <p style="margin: 6px 0;"><strong>Sender Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #FFFFFF; text-decoration: underline;">${escapeHtml(email)}</a></p>
              <p style="margin: 6px 0;"><strong>Sender IP:</strong> ${escapeHtml(ip)}</p>
            </div>
            <h3 style="color: #A3A3A3; margin-bottom: 8px;">Message:</h3>
            <div style="background-color: #0D0D0D; padding: 18px; border-radius: 8px; line-height: 1.6; white-space: pre-wrap; border: 1px solid rgba(255,255,255,0.1);">${escapeHtml(message)}</div>
            <p style="margin-top: 24px; font-size: 12px; color: #A3A3A3; text-align: center;">Sent via Animesh Basak Portfolio Contact Form</p>
          </div>
        `,
      });

      if (error) {
        console.error("[Resend API Error]:", error);
        return NextResponse.json(
          { success: false, error: "The message didn't go through. Try again in a minute, or reach me on LinkedIn." },
          { status: 500 }
        );
      }
    } else if (process.env.NODE_ENV === "production") {
      // Never claim success for a message nobody will receive.
      console.error("Contact form: RESEND_API_KEY is not set, so messages cannot be delivered.");
      return NextResponse.json(
        { success: false, error: "The contact form is down right now. Please reach me on LinkedIn instead." },
        { status: 503 }
      );
    } else {
      console.info("Contact form: RESEND_API_KEY is not set, so this message was not emailed.");
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message sent",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("[Contact API Internal Error]:", err);
    return NextResponse.json(
      { success: false, error: "The message didn't go through. Try again in a minute, or reach me on LinkedIn." },
      { status: 500 }
    );
  }
}

// Basic HTML escaping helper
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
