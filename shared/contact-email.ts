export interface ContactEmailData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

const HEADER_IMAGE_URL = "https://lucianweb.netlify.app/manus-storage/email-header.jpg";
const SITE_URL = "https://lucianweb.netlify.app";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function valueOrDefault(value: string, fallback: string): string {
  const normalized = value.trim();
  return normalized || fallback;
}

function fieldRow(label: string, value: string): string {
  return `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #26262A;">
        <div style="margin:0 0 5px;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;line-height:1.4;text-transform:uppercase;">${label}</div>
        <div style="color:#F2F0EC;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;word-break:break-word;">${value}</div>
      </td>
    </tr>`;
}

export function renderContactEmailHtml(data: ContactEmailData, date = new Date()): string {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const company = escapeHtml(valueOrDefault(data.company, "Not provided"));
  const projectType = escapeHtml(valueOrDefault(data.projectType, "Not specified"));
  const budget = escapeHtml(valueOrDefault(data.budget, "Not specified"));
  const description = escapeHtml(data.description).replace(/\r?\n/g, "<br>");
  const receivedAt = escapeHtml(date.toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  }));

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="dark">
    <title>New Project Inquiry — Lucian Soltan</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0D0D0F;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">New project inquiry from ${name}.</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0D0D0F" style="width:100%;border-collapse:collapse;background-color:#0D0D0F;">
      <tr>
        <td align="center" style="padding:28px 12px;">
          <table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0" bgcolor="#141417" style="width:100%;max-width:640px;border:1px solid #26262A;border-collapse:separate;border-spacing:0;background-color:#141417;">
            <tr>
              <td style="padding:0;background-color:#0D0D0F;">
                <img src="${HEADER_IMAGE_URL}" width="640" alt="Misty mountain landscape" style="display:block;width:100%;max-width:640px;height:auto;border:0;outline:none;text-decoration:none;">
              </td>
            </tr>
            <tr>
              <td style="padding:23px 28px 21px;border-bottom:1px solid #26262A;">
                <p style="margin:0;color:#F2F0EC;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;letter-spacing:2px;line-height:1.4;">LUCIAN SOLTAN</p>
                <p style="margin:7px 0 0;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.7px;line-height:1.5;text-transform:uppercase;">New project inquiry</p>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 28px 8px;">
                <p style="margin:0;color:#F2F0EC;font-family:Arial,Helvetica,sans-serif;font-size:22px;font-weight:700;line-height:1.3;">A new inquiry has arrived.</p>
                <p style="margin:8px 0 0;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;">${name} sent a message through your portfolio.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:7px 28px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
                  ${fieldRow("Name", name)}
                  ${fieldRow("Email", `<a href="mailto:${email}" style="color:#F2F0EC;text-decoration:underline;text-decoration-color:#77766F;">${email}</a>`)}
                  ${fieldRow("Company", company)}
                  ${fieldRow("Project type", projectType)}
                  ${fieldRow("Budget", budget)}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px 27px;">
                <p style="margin:0 0 10px;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:10px;font-weight:700;letter-spacing:1.5px;line-height:1.4;text-transform:uppercase;">Project description</p>
                <div style="padding:16px 17px;border-left:2px solid #77766F;background-color:#1C1C20;color:#F2F0EC;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.75;word-break:break-word;">${description}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;border-top:1px solid #26262A;">
                <p style="margin:0;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.7;">Received ${receivedAt} UTC</p>
                <p style="margin:5px 0 0;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.7;">Sent from <a href="${SITE_URL}" style="color:#C8C5BE;text-decoration:underline;">lucianweb.netlify.app</a> · Reply to this email to respond to ${name}.</p>
              </td>
            </tr>
          </table>
          <p style="margin:14px 0 0;color:#9B9994;font-family:Arial,Helvetica,sans-serif;font-size:10px;line-height:1.5;text-align:center;">Portfolio contact notification</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function renderContactEmailText(data: ContactEmailData): string {
  return [
    "New Project Inquiry",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${valueOrDefault(data.company, "Not provided")}`,
    `Project Type: ${valueOrDefault(data.projectType, "Not specified")}`,
    `Budget: ${valueOrDefault(data.budget, "Not specified")}`,
    "",
    "Description:",
    data.description,
    "",
    "---",
    "This email was sent from your portfolio contact form.",
  ].join("\n");
}
