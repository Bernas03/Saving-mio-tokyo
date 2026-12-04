import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { pages, SITE } from './seo-pages.mjs';

const OUT = 'dist/public';
const PORT = 4173;
const ORIGIN = `http://localhost:${PORT}`;

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function setTag(html, pattern, tag) {
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `  ${tag}\n</head>`);
}

function applyMeta(html, entry) {
  const canonical =
    entry.path === '/' ? `${SITE}/` : `${SITE}${encodeURI(entry.path)}/`;

  let out = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(entry.title)}</title>`);
  out = setTag(
    out,
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeAttr(entry.description)}" />`,
  );
  out = setTag(out, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}" />`);
  if (entry.noindex) {
    out = setTag(out, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
  }
  return out;
}

async function waitForServer(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // ainda a arrancar
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('O servidor de pré-visualização não arrancou.');
}

const server = spawn(
  'pnpm',
  ['exec', 'vite', 'preview', '--outDir', OUT, '--port', String(PORT), '--strictPort'],
  { stdio: 'inherit', shell: true },
);

try {
  await waitForServer(ORIGIN);
  const browser = await chromium.launch();
  const page = await browser.newPage();

  for (const entry of pages) {
    await page.goto(ORIGIN + encodeURI(entry.path), { waitUntil: 'networkidle' });
    await page.waitForSelector('main', { timeout: 15000 });

    const html = applyMeta(await page.content(), entry);
    const dir = path.join(OUT, entry.path);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), html);
    console.log('OK', entry.path);
  }

  await browser.close();
} finally {
  server.kill();
}