// So bản cũ với bản mới: từng điểm ảnh, cây tiếp cận, tiêu đề, URL sau thao tác. Có khác thì mã thoát 1.
// Dùng: node so-anh.mjs <man-hinh.mjs> <url bản cũ> <url bản mới> <thư mục kết quả>
// Chỉ cho localhost. Staging của dự án: ALLOW_HOST=staging.example.com
import { chromium } from 'playwright';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const [list, oldUrl, newUrl, out] = process.argv.slice(2);
if (!out) throw new Error('Dùng: node so-anh.mjs <man-hinh.mjs> <url bản cũ> <url bản mới> <thư mục kết quả>');
for (const url of [oldUrl, newUrl]) {
  if (!['localhost', '127.0.0.1', process.env.ALLOW_HOST].includes(new URL(url).hostname)) throw new Error(`Không được mở ${url}. Chỉ localhost hoặc ALLOW_HOST.`);
}
const screens = (await import(pathToFileURL(list))).default;
const sizes = [[375, 812], [768, 1024], [1440, 900]];
await mkdir(out, { recursive: true });

// Trả về hàm chờ: không còn request nào chạy trong 300 ms, tối đa 10 giây.
function watch(page) {
  let running = 0, last = Date.now();
  const mark = (step) => () => { running += step; last = Date.now(); };
  page.on('request', mark(1)); page.on('requestfinished', mark(-1)); page.on('requestfailed', mark(-1));
  return async () => {
    const end = Date.now() + 10_000;
    last = Date.now();
    while (Date.now() < end && (running > 0 || Date.now() - last < 300)) await page.waitForTimeout(50);
    await page.evaluate(() => document.fonts.ready.then(() => {}));
  };
}

async function capture(browser, base, screen, [width, height]) {
  const context = await browser.newContext({ viewport: { width, height }, locale: 'vi-VN', reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const settled = watch(page);
  try {
    await page.goto(new URL(screen.duong, base).href);
    await settled();
    if (screen.lam) { await screen.lam(page); await settled(); }
    const shot = () => page.screenshot({ fullPage: true, animations: 'disabled', mask: (screen.che ?? []).map((s) => page.locator(s)) });
    let png = await shot();
    for (let i = 0; i < 10; i++) { const next = await shot(); if (next.equals(png)) break; png = next; }
    const { pathname, search, hash } = new URL(page.url());
    return { png, tree: `tiêu đề: ${await page.title()}\nurl: ${pathname}${search}${hash}\n${await page.locator('body').ariaSnapshot()}` };
  } catch (error) {
    return { error: error.message.split('\n')[0] };
  } finally {
    await context.close();
  }
}

// Vẽ hai ảnh lên canvas rồi so. Ảnh kết quả: bản mới làm mờ, chỗ khác tô đỏ.
const compare = (page, a, b) => page.evaluate(async ([a, b]) => {
  const [x, y] = await Promise.all([a, b].map(async (s) => createImageBitmap(await (await fetch(`data:image/png;base64,${s}`)).blob())));
  const w = Math.max(x.width, y.width), h = Math.max(x.height, y.height);
  const pixels = (image) => { const c = new OffscreenCanvas(w, h).getContext('2d'); c.drawImage(image, 0, 0); return c.getImageData(0, 0, w, h); };
  const p = pixels(x).data, q = pixels(y), d = q.data;
  let count = 0, top = h, bottom = 0, left = w, right = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (p[i] !== d[i] || p[i + 1] !== d[i + 1] || p[i + 2] !== d[i + 2] || p[i + 3] !== d[i + 3]) {
      const n = i / 4, r = Math.floor(n / w), c = n % w;
      count++; top = Math.min(top, r); bottom = Math.max(bottom, r); left = Math.min(left, c); right = Math.max(right, c);
      d[i] = 220; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = 255;
    } else { d[i + 3] = 60; }
  }
  if (!count) return { count };
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  canvas.getContext('2d').putImageData(q, 0, 0);
  return { count, vung: `x ${left}-${right}, y ${top}-${bottom}`, size: `${x.width}x${x.height} / ${y.width}x${y.height}`, png: canvas.toDataURL('image/png').split(',')[1] };
}, [a.toString('base64'), b.toString('base64')]);

async function check(name, a, b) {
  await rm(`${out}/${name}-khac.png`, { force: true });
  if (a.error || b.error) return [`không chụp được. Bản cũ: ${a.error ?? 'được'}. Bản mới: ${b.error ?? 'được'}`];
  await writeFile(`${out}/${name}-cu.png`, a.png);
  await writeFile(`${out}/${name}-moi.png`, b.png);
  const problems = [], diff = await compare(canvas, a.png, b.png);
  if (diff.count) {
    await writeFile(`${out}/${name}-khac.png`, Buffer.from(diff.png, 'base64'));
    problems.push(`ảnh khác ${diff.count} điểm ở vùng ${diff.vung}, cỡ ${diff.size}. Xem ${name}-khac.png`);
  }
  if (a.tree !== b.tree) {
    const x = a.tree.split('\n'), y = b.tree.split('\n'), i = Array.from({ length: Math.max(x.length, y.length) }).findIndex((_, n) => x[n] !== y[n]);
    problems.push(`nội dung khác. Cũ: ${(x[i] ?? '(hết)').trim()}. Mới: ${(y[i] ?? '(hết)').trim()}`);
  }
  return problems;
}

// Tắt vẽ một phần: vẽ lại một phần để lại nhiễu ở góc bo dù hai bản giống hệt.
const browser = await chromium.launch({ args: ['--disable-partial-raster'] });
const canvas = await browser.newPage();
let failed = 0;
for (const screen of screens) {
  for (const size of sizes) {
    const name = `${screen.ten}-${size[0]}`;
    // Khác thật thì chụp lại vẫn khác, nhiễu thì không. Nên chỉ kết luận khác sau 3 lần.
    let problems;
    for (let attempt = 0; attempt < 3; attempt++) {
      problems = await check(name, await capture(browser, oldUrl, screen, size), await capture(browser, newUrl, screen, size));
      if (!problems.length) break;
    }
    failed += problems.length > 0;
    console.log(problems.length ? `KHÁC  ${name}\n      ${problems.join('\n      ')}` : `GIỐNG ${name}`);
  }
}
await browser.close();
console.log(`\n${screens.length * sizes.length - failed} giống, ${failed} khác.`);
process.exitCode = failed ? 1 : 0;
