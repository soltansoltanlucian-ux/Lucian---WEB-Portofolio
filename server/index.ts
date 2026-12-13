import "dotenv/config";
import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import { renderContactEmailHtml, renderContactEmailText, type ContactEmailData } from "../shared/contact-email";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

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
      const body = req.body ?? {};
      const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
      const name = text(body.name);
      const email = text(body.email);
      const company = text(body.company);
      const projectType = text(body.projectType);
      const budget = text(body.budget);
      const description = text(body.description);

      // Validation
      if (!name || !email || !description) {
        return res.status(400).json({
          success: false,
          message: "Missing required fields",
        });
      }

      if (!transporter || !emailTo) {
        return res.status(500).json({
          success: false,
          message: "Email service not configured",
        });
      }

      const emailData: ContactEmailData = { name, email, company, projectType, budget, description };

      // Send email
      await transporter.sendMail({
        from: emailUser,
        to: emailTo,
        replyTo: email,
        subject: `New Project Inquiry from ${name}`,
        text: renderContactEmailText(emailData),
        html: renderContactEmailHtml(emailData),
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
