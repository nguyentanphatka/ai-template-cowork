// Đo TTFB, LCP, CLS, số request, dung lượng. Dùng: node vitals.mjs <url> [url...]
// Chỉ cho localhost. Staging của dự án: ALLOW_HOST=staging.example.com node vitals.mjs <url>
import { chromium } from 'playwright';

const RUNS = Number(process.env.RUNS ?? 5);
const allowed = ['localhost', '127.0.0.1', process.env.ALLOW_HOST];
const urls = process.argv.slice(2);

if (urls.length === 0) throw new Error('Thiếu URL');
for (const url of urls) {
  if (!allowed.includes(new URL(url).hostname)) throw new Error(`Không được đo ${url}. Chỉ đo localhost hoặc ALLOW_HOST.`);
}

const median = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)];

async function measure(browser, url) {
  // Context mới cho mỗi lần đo để cache luôn trống.
  const context = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, deviceScaleFactor: 2 });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await cdp.send('Network.emulateNetworkConditions', {
    offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8,
  });

  const response = await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
  if (!response.ok()) throw new Error(`${url} trả về ${response.status()}`);
  await page.waitForTimeout(2000);

  const result = await page.evaluate(() => new Promise((resolve) => {
    let lcp = 0, cls = 0;
    new PerformanceObserver((list) => { for (const e of list.getEntries()) lcp = e.startTime; })
      .observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) cls += e.value; })
      .observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const files = performance.getEntriesByType('resource');
      resolve({
        ttfb: nav.responseStart, lcp, cls,
        requests: files.length + 1,
        kb: (nav.transferSize + files.reduce((sum, f) => sum + f.transferSize, 0)) / 1024,
      });
    }, 300);
  }));
  await context.close();
  return result;
}

const browser = await chromium.launch();
try {
  const rows = [];
  for (const url of urls) {
    const runs = [];
    for (let i = 0; i < RUNS; i++) runs.push(await measure(browser, url));
    const mid = (key, digits = 0) => Number(median(runs.map((r) => r[key])).toFixed(digits));
    rows.push({ url, ttfb_ms: mid('ttfb'), lcp_ms: mid('lcp'), cls: mid('cls', 3), requests: mid('requests'), kb: mid('kb') });
  }
  console.table(rows);
} finally {
  await browser.close();
}
