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

  console.log("🔍 SMTP CONFIG CHECK:", {
    host: host ? "✓ configured" : "✗ missing",
    port,
    secure,
    user: user ? `✓ ${user}` : "✗ missing",
    pass: pass ? "✓ configured" : "✗ missing"
  });

  if (!host || !user || !pass) {
    console.warn("⚠️ SMTP NOT FULLY CONFIGURED - Missing required fields");
    return null;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });
    console.log("✅ TRANSPORTER CREATED SUCCESSFULLY");
    return transporter;
  } catch (err) {
    console.error("❌ FAILED TO CREATE TRANSPORTER:", err.message);
    return null;
  }
};

const isValidEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());

router.post("/contact", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !subject || !message) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Save to database
    const result = await pool.query(
      "INSERT INTO contacts (first_name, last_name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [firstName, lastName, email, phone, subject, message]
    );

    console.log("✅ CONTACT INSERTED:", result.rows);

    // Send email to admin
    const transporter = createTransporter();
    if (transporter) {
      const fromAddress = process.env.EMAIL_FROM || process.env.SMTP_FROM || process.env.SMTP_USER;
      const adminEmail = process.env.SMTP_USER;

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
          <h2 style="color: #10AC84;">New Contact Form Submission</h2>
          <hr style="border: none; border-top: 2px solid #10AC84; margin: 20px 0;">
          
          <h3>Contact Details:</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background-color: #f3f4f6;">
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Name:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(firstName)} ${escapeHtml(lastName)}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
            </tr>
            <tr style="background-color: #f3f4f6;">
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(phone || "Not provided")}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #e5e7eb; font-weight: bold;">Subject:</td>
              <td style="padding: 10px; border: 1px solid #e5e7eb;">${escapeHtml(subject)}</td>
            </tr>
          </table>

          <h3 style="margin-top: 20px;">Message:</h3>
          <div style="background-color: #f9fafb; padding: 16px; border-left: 4px solid #10AC84; border-radius: 4px;">
            <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>

          <hr style="border: none; border-top: 2px solid #e5e7eb; margin: 20px 0;">
          <p style="font-size: 12px; color: #6b7280;">
            This is an automated message from your Real Estate Portal contact form.
          </p>
        </div>
      `;

      const textBody = `
New Contact Form Submission

Contact Details:
Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone || "Not provided"}
Subject: ${subject}

Message:
${message}

---
This is an automated message from your Real Estate Portal contact form.
      `;

      try {
        console.log("📧 ATTEMPTING TO SEND EMAIL...");
        console.log("   From:", fromAddress);
        console.log("   To:", adminEmail);
        console.log("   Subject:", `[Contact Form] ${subject}`);

        const info = await transporter.sendMail({
          from: fromAddress,
          to: adminEmail,
          replyTo: email,
          subject: `[Contact Form] ${subject}`,
          text: textBody,
          html: htmlBody,
        });

        console.log("✅ EMAIL SENT SUCCESSFULLY!");
        console.log("   Message ID:", info.messageId);
        console.log("   Response:", info.response);
      } catch (emailErr) {
        console.error("❌ EMAIL SENDING FAILED!");
        console.error("   Error Code:", emailErr.code);
        console.error("   Error Message:", emailErr.message);
        console.error("   Full Error:", JSON.stringify(emailErr, null, 2));
        // Don't fail the API if email fails - data is already saved
      }
    } else {
      console.warn("⚠️ SMTP NOT CONFIGURED - Email not sent");
    }

    res.json({ 
      message: "Thank you! Your message has been received. We'll get back to you soon.",
      data: result.rows[0]
    });

  } catch (err) {
    console.error("CONTACT ERROR:", err);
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
const ensureAdmin = (req, res, next) => {
  const requesterRole = String(req.user?.role || "user").trim().toLowerCase();
  if (requesterRole !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  return next();
};

router.get("/contact/admin", require("../middleware/authMiddleware"), ensureAdmin, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM contacts ORDER BY id DESC");
    res.json({ contacts: result.rows });
  } catch (err) {
    if (err.code === '42703') { // column "id" does not exist, use fallback
      try {
        const fallbackResult = await pool.query("SELECT * FROM contacts");
        return res.json({ contacts: fallbackResult.rows });
      } catch(fallbackErr) {
        console.error("GET_CONTACTS FALLBACK ERROR:", fallbackErr);
        return res.status(500).json({ message: "Server error" });
      }
    }
    console.error("GET_CONTACTS ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;