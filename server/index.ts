import "dotenv/config";
import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { renderContactEmailHtml, renderContactEmailText } from "../shared/contact-email";
import { MAX_CONTACT_REQUEST_BYTES, consumeContactRateLimit, parseContactPayload, verifyTurnstileToken } from "../shared/contact-security";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json({ limit: MAX_CONTACT_REQUEST_BYTES }));
  app.use(express.urlencoded({ extended: true, limit: MAX_CONTACT_REQUEST_BYTES }));

  // Email configuration
  const emailUser = process.env.EMAIL_USER || "";
  const emailPassword = process.env.EMAIL_PASSWORD || "";
  const emailTo = process.env.EMAIL_TO || "";

  let transporter: nodemailer.Transporter | null = null;

  if (emailUser && emailPassword) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPassword,
      },
    });
  }

  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const rateLimit = consumeContactRateLimit(req.ip || req.socket.remoteAddress || "unknown");
      if (!rateLimit.allowed) {
        res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
        return res.status(429).json({ success: false, message: "Too many attempts. Please wait before trying again." });
      }

      const parsed = parseContactPayload(req.body);
      if (!parsed.ok) {
        const message = parsed.reason === "missing_token"
          ? "Please complete the spam protection check"
          : "Please check the form fields and try again";
        return res.status(400).json({ success: false, message });
      }

      const turnstileSecret = process.env.TURNSTILE_SECRET_KEY || "";
      if (!turnstileSecret) {
        console.error("TURNSTILE_SECRET_KEY is not configured");
        return res.status(503).json({ success: false, message: "Email verification is not configured" });
      }

      const verification = await verifyTurnstileToken(parsed.turnstileToken, turnstileSecret, req.hostname);
      if (verification !== "valid") {
        const status = verification === "invalid" ? 403 : 503;
        const message = verification === "invalid"
          ? "Spam protection verification failed. Please try again"
          : "Email verification is temporarily unavailable. Please try again later";
        return res.status(status).json({ success: false, message });
      }

      // Validation
      if (!transporter || !emailTo) {
        return res.status(500).json({
          success: false,
          message: "Email service not configured",
        });
      }

      const { data } = parsed;

      // Send email
      await transporter.sendMail({
        from: emailUser,
        to: emailTo,
        replyTo: data.email,
        subject: `New Project Inquiry from ${data.name}`,
        text: renderContactEmailText(data),
        html: renderContactEmailHtml(data),
      });

      res.json({
        success: true,
        message: "Message sent successfully!",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({
        success: false,
        message: "Failed to send message",
      });
    }
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    if (!transporter) {
      console.warn("⚠️  Email service not configured. Set EMAIL_USER and EMAIL_PASSWORD in .env");
    }
  });
}

startServer().catch(console.error);
