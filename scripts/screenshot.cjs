// Screenshot the ARTEX console (mock data, Korean UI) served at http://localhost:4173.
// usage: node scripts/screenshot.cjs <path> <out.png> [--click "visible text"]... [--wait ms] [--full] [--width 1440] [--height 900]
// Clicks run in order after load (e.g. to open a tab or dialog). Prints the final URL and any page errors.
const { chromium } = require('playwright');
(async () => {
  const a = process.argv.slice(2);
  const [path, out] = a;
  if (!path || !out) { console.error('usage: node shot.js <path> <out.png> [--click text]... [--wait ms] [--full]'); process.exit(2); }
  const clicks = []; let wait = 1200, full = false, width = 1440, height = 900;
  for (let i = 2; i < a.length; i++) {
    if (a[i] === '--click') clicks.push(a[++i]);
    else if (a[i] === '--wait') wait = +a[++i];
    else if (a[i] === '--full') full = true;
    else if (a[i] === '--width') width = +a[++i];
    else if (a[i] === '--height') height = +a[++i];
  }
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale: 'ko-KR' });
  await ctx.addInitScript(() => localStorage.setItem('artex.locale', 'ko'));
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:4173' + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(wait);
  for (const c of clicks) {
    try { await p.getByText(c, { exact: true }).first().click({ timeout: 4000 }); }
    catch { try { await p.getByText(c).first().click({ timeout: 4000 }); } catch (e) { console.log('CLICK FAILED:', c); } }
    await p.waitForTimeout(900);
  }
  await p.screenshot({ path: out, fullPage: full });
  console.log('url:', p.url(), errs.length ? 'errors: ' + errs.slice(0, 3).join(' | ') : '');
  await b.close();
})();
