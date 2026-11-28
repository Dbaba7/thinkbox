import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getClientIp, rateLimit } from '@/utils/rateLimit';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string);

export async function POST(request: NextRequest) {
  const limit = rateLimit(`feedback:${getClientIp(request)}`, 5, 60 * 60 * 1000);
  if (!limit.success) {
    return NextResponse.json({ message: 'Thanks! You have sent a lot of feedback already. Please try again later.' }, { status: 429 });
  }

  try {
    const { feedback, email } = (await request.json()) as { feedback?: unknown; email?: unknown };
    if (typeof feedback !== 'string' || feedback.trim().length < 5 || feedback.length > 4000) {
      return NextResponse.json({ message: 'Please write at least a few words of feedback.' }, { status: 400 });
    }
    const cleanEmail = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? email.trim() : '';

    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    if (apiKey && adminEmail) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: process.env.EMAIL_FROM || 'ThinkBox <onboarding@resend.dev>',
        to: adminEmail,
        subject: 'New ThinkBox feedback',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px;">
            <h2 style="color: #58CC02; font-size: 22px;">New feedback</h2>
            <p style="font-size: 15px; color: #333; white-space: pre-wrap;">${escapeHtml(feedback.trim())}</p>
            ${cleanEmail ? `<p style="font-size: 13px; color: #888;"><strong>From:</strong> ${escapeHtml(cleanEmail)}</p>` : ''}
          </div>
        `,
      });
    } else {
      console.info('[feedback] received (email delivery not configured)');
    }
    return NextResponse.json({ message: 'Feedback submitted.' }, { status: 200 });
  } catch (error) {
    console.error('[feedback] failed', error);
    return NextResponse.json({ message: 'Failed to submit feedback.' }, { status: 500 });
  }
}
