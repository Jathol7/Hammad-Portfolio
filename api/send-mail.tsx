// api/send-mail.ts
import nodemailer from 'nodemailer';

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, type, message } = req.body;

  // 1. Create the Transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: true, // true for 465, false for 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    // 2. Email to YOU (The Notification)
    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: `New Inquiry: ${type} from ${name}`,
      text: message,
      html: `<h3>New Portfolio Inquiry</h3>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Type:</strong> ${type}</p>
             <p><strong>Message:</strong> ${message}</p>`,
    });

    // 3. Email to CLIENT (The Confirmation)
    await transporter.sendMail({
      from: `"Hammad Arshad" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thanks for reaching out!",
      html: `<p>Hi ${name},</p>
             <p>I've received your inquiry regarding <strong>${type}</strong>. 
             I will review your message and get back to you shortly.</p>
             <br/>
             <p>Best Regards,<br/>Hammad Arshad</p>`,
    });

    return res.status(200).json({ message: 'Emails sent successfully' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to send email' });
  }
}