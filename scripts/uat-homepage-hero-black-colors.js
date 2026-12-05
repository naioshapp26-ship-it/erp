/**
 * UAT: homepage hero/announcement default to black; settings expose header/font/hero colors.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const puppeteer = require('puppeteer-core');

const BASE = process.env.APP_BASE_URL || 'http://127.0.0.1:3083';
const OUT = process.env.UAT_OUT || '/opt/cursor/artifacts';

function get(urlPath) {
  return new Promise((resolve, reject) => {
    const u = new URL(BASE + urlPath);
    http.get({ hostname: u.hostname, port: u.port, path: u.pathname + u.search }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
    }).on('error', reject);
  });
}

function extract(src, start, end) {
  const i = src.indexOf(start);
  if (i < 0) return '';
  const j = src.indexOf(end, i);
  return j < 0 ? src.slice(i) : src.slice(i, j);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const report = { ok: true, steps: [] };

  const css = await get('/newhome/styles.css?v=20261203-hero-black');
  const heroBlock = extract(css.body, 'body.homepage .hero {', 'body.homepage .top-nav + .hero');
  const annBlock = extract(css.body, 'body.homepage .announcement-bar {', 'body.homepage .announcement-track {');
  report.steps.push({
    step: 'css_no_red_hero_gradient',
    ok: css.status === 200
      && !/#ff3338|#e50914|#d10000|#a8000f/.test(heroBlock)
      && /--hero-bg-solid/.test(heroBlock)
      && /--hero-accent-color/.test(heroBlock)
  });
  report.steps.push({
    step: 'css_announcement_not_burgundy',
    ok: !/rgba\(28,\s*2,\s*10/.test(annBlock) && !/rgba\(118,\s*16,\s*26/.test(annBlock)
      && /--announcement-bg/.test(annBlock)
  });
  report.steps.push({
    step: 'css_header_uses_var',
    ok: /body\.homepage \.top-nav \{[\s\S]*?--homepage-header-bg/.test(css.body)
  });

  const settingsHtml = fs.readFileSync(path.join(__dirname, '../settings.html'), 'utf8');
  report.steps.push({
    step: 'settings_ui_fields',
    ok: settingsHtml.includes('hpHeaderTextColor')
      && settingsHtml.includes('hpHeroBgColor')
      && settingsHtml.includes('hpHeroAccentColor')
      && settingsHtml.includes('hpHeroTextColor')
      && settingsHtml.includes('ألوان الصفحة الرئيسية (Hero)')
      && settingsHtml.includes('ألوان الخطوط')
      && settingsHtml.includes('خلفية الترويسة')
  });

  const api = fs.readFileSync(path.join(__dirname, '../super-admin-api.js'), 'utf8');
  report.steps.push({
    step: 'api_defaults_black_and_heroColors',
    ok: /heroColors:\s*\{[\s\S]*?backgroundColor:\s*'#000000'/.test(api)
      && /announcementBar:[\s\S]*?backgroundColor:\s*'#000000'/.test(api)
      && /headerTextColor:\s*'#171a20'/.test(api)
      && /heroColors:\s*\{\s*\.\.\.currentSettings\.heroColors/.test(api)
  });

  const indexHtml = fs.readFileSync(path.join(__dirname, '../newhome/index.html'), 'utf8');
  report.steps.push({
    step: 'index_applies_hero_and_header_vars',
    ok: indexHtml.includes('--hero-accent-color')
      && indexHtml.includes('--homepage-header-text-color')
      && indexHtml.includes('heroColors')
  });

  // Visual smoke: fixture with black hero CSS
  const fixture = path.join(OUT, '_hero-black-fixture.html');
  const styles = fs.readFileSync(path.join(__dirname, '../newhome/styles.css'), 'utf8');
  fs.writeFileSync(fixture, `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<style>${styles}
:root{--announcement-bg:#000;--announcement-text:#fff;--announcement-bar-height:42px;--homepage-header-bg:#fff;--homepage-header-text-color:#111;--hero-bg-solid:#000;--hero-accent-color:#111;--hero-accent-rgb:17,17,17;--hero-text-color:#fff}
body{margin:0}
</style></head>
<body class="homepage">
<div class="announcement-bar"><div class="announcement-track">🔥 خصومات على الخدمات</div></div>
<nav class="top-nav"><div class="inner"><a class="brand"><span class="logo-text">إمبراطورية نايوش</span></a></div></nav>
<section class="hero"><div class="hero-content"><h1>أنظمة ذكية</h1><p>وصف الهيرو</p></div></section>
</body></html>`);

  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || '/usr/local/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,800']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto('file://' + fixture, { waitUntil: 'domcontentloaded' });

  const colors = await page.evaluate(() => {
    const hero = document.querySelector('.hero');
    const ann = document.querySelector('.announcement-bar');
    const nav = document.querySelector('.top-nav');
    const hs = getComputedStyle(hero);
    const as = getComputedStyle(ann);
    const ns = getComputedStyle(nav);
    return {
      heroBg: hs.backgroundColor,
      heroColor: hs.color,
      annBg: as.backgroundColor,
      navBg: ns.backgroundColor
    };
  });

  const shot = path.join(OUT, 'homepage-hero-black-default.png');
  await page.screenshot({ path: shot, fullPage: false });
  await browser.close();

  const isBlackish = (rgb) => {
    const m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return false;
    const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return r < 40 && g < 40 && b < 40;
  };
  const isWhitish = (rgb) => {
    const m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!m) return false;
    const [r, g, b] = [Number(m[1]), Number(m[2]), Number(m[3])];
    return r > 230 && g > 230 && b > 230;
  };

  report.steps.push({
    step: 'visual_hero_announcement_black',
    ok: isBlackish(colors.heroBg) && isBlackish(colors.annBg),
    colors
  });
  report.steps.push({
    step: 'visual_header_white_default',
    ok: isWhitish(colors.navBg),
    colors
  });
  report.artifacts = [shot];

  report.ok = report.steps.every((s) => s.ok);
  fs.writeFileSync(path.join(OUT, 'homepage-hero-black-uat.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (!report.ok) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
