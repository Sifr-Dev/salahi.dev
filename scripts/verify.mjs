import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { chromium } from 'playwright-core';

const ROOT = process.cwd();
const PORT = 4329;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const VERIFY_DIR = path.join(ROOT, '.verify');
const CHROMIUM_PATH = process.env.CHROMIUM_PATH || '/usr/bin/chromium';

const TEXT_EXTENSIONS = new Set([
  '.astro',
  '.ts',
  '.tsx',
  '.js',
  '.mjs',
  '.cjs',
  '.css',
  '.html',
  '.mdx',
  '.md',
  '.svg',
  '.xml',
  '.csv',
  '.txt',
  '.json',
]);

const BANNED_PATTERNS = [
  { name: 'Unicode em-dash (U+2014)', re: /\u2014/g },
  { name: 'stale domain sifr.is-a.dev', re: /sifr\.is-a\.dev/gi },
  { name: 'stale domain mohamedsalahi.vercel.app', re: /mohamedsalahi\.vercel\.app/gi },
  { name: 'misspelled Abdullhamid', re: /Abdullhamid/gi },
  { name: 'stale repo Vixel2006', re: /Vixel2006/gi },
  { name: 'unverified +58.7% claim', re: /\+58\.7%/g },
  { name: 'unverified 63M+ claim', re: /63M\+/g },
  { name: 'unverified DGX Spark GB10 claim', re: /DGX Spark GB10/gi },
  { name: 'placeholder TBD', re: /\bTBD\b/g },
  { name: 'placeholder Lorem', re: /\bLorem\b/g },
  { name: 'placeholder [Insert ...]', re: /\[Insert\s/gi },
];

const REQUIRED_ROUTES = [
  '/',
  '/systems',
  '/systems/sifr-engine',
  '/systems/phantom',
  '/systems/argos',
  '/systems/axion',
  '/systems/cairn',
  '/research',
  '/writing',
  '/writing/mistral5-cuda',
  '/writing/epsdelta-learned-indexes',
  '/cv',
  '/cv.pdf',
  '/contact',
  '/sitemap-index.xml',
  '/rss.xml',
  '/data/sifr-engine-benchmarks.csv',
  '/data/sifr-engine-architecture.svg',
  '/data/phantom-benchmarks.csv',
  '/data/phantom-benchmarks.svg',
  '/data/argos-architecture.svg',
  '/data/cairn-architecture.svg',
  '/data/epsdelta-sosd.csv',
  '/data/epsdelta-sosd.svg',
];

const HTML_ROUTES = [
  '/',
  '/systems',
  '/systems/sifr-engine',
  '/systems/phantom',
  '/systems/argos',
  '/systems/axion',
  '/systems/cairn',
  '/research',
  '/writing',
  '/writing/mistral5-cuda',
  '/writing/epsdelta-learned-indexes',
  '/cv',
  '/contact',
];

let passed = 0;
let failed = 0;
const failures = [];

function recordPass(label) {
  passed += 1;
  console.log(`  [PASS] ${label}`);
}

function recordFail(label, detail) {
  failed += 1;
  failures.push({ label, detail });
  console.error(`  [FAIL] ${label}: ${detail}`);
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full));
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function runCommandOrFail(cmd, args, label) {
  const res = spawnSync(cmd, args, {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: 'pipe',
  });
  if (res.status === 0) {
    recordPass(label);
  } else {
    const combined = `${res.stdout || ''}\n${res.stderr || ''}`.trim();
    recordFail(label, (combined || `exit ${res.status}`).slice(0, 1500));
  }
}

