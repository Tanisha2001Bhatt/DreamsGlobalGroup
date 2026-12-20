import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import { join } from 'path';
// import nodemailer from 'nodemailer'; // Commented out: replaced by Resend API (kept for reference/fallback)

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB (safe within Netlify ~6 MB function limit)

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx', '.xls', '.xlsx']);

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
]);

// Simple per-instance rate limiter: max 5 requests per 10 minutes per IP
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || 'attachment';
  return base.replace(/[^a-zA-Z0-9._-]/g, '_');
}

function getExtension(filename: string): string {
  const idx = filename.lastIndexOf('.');
  return idx >= 0 ? filename.slice(idx).toLowerCase() : '';
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  if (email.includes('..')) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.startsWith('.') || local.endsWith('.')) return false;
  return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email);
}

function isValidName(name: string): boolean {
  if (name.length < 2 || name.length > 100) return false;
  return /[A-Za-z\u00C0-\u024F\u0600-\u06FF]{2,}/.test(name);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function hasValidDetails(details: string): boolean {
  if (details.length < 10 || details.length > 2000) return false;
  const compact = details.replace(/\s+/g, '');
  return new Set(compact).size >= 3;
}

function matchesMagicBytes(ext: string, buf: Buffer): boolean {
  if (buf.length < 4) return false;
  if (ext === '.pdf') {
    return buf.subarray(0, 5).toString('ascii') === '%PDF-';
  }
  if (ext === '.docx' || ext === '.xlsx') {
    // ZIP header: PK\x03\x04
    return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
  }
  if (ext === '.doc' || ext === '.xls') {
    // OLE2 Compound Document header: D0 CF 11 E0
    return buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0;
  }
  return false;
}

/*
// --- Legacy Gmail SMTP Transport (commented out in favour of Resend) ---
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
*/

function getResendConfig() {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) return null;

  return {
    apiKey,
    fromEmail:
      (process.env.RESEND_FROM_EMAIL || '').trim() ||
      'Dreams Global Group <onboarding@resend.dev>',
    toEmail:
      (process.env.RESEND_TO_EMAIL || '').trim() || 'connect@dreamsglobalhr.com',
  };
}

async function sendViaResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
    attachments?: Array<{
      filename: string;
      content: string;
      content_id?: string;
      content_type?: string;
    }>;
  }
) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Resend API (${res.status}): ${errBody}`);
  }

  return res.json();
}

export async function GET() {
  const cfg = getResendConfig();
  if (!cfg) {
    return NextResponse.json({
      ok: false,
      error: 'RESEND_API_KEY missing from environment variables',
    });
  }

  try {
    const res = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${cfg.apiKey}` },
    });
    if (!res.ok) {
      const msg = await res.text();
      return NextResponse.json({ ok: false, error: `Resend API (${res.status}): ${msg}` });
    }
    return NextResponse.json({
      ok: true,
      message: `Resend API connected (from: ${cfg.fromEmail}, to: ${cfg.toEmail})`,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ ok: false, error: msg });
  }
}

