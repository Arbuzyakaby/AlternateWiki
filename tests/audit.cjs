// Run against a local HTTP server: node tests/audit.cjs
// Requires playwright-core and Chromium. PLAYWRIGHT_MODULE and CHROMIUM_PATH
// can point to an existing installation. BASE_URL defaults to port 8765.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');

const root = path.resolve(__dirname, '..');
const base = new URL(process.env.BASE_URL || 'http://127.0.0.1:8765/');
const files = fs.readdirSync(root).filter(file => file.endsWith('.html'));
const specialPages = ['index.html', 'vikiteka.html', 'simulation.html'];

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage();
    const documents = new Map();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const file of files) {
      await page.goto(new URL(file, base).href);
      documents.set(file, await page.evaluate(() => ({
        ids: [...document.querySelectorAll('[id]')].map(element => element.id),
        heading: document.querySelector('h1')?.textContent.replace('★', '').trim(),
        links: [...document.querySelectorAll('[href], [src]')].flatMap(element =>
          ['href', 'src'].filter(attribute => element.hasAttribute(attribute))
            .map(attribute => element.getAttribute(attribute)))
      })));
    }
    let links = 0;
    for (const [file, document] of documents) {
      assert.equal(new Set(document.ids).size, document.ids.length, `Duplicate ID: ${file}`);
      for (const link of document.links) {
        const target = new URL(link, new URL(file, base));
        if (target.origin !== base.origin) continue;
        const filename = decodeURIComponent(target.pathname.slice(base.pathname.length));
        assert.ok(fs.existsSync(path.join(root, filename)), `${file}: ${link}`);
        const fragment = decodeURIComponent(target.hash.slice(1));
        if (fragment && documents.has(filename) && !['talk', 'source', 'history'].includes(fragment)) {
          assert.ok(documents.get(filename).ids.includes(fragment), `${file}: ${link}`);
        }
        links++;
      }
    }
    console.log(`Local links: ${links}`);
    for (const [file, document] of documents) {
      if (specialPages.includes(file)) continue;
      await page.goto(new URL('index.html', base).href);
      const input = page.locator('#wiki-search-input');
      await input.fill(document.heading);
      await input.press('Enter');
      await page.waitForURL(new URL(file, base).href);
    }
    console.log(`Article searches: ${files.length - specialPages.length}`);
    for (const width of [320, 360, 390, 880, 1120, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      for (const file of files) {
        await page.goto(new URL(file, base).href);
        const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        assert.ok(scrollWidth <= width, `${file} at ${width}px: ${scrollWidth}px`);
      }
    }
    assert.deepEqual(errors, []);
    console.log('Responsive layout and JavaScript: OK');
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
