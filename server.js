import express from 'express';
import nodemailer from 'nodemailer'; // <--- THIS LINE WAS MISSING
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: true, 
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post('/api/send-mail', async (req, res) => {
  const { name, email, type, message } = req.body;
  try {
    await transporter.sendMail({
      from: `"${name}" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: `New Inquiry: ${type}`,
      html: `<h3>New Portfolio Message</h3>
             <p><strong>From:</strong> ${name} (${email})</p>
             <p><strong>Message:</strong> ${message}</p>`,
    });
    res.status(200).send("Success");
  } catch (error) {
    console.error("SMTP Error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log('Email Server Running on Port 5000'));