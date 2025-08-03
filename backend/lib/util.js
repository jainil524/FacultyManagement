import crypto from "crypto";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";

// Generate a random registration token
export function generateToken() {
  return crypto.randomBytes(20).toString("hex");
}

// Send token email to faculty
export async function sendTokenEmail(email, token) {
  const { EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS || !EMAIL_FROM) {
    console.error("❌ Missing email environment variables");
    throw new Error("Email configuration is incomplete");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: EMAIL_FROM,
    to: email,
    subject: "🎓 Your Faculty Registration Token",
    text: `Your registration token is: ${token}\n\nPlease use this token within 24 hours. Do not share it with anyone.`,
    html: `
      <div style="font-family: sans-serif; font-size: 16px;">
        <p>Hello,</p>
        <p>Your registration token is:</p>
        <p style="font-size: 20px; font-weight: bold; color: #007BFF;">${token}</p>
        <p>Please use this token to complete your registration within <strong>24 hours</strong>.</p>
        <p style="color: red;">⚠️ Do not share this token with anyone.</p>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.messageId);
  } catch (error) {
    console.error("❌ Failed to send email:", error.message || error);
    throw new Error("Failed to send email");
  }
}

// Hash password securely
export async function hashPassword(password){
  return bcrypt.hash(password, 10);
}

// Compare raw password with hashed
export async function comparePasswords(
  password,
  hashedPassword
) {
  return bcrypt.compare(password, hashedPassword);
}
