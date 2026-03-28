const nodemailer = require('nodemailer');
const { v4: uuidv4 } = require('uuid');

const createTransport = () => {
  if (process.env.NODE_ENV === 'development') {
    // Ethereal email for testing — logs to console
    return nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: process.env.SMTP_USER || 'test@ethereal.email',
        pass: process.env.SMTP_PASS || 'testpass',
      },
    });
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const submitContact = async (req, res) => {
  const { name, email, company, subject, message } = req.body;
  const ticketId = uuidv4().slice(0, 8).toUpperCase();
  const timestamp = new Date().toISOString();

  try {
    const transporter = createTransport();

    // Email to internal team
    const internalMail = {
      from: `"Diamond Aircraft Web" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      subject: `[#${ticketId}] ${subject} — ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #0A2342;">New Contact Request — Diamond Aircraft</h2>
          <table style="width:100%; border-collapse: collapse;">
            <tr><td style="padding:8px; font-weight:bold; color:#555;">Ticket</td><td style="padding:8px;">#${ticketId}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px; font-weight:bold; color:#555;">Name</td><td style="padding:8px;">${name}</td></tr>
            <tr><td style="padding:8px; font-weight:bold; color:#555;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px; font-weight:bold; color:#555;">Company</td><td style="padding:8px;">${company || 'N/A'}</td></tr>
            <tr><td style="padding:8px; font-weight:bold; color:#555;">Subject</td><td style="padding:8px;">${subject}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px; font-weight:bold; color:#555;">Date</td><td style="padding:8px;">${timestamp}</td></tr>
          </table>
          <h3 style="color:#0A2342; margin-top:20px;">Message</h3>
          <p style="background:#f4f4f4; padding:16px; border-radius:4px; line-height:1.6;">${message.replace(/\n/g, '<br>')}</p>
        </div>
      `,
    };

    // Confirmation email to client
    const clientMail = {
      from: `"Diamond Aircraft Parts" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `We received your inquiry [#${ticketId}] — Diamond Aircraft`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h2 style="color: #0A2342;">Thank you, ${name}!</h2>
          <p>We have received your inquiry and a member of our team will get back to you within <strong>24–48 business hours</strong>.</p>
          <p><strong>Your ticket number:</strong> #${ticketId}</p>
          <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
          <p style="color:#888; font-size:13px;">Diamond Aircraft Parts | info@diamondaircraft.us | +1 (800) 000-0000</p>
          <p style="color:#888; font-size:11px;">This is an automated confirmation. Please do not reply to this email.</p>
        </div>
      `,
    };

    await transporter.sendMail(internalMail);
    await transporter.sendMail(clientMail);

    console.log(`[Contact] Ticket #${ticketId} submitted by ${email}`);

    return res.status(200).json({
      success: true,
      ticketId,
      message: 'Your inquiry has been submitted. We will contact you shortly.',
    });

  } catch (err) {
    console.error('[Contact] Email error:', err.message);

    // Still log the inquiry even if email fails
    console.log(`[Contact][FALLBACK] Ticket #${ticketId}:`, { name, email, subject, company });

    return res.status(500).json({
      error: 'Failed to send message. Please try again or contact us directly.',
    });
  }
};

module.exports = { submitContact };
