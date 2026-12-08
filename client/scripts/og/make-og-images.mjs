// Renders the link-preview images in public/og/ (one per language) from
// card.html with the site's own fonts. Not part of the build: run it again
// after changing the slogan or the product names. Needs Playwright:
//   npm i -D playwright && npx playwright install chromium
//   node scripts/og/make-og-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const client = path.resolve(here, '../..');
const outDir = path.join(client, 'public/og');
const LANGS = ['ka', 'en', 'ru', 'de'];

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const lang of LANGS) {
  const t = JSON.parse(
    fs.readFileSync(path.join(client, `src/language/locales/${lang}.json`), 'utf8')
  );
  await page.goto(`file://${path.join(here, 'card.html')}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    ({ lang, slogan, name, products }) => {
      document.documentElement.lang = lang;
      document.getElementById('slogan').textContent = slogan;
      document.getElementById('name').textContent = name;
      document.getElementById('products').textContent = products;
      // the name fills the column without running under the photo, and the
      // gold bar is exactly as wide as the name, as on the site
      const mark = document.querySelector('.mark');
      const room = document.querySelector('.copy').clientWidth;
      let size = 96;
      mark.style.fontSize = `${size}px`;
      while (mark.scrollWidth > room && size > 40) {
        size -= 1;
        mark.style.fontSize = `${size}px`;
      }
      document.getElementById('bar').style.width = `${mark.scrollWidth}px`;
    },
    {
      lang,
      slogan: t.nav.slogan,
      name: t.nav.title,
      products: `${t.nav.fitosed} · ${t.nav['diabetol-1']}`,
    }
  );
  const file = path.join(outDir, `fitofarm-${lang}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: 86 });
  console.log(file, fs.statSync(file).size);
}

await browser.close();
