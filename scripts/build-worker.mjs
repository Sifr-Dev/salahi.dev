import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_ROOT = path.join(ROOT, '.cloudflare', 'output', 'v1');
const WORKER_DIR = path.join(OUT_ROOT, 'workers', 'default');
const ASSETS_DIR = path.join(WORKER_DIR, 'assets');
const BUNDLE_DIR = path.join(WORKER_DIR, 'bundle');

const WORKER_SOURCE = `const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
const RECIPIENT = 'mohamed@salahi.dev';

const STATIC_REDIRECTS = new Map([
  ['/work', '/systems'],
  ['/lab', '/research'],
  ['/corpus', '/research'],
  ['/writing/sifr-engine-quantization', '/writing/mistral5-cuda'],
]);

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleContact(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method not allowed. Use POST.' }, 405);
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  const honeypot = typeof payload?.company === 'string' ? payload.company.trim() : '';
  if (honeypot.length > 0) {
    return jsonResponse({ ok: true, accepted: true }, 200);
  }

  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const rawSubject = typeof payload?.subject === 'string' ? payload.subject.trim() : '';
  const message = typeof payload?.message === 'string' ? payload.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Name must be between 2 and 120 characters.' }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return jsonResponse({ ok: false, error: 'Please provide a valid email address.' }, 400);
  }
  if (message.length < 10 || message.length > 4000) {
    return jsonResponse({ ok: false, error: 'Message must be between 10 and 4000 characters.' }, 400);
  }

  const subject =
    rawSubject.length > 0 ? rawSubject.slice(0, 160) : \`salahi.dev inquiry from \${name}\`;

  if (!env?.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        error: 'Contact email relay is not configured yet.',
        fallbackMailto: \`mailto:\${RECIPIENT}\`,
      },
      503,
    );
  }

  const fromEmail =
    typeof env.CONTACT_FROM_EMAIL === 'string' && env.CONTACT_FROM_EMAIL.trim().length > 0
      ? env.CONTACT_FROM_EMAIL.trim()
      : 'contact@salahi.dev';

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: \`Bearer \${env.RESEND_API_KEY}\`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: \`salahi.dev <\${fromEmail}>\`,
        to: [RECIPIENT],
        reply_to: email,
        subject: \`[salahi.dev] \${subject}\`,
        text: \`Name: \${name}\\nEmail: \${email}\\n\\n\${message}\`,
      }),
    });

    if (!resendRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error: 'Email delivery service returned an error.',
          fallbackMailto: \`mailto:\${RECIPIENT}\`,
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
        fallbackMailto: \`mailto:\${RECIPIENT}\`,
      },
      502,
    );
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\\/+$/, '') || '/';

    if (pathname === '/api/contact') {
      return handleContact(request, env);
    }

    const staticTarget = STATIC_REDIRECTS.get(pathname);
    if (staticTarget) {
      return Response.redirect(new URL(staticTarget, url.origin).toString(), 301);
    }

    if (pathname.startsWith('/work/')) {
      const slug = pathname.slice('/work/'.length);
      if (slug.length > 0) {
        return Response.redirect(new URL(\`/systems/\${slug}\`, url.origin).toString(), 301);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
`;

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found. Run npm run build first.');
  }

  fs.rmSync(OUT_ROOT, { recursive: true, force: true });
  fs.mkdirSync(BUNDLE_DIR, { recursive: true });
  fs.cpSync(DIST_DIR, ASSETS_DIR, { recursive: true });

  fs.writeFileSync(path.join(BUNDLE_DIR, 'index.js'), WORKER_SOURCE, 'utf8');

  const rootConfig = {
    producer: {
      name: 'salahi-dev-astro-worker',
      version: '1.0.0',
    },
    buildContext: {
      isPreview: false,
      mode: 'production',
    },
  };
  fs.writeFileSync(path.join(OUT_ROOT, 'config.json'), JSON.stringify(rootConfig, null, 2) + '\n');

  const workerConfig = {
    name: 'sifr-site',
    compatibilityDate: '2026-12-28',
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    env: {
      ASSETS: {
        type: 'assets',
      },
    },
    assets: {
      htmlHandling: 'drop-trailing-slash',
      notFoundHandling: '404-page',
      runWorkerFirst: [
        '/api/*',
        '/work',
        '/work/*',
        '/lab',
        '/corpus',
        '/writing/sifr-engine-quantization',
      ],
    },
    manifest: {
      type: 'partial',
      mainModule: 'index.js',
      modules: {},
    },
  };
  fs.writeFileSync(
    path.join(WORKER_DIR, 'worker.config.json'),
    JSON.stringify(workerConfig, null, 2) + '\n',
  );

  console.log(`Built Cloudflare Build Output v1 for worker "sifr-site" at ${OUT_ROOT}`);
}

main();
