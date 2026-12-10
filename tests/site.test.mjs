import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFile, access } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../scripts/dev.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

function luminance(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map((part) => {
        const v = parseInt(part, 16) / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
    const l1 = luminance(fg);
    const l2 = luminance(bg);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseCssBlockVars(css, selectorPattern) {
    const match = css.match(selectorPattern);
    assert.ok(match, `Expected CSS block matching ${selectorPattern}`);
    const vars = {};
    for (const line of match[1].split('\n')) {
        const kv = line.match(/^\s*(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/);
        if (kv) vars[kv[1]] = kv[2].toLowerCase();
    }
    return vars;
}

test('required static site files exist and BRAND.md matches brand.md', async () => {
    for (const rel of ['index.html', 'brand.html', 'BRAND.md', 'brand.md', 'CNAME', 'unnamed.jpg', 'AGENTS.md']) {
        await access(join(ROOT, rel));
    }
    const [upper, lower] = await Promise.all([
        readFile(join(ROOT, 'BRAND.md'), 'utf8'),
        readFile(join(ROOT, 'brand.md'), 'utf8'),
    ]);
    assert.equal(upper, lower, 'BRAND.md and brand.md must stay identical');
});

test('HTML internal anchors, local assets, and key content are valid', async () => {
    const html = await readFile(join(ROOT, 'index.html'), 'utf8');

    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    const internalLinks = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(internalLinks.length >= 6, 'Expected section anchor links');
    for (const target of internalLinks) {
        assert.ok(ids.has(target), `Missing target id="${target}" for anchor href="#${target}"`);
    }

    for (const asset of ['unnamed.jpg', 'brand.html', 'brand.md']) {
        assert.ok(html.includes(asset), `Expected index.html to reference ${asset}`);
        await access(join(ROOT, asset));
    }

    // Verify Sun and Moon icon toggle is present
    assert.ok(html.includes('theme-icon-sun') && html.includes('theme-icon-moon'), 'Expected Sun and Moon SVG icons');

    // Legacy template blue/purple leftovers must be gone
    assert.ok(!/4f8ef7|79,\s*142,\s*247|167,\s*139,\s*250/i.test(html), 'Found leftover template blue/purple colors');

    // Key content preservation checks
    for (const requiredText of [
        'Madhusudhana Rao',
        'Gollapudi',
        'US$500M+',
        '25 → 1,800+',
        '£750M+',
        'Capita plc',
        'Mphasis',
        'https://www.isaca.org/resources/case-studies/capita',
        'https://www.linkedin.com/in/madhusudhana-rao-gollapudi-28389711',
    ]) {
        assert.ok(html.includes(requiredText), `Missing expected content: ${requiredText}`);
    }
});

test('Dark (Obsidian & Copper) and Light (Cappuccino) themes pass WCAG AA contrast', async () => {
    const html = await readFile(join(ROOT, 'index.html'), 'utf8');
    const darkVars = parseCssBlockVars(html, /:root,\s*\[data-theme="dark"\]\s*\{([\s\S]*?)\n\s*\}/);
    const lightVars = parseCssBlockVars(html, /\[data-theme="light"\]\s*\{([\s\S]*?)\n\s*\}/);

    // Verify exact requested palettes
    assert.equal(darkVars['--bg'], '#171717');
    assert.equal(darkVars['--surface'], '#292522');
    assert.equal(darkVars['--ink'], '#f5f1ea');
    assert.equal(darkVars['--accent'], '#d99a68');
    assert.equal(darkVars['--mute'], '#a99b8b');

    assert.equal(lightVars['--bg'], '#f4ebe1');
    assert.equal(lightVars['--surface'], '#fdf8f2');
    assert.equal(lightVars['--ink'], '#23170f');
    assert.equal(lightVars['--accent'], '#6f4e37');

    for (const [label, vars] of [['dark', darkVars], ['light', lightVars]]) {
        for (const fgKey of ['--ink', '--ink-2', '--mute', '--accent']) {
            const ratio = contrastRatio(vars[fgKey], vars['--bg']);
            assert.ok(ratio >= 4.5, `${label} ${fgKey} (${vars[fgKey]}) on --bg (${vars['--bg']}) contrast ${ratio.toFixed(2)} < 4.5`);
            const surfRatio = contrastRatio(vars[fgKey], vars['--surface']);
            assert.ok(surfRatio >= 4.5, `${label} ${fgKey} (${vars[fgKey]}) on --surface (${vars['--surface']}) contrast ${surfRatio.toFixed(2)} < 4.5`);
        }
        const btnRatio = contrastRatio(vars['--btn-ink'], vars['--btn-bg']);
        assert.ok(btnRatio >= 4.5, `${label} button text contrast ${btnRatio.toFixed(2)} < 4.5`);
    }
});

test('local dev server serves /, /brand, /brand.md, and assets safely', async (t) => {
    const srv = await startServer({ port: 0, host: '127.0.0.1' });
    t.after(() => srv.close());

    const homeRes = await fetch(`${srv.url}/`);
    assert.equal(homeRes.status, 200);
    assert.match(homeRes.headers.get('content-type') || '', /text\/html/);
    assert.match(await homeRes.text(), /Madhusudhana Rao/);

    const brandRes = await fetch(`${srv.url}/brand`);
    assert.equal(brandRes.status, 200);
    assert.match(brandRes.headers.get('content-type') || '', /text\/html/);
    assert.match(await brandRes.text(), /Brand Standard/);

    const brandMdRes = await fetch(`${srv.url}/brand.md`);
    assert.equal(brandMdRes.status, 200);
    assert.match(brandMdRes.headers.get('content-type') || '', /text\/markdown/);
    assert.match(await brandMdRes.text(), /Cappuccino/);

    const imgRes = await fetch(`${srv.url}/unnamed.jpg`);
    assert.equal(imgRes.status, 200);
    assert.match(imgRes.headers.get('content-type') || '', /image\/jpeg/);

    const missingRes = await fetch(`${srv.url}/does-not-exist`);
    assert.equal(missingRes.status, 404);

    const traversalStatus = await new Promise((resolveStatus, rejectStatus) => {
        const u = new URL(srv.url);
        http.get({ hostname: u.hostname, port: u.port, path: '/../../etc/passwd' }, (res) => {
            res.resume();
            resolveStatus(res.statusCode);
        }).on('error', rejectStatus);
    });
    assert.equal(traversalStatus, 403);
});
