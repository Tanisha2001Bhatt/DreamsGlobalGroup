import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function makeTransporter() {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s/g, '');

  if (!gmailUser || !gmailPass) return null;

  return {
    gmailUser,
    transporter: nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
    }),
  };
}

export async function GET() {
  const t = makeTransporter();
  if (!t) {
    return NextResponse.json({ ok: false, error: 'GMAIL_USER or GMAIL_APP_PASSWORD missing from .env' });
  }
  try {
    await t.transporter.verify();
    return NextResponse.json({ ok: true, message: `SMTP connected as ${t.gmailUser}` });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      companyName,
      designation,
      businessEmail,
      phoneWhatsApp,
      projectLocation,
      industry,
      serviceRequired,
      vacancies,
      targetJoiningDate,
      preferredSourcingCountry,
      requirementDetails,
      fileName,
    } = body;

    if (!fullName || !businessEmail || !requirementDetails) {
      return NextResponse.json({ error: 'Missing required fields (Full name, Business email, or Requirement details)' }, { status: 400 });
    }

    const t = makeTransporter();
    if (!t) {
      return NextResponse.json(
        { error: 'Email service not configured — add GMAIL_USER and GMAIL_APP_PASSWORD to .env' },
        { status: 503 }
      );
    }

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;max-width:650px;margin:0 auto;padding:20px;color:#0F172A;">
  <div style="background:#243B93;padding:24px;border-radius:12px 12px 0 0;text-align:center;">
    <h1 style="color:white;margin:0;font-size:22px;">New Employer Manpower Requisition</h1>
    <p style="color:rgba(255,255,255,0.8);margin:6px 0 0;font-size:13px;">Dreams Global Group Website Requisition</p>
  </div>
  <div style="background:#F8FAFC;border:1px solid #e2e8f0;border-top:none;padding:28px;border-radius:0 0 12px 12px;">
    <table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;width:160px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Full Name</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;font-weight:600;">${fullName}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Company Name</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${companyName || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Designation</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${designation || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Business Email</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;"><a href="mailto:${businessEmail}" style="color:#243B93;font-weight:600;">${businessEmail}</a></td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Phone & WhatsApp</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${phoneWhatsApp || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Project Location</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${projectLocation || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Industry</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${industry || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Service Required</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;color:#243B93;font-weight:600;">${serviceRequired || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Vacancies / Roles</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${vacancies || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Target Joining Date</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${targetJoiningDate || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Preferred Source Country</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${preferredSourcingCountry || '—'}</td></tr>
      <tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Attached Document</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;">${fileName || 'None attached'}</td></tr>
      <tr><td style="padding:10px 0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;vertical-align:top;">Requirement Details</td><td style="padding:10px 0;font-size:14px;white-space:pre-line;">${requirementDetails}</td></tr>
    </table>
    <div style="margin-top:24px;text-align:center;">
      <a href="mailto:${businessEmail}" style="display:inline-block;background:#243B93;color:white;padding:12px 28px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Reply to ${fullName} &rarr;</a>
    </div>
  </div>
  <p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:16px;">Dreams Global Group &middot; Bur Dubai, UAE &middot; dreamsglobalgroup.com</p>
</body>
</html>`;

    try {
      await t.transporter.sendMail({
        from: `"Dreams Global Group" <${t.gmailUser}>`,
        to: ['indira@dreamsglobalhr.com', 'info@dreamsglobalhr.com'],
        replyTo: businessEmail,
        subject: `New Manpower Requisition: ${companyName || fullName} — ${serviceRequired || 'General'}`,
        html,
      });
    } catch (smtpErr: unknown) {
      const msg = smtpErr instanceof Error ? smtpErr.message : String(smtpErr);
      console.error('SMTP send error:', msg);
      return NextResponse.json({ error: `Email delivery failed: ${msg}` }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
