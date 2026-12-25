import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const DEFAULT_GMAIL = 'vajjhasaikrishna@gmail.com';
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipRateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const firstIp = forwarded.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (ipRateLimitMap.size > 500) {
    for (const [key, entry] of ipRateLimitMap.entries()) {
      if (entry.resetAt <= now) {
        ipRateLimitMap.delete(key);
      }
    }
  }

  const existing = ipRateLimitMap.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipRateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, retryAfterSeconds: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { limited: true, retryAfterSeconds };
  }

  existing.count += 1;
  return { limited: false, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const { limited, retryAfterSeconds } = isRateLimited(clientIp);
    if (limited) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before trying again.' },
        {
          status: 429,
          headers: { 'Retry-After': String(retryAfterSeconds) },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Name and message are required.' }, { status: 400 });
    }

    const payload = body as { name?: unknown; email?: unknown; message?: unknown; website?: unknown };

    // Honeypot field: silently succeed without sending email when filled by bots
    if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: 'Message sent successfully!' });
    }

    const rawName = payload.name;
    const rawEmail = payload.email;
    const rawMessage = payload.message;

    if (typeof rawName !== 'string' || typeof rawEmail !== 'string' || typeof rawMessage !== 'string') {
      return NextResponse.json({ error: 'Name, email, and message must be valid text.' }, { status: 400 });
    }

    const safeName = rawName.replace(/[\x00-\x1F\x7F]+/g, ' ').trim();
    const safeEmail = rawEmail.replace(/[\x00-\x1F\x7F]+/g, '').trim();
    const safeMessage = rawMessage.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();

    if (safeName.length < 2 || safeName.length > 100) {
      return NextResponse.json({ error: 'Please enter a valid name (2–100 characters).' }, { status: 400 });
    }

    if (safeEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (safeMessage.length < 3 || safeMessage.length > 3000) {
      return NextResponse.json({ error: 'Please enter a message (3–3000 characters).' }, { status: 400 });
    }

    const gmailUser = (process.env.GMAIL_USER || DEFAULT_GMAIL).trim();
    const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const toEmail = (process.env.CONTACT_TO_EMAIL || gmailUser).trim();

    if (!gmailUser.toLowerCase().endsWith('@gmail.com') || !toEmail.toLowerCase().endsWith('@gmail.com')) {
      return NextResponse.json(
        { error: 'Contact email delivery is currently unavailable.' },
        { status: 503 }
      );
    }

    if (!gmailPass) {
      return NextResponse.json(
        { error: 'Contact email delivery is currently unavailable. Please reach out via email or LinkedIn directly.' },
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
      replyTo: safeEmail,
      subject: `Portfolio Message from ${safeName}`,
      text: [
        `New message from your Portfolio Website:`,
        ``,
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        ``,
        `Message:`,
        safeMessage,
      ].join('\n'),
    });

    return NextResponse.json({ ok: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending Gmail contact message:', error);
    return NextResponse.json(
      { error: 'Unable to send your message right now. Please try again later or email directly.' },
      { status: 500 }
    );
  }
}
