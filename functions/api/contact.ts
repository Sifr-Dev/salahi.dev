import type { PagesFunction, Response as CfResponse } from '@cloudflare/workers-types';

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT = 'mohamed@salahi.dev';

function jsonResponse(body: Record<string, unknown>, status = 200): CfResponse {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  }) as unknown as CfResponse;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot trap: silently accept bot submissions without invoking Resend.
  const honeypot = typeof payload.company === 'string' ? payload.company.trim() : '';
  if (honeypot.length > 0) {
    return jsonResponse({ ok: true, accepted: true }, 200);
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const rawSubject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Name must be between 2 and 120 characters.' }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return jsonResponse({ ok: false, error: 'Please provide a valid email address.' }, 400);
  }
  if (message.length < 10 || message.length > 4000) {
    return jsonResponse({ ok: false, error: 'Message must be between 10 and 4000 characters.' }, 400);
  }

  const subject = rawSubject.length > 0 ? rawSubject.slice(0, 160) : `salahi.dev inquiry from ${name}`;

  if (!env.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        error: 'Contact email relay is not configured yet.',
        fallbackMailto: `mailto:${RECIPIENT}`,
      },
      503,
    );
  }

  const fromEmail = env.CONTACT_FROM_EMAIL?.trim() || 'contact@salahi.dev';

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `salahi.dev <${fromEmail}>`,
        to: [RECIPIENT],
        reply_to: email,
        subject: `[salahi.dev] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error: 'Email delivery service returned an error.',
          fallbackMailto: `mailto:${RECIPIENT}`,
        },
        502,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: 'Failed to reach email delivery service.',
        fallbackMailto: `mailto:${RECIPIENT}`,
      },
      502,
    );
  }
};

export const onRequestGet: PagesFunction<Env> = async () =>
  jsonResponse({ ok: false, error: 'Method not allowed. Use POST.' }, 405);
