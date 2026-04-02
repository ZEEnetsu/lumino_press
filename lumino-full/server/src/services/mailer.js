import "dotenv/config";
import nodemailer from "nodemailer";

const GMAIL_USER = (process.env.GMAIL_USER || "").trim();
const GMAIL_PASS = (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
const NOTIFY_TO = (process.env.NOTIFY_TO || "").trim();
const FROM_NAME = (
  process.env.NOTIFY_FROM_NAME || "Lumino Press Website"
).trim();

const transporter =
  GMAIL_USER && GMAIL_PASS
    ? nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: { user: GMAIL_USER, pass: GMAIL_PASS },
      })
    : null;

export async function verifyMailer() {
  if (!transporter) {
    console.warn(
      "⚠️  [Mailer] Disabled — GMAIL_USER or GMAIL_APP_PASSWORD missing in .env",
    );
    return;
  }
  try {
    await transporter.verify();
    console.log(`✅  [Mailer] Gmail ready — notifications → ${NOTIFY_TO}`);
  } catch (err) {
    console.error(`❌  [Mailer] Gmail login failed: ${err.message}`);
    console.error(
      "    Fix: Check GMAIL_USER and GMAIL_APP_PASSWORD in server/.env",
    );
  }
}

export async function sendEnquiryNotification(eq) {
  if (!transporter || !NOTIFY_TO) return;

  const name = [eq.first, eq.last].filter(Boolean).join(" ") || "Anonymous";

  const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#0B0C0F;font-family:'Segoe UI',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;background:#0B0C0F;">
<tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
  <tr><td style="height:4px;background:linear-gradient(90deg,#4F8EF7,#7B5CF0);border-radius:8px 8px 0 0;"></td></tr>
  <tr><td style="background:#0F1117;border:1px solid rgba(255,255,255,0.08);border-top:none;padding:28px 32px 20px;">
    <span style="font-size:18px;font-weight:800;color:#fff;letter-spacing:0.1em;">&#11044; LUMINO</span>
    <span style="font-size:11px;color:#6B7280;letter-spacing:0.15em;margin-left:6px;font-family:monospace;">PRESS</span>
    <p style="margin:6px 0 0;font-size:11px;color:#6B7280;letter-spacing:0.2em;text-transform:uppercase;font-family:monospace;">New Enquiry Alert</p>
  </td></tr>
  <tr><td style="background:rgba(79,142,247,0.1);border-left:1px solid rgba(255,255,255,0.07);border-right:1px solid rgba(255,255,255,0.07);border-bottom:2px solid #4F8EF7;padding:20px 32px;">
    <p style="margin:0;font-size:20px;font-weight:700;color:#fff;">&#128276; New Enquiry Received</p>
    <p style="margin:6px 0 0;font-size:13px;color:#9CA3AF;">
      <strong style="color:#4F8EF7;">${name}</strong> just submitted an enquiry on your website.
    </p>
  </td></tr>
  <tr><td style="background:#0F1117;border:1px solid rgba(255,255,255,0.07);border-top:none;border-bottom:none;padding:28px 32px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;"><tr>
      <td style="background:#0B0C0F;border:1px solid rgba(255,255,255,0.07);border-radius:8px;padding:12px 16px;width:46%;">
        <div style="font-size:10px;color:#6B7280;font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:4px;">Enquiry ID</div>
        <div style="font-size:16px;color:#4F8EF7;font-weight:700;font-family:monospace;">#${eq.id}</div>
      </td>
      <td width="4%"></td>
      <td style="background:#0B0C0F;border:1px solid rgba(255,255,255,0.07);border-radius:8px;padding:12px 16px;">
        <div style="font-size:10px;color:#6B7280;font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:4px;">Received</div>
        <div style="font-size:12px;color:#9CA3AF;font-family:monospace;">${new Date(eq.created_at).toLocaleString("en-AE", { timeZone: "Asia/Dubai" })}</div>
      </td>
    </tr></table>
    <p style="margin:0 0 12px;font-size:10px;color:#6B7280;letter-spacing:0.2em;text-transform:uppercase;font-family:monospace;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:8px;">Contact Details</p>
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);width:36%;font-size:11px;color:#6B7280;font-family:monospace;">&#128100; Full Name</td>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:13px;color:#fff;font-weight:500;">${name}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:11px;color:#6B7280;font-family:monospace;">&#128140; Email</td>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:13px;">
          <a href="mailto:${eq.email}" style="color:#4F8EF7;text-decoration:none;font-weight:600;">${eq.email}</a>
        </td>
      </tr>
      <tr>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:11px;color:#6B7280;font-family:monospace;">&#127970; Company</td>
        <td style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.05);font-size:13px;color:${eq.company ? "#fff" : "#6B7280"};">${eq.company || "—"}</td>
      </tr>
      <tr>
        <td style="padding:10px 0;font-size:11px;color:#6B7280;font-family:monospace;">&#9881; Service</td>
        <td style="padding:10px 0;font-size:13px;color:${eq.service ? "#A78BFA" : "#6B7280"};">${eq.service || "—"}</td>
      </tr>
    </table>
    ${
      eq.brief
        ? `
    <p style="margin:0 0 10px;font-size:10px;color:#6B7280;letter-spacing:0.2em;text-transform:uppercase;font-family:monospace;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:8px;">Project Brief</p>
    <div style="background:#0B0C0F;border-left:3px solid #4F8EF7;padding:14px 16px;border-radius:0 6px 6px 0;margin-bottom:24px;">
      <p style="margin:0;font-size:13px;color:#D1D5DB;line-height:1.75;white-space:pre-wrap;">${eq.brief}</p>
    </div>`
        : ""
    }
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px;">
      <tr><td align="center">
        <a href="http://localhost:5174/enquiries/${eq.id}"
          style="display:inline-block;background:linear-gradient(135deg,#4F8EF7,#7B5CF0);color:#fff;text-decoration:none;font-size:13px;font-weight:700;padding:13px 36px;border-radius:8px;letter-spacing:0.04em;">
          Open in Admin Panel &#8594;
        </a>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="background:#0B0C0F;border:1px solid rgba(255,255,255,0.07);border-top:none;border-radius:0 0 8px 8px;padding:16px 32px;text-align:center;">
    <p style="margin:0;font-size:11px;color:#374151;font-family:monospace;">
      Automated alert from <span style="color:#4F8EF7;">Lumino Press</span> website &nbsp;&#183;&nbsp; Do not reply
    </p>
  </td></tr>
</table>
</td></tr>
</table>
</body></html>`;

  const text = `New Enquiry — Lumino Press
ID: #${eq.id} | Time: ${eq.created_at}
Name: ${name}
Email: ${eq.email}
Company: ${eq.company || "—"}
Service: ${eq.service || "—"}
Brief: ${eq.brief || "—"}`;

  try {
    const info = await transporter.sendMail({
      from: `"${FROM_NAME}" <${GMAIL_USER}>`,
      to: NOTIFY_TO,
      subject: `🔔 New Enquiry from ${name} — Lumino Press`,
      text,
      html,
    });
    console.log(`✅  [Mailer] Sent → ${NOTIFY_TO} [${info.messageId}]`);
  } catch (err) {
    console.error(`❌  [Mailer] Failed: ${err.message}`);
    if (err.response) console.error("    SMTP:", err.response);
  }
}
