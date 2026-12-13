import nodemailer from "nodemailer";
import { renderContactEmailHtml, renderContactEmailText } from "../../shared/contact-email";
import { MAX_CONTACT_REQUEST_BYTES, parseContactPayload, verifyTurnstileToken } from "../../shared/contact-security";

export const config = {
  path: "/api/contact",
  method: "POST",
  rateLimit: {
    windowLimit: 5,
    windowSize: 60,
    aggregateBy: ["ip", "domain"],
  },
};

export default async (request: Request) => {
  if (request.method !== "POST") {
    return Response.json({ success: false, message: "Method not allowed" }, { status: 405 });
  }

  try {
    const contentLength = Number(request.headers.get("content-length") || "0");
    if (contentLength > MAX_CONTACT_REQUEST_BYTES) {
      return Response.json({ success: false, message: "Form submission is too large" }, { status: 413 });
    }

    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_CONTACT_REQUEST_BYTES) {
      return Response.json({ success: false, message: "Form submission is too large" }, { status: 413 });
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return Response.json({ success: false, message: "Invalid form submission" }, { status: 400 });
    }

    const parsed = parseContactPayload(body);
    if (!parsed.ok) {
      const message = parsed.reason === "missing_token"
        ? "Please complete the spam protection check"
        : "Please check the form fields and try again";
      return Response.json({ success: false, message }, { status: 400 });
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || "";
    if (!turnstileSecret) {
      console.error("TURNSTILE_SECRET_KEY is not configured");
      return Response.json({ success: false, message: "Email verification is not configured" }, { status: 503 });
    }

    const verification = await verifyTurnstileToken(
      parsed.turnstileToken,
      turnstileSecret,
      new URL(request.url).hostname,
    );
    if (verification !== "valid") {
      const status = verification === "invalid" ? 403 : 503;
      const message = verification === "invalid"
        ? "Spam protection verification failed. Please try again"
        : "Email verification is temporarily unavailable. Please try again later";
      return Response.json({ success: false, message }, { status });
    }

    const { data } = parsed;

    const emailUser = process.env.EMAIL_USER;
    const emailPassword = process.env.EMAIL_PASSWORD;
    const emailTo = process.env.EMAIL_TO || "";

    if (!emailUser || !emailPassword || !emailTo) {
      console.error("Missing EMAIL_USER, EMAIL_PASSWORD, or EMAIL_TO Netlify environment variable");
      return Response.json({ success: false, message: "Email service not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });

    const subject = `New Project Inquiry from ${data.name}`;

    await transporter.sendMail({
      from: emailUser,
      to: emailTo,
      replyTo: data.email,
      subject,
      text: renderContactEmailText(data),
      html: renderContactEmailHtml(data),
    });

    return Response.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending contact email", error);
    return Response.json({ success: false, message: "Failed to send message" }, { status: 500 });
  }
};
