// Chụp và đo UI ở 3 kích thước. Chỉ đưa số đo, người soát kết luận.
// Dùng: node do-ui.mjs <man-hinh.mjs> <url> <thư mục ảnh>
// Chỉ cho localhost. Staging của dự án: ALLOW_HOST=staging.example.com
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const [list, base, out] = process.argv.slice(2);
if (!out) throw new Error('Dùng: node do-ui.mjs <man-hinh.mjs> <url> <thư mục ảnh>');
if (!['localhost', '127.0.0.1', process.env.ALLOW_HOST].includes(new URL(base).hostname)) throw new Error(`Không được mở ${base}. Chỉ localhost hoặc ALLOW_HOST.`);
const screens = (await import(pathToFileURL(list))).default;
await mkdir(out, { recursive: true });

const measure = () => {
  const found = [];
  const add = (loai, el, ghi) => found.push({ loai, cho: label(el), ghi });
  const label = (el) => el === document.body || el === document.documentElement ? 'cả trang' : `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${typeof el.className === 'string' && el.className ? `.${el.className.trim().split(/\s+/)[0]}` : ''} "${(el.innerText || el.value || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 25)}"`;
  const visible = (el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 0;
  const ctx = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  const rgba = (color) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1); const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data; return [r, g, b, a / 255]; };
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
  const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

  if (document.documentElement.scrollWidth > innerWidth) {
    const wide = [...document.body.querySelectorAll('*')].filter((el) => visible(el) && el.getBoundingClientRect().right > innerWidth + 1);
    add('tràn ngang', wide.at(-1) ?? document.body, `rộng ${document.documentElement.scrollWidth}px, màn hình ${innerWidth}px`);
  }
  if (!document.documentElement.lang) add('tiếp cận', document.documentElement, 'thiếu thuộc tính lang');
  const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible).map((h) => Number(h.tagName[1]));
  if (levels.filter((n) => n === 1).length !== 1) add('tiếp cận', document.body, `có ${levels.filter((n) => n === 1).length} thẻ h1`);
  levels.forEach((n, i) => { if (i && n > levels[i - 1] + 1) add('tiếp cận', document.body, `tiêu đề nhảy từ h${levels[i - 1]} sang h${n}`); });
  for (const img of document.querySelectorAll('img:not([alt])')) if (visible(img)) add('tiếp cận', img, 'ảnh thiếu alt');

  const controls = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[role=tab],[role=link],[role=checkbox]')].filter(visible);
  const variants = {};
  for (const el of controls) {
    const named = el.ariaLabel || el.getAttribute('aria-labelledby') || [...(el.labels ?? [])].map((l) => l.innerText).join('') || el.innerText || el.title || el.querySelector('img[alt]:not([alt=""]),svg title') || (['submit', 'reset'].includes(el.type) && el.value);
    if (!named) add('tiếp cận', el, el.placeholder ? 'chỉ có placeholder, thiếu nhãn' : 'không có tên cho trình đọc màn hình');
    if (el.tabIndex < 0 && !el.disabled && !el.hasAttribute('tabindex')) add('bàn phím', el, 'không focus được bằng Tab');
    const style = getComputedStyle(el), box = (['checkbox', 'radio'].includes(el.type) && el.labels?.[0] || el).getBoundingClientRect();
    if (innerWidth < 500 && style.display !== 'inline' && (box.width < 44 || box.height < 44)) add('vùng chạm', el, `${Math.round(box.width)}x${Math.round(box.height)}px`);
    const kind = el.matches('button,[role=button],[type=submit]') ? 'nút' : el.matches('input,select,textarea') ? 'ô nhập' : null;
    if (kind) { const key = `cao ${Math.round(el.getBoundingClientRect().height)}, đệm ${style.paddingLeft}, bo ${style.borderRadius}, chữ ${style.fontSize}/${style.fontWeight}`; ((variants[kind] ??= {})[key] ??= []).push(label(el)); }
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || seen.has(el) || !visible(el) || el.closest('script,style,:disabled')) continue;
    seen.add(el);
    const style = getComputedStyle(el), size = parseFloat(style.fontSize), layers = [];
    let alpha = 1, image = false;
    for (let node = el; node; node = node.parentElement) {
      const s = getComputedStyle(node);
      alpha *= Number(s.opacity); image ||= s.backgroundImage !== 'none';
      const bg = rgba(s.backgroundColor);
      if (bg[3]) layers.push(bg);
      if (bg[3] === 1) break;
    }
    if (size < 12) add('chữ nhỏ', el, `${size}px`);
    if (image) { add('chưa đo được tương phản', el, 'nền là ảnh hoặc gradient'); continue; }
    const back = layers.reduceRight((under, layer) => over(layer, under), [255, 255, 255]);
    const text = rgba(style.color), front = over([...text.slice(0, 3), text[3] * alpha], back);
    const [hi, lo] = [lum(front), lum(back)].sort((a, b) => b - a), ratio = (hi + 0.05) / (lo + 0.05);
    const need = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5;
    if (ratio < need) add('tương phản', el, `${ratio.toFixed(2)}, cần ${need}`);
  }
  return { found, variants };
};

