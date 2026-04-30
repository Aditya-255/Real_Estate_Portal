const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const nodemailer = require("nodemailer");

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });

const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || "false").toLowerCase() === "true" || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });
};

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());

router.post("/contact", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, subject, message } = req.body;

    const result = await pool.query(
      "INSERT INTO contacts (first_name, last_name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [firstName, lastName, email, phone, subject, message]
    );

    console.log("✅ CONTACT INSERTED:", result.rows);

    res.json({ message: "Saved successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/contact/owner", async (req, res) => {
  try {
    const {
      propertyId,
      ownerEmail,
      ownerName,
      propertyTitle,
      propertyLocation,
      senderName,
      senderEmail,
      senderPhone,
      message,
    } = req.body;

    console.log("📧 OWNER EMAIL REQUEST:", { propertyId, ownerEmail, propertyTitle });

    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: "Message is required" });
    }

    const transporter = createTransporter();

    if (!transporter) {
      console.error("❌ SMTP_NOT_CONFIGURED");
      return res.status(500).json({
        message: "SMTP is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in backend/.env",
      });
    }

    const fromAddress = process.env.EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER;
    const safeMessage = String(message).trim();
    const subject = `Property inquiry${propertyTitle ? `: ${propertyTitle}` : ""}`;

    let resolvedOwnerEmail = String(ownerEmail || "").trim();
    let resolvedOwnerName = String(ownerName || "").trim();
    let resolvedPropertyTitle = String(propertyTitle || "").trim();
    let resolvedPropertyLocation = String(propertyLocation || "").trim();

    if (propertyId) {
      const propertyResult = await pool.query(
        `SELECT
           p.title,
           p.city,
           p.locality,
           u.full_name AS owner_name,
           u.email AS owner_email
         FROM properties p
         LEFT JOIN users u ON u.user_id = p.user_id
         WHERE p.property_id = $1`,
        [Number(propertyId)]
      );

      const propertyRow = propertyResult.rows[0];

      if (propertyRow) {
        resolvedOwnerEmail = String(propertyRow.owner_email || resolvedOwnerEmail).trim();
        resolvedOwnerName = String(propertyRow.owner_name || resolvedOwnerName).trim();
        resolvedPropertyTitle = String(propertyRow.title || resolvedPropertyTitle).trim();
        resolvedPropertyLocation = String(propertyRow.locality || propertyRow.city || resolvedPropertyLocation).trim();
      }
    }

    if (!resolvedOwnerEmail) {
      return res.status(400).json({ message: "Owner email is missing for this property" });
    }

    if (!isValidEmail(resolvedOwnerEmail)) {
      return res.status(400).json({
        message: `Owner email is invalid: ${resolvedOwnerEmail}. Please update the owner's email in the database.`,
      });
    }

    const textBody = [
      `Hello ${resolvedOwnerName || "property owner"},`,
      "",
      `You have received a new inquiry${resolvedPropertyTitle ? ` about ${resolvedPropertyTitle}` : ""}.`,
      resolvedPropertyLocation ? `Location: ${resolvedPropertyLocation}` : null,
      senderName ? `Sender name: ${senderName}` : null,
      senderEmail ? `Sender email: ${senderEmail}` : null,
      senderPhone ? `Sender phone: ${senderPhone}` : null,
      "",
      "Message:",
      safeMessage,
      "",
      "Reply directly to this email to continue the conversation.",
    ]
      .filter(Boolean)
      .join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <p>Hello ${escapeHtml(resolvedOwnerName || "property owner")},</p>
        <p>You have received a new inquiry${resolvedPropertyTitle ? ` about <strong>${escapeHtml(resolvedPropertyTitle)}</strong>` : ""}.</p>
        ${resolvedPropertyLocation ? `<p><strong>Location:</strong> ${escapeHtml(resolvedPropertyLocation)}</p>` : ""}
        ${senderName ? `<p><strong>Sender name:</strong> ${escapeHtml(senderName)}</p>` : ""}
        ${senderEmail ? `<p><strong>Sender email:</strong> ${escapeHtml(senderEmail)}</p>` : ""}
        ${senderPhone ? `<p><strong>Sender phone:</strong> ${escapeHtml(senderPhone)}</p>` : ""}
        <div style="margin: 20px 0; padding: 16px; background: #f8fafc; border-radius: 12px;">
          <p style="margin: 0 0 8px; font-weight: 700;">Message</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(safeMessage)}</p>
        </div>
        <p>Reply directly to this email to continue the conversation.</p>
      </div>
    `;

    console.log("📤 SENDING EMAIL FROM:", fromAddress, "TO:", resolvedOwnerEmail);

    const info = await transporter.sendMail({
      from: fromAddress,
      to: resolvedOwnerEmail,
      replyTo: senderEmail ? String(senderEmail).trim() : undefined,
      subject,
      text: textBody,
      html: htmlBody,
    });

    console.log("✅ EMAIL SENT SUCCESSFULLY:", { messageId: info.messageId, response: info.response });
    return res.json({ message: "Email sent to property owner", messageId: info.messageId });
  } catch (err) {
    console.error("❌ OWNER_EMAIL_ERROR:", err.message, err.code);
    return res.status(500).json({ message: `Failed to send email: ${err.message}` });
  }
});

module.exports = router;