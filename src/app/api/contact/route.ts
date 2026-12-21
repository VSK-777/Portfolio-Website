import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const DEFAULT_GMAIL = 'vajjhasaikrishna@gmail.com';

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Name and message are required.' }, { status: 400 });
    }

    const rawName = (body as { name?: unknown }).name;
    const rawMessage = (body as { message?: unknown }).message;

    if (typeof rawName !== 'string' || typeof rawMessage !== 'string') {
      return NextResponse.json({ error: 'Name and message must be valid text.' }, { status: 400 });
    }

    const safeName = rawName.replace(/[\r\n]+/g, ' ').trim();
    const safeMessage = rawMessage.trim();

    if (safeName.length < 2 || safeName.length > 100) {
      return NextResponse.json({ error: 'Please enter a valid name (2–100 characters).' }, { status: 400 });
    }

    if (safeMessage.length < 3 || safeMessage.length > 3000) {
      return NextResponse.json({ error: 'Please enter a message (3–3000 characters).' }, { status: 400 });
    }

    const gmailUser = (process.env.GMAIL_USER || DEFAULT_GMAIL).trim();
    const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const toEmail = (process.env.CONTACT_TO_EMAIL || gmailUser).trim();

    if (!gmailUser.toLowerCase().endsWith('@gmail.com') || !toEmail.toLowerCase().endsWith('@gmail.com')) {
      return NextResponse.json(
        { error: 'Only Gmail addresses are supported for direct mail delivery.' },
        { status: 400 }
      );
    }

    if (!gmailPass) {
      return NextResponse.json(
        { error: 'Gmail delivery is not configured yet. Please add GMAIL_APP_PASSWORD in .env.local.' },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
      subject: `Portfolio Message from ${safeName}`,
      text: [
        `New message from your Portfolio Website:`,
        ``,
        `Name: ${safeName}`,
        ``,
        `Message:`,
        safeMessage,
      ].join('\n'),
    });

    return NextResponse.json({ ok: true, message: 'Message sent directly to Gmail.' });
  } catch (error) {
    console.error('Error sending Gmail contact message:', error);
    return NextResponse.json(
      { error: 'Unable to send email via Gmail. Please check your Gmail App Password configuration.' },
      { status: 500 }
    );
  }
}