// Đi bằng phím Tab: phần tử nào không tới được, phần tử nào focus mà không thấy khác.
async function keyboard(page) {
  const look = `(el) => { const s = getComputedStyle(el); return [s.outlineStyle === 'none' ? '' : s.outline, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecoration].join('|'); }`;
  const total = await page.evaluate(`(() => { document.activeElement?.blur(); const look = ${look};
    window.__tab = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[tabindex]')].filter((el) => !el.disabled && el.tabIndex >= 0 && el.checkVisibility({ visibilityProperty: true }));
    window.__look = window.__tab.map(look); window.__hit = new Set(); window.__flat = []; return window.__tab.length; })()`);
  for (let i = 0; i < Math.min(total + 2, 150); i++) {
    await page.keyboard.press('Tab');
    await page.evaluate(`(() => { const el = document.activeElement, i = window.__tab.indexOf(el); if (i < 0 || window.__hit.has(i)) return;
      window.__hit.add(i); if ((${look})(el) === window.__look[i]) window.__flat.push(i); })()`);
  }
  return page.evaluate(() => {
    const label = (el) => `${el.tagName.toLowerCase()} "${(el.innerText || el.ariaLabel || el.name || '').trim().slice(0, 25)}"`;
    const missed = window.__tab.filter((el, i) => !window.__hit.has(i) && el.type !== 'radio');
    return [...window.__flat.map((i) => ({ loai: 'bàn phím', cho: label(window.__tab[i]), ghi: 'focus mà không thấy khác' })),
      ...(window.__tab.length <= 148 ? missed.map((el) => ({ loai: 'bàn phím', cho: label(el), ghi: 'không tới được bằng Tab' })) : [])];
  });
}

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

const browser = await chromium.launch();
for (const screen of screens) {
  for (const [width, height] of [[375, 812], [768, 1024], [1440, 900]]) {
    const page = await browser.newPage({ viewport: { width, height }, locale: 'vi-VN' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const settled = watch(page);
    await page.goto(new URL(screen.duong, base).href);
    await settled();
    if (screen.lam) { await screen.lam(page); await settled(); }
    await page.screenshot({ path: `${out}/${screen.ten}-${width}.png`, fullPage: true });
    const { found, variants } = await page.evaluate(measure);
    if (width === 1440) found.push(...await keyboard(page));
    found.push(...errors.map((e) => ({ loai: 'lỗi console', cho: '', ghi: e.slice(0, 120) })));
    console.log(`\n## ${screen.ten} ở ${width}px: ${found.length} mục`);
    const groups = {};
    for (const f of found) (groups[`${f.loai}: ${f.ghi}`] ??= []).push(f);
    for (const [key, items] of Object.entries(groups)) console.log(`- ${key} (${items.length}): ${items.slice(0, 3).map((f) => f.cho).join(', ')}`);
    if (width === 1440) for (const [kind, all] of Object.entries(variants)) for (const [key, items] of Object.entries(all)) console.log(`  kiểu ${kind} [${key}] ${items.length} chỗ, ví dụ ${items[0]}`);
    await page.close();
  }
}
await browser.close();
