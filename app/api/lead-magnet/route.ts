import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, firstName } = body;

    if (!email || !firstName) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const pdfUrl =
      process.env.LEAD_MAGNET_PDF_URL ||
      "https://yourdomain.com/guides/passive-investor-playbook.pdf";
    const notificationEmail = process.env.NOTIFICATION_EMAIL || process.env.GMAIL_USER;

    // Send guide to prospect
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Your Free Guide: The Passive Investor's Playbook",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #0F172A; padding: 32px; text-align: center; border-radius: 12px 12px 0 0;">
            <h1 style="color: #D4A853; margin: 0; font-size: 24px;">Apex Capital Group</h1>
          </div>
          <div style="padding: 32px; background: #ffffff; border: 1px solid #e2e8f0;">
            <h2 style="color: #0F172A; margin-top: 0;">Hi ${firstName},</h2>
            <p style="color: #475569; line-height: 1.6;">
              Thank you for your interest in passive apartment investing! Here's your free copy of
              <strong>The Passive Investor's Playbook</strong>.
            </p>
            <div style="text-align: center; margin: 24px 0;">
              <a href="${pdfUrl}" style="background-color: #D4A853; color: #0F172A; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                Download Your Free Guide
              </a>
            </div>
            <p style="color: #475569; line-height: 1.6;">
              Inside, you'll learn:
            </p>
            <ul style="color: #475569; line-height: 1.8;">
              <li>How apartment syndications generate 20%+ returns</li>
              <li>The tax benefits most investors don't know about</li>
              <li>How to evaluate sponsors and deals</li>
              <li>Red flags to watch for</li>
            </ul>
            <p style="color: #475569; line-height: 1.6;">
              Ready to take the next step? <a href="#" style="color: #D4A853;">Schedule a call</a> with our team.
            </p>
          </div>
          <div style="padding: 16px; text-align: center; background: #f8fafc; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0; border-top: 0;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0;">
              Apex Capital Group LLC | Dallas, Texas
            </p>
          </div>
        </div>
      `,
    });

    // Notify syndicator
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: notificationEmail,
      subject: `New Lead Magnet Download: ${firstName} (${email})`,
      html: `
        <h2>New Lead Magnet Download</h2>
        <p><strong>Name:</strong> ${firstName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p>They downloaded "The Passive Investor's Playbook."</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead magnet error:", error);
    return NextResponse.json(
      { error: "Failed to send guide. Please try again later." },
      { status: 500 }
    );
  }
}
