/*
 * Modular Vanta.js Waves background controller.
 * Loads Three.js r134 + Vanta Waves on demand and syncs with data-theme changes.
 */

const THREE_URL = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js';
const VANTA_WAVES_URL = 'https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.waves.min.js';

const WAVE_THEMES = {
    dark: {
        color: 0x0e2238,
        shininess: 24,
        waveHeight: 13,
        waveSpeed: 0.65,
        zoom: 0.85,
    },
    light: {
        color: 0xcbd6e2,
        shininess: 18,
        waveHeight: 12,
        waveSpeed: 0.6,
        zoom: 0.85,
    },
};

let effect = null;
let loadPromise = null;

function loadScript(src) {
    return new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
            if (existing.dataset.loaded === 'true') return resolve();
            existing.addEventListener('load', () => resolve(), { once: true });
            existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
            return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = () => {
            script.dataset.loaded = 'true';
            resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load ${src}`));
        document.head.appendChild(script);
    });
}

async function ensureVantaLoaded() {
    if (window.VANTA?.WAVES) return;
    if (!loadPromise) {
        loadPromise = (async () => {
            await loadScript(THREE_URL);
            await loadScript(VANTA_WAVES_URL);
        })();
    }
    return loadPromise;
}

function getActiveTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function destroyVantaWaves() {
    if (effect && typeof effect.destroy === 'function') {
        effect.destroy();
    }
    effect = null;
}

export async function initVantaWaves() {
    const container = document.getElementById('vanta-bg');
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
        await ensureVantaLoaded();
        if (!window.VANTA?.WAVES) return;

        const palette = WAVE_THEMES[getActiveTheme()];
        if (effect && typeof effect.setOptions === 'function') {
            effect.setOptions(palette);
            return;
        }

        destroyVantaWaves();
        effect = window.VANTA.WAVES({
            el: container,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            scale: 1.0,
            scaleMobile: 1.0,
            ...palette,
        });
    } catch {
        // Fallback silently to CSS background color if WebGL or CDN is unavailable.
    }
}

const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
        if (m.attributeName === 'data-theme') {
            initVantaWaves();
            break;
        }
    }
});

observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
});

initVantaWaves();
