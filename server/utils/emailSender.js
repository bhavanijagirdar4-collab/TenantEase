
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const ENV = process.env.NODE_ENV || process.env.ENVIRONMENT;

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to, from, subject, body) => {
  try {
    if (ENV === "production") {
      if (!process.env.RESEND_API) {
        throw new Error("RESEND_API is missing from environment variables");
      }

      const resend = new Resend(process.env.RESEND_API);

      return await resend.emails.send({
        from: `TenantEase <${process.env.RESEND_EMAIL_HOST}>`,
        to: [to],
        replyTo: from,
        subject,
        html: body,
      });
    }

    return await transporter.sendMail({
      from,
      to,
      subject,
      html: body,
      replyTo: from,
    });
  } catch (error) {
    console.log(error);
    throw error;
  }
};