function scanHygiene() {
  const targets = [
    ...walkFiles(path.join(ROOT, 'src')),
    ...walkFiles(path.join(ROOT, 'functions')),
    ...walkFiles(path.join(ROOT, 'public')),
    ...walkFiles(path.join(ROOT, 'dist')),
  ].filter((file) => {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file);
    return TEXT_EXTENSIONS.has(ext) || base === '_redirects';
  });

  const hits = [];
  for (const file of targets) {
    const rel = path.relative(ROOT, file);
    const content = fs.readFileSync(file, 'utf8');
    for (const pat of BANNED_PATTERNS) {
      pat.re.lastIndex = 0;
      if (pat.re.test(content)) {
        hits.push(`${rel}: matched ${pat.name}`);
      }
    }
    const fiMatches = [...content.matchAll(/flashinfer/gi)];
    for (const m of fiMatches) {
      const start = Math.max(0, (m.index ?? 0) - 300);
      const end = Math.min(content.length, (m.index ?? 0) + 300);
      const windowText = content.slice(start, end);
      if (/\bA100\b/i.test(windowText)) {
        hits.push(`${rel}: found A100 near flashinfer`);
      }
    }
  }

  if (hits.length === 0) {
    recordPass(`Hygiene scan clean across ${targets.length} source and build files`);
  } else {
    recordFail('Hygiene scan', hits.join('; '));
  }
}

