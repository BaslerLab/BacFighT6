#!/usr/bin/env node
// BacFighT6 Environment Check - ver. 11.01 (30.11.2026)
// Zero-dependency prerequisite checker for headless CLI, PNG, and MP4 export.

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const strictMode = process.argv.includes('--strict') || process.argv.includes('--video');
const rootDir = __dirname;

const REQUIRED_CORE_FILES = [
    'config.js',
    'script.js',
    'headless.js',
    path.join('libs', 'seedrandom.min.js'),
    path.join('libs', 'msgpack.min.js')
];

function checkNodeVersion() {
    const raw = process.versions.node || '0.0.0';
    const major = parseInt(raw.split('.')[0], 10);
    return { ok: !Number.isNaN(major) && major >= 18, version: raw };
}

function checkCoreFiles() {
    const missing = REQUIRED_CORE_FILES.filter(
        (relPath) => !fs.existsSync(path.join(rootDir, relPath))
    );
    return { ok: missing.length === 0, missing };
}

function checkCanvas() {
    try {
        const resolved = require.resolve('@napi-rs/canvas');
        const mod = require('@napi-rs/canvas');
        if (mod && typeof mod.createCanvas === 'function') {
            return { ok: true, detail: '@napi-rs/canvas loaded', resolved };
        }
        return { ok: false, detail: '@napi-rs/canvas loaded without createCanvas()' };
    } catch (err) {
        return { ok: false, detail: err && err.message ? err.message : String(err) };
    }
}

function checkFfmpeg() {
    const ffmpegBin = process.env.FFMPEG_PATH || 'ffmpeg';
    const res = spawnSync(ffmpegBin, ['-hide_banner', '-encoders'], {
        encoding: 'utf8',
        windowsHide: true
    });

    if (res.error) {
        return {
            ok: false,
            bin: ffmpegBin,
            reason: res.error.code === 'ENOENT' ? 'binary not found' : res.error.message
        };
    }
    if (res.status !== 0) {
        return {
            ok: false,
            bin: ffmpegBin,
            reason: `exited with status ${res.status}`
        };
    }

    const stdout = res.stdout || '';
    const hasLibx264 = /\blibx264\b/.test(stdout);
    if (!hasLibx264) {
        return {
            ok: false,
            bin: ffmpegBin,
            reason: 'ffmpeg found, but libx264 encoder is missing'
        };
    }

    return { ok: true, bin: ffmpegBin };
}

const nodeCheck = checkNodeVersion();
const coreFilesCheck = checkCoreFiles();
const coreReady = nodeCheck.ok && coreFilesCheck.ok;

const canvasCheck = checkCanvas();
const pngReady = coreReady && canvasCheck.ok;

const ffmpegCheck = checkFfmpeg();
const videoReady = pngReady && ffmpegCheck.ok;

console.log('==================================================');
console.log(' BacFighT6 Environment Check (ver. 11.01 - 30.11.2026)');
console.log('==================================================');
console.log(`Node.js:          v${nodeCheck.version} ${nodeCheck.ok ? '(OK, >= 18)' : '(ERROR: requires Node.js >= 18)'}`);
if (!coreFilesCheck.ok) {
    console.log(`Core Files:       [MISSING] ${coreFilesCheck.missing.join(', ')}`);
} else {
    console.log('Core Files:       [OK]');
}
console.log(`Core Headless:    ${coreReady ? '[OK]' : '[MISSING]'} (.tsv metrics, _report.txt, .bft6 history)`);
console.log(`PNG Export:       ${pngReady ? '[OK]' : '[MISSING]'} (-images true; requires @napi-rs/canvas)`);
console.log(`MP4 Video Export: ${videoReady ? '[OK]' : '[MISSING]'} (-video true; requires @napi-rs/canvas + ffmpeg with libx264)`);

if (!canvasCheck.ok) {
    console.log('\nTo enable PNG / MP4 rendering:');
    console.log('  npm ci   # or: npm install');
    console.log(`  (Detail: ${canvasCheck.detail})`);
} else {
    console.log(`\ncanvas module:    ${canvasCheck.resolved}`);
}

if (!ffmpegCheck.ok) {
    console.log(`\nMP4 export unavailable (${ffmpegCheck.bin}: ${ffmpegCheck.reason}).`);
    console.log('Install ffmpeg with libx264 or set FFMPEG_PATH=/path/to/ffmpeg:');
    console.log('  - Ubuntu / Debian: sudo apt-get update && sudo apt-get install -y ffmpeg');
    console.log('  - macOS:           brew install ffmpeg');
    console.log('  - Windows:         winget install Gyan.FFmpeg');
    console.log('  - conda/mamba/pixi: conda install -c conda-forge ffmpeg');
} else {
    console.log(`ffmpeg binary:    ${ffmpegCheck.bin} (libx264 available)`);
}

if (!coreReady) {
    process.exit(1);
}
if (strictMode && (!pngReady || !videoReady)) {
    process.exit(1);
}
process.exit(0);
