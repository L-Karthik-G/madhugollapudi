import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = resolve(fileURLToPath(new URL('..', import.meta.url)));

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
};

function resolveRequestPath(urlPathname) {
    const cleanPath = decodeURIComponent(urlPathname.split('?')[0]);
    if (cleanPath === '/' || cleanPath === '') {
        return join(ROOT_DIR, 'index.html');
    }
    if (cleanPath === '/brand' || cleanPath === '/brand/') {
        return join(ROOT_DIR, 'brand.html');
    }
    if (cleanPath === '/brand.md') {
        return join(ROOT_DIR, 'brand.md');
    }
    const trimmed = cleanPath.replace(/^\/+/, '');
    const candidate = resolve(ROOT_DIR, trimmed);
    if (!candidate.startsWith(ROOT_DIR + '/') && candidate !== ROOT_DIR) {
        return null;
    }
    return candidate;
}

export function createSiteServer() {
    return http.createServer(async (req, res) => {
        try {
            const urlPath = req.url || '/';
            let filePath = resolveRequestPath(urlPath);
            if (!filePath) {
                res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Forbidden');
                return;
            }

            let info = await stat(filePath).catch(() => null);
            if (info && info.isDirectory()) {
                filePath = join(filePath, 'index.html');
                info = await stat(filePath).catch(() => null);
            }
            if (!info && !extname(filePath)) {
                const htmlFallback = filePath + '.html';
                const htmlInfo = await stat(htmlFallback).catch(() => null);
                if (htmlInfo && htmlInfo.isFile()) {
                    filePath = htmlFallback;
                    info = htmlInfo;
                }
            }

            if (!info || !info.isFile()) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
                res.end('Not Found');
                return;
            }

            const ext = extname(filePath).toLowerCase();
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';
            const body = await readFile(filePath);
            res.writeHead(200, {
                'Content-Type': contentType,
                'Cache-Control': 'no-store',
            });
            res.end(body);
        } catch (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Internal Server Error');
        }
    });
}

export async function startServer({ port = Number(process.env.PORT || 4173), host = '127.0.0.1' } = {}) {
    const server = createSiteServer();
    await new Promise((resolveReady, rejectReady) => {
        server.once('error', rejectReady);
        server.listen(port, host, () => resolveReady());
    });
    const addr = server.address();
    return {
        server,
        url: `http://${host}:${addr.port}`,
        close: () => new Promise((done) => server.close(() => done())),
    };
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
    const { url } = await startServer();
    console.log(`Serving madhugollapudi at ${url}`);
    console.log(`  Home:  ${url}/`);
    console.log(`  Brand: ${url}/brand`);
    console.log(`  Spec:  ${url}/brand.md`);
}