export async function POST(req: NextRequest) {
  try {
    const clientIp =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: 'Too many enquiries submitted. Please wait a few minutes and try again.' },
        { status: 429 }
      );
    }

    const contentType = req.headers.get('content-type') || '';
    const fields: Record<string, string> = {};
    let uploadedFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      formData.forEach((value, key) => {
        if (typeof value === 'string') {
          fields[key] = value;
        } else if (key === 'attachment' && value instanceof File && value.name) {
          uploadedFile = value;
        }
      });
    } else {
      const body = await req.json();
      for (const [key, value] of Object.entries(body || {})) {
        if (typeof value === 'string') {
          fields[key] = value;
        }
      }
    }

    // Honeypot check (silent drop for bots)
    if ((fields.companyWebsite || '').trim()) {
      return NextResponse.json({ success: true });
    }

    const fullName = (fields.fullName || fields.contactPerson || '').trim();
    const companyName = (fields.companyName || '').trim();
    const designation = (fields.designation || '').trim();
    const businessEmail = (fields.businessEmail || fields.workEmail || '').trim();
    const phoneWhatsApp = (fields.phoneWhatsApp || fields.phoneNumber || '').trim();
    const projectLocation = (fields.projectLocation || fields.workLocation || '').trim();
    const industry = (fields.industry || '').trim();
    const serviceRequired = (fields.serviceRequired || '').trim();
    const vacancies = (fields.vacancies || '').trim();
    const employmentPackage = (fields.employmentPackage || '').trim();
    const targetJoiningDate = (fields.targetJoiningDate || fields.preferredTimeline || '').trim();
    const preferredSourcingCountry = (fields.preferredSourcingCountry || '').trim();
    const requirementDetails = (fields.requirementDetails || '').trim();
    const sourcePage = (fields.sourcePage || 'Dreams Global Group').trim().slice(0, 80);

    if (!isValidName(fullName)) {
      return NextResponse.json(
        { error: 'Please enter a valid contact person name (2–100 characters, letters required).' },
        { status: 400 }
      );
    }

    if (!isValidEmail(businessEmail)) {
      return NextResponse.json(
        { error: 'Please provide a valid work email address.' },
        { status: 400 }
      );
    }

    if (!isValidPhone(phoneWhatsApp)) {
      return NextResponse.json(
        { error: 'Please provide a valid phone number (7–15 digits).' },
        { status: 400 }
      );
    }

    if (companyName && (companyName.length < 2 || companyName.length > 120)) {
      return NextResponse.json(
        { error: 'Company name must be between 2 and 120 characters.' },
        { status: 400 }
      );
    }

    if (vacancies) {
      if (vacancies.length > 60) {
        return NextResponse.json(
          { error: 'Number of vacancies must be 60 characters or fewer.' },
          { status: 400 }
        );
      }
      if (/^-?\d+$/.test(vacancies) && Number(vacancies) <= 0) {
        return NextResponse.json(
          { error: 'Number of vacancies must be at least 1.' },
          { status: 400 }
        );
      }
    }

    if (
      projectLocation.length > 120 ||
      employmentPackage.length > 120 ||
      targetJoiningDate.length > 80
    ) {
      return NextResponse.json(
        { error: 'One or more fields exceed the maximum allowed character length.' },
        { status: 400 }
      );
    }

    if (!hasValidDetails(requirementDetails)) {
      return NextResponse.json(
        { error: 'Please provide meaningful additional details (10–2000 characters).' },
        { status: 400 }
      );
    }

    const attachments: Array<{ filename: string; content: Buffer; contentType?: string }> = [];
    let attachmentLabel = 'None attached';

    if (uploadedFile) {
      const file = uploadedFile as File;
      const ext = getExtension(file.name);

      if (!ALLOWED_EXTENSIONS.has(ext)) {
        return NextResponse.json(
          { error: 'Invalid file extension. Please upload a PDF, DOC, DOCX, XLS, or XLSX file.' },
          { status: 400 }
        );
      }

      if (file.type && !ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: 'Invalid file type. Only PDF, Word (.doc/.docx), and Excel (.xls/.xlsx) files are allowed.' },
          { status: 400 }
        );
      }

      if (file.size <= 0) {
        return NextResponse.json(
          { error: 'The attached file is empty. Please choose a valid document.' },
          { status: 400 }
        );
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: 'File size exceeds the 5 MB limit. Please upload a smaller file.' },
          { status: 400 }
        );
      }

      const safeName = sanitizeFilename(file.name);
      const buffer = Buffer.from(await file.arrayBuffer());

      if (!matchesMagicBytes(ext, buffer)) {
        return NextResponse.json(
          { error: 'The attached file content does not match its file extension.' },
          { status: 400 }
        );
      }

      attachments.push({
        filename: safeName,
        content: buffer,
        contentType: file.type || undefined,
      });
      attachmentLabel = `${safeName} (${(file.size / 1024).toFixed(1)} KB)`;
    }

    /*
    // --- Legacy Gmail SMTP check (commented out) ---
    const t = makeTransporter();
    if (!t) {
      return NextResponse.json(
        { error: 'Email service not configured - add GMAIL_USER and GMAIL_APP_PASSWORD to .env' },
        { status: 503 }
      );
    }
    */

    const resendCfg = getResendConfig();
    if (!resendCfg) {
      return NextResponse.json(
        { error: 'Email service not configured - add RESEND_API_KEY to environment variables' },
        { status: 503 }
      );
    }

    const row = (label: string, val: string, highlight = false) =>
      `<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;color:#64748B;font-size:11px;width:170px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">${escapeHtml(label)}</td><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:14px;${highlight ? 'color:#243B93;font-weight:600;' : ''}">${val}</td></tr>`;

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;max-width:650px;margin:0 auto;padding:20px;color:#0F172A;">
  <div style="background:#243B93;padding:24px;border-radius:12px 12px 0 0;text-align:center;">
    <h1 style="color:white;margin:0;font-size:22px;">New Employer Enquiry</h1>
    <p style="color:rgba(255,255,255,0.85);margin:6px 0 0;font-size:13px;">${escapeHtml(sourcePage)} &middot; Website Enquiry</p>
  </div>
  <div style="background:#F8FAFC;border:1px solid #e2e8f0;border-top:none;padding:28px;border-radius:0 0 12px 12px;">
    <table style="width:100%;border-collapse:collapse;">
      ${row('Contact Person', escapeHtml(fullName), true)}
      ${row('Company Name', escapeHtml(companyName || '-'))}
      ${row('Designation', escapeHtml(designation || '-'))}
      ${row('Work Email', `<a href="mailto:${escapeHtml(businessEmail)}" style="color:#243B93;font-weight:600;">${escapeHtml(businessEmail)}</a>`)}
      ${row('Phone & WhatsApp', escapeHtml(phoneWhatsApp || '-'))}
      ${row('Work Location', escapeHtml(projectLocation || '-'))}
      ${row('Industry', escapeHtml(industry || '-'))}
      ${row('Role / Service Required', escapeHtml(serviceRequired || '-'), true)}
      ${row('Number of Vacancies', escapeHtml(vacancies || '-'))}
      ${row('Employment Package', escapeHtml(employmentPackage || '-'))}
      ${row('Preferred Timeline', escapeHtml(targetJoiningDate || '-'))}
      ${row('Preferred Source Market', escapeHtml(preferredSourcingCountry || '-'))}
      ${row('Attached Document', escapeHtml(attachmentLabel))}
      <tr><td style="padding:10px 0;color:#64748B;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;vertical-align:top;">Additional Details</td><td style="padding:10px 0;font-size:14px;white-space:pre-line;">${escapeHtml(requirementDetails)}</td></tr>
    </table>
    <div style="margin-top:24px;text-align:center;">
      <a href="mailto:${escapeHtml(businessEmail)}" style="display:inline-block;background:#243B93;color:white;padding:12px 28px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;">Reply to ${escapeHtml(fullName)} &rarr;</a>
    </div>
  </div>
  <p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:16px;">Dreams Global Group &middot; United Arab Emirates &middot; dreamsglobalgroup.com</p>
