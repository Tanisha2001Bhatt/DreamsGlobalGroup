import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();
    const { name, company, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resendKey = Deno.env.get("RESEND_API_KEY");

    if (resendKey) {
      const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #0F172A;">
  <div style="background: #243B93; padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
    <h1 style="color: white; margin: 0; font-size: 22px;">New Contact Form Submission</h1>
    <p style="color: rgba(255,255,255,0.7); margin: 6px 0 0; font-size: 13px;">Dreams Global Group Website</p>
  </div>
  <div style="background: #F8FAFC; border: 1px solid #e2e8f0; border-top: none; padding: 28px; border-radius: 0 0 12px 12px;">
    <table style="width: 100%; border-collapse: collapse;">
      <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748B; font-size: 13px; width: 140px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Full Name</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #0F172A;">${name}</td></tr>
      <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748B; font-size: 13px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Company</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #0F172A;">${company || "—"}</td></tr>
      <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748B; font-size: 13px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Email</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #0F172A;"><a href="mailto:${email}" style="color: #243B93;">${email}</a></td></tr>
      <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748B; font-size: 13px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Phone</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #0F172A;">${phone || "—"}</td></tr>
      <tr><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; color: #64748B; font-size: 13px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Service</td><td style="padding: 10px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; color: #0F172A;">${service || "—"}</td></tr>
      <tr><td style="padding: 10px 0; color: #64748B; font-size: 13px; vertical-align: top; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Message</td><td style="padding: 10px 0; font-size: 14px; color: #0F172A; white-space: pre-line;">${message}</td></tr>
    </table>
    <div style="margin-top: 24px; padding: 14px; background: #243B93; border-radius: 8px; text-align: center;">
      <a href="mailto:${email}" style="color: white; font-size: 14px; font-weight: 600; text-decoration: none;">Reply to ${name} &rarr;</a>
    </div>
  </div>
  <p style="text-align: center; color: #94a3b8; font-size: 11px; margin-top: 16px;">Dreams Global Group · Bur Dubai, UAE · dreamsglobalgroup.com</p>
</body>
</html>`;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Dreams Global Group <contact@dreamsglobalhr.com>",
          to: ["indira@dreamsglobalhr.com", "info@dreamsglobalhr.com"],
          reply_to: email,
          subject: `New Inquiry: ${service || "General"} — ${name}`,
          html,
        }),
      });

      if (!resendRes.ok) {
        const err = await resendRes.text();
        console.error("Resend error:", err);
      }
    } else {
      console.warn("RESEND_API_KEY not configured — email not sent.");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Unhandled error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
