// Smoke-test the Dynamoney static site end to end.
// Serves site/ on an ephemeral port, drives both pages with Playwright Chromium,
// and asserts the key render + interaction behaviours. Exits non-zero on any failure.
//
//   npm run verify      (or: node scripts/verify.mjs)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'site');
const mime = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json',
};

const server = createServer(async (req, res) => {
  try {
    let path = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
    if (path === '/' || path.endsWith('/')) path += 'index.html';
    const buf = await readFile(join(root, path));
    res.writeHead(200, { 'Content-Type': mime[extname(path)] || 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('not found');
  }
});

const fails = [];
function check(label, cond) {
  console.log((cond ? '  ok  ' : ' FAIL ') + label);
  if (!cond) fails.push(label);
}

await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1380, height: 940 } });
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('requestfailed', (r) => errors.push('reqfail: ' + r.url()));

try {
  // ── Marketing home ──
  await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
  check('home renders hero', await page.locator('.mk-hero__headline').isVisible());
  check('fonts loaded', await page.evaluate(() => document.fonts.check('600 48px "Haffer XH"')));
  await page.locator('.dm-header__cluster button[data-apply]').click();
  await page.waitForSelector('#apply-overlay:not([hidden])');
  await page.getByRole('button', { name: 'Submit application' }).click();
  check('apply confirmation shows ref', (await page.locator('#apply-done').innerText()).includes('DM-88440'));

  // ── Broker portal ──
  await page.goto(base + '/portal.html', { waitUntil: 'networkidle' });
  check('active volume stat = $1.29M', (await page.locator('#stat-volume').innerText()) === '$1.29M');
  check('pipeline has 5 rows', (await page.locator('#pipeline-rows tr').count()) === 5);
  await page.locator('#pipeline-rows tr', { hasText: 'Nguyen Logistics' }).click();
  check('row click opens detail aside', await page.locator('#deal-detail').isVisible());
  await page.locator('.bp-filters .dm-tag', { hasText: 'Approved' }).click();
  check('filter narrows to 1 row', (await page.locator('#pipeline-rows tr').count()) === 1);
  await page.locator('.bp-tab', { hasText: 'Submit deal' }).click();
  await page.fill('#deal-client', 'Verify Co');
  await page.locator('button[type=submit]', { hasText: 'Submit deal' }).click();
  await page.waitForSelector('#screen-pipeline:not([hidden])');
  check('submitted deal lands at top', (await page.locator('#pipeline-rows tr').first().innerText()).includes('Verify Co'));

  check('no JS/network errors', errors.length === 0);
  if (errors.length) console.log('   errors:', errors);
} finally {
  await browser.close();
  server.close();
}

if (fails.length) {
  console.error(`\n${fails.length} check(s) failed.`);
  process.exit(1);
}
console.log('\nAll checks passed.');
