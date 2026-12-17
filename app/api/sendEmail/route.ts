import nodemailer from "nodemailer";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildEmailHtml(data: {
  name: string;
  phone: string;
  email: string;
  service: string;
  travelDate: string;
  travelers: string;
  message: string;
}) {
  const name = escapeHtml(data.name);
  const phone = escapeHtml(data.phone);
  const email = escapeHtml(data.email);
  const service = escapeHtml(data.service || "Not specified");
  const travelDate = escapeHtml(data.travelDate || "Not specified");
  const travelers = escapeHtml(data.travelers || "Not specified");
  const message = escapeHtml(data.message || "No additional message").replace(/\n/g, "<br/>");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Enquiry – The Musafir Trails</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a241e;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f1ea;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 12px 32px rgba(15,28,20,0.08);border:1px solid #e6dfd1;">
          <!-- Header -->
          <tr>
            <td style="background-color:#0f1c14;padding:28px 32px;border-bottom:3px solid #c9a84c;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:2.4px;text-transform:uppercase;color:#c9a84c;font-weight:600;">
                The Musafir Trails
              </p>
              <h1 style="margin:0;font-size:22px;line-height:1.3;color:#ffffff;font-weight:600;">
                New Contact Form Enquiry
              </h1>
            </td>
          </tr>

          <!-- Intro -->
          <tr>
            <td style="padding:26px 32px 12px;">
              <p style="margin:0;font-size:15px;line-height:1.6;color:#3b463f;">
                You have received a new travel enquiry from <strong style="color:#0f1c14;">${name}</strong>. Here are the submitted details:
              </p>
            </td>
          </tr>

          <!-- Details Table -->
          <tr>
            <td style="padding:12px 32px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;background-color:#faf8f3;border:1px solid #e8e1d3;border-radius:8px;">
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;width:36%;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Full Name</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:14px;color:#1a241e;font-weight:500;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Phone</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:14px;color:#1a241e;">
                    <a href="tel:${phone}" style="color:#0f1c14;text-decoration:none;font-weight:500;">${phone}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Email</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:14px;color:#1a241e;">
                    <a href="mailto:${email}" style="color:#0f1c14;text-decoration:underline;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Service</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:14px;color:#1a241e;">${service}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Travel Date</td>
                  <td style="padding:12px 16px;border-bottom:1px solid #e8e1d3;font-size:14px;color:#1a241e;">${travelDate}</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">Travelers</td>
                  <td style="padding:12px 16px;font-size:14px;color:#1a241e;">${travelers}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding:0 32px 28px;">
              <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.8px;text-transform:uppercase;color:#7a6833;font-weight:600;">
                Trip Details / Message
              </p>
              <div style="padding:16px;background-color:#faf8f3;border-left:3px solid #c9a84c;border-radius:4px;font-size:14px;line-height:1.65;color:#2b362f;">
                ${message}
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#0f1c14;padding:18px 32px;text-align:center;">
              <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.7);">
                Sent from <strong style="color:#c9a84c;">themusafirtrails.com</strong> · Reply directly to this email to respond to ${name}.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name = "",
      phone = "",
      email = "",
      service = "",
      travelDate = "",
      travelers = "",
      message = "",
    } = body;

    if (!name.trim() || !phone.trim() || !email.trim()) {
      return Response.json(
        { success: false, error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587", 10),
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD,
      },
    });

    const html = buildEmailHtml({
      name,
      phone,
      email,
      service,
      travelDate,
      travelers,
      message,
    });

    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: process.env.SITE_MAIL_RECEIVER,
      subject: `New Contact Form Submission from ${name}`,
      text: `
Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service || "Not specified"}
Travel Date: ${travelDate || "Not specified"}
Travelers: ${travelers || "Not specified"}
Message: ${message || "No additional message"}
      `.trim(),
      html,
      replyTo: email,
    });

    return Response.json({ success: true, messageId: info.messageId });
  } catch (error) {
    console.error("Error sending email:", error);
    return Response.json(
      { success: false, error: "Failed to send email." },
      { status: 500 }
    );
  }
}