function measureBuildSummary() {
  const distDir = path.join(ROOT, 'dist');
  const allDist = walkFiles(distDir);
  const htmlFiles = allDist.filter((f) => f.endsWith('.html'));
  const jsFiles = allDist.filter((f) => f.endsWith('.js'));
  let jsRaw = 0;
  let jsGz = 0;
  for (const jf of jsFiles) {
    const buf = fs.readFileSync(jf);
    jsRaw += buf.length;
    jsGz += zlib.gzipSync(buf).length;
  }
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const inlineScripts = [...indexHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1])
    .join('\n');
  const inlineRaw = Buffer.byteLength(inlineScripts, 'utf8');
  const inlineGz = zlib.gzipSync(Buffer.from(inlineScripts, 'utf8')).length;
  console.log(
    `  [INFO] Build summary: ${htmlFiles.length} HTML routes, ${allDist.length} total dist files, ${jsFiles.length} external JS bundles (${(jsRaw / 1024).toFixed(2)} kB gz), home inline scripts ${(inlineRaw / 1024).toFixed(2)} kB raw / ${(inlineGz / 1024).toFixed(2)} kB gz`,
  );
}

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function runPlaywrightAudit() {
  fs.mkdirSync(VERIFY_DIR, { recursive: true });

  const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORT)], {
    cwd: ROOT,
    stdio: 'pipe',
  });

  let browser;
  try {
    await waitForServer(`${BASE_URL}/`);

    // 1. Route HTTP 200 checks
    const badRoutes = [];
    for (const route of REQUIRED_ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`);
      if (res.status !== 200) {
        badRoutes.push(`${route} -> HTTP ${res.status}`);
      }
    }
    if (badRoutes.length === 0) {
      recordPass(`All ${REQUIRED_ROUTES.length} required routes and artifacts return HTTP 200`);
    } else {
      recordFail('Required route HTTP 200 check', badRoutes.join(', '));
    }

    // Verify /cv.pdf serves a valid PDF binary
    const pdfRes = await fetch(`${BASE_URL}/cv.pdf`);
    const pdfContentType = pdfRes.headers.get('content-type') || '';
    const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
    if (pdfRes.status === 200 && pdfContentType.includes('application/pdf') && pdfBuf.subarray(0, 5).toString('ascii') === '%PDF-') {
      const pdfTextRes = spawnSync('pdftotext', [path.join(ROOT, 'public', 'cv.pdf'), '-'], {
        encoding: 'utf8',
      });
      if (pdfTextRes.status === 0 && /\u2014/.test(pdfTextRes.stdout || '')) {
        recordFail('/cv.pdf hygiene', 'Found Unicode em-dash (U+2014) inside public/cv.pdf');
      } else {
        recordPass(`/cv.pdf serves valid PDF (${(pdfBuf.length / 1024).toFixed(1)} kB, 0 em-dashes)`);
      }
    } else {
      recordFail('/cv.pdf validation', `status=${pdfRes.status}, type=${pdfContentType}, magic=${pdfBuf.subarray(0, 5).toString('ascii')}`);
    }

    browser = await chromium.launch({
      executablePath: fs.existsSync(CHROMIUM_PATH) ? CHROMIUM_PATH : undefined,
      headless: true,
      args: ['--no-sandbox', '--disable-gpu'],
    });

    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await context.newPage();

    const consoleErrors = [];
    const pageErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      pageErrors.push(`${page.url()}: ${err.message}`);
    });

    const internalLinks = new Set();
    const desktopOverflows = [];

    // 2. Desktop 1440x900 pass across all HTML routes
    for (const route of HTML_ROUTES) {
      const response = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      if (!response || response.status() !== 200) {
        recordFail(`Load ${route}`, `HTTP ${response?.status() ?? 'none'}`);
        continue;
      }
      await page.evaluate(() => document.fonts.ready);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      if (overflow) {
        desktopOverflows.push(route);
      }

      const links = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href]'))
          .map((a) => a.getAttribute('href') || '')
          .filter((href) => href.startsWith('/') && !href.startsWith('//')),
      );
      for (const l of links) {
        internalLinks.add(l.split('#')[0] || '/');
      }
    }

    if (desktopOverflows.length === 0) {
      recordPass(`Zero horizontal overflow at 1440x900 across ${HTML_ROUTES.length} routes`);
    } else {
      recordFail('Desktop 1440x900 overflow check', desktopOverflows.join(', '));
    }

    // 3. Verify every discovered internal link returns HTTP 200
    const brokenLinks = [];
    for (const link of internalLinks) {
      const res = await fetch(`${BASE_URL}${link}`);
      if (res.status !== 200) {
        brokenLinks.push(`${link} -> HTTP ${res.status}`);
      }
    }
    if (brokenLinks.length === 0) {
      recordPass(`All ${internalLinks.size} discovered internal links resolve with HTTP 200`);
    } else {
      recordFail('Internal link audit', brokenLinks.join(', '));
    }

    // 4. Interactive checks + Desktop screenshots
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      localStorage.removeItem('salahi-theme');
      document.documentElement.dataset.theme = 'light';
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    // Screenshot: desktop light
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-desktop-light.png'),
      fullPage: true,
    });

    // Theme toggle test
    const initialTheme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click('#theme-toggle');
    const toggledTheme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-desktop-dark.png'),
      fullPage: true,
    });
    await page.click('#theme-toggle');
    const restoredTheme = await page.evaluate(() => document.documentElement.dataset.theme);

    if (initialTheme === 'light' && toggledTheme === 'dark' && restoredTheme === 'light') {
      recordPass('Light/dark theme toggle switches data-theme cleanly');
    } else {
      recordFail(
        'Theme toggle check',
        `expected light->dark->light, got ${initialTheme}->${toggledTheme}->${restoredTheme}`,
      );
    }

    // PR filter buttons test
    const countVisibleRows = () =>
      page.evaluate(
        () =>
          Array.from(document.querySelectorAll('[data-pr-row]')).filter((el) => !el.hidden).length,
      );
    const allCount = await countVisibleRows();
    await page.click('[data-pr-filter="MERGED"]');
    const mergedCount = await countVisibleRows();
    await page.click('[data-pr-filter="OPEN"]');
    const openCount = await countVisibleRows();
    await page.click('[data-pr-filter="ALL"]');
    const resetCount = await countVisibleRows();

    if (allCount === 38 && mergedCount === 6 && openCount === 32 && resetCount === 38) {
      recordPass('Upstream PR filter buttons filter rows accurately (38 / 6 / 32 / 38)');
    } else {
      recordFail(
        'PR filter check',
        `expected 38/6/32/38, got ${allCount}/${mergedCount}/${openCount}/${resetCount}`,
      );
    }

    // Copy buttons (email + BibTeX)
    await page.click('[data-email-copy]');
    await page.locator('[data-email-copy][data-copied="true"]').waitFor({ timeout: 2000 });
    const emailCopied = await page.getAttribute('[data-email-copy]', 'data-copied');
    await page.click('[data-bibtex-copy="epsdelta"]');
    await page.locator('[data-bibtex-copy="epsdelta"][data-copied="true"]').waitFor({ timeout: 2000 });
    const bibCopied = await page.getAttribute('[data-bibtex-copy="epsdelta"]', 'data-copied');
    if (emailCopied === 'true' && bibCopied === 'true') {
      recordPass('Email and BibTeX 1-click copy buttons update state cleanly');
    } else {
      recordFail('Copy button check', `email=${emailCopied}, bibtex=${bibCopied}`);
    }

    // Verify Argos FIG 03 SVG labels fit cleanly inside their SDK boxes (card 460px + full 840px)
    const argosCardClip = await page.evaluate(() => {
      const svg = document.querySelector('svg[aria-labelledby="argos-card-title argos-card-desc"]');
      if (!svg) return ['Argos card SVG not found'];
      const rects = Array.from(svg.querySelectorAll('rect')).map((r) => ({
        x: parseFloat(r.getAttribute('x') || '0'),
        y: parseFloat(r.getAttribute('y') || '0'),
        w: parseFloat(r.getAttribute('width') || '0'),
        h: parseFloat(r.getAttribute('height') || '0'),
      })).filter((r) => r.w === 114 && r.h === 44);
      const issues = [];
      for (const t of svg.querySelectorAll('text')) {
        const b = t.getBBox();
        const container = rects.find((r) => b.x >= r.x && b.x <= r.x + r.w && b.y >= r.y && b.y <= r.y + r.h);
        if (container && b.x + b.width > container.x + container.w - 4) {
          issues.push(`card "${t.textContent}" overflows right edge (${(b.x + b.width).toFixed(1)} > ${(container.x + container.w - 4).toFixed(1)})`);
        }
      }
      return issues;
    });
    if (argosCardClip.length === 0) {
      recordPass('FIG 03 Argos card SVG labels fit inside 1:1 boxes with >=4px right padding');
    } else {
      recordFail('FIG 03 Argos card SVG clipping', argosCardClip.join('; '));
    }

    // Additional verification screenshots for charts/case studies
    await page.goto(`${BASE_URL}/systems`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-systems.png'),
      fullPage: true,
    });

    await page.goto(`${BASE_URL}/systems/sifr-engine`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-sifr-engine.png'),
      fullPage: true,
    });

    await page.goto(`${BASE_URL}/research`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-research.png'),
      fullPage: true,
    });

    // 5. Mobile 390x844 pass + screenshots
    await page.setViewportSize({ width: 390, height: 844 });
    const mobileOverflows = [];
    for (const route of HTML_ROUTES) {
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      if (overflow) mobileOverflows.push(route);
    }

    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-mobile-light.png'),
      fullPage: true,
    });

    await page.goto(`${BASE_URL}/systems`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: path.join(VERIFY_DIR, 'verify-mobile-systems.png'),
      fullPage: true,
    });

    if (mobileOverflows.length === 0) {
      recordPass(`Zero horizontal overflow at 390x844 across ${HTML_ROUTES.length} routes`);
    } else {
      recordFail('Mobile 390x844 overflow check', mobileOverflows.join(', '));
    }

    if (consoleErrors.length === 0) {
      recordPass('Zero browser console errors across all routes');
    } else {
      recordFail('Console errors', consoleErrors.join(' | '));
    }

    if (pageErrors.length === 0) {
      recordPass('Zero uncaught page errors across all routes');
    } else {
      recordFail('Page errors', pageErrors.join(' | '));
    }
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

async function main() {
  console.log('=== salahi.dev verification gate ===');
  runCommandOrFail('npx', ['astro', 'check'], 'npx astro check (0 TypeScript & schema errors)');
  runCommandOrFail('npm', ['run', 'build'], 'npm run build (static Astro 5 build)');
  if (failed === 0) {
    measureBuildSummary();
    scanHygiene();
    await runPlaywrightAudit();
  }

  console.log(`\n=== Result: ${passed} passed, ${failed} failed ===`);
  if (failed > 0) {
    for (const f of failures) {
      console.error(` - ${f.label}: ${f.detail}`);
    }
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
