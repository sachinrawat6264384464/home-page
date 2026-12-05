import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !phone || !email || !message) {
      return Response.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || "465");
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return Response.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date());

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeSubject = escapeHtml(subject || "General Inquiry");
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br />");

    const ownerSubject = `New Contact Inquiry from ${sanitizeHeaderValue(name)}${
      subject ? ` — ${sanitizeHeaderValue(subject)}` : ""
    }`;

    const ownerHtml = `
      <div style="margin:0;padding:32px 16px;background-color:#FFF2E2;font-family:Arial,Helvetica,sans-serif;color:#1F1F1F;">
        <div style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid rgba(13,62,98,0.12);box-shadow:0 8px 24px rgba(13,62,98,0.08);">
          <div style="background-color:#E2762B;padding:22px 28px;color:#FFFFFF;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:0.9;">
              HARISH SANITATION GROUP
            </p>
            <h1 style="margin:6px 0 0;font-size:22px;font-weight:800;letter-spacing:0.4px;text-transform:uppercase;">
              New Contact Form Inquiry
            </h1>
          </div>

          <div style="padding:28px;">
            <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#3B4A58;">
              You have received a new inquiry from your website contact form. Below are the full submission details:
            </p>

            <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;font-weight:700;color:#0D3E62;width:36%;">Full Name</td>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;color:#1F1F1F;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;font-weight:700;color:#0D3E62;">Phone Number</td>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;color:#1F1F1F;">${safePhone}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;font-weight:700;color:#0D3E62;">Email Address</td>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;color:#1F1F1F;">
                  <a href="mailto:${safeEmail}" style="color:#E2762B;text-decoration:none;font-weight:600;">${safeEmail}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;font-weight:700;color:#0D3E62;">Subject</td>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;color:#1F1F1F;">${safeSubject}</td>
              </tr>
              <tr>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;font-weight:700;color:#0D3E62;">Submitted On</td>
                <td style="padding:10px 12px;border-bottom:1px solid #EFE4D6;color:#5A6775;">${escapeHtml(submittedAt)} IST</td>
              </tr>
            </table>

            <div style="margin-top:22px;padding:16px 18px;background-color:#FFFBF7;border-left:4px solid #E2762B;border-radius:8px;">
              <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#0D3E62;">
                Message
              </p>
              <p style="margin:0;font-size:14px;line-height:1.65;color:#1F1F1F;">
                ${safeMessageHtml}
              </p>
            </div>
          </div>

          <div style="padding:16px 28px;background-color:#FFF8EF;border-top:1px solid rgba(13,62,98,0.08);font-size:12px;color:#5A6775;">
            You can reply directly to this email to reach ${safeName} at ${safeEmail}.
          </div>
        </div>
      </div>
    `;

    const ownerText = [
      "NEW CONTACT FORM INQUIRY — HARISH SANITATION GROUP",
      "--------------------------------------------------",
      `Full Name: ${name}`,
      `Phone Number: ${phone}`,
      `Email Address: ${email}`,
      `Subject: ${subject || "General Inquiry"}`,
      `Submitted On: ${submittedAt} IST`,
      "",
      "Message:",
      message,
    ].join("\n");

    const customerHtml = `
      <div style="margin:0;padding:32px 16px;background-color:#FFF2E2;font-family:Arial,Helvetica,sans-serif;color:#1F1F1F;">
        <div style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid rgba(13,62,98,0.12);box-shadow:0 8px 24px rgba(13,62,98,0.08);">
          <div style="background-color:#0D3E62;padding:24px 28px;color:#FFFFFF;border-bottom:4px solid #E2762B;">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#FFE2CA;">
              HARISH SANITATION GROUP
            </p>
            <h1 style="margin:6px 0 0;font-size:22px;font-weight:800;">
              Thank You for Contacting Us
            </h1>
          </div>

          <div style="padding:28px;">
            <p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:#1F1F1F;">
              Dear <strong>${safeName}</strong>,
            </p>
            <p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:#3B4A58;">
              Thank you for reaching out to <strong>Harish Sanitation Group</strong>. Your inquiry has been <strong>successfully submitted</strong>.
            </p>
            <p style="margin:0 0 22px;font-size:15px;line-height:1.65;color:#3B4A58;">
              Our team is reviewing your request and will get in touch with you shortly to assist you with your requirements.
            </p>

            <div style="padding:18px 20px;background-color:#FFFBF7;border:1px solid #F0DFC8;border-radius:12px;">
              <p style="margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#E2762B;">
                Your Submission Summary
              </p>
              <p style="margin:0 0 6px;font-size:13.5px;color:#3B4A58;">
                <strong style="color:#0D3E62;">Subject:</strong> ${safeSubject}
              </p>
              <p style="margin:0 0 6px;font-size:13.5px;color:#3B4A58;">
                <strong style="color:#0D3E62;">Phone:</strong> ${safePhone}
              </p>
              <p style="margin:10px 0 0;font-size:13.5px;line-height:1.6;color:#3B4A58;">
                <strong style="color:#0D3E62;">Message:</strong><br />
                ${safeMessageHtml}
              </p>
            </div>

            <div style="margin-top:24px;padding-top:18px;border-top:1px solid #EFE4D6;font-size:13.5px;line-height:1.7;color:#4A5560;">
              For urgent assistance, feel free to reach us directly:<br />
              <strong style="color:#0D3E62;">Call Us:</strong> +91-97555 55567 &nbsp;|&nbsp;
              <strong style="color:#0D3E62;">Email:</strong> harish_saniations@yahoo.co.in
            </div>

            <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:#1F1F1F;">
              Warm regards,<br />
              <strong style="color:#0D3E62;">Team Harish Sanitation Group</strong>
            </p>
          </div>

          <div style="padding:14px 28px;background-color:#E2762B;color:#FFFFFF;font-size:11px;font-weight:600;letter-spacing:1.2px;text-transform:uppercase;text-align:center;">
            Serving You With Integrity Since &rsquo;89
          </div>
        </div>
      </div>
    `;

    const customerText = [
      `Dear ${name},`,
      "",
      "Thank you for reaching out to Harish Sanitation Group. Your inquiry has been successfully submitted.",
      "Our team is reviewing your request and will contact you shortly.",
      "",
      "Your Submission Summary:",
      `Subject: ${subject || "General Inquiry"}`,
      `Phone: ${phone}`,
      `Message: ${message}`,
      "",
      "For urgent assistance:",
      "Call Us: +91-97555 55567 | Email: harish_saniations@yahoo.co.in",
      "",
      "Warm regards,",
      "Team Harish Sanitation Group",
    ].join("\n");

    await Promise.all([
      transporter.sendMail({
        from: `"Harish Sanitation Group" <${smtpUser}>`,
        to: smtpUser,
        replyTo: `"${sanitizeHeaderValue(name)}" <${email}>`,
        subject: ownerSubject,
        text: ownerText,
        html: ownerHtml,
      }),
      transporter.sendMail({
        from: `"Harish Sanitation Group" <${smtpUser}>`,
        to: email,
        replyTo: smtpUser,
        subject: "Inquiry Submitted Successfully — Harish Sanitation Group",
        text: customerText,
        html: customerHtml,
      }),
    ]);

    return Response.json(
      {
        ok: true,
        message:
          "Your inquiry has been submitted successfully. A confirmation email has been sent to your inbox, and our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form SMTP error:", error);
    return Response.json(
      {
        error:
          "Unable to send your message right now. Please try again or call us at +91-97555 55567.",
      },
      { status: 500 }
    );
  }
}