</body>
</html>`;

    /*
    // --- Legacy Gmail SMTP notification send (commented out) ---
    try {
      await t.transporter.sendMail({
        from: `"${sourcePage}" <${t.gmailUser}>`,
        to: ['connect@dreamsglobalhr.com'],
        replyTo: businessEmail,
        subject: `New Employer Enquiry: ${companyName || fullName} - ${serviceRequired || 'General'}`,
        html,
        attachments,
      });
    } catch (smtpErr: unknown) {
      const msg = smtpErr instanceof Error ? smtpErr.message : String(smtpErr);
      console.error('SMTP send error:', msg);
      return NextResponse.json({ error: `Email delivery failed: ${msg}` }, { status: 502 });
    }
    */

    try {
      const fromAddress = resendCfg.fromEmail.includes('<')
        ? resendCfg.fromEmail.replace(/^[^<]+</, `"${sourcePage}" <`)
        : `"${sourcePage}" <${resendCfg.fromEmail}>`;

      await sendViaResend(resendCfg.apiKey, {
        from: fromAddress,
        to: [resendCfg.toEmail],
        reply_to: businessEmail,
        subject: `New Employer Enquiry: ${companyName || fullName} - ${serviceRequired || 'General'}`,
        html,
        ...(attachments.length > 0
          ? {
              attachments: attachments.map((a) => ({
                filename: a.filename,
                content: a.content.toString('base64'),
              })),
            }
          : {}),
      });
    } catch (resendErr: unknown) {
      const msg = resendErr instanceof Error ? resendErr.message : String(resendErr);
      console.error('Resend send error:', msg);
      return NextResponse.json({ error: `Email delivery failed: ${msg}` }, { status: 502 });
    }

    // Best-effort auto-reply confirmation to the employer
    try {
      let logoBase64: string | null = null;
      try {
        const logoPath = join(
          process.cwd(),
          'public',
          'WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg'
        );
        const logoBuf = await readFile(logoPath);
        logoBase64 = logoBuf.toString('base64');
      } catch {
        logoBase64 = null;
      }

      const logoBlock = logoBase64
        ? `<div style="display:inline-block;background:#FFFFFF;padding:8px 14px;border-radius:10px;margin-bottom:14px;"><img src="cid:dg-logo" alt="${escapeHtml(sourcePage)}" style="height:44px;width:auto;display:block;" /></div>`
        : '';

      const autoReplyHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;padding:20px;color:#0F172A;">
  <div style="background:#0B1536;padding:24px;border-radius:12px 12px 0 0;text-align:center;">
    ${logoBlock}
    <h1 style="color:white;margin:0;font-size:20px;">Thank You for Contacting ${escapeHtml(sourcePage)}</h1>
    <p style="color:#38BDF8;margin:6px 0 0;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Follow Your Dreams</p>
  </div>
  <div style="background:#F8FAFC;border:1px solid #e2e8f0;border-top:none;padding:28px;border-radius:0 0 12px 12px;">
    <p style="font-size:14px;line-height:1.6;margin-top:0;">Dear ${escapeHtml(fullName)},</p>
    <p style="font-size:14px;line-height:1.6;color:#334155;">
      Thank you for sharing your workforce requirements with <strong>${escapeHtml(sourcePage)}</strong>. Our recruitment team has received your enquiry and will review it and get in touch shortly.
    </p>
    <div style="background:white;border:1px solid #e2e8f0;border-radius:8px;padding:16px;margin:20px 0;font-size:13px;color:#334155;">
      <div style="margin-bottom:6px;"><strong>Company:</strong> ${escapeHtml(companyName || '-')}</div>
      <div style="margin-bottom:6px;"><strong>Service / Role:</strong> ${escapeHtml(serviceRequired || 'General Enquiry')}</div>
      <div style="margin-bottom:6px;"><strong>Vacancies:</strong> ${escapeHtml(vacancies || '-')}</div>
      <div><strong>Work Location:</strong> ${escapeHtml(projectLocation || 'United Arab Emirates')}</div>
    </div>
    <p style="font-size:13px;line-height:1.6;color:#475569;">
      For urgent enquiries, you can reach us directly:<br/>
      <strong>Recruitment Enquiries / WhatsApp:</strong> +971 52 749 4249<br/>
      <strong>Office:</strong> +971 4 346 4819<br/>
      <strong>Email:</strong> <a href="mailto:connect@dreamsglobalhr.com" style="color:#243B93;">connect@dreamsglobalhr.com</a>
    </p>
  </div>
  <p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:16px;">${escapeHtml(sourcePage)} &middot; United Arab Emirates &middot; dreamsglobalgroup.com</p>
</body>
</html>`;

      /*
      // --- Legacy Gmail SMTP auto-reply (commented out) ---
      await t.transporter.sendMail({
        from: `"${sourcePage}" <${t.gmailUser}>`,
        to: businessEmail,
        replyTo: 'connect@dreamsglobalhr.com',
        subject: `Enquiry Received - ${sourcePage}`,
        html: autoReplyHtml,
      });
      */

      const autoReplyFrom = resendCfg.fromEmail.includes('<')
        ? resendCfg.fromEmail.replace(/^[^<]+</, `"${sourcePage}" <`)
        : `"${sourcePage}" <${resendCfg.fromEmail}>`;

      await sendViaResend(resendCfg.apiKey, {
        from: autoReplyFrom,
        to: [businessEmail],
        reply_to: 'connect@dreamsglobalhr.com',
        subject: `Enquiry Received - ${sourcePage}`,
        html: autoReplyHtml,
        ...(logoBase64
          ? {
              attachments: [
                {
                  filename: 'dreams-global-logo.jpg',
                  content: logoBase64,
                  content_type: 'image/jpeg',
                  content_id: 'dg-logo',
                },
              ],
            }
          : {}),
      });
    } catch (replyErr) {
      console.warn('Employer auto-reply warning:', replyErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return NextResponse.json({ error: 'Unable to process your enquiry. Please try again.' }, { status: 500 });
  }
}
