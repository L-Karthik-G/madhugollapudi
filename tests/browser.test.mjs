import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { startServer } from '../scripts/dev.mjs';

let chromium;
try {
    ({ chromium } = await import('playwright'));
} catch {
    if (process.env.PLAYWRIGHT_PATH) {
        ({ chromium } = await import(pathToFileURL(process.env.PLAYWRIGHT_PATH).href));
    } else {
        console.error('Playwright is not installed. Run `npm i -D playwright` or pass PLAYWRIGHT_PATH=/path/to/playwright/index.mjs.');
        process.exit(1);
    }
}

const srv = await startServer({ port: 0, host: '127.0.0.1' });
const browser = await chromium.launch();

try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto(srv.url, { waitUntil: 'networkidle' });

    // Verify theme toggle & persistence
    const initialTheme = await page.getAttribute('html', 'data-theme');
    await page.click('#theme-toggle');
    const toggledTheme = await page.getAttribute('html', 'data-theme');
    assert.notEqual(toggledTheme, initialTheme, 'Theme toggle should switch data-theme');
    await page.reload({ waitUntil: 'networkidle' });
    assert.equal(await page.getAttribute('html', 'data-theme'), toggledTheme, 'Theme should persist across reload');

    // Verify Writing & Speaking filters
    const visibleCount = () => page.locator('#writing-list .editorial-row:not([hidden])').count();
    assert.equal(await visibleCount(), 11);
    await page.click('.filter-tab[data-filter="article"]');
    assert.equal(await visibleCount(), 7);
    await page.click('.filter-tab[data-filter="speaking"]');
    assert.equal(await visibleCount(), 4);
    await page.click('.filter-tab[data-filter="all"]');
    assert.equal(await visibleCount(), 11);

    // Verify zero horizontal overflow at desktop (1440px) in both themes
    for (const theme of ['dark', 'light']) {
        await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
        const overflowDesktop = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        assert.equal(overflowDesktop, false, `Horizontal overflow at 1440px in ${theme} theme`);
    }

    // Verify mobile viewport (390px) overflow and drawer
    await page.setViewportSize({ width: 390, height: 844 });
    const overflowMobile = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    assert.equal(overflowMobile, false, 'Horizontal overflow at 390px');
    await page.click('#mobile-menu-btn');
    assert.equal(await page.getAttribute('#mobile-drawer', 'aria-hidden'), 'false');
    await page.keyboard.press('Escape');
    assert.equal(await page.getAttribute('#mobile-drawer', 'aria-hidden'), 'true');

    // Verify /brand page loads cleanly
    await page.goto(`${srv.url}/brand`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('h1').textContent(), /Brand Standard/);

    assert.deepEqual(errors, [], `Browser errors found: ${errors.join('; ')}`);
    console.log('All browser E2E checks passed (themes, filters, mobile drawer, overflow, /brand).');
} finally {
    await browser.close();
    await srv.close();
}
