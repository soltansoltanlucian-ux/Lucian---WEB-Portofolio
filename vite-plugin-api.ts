import "dotenv/config";
import type { Plugin, ViteDevServer } from "vite";
import express from "express";
import nodemailer from "nodemailer";
import path from "node:path";
import fs from "node:fs";
import { renderContactEmailHtml, renderContactEmailText } from "./shared/contact-email";
import { MAX_CONTACT_REQUEST_BYTES, consumeContactRateLimit, parseContactPayload, verifyTurnstileToken } from "./shared/contact-security";

/**
 * Vite plugin that runs the Express API server in development mode.
 * This allows the /api/contact endpoint to work during development
 * without needing a separate production build.
 * Also serves static files from public/manus-storage/ as fallback.
 */
export function vitePluginApi(): Plugin {
  return {
    name: "vite-plugin-api",
    configureServer(server: ViteDevServer) {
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
        console.log("✅ Email service configured for Gmail");
      } else {
        console.warn("⚠️  Email service not configured. Set EMAIL_USER and EMAIL_PASSWORD in .env");
      }

      const app = express();

      // Parse JSON bodies for API routes
      app.use(express.json({ limit: MAX_CONTACT_REQUEST_BYTES }));
      app.use(express.urlencoded({ extended: true, limit: MAX_CONTACT_REQUEST_BYTES }));

      // Serve static files from public/manus-storage/ as fallback
      // This runs BEFORE the storage proxy middleware
      const manusStorageDir = path.resolve(import.meta.dirname, "client", "public", "manus-storage");
      if (fs.existsSync(manusStorageDir)) {
        app.use("/manus-storage", express.static(manusStorageDir));
        console.log("✅ Manus storage static files configured");
      }

      // Contact form endpoint
      app.post("/api/contact", async (req, res) => {
        try {
          const rateLimit = consumeContactRateLimit(req.ip || req.socket.remoteAddress || "unknown");
          if (!rateLimit.allowed) {
            res.setHeader("Retry-After", String(rateLimit.retryAfterSeconds));
            return res.status(429).json({ success: false, message: "Too many attempts. Please wait before trying again." });
          }

          if (!transporter) {
            return res.status(500).json({
              success: false,
              message: "Email service not configured. Please set EMAIL_USER and EMAIL_PASSWORD in .env",
            });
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

          console.log(`Email sent to ${emailTo} from a validated contact submission`);

          res.json({
            success: true,
            message: "Message sent successfully!",
          });
        } catch (error) {
          console.error("❌ Error sending email:", error);
          res.status(500).json({
            success: false,
            message: "Failed to send message",
          });
        }
      });

      // Add API routes BEFORE Vite's middlewares
      server.middlewares.use(app);
    },
  };
}
