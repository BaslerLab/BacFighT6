// BacFighT6 CLI Headless Engine - ver. 11.01 (30.11.2026)
// Developed by Marek Basler (https://www.biozentrum.unibas.ch/basler) with Antigravity
// Licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)

const v8 = require('v8');
const { spawn } = require('child_process');

// Auto-restart with 8GB RAM if the memory limit is too low (prevents V8 heap crashes with 1200MB buffers)
const currentLimitMB = Math.round(v8.getHeapStatistics().heap_size_limit / 1024 / 1024);
if (currentLimitMB < 8000) {
    if (process.argv.includes('--worker') || process.argv.includes('-worker')) {
        console.warn(`[Boot] Worker V8 Memory limit is ${currentLimitMB}MB (< 8000MB); skipping auto-respawn to preserve IPC.`);
    } else {
        console.log(`[Boot] V8 Memory limit is ${currentLimitMB}MB. Auto-restarting with 8192MB to prevent crashes...`);
        const args = ['--max-old-space-size=8192', __filename, ...process.argv.slice(2)];
        const child = spawn(process.execPath, args, { stdio: 'inherit' });
        child.on('exit', code => process.exit(code));
        return; // Stop execution in the original process
    }
}

const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const path = require('path');
const seedrandom = require('./libs/seedrandom.min.js');
const canvasBridge = require('./canvas_bridge.js');

// 1. Setup global mocks to simulate the browser environment
globalThis.__HEADLESS_CLI__ = true;
global.Math.seedrandom = seedrandom;
// Start performance.now at 1 to initialize UI once, then freeze it to completely disable the massive overhead of headless drawGrid loops
global.performance = { now: () => 1 };
if (typeof global.Event === 'undefined') {
    global.Event = class Event {
        constructor(type, options = {}) {
            this.type = type;
            Object.assign(this, options);
        }
    };
}

let urlParamStr = '';
let cliRawParamsStr = '';
let settingsFilePath = null;
let arenaFilePath = null;
global.__isWorkerMode = false;
global.outputDir = '.';
global.stopOnWinner = false;
global.useOptimized = true;
global.cliPrefixFlag = null;
global.cliImagesFlag = null;
global.cliImageSizeFlag = null;
global.cliVideoFlag = null;
global.cliVideoFpsFlag = null;
global.cliVideoPresetFlag = null;
global.cliVideoCrfFlag = null;
global.cliVideoThreadsFlag = null;
global.cliVideoPixFmtFlag = null;
global.cliVerboseFlag = false;
globalThis.__cliVerboseFlag = false;
globalThis.__earlyValidationResult = null;
global.cliStrictFlag = false;
global.__cliTsvRateFlag = null;
global.cliExportFinalArenaFlag = null;
global.cliWebAppBaseUrl = 'https://baslerlab.github.io/BacFighT6/index.html';

function parseBoolArg(val) {
    return String(val).trim().toLowerCase() === 'true';
}

function normalizeFlag(arg) {
    if (arg.startsWith('--')) return '-' + arg.slice(2);
    return arg;
}

class DummyPath2D {
    moveTo() {}
    lineTo() {}
    closePath() {}
}
global.Path2D = DummyPath2D;

function applyCliArgs(argvList) {
    urlParamStr = '';
    cliRawParamsStr = '';
    settingsFilePath = null;
    arenaFilePath = null;
    global.outputDir = '.';
    global.stopOnWinner = false;
    global.useOptimized = true;
    global.cliPrefixFlag = null;
    global.cliImagesFlag = null;
    global.cliImageSizeFlag = null;
    global.cliVideoFlag = null;
    global.cliVideoFpsFlag = null;
    global.cliVideoPresetFlag = null;
    global.cliVideoCrfFlag = null;
    global.cliVideoThreadsFlag = null;
    global.cliVideoPixFmtFlag = null;
    global.cliVerboseFlag = false;
    globalThis.__cliVerboseFlag = false;
    globalThis.__earlyValidationResult = null;
    global.cliStrictFlag = false;
    global.__cliTsvRateFlag = null;
    global.cliExportFinalArenaFlag = null;
    global.__cliSettingsFilePath = null;
    global.__cliArenaFilePath = null;
    globalThis.__settingsDataTableRecordRate = null;
    global.cliWebAppBaseUrl = 'https://baslerlab.github.io/BacFighT6/index.html';
    global.__createCanvasElement = null;
    global.Path2D = DummyPath2D;

    for (let i = 0; i < argvList.length; i++) {
        const rawArg = argvList[i];
        const flag = normalizeFlag(rawArg);
        if (flag === '-h' || flag === '-help') {
            console.log([
                'BacFighT6 Headless CLI (ver. 11.01 - 30.11.2026)',
                'Usage: node --max-old-space-size=8192 headless.js [OPTIONS] "URL_Params"',
                'Options:',
                '  -output <dir>                        Output directory (default .)',
                '  -prefix <name>                       Custom output file prefix',
                '  -winner <true|false>                 Stop early when <= 1 live strain remains (default false)',
                '  -optimized <true|false>              Load optimized_functions.js (default true)',
                '  -settings <file.tsv>                 Load WebApp _settings.tsv before applying URL overrides',
                '  -arena <file.tsv>                    Load custom hex layout TSV (q\\tr\\ttype)',
                '  -params_file <file.txt>              Load URL parameter string from a file',
                '  -tsv_rate <N>                        Record _data_table.tsv rows every N steps (default Simulation_History_Record_Rate)',
                '  -export_final_arena <true|file.tsv|false>  Export final live/barrier hex layout TSV',
                '  -strict <true|false>                 Treat configuration/physiological warnings as fatal errors',
                '  -verbose <true|false>                Print diagnostic RNG/DEBUG logs in CLI mode (default false)',
                '  -images <true|false>                 Export image_XXXXX.png frames',
                '  -imagesize <px>                      Image/video width & height in px (default 1000)',
                '  -video <true|false>                  Encode <prefix>_video.mp4 via ffmpeg',
                '  -fps <N>                             Video FPS (default 30)',
                '  -vpreset <preset>                    ffmpeg x264 preset',
                '  -crf <N>                             ffmpeg CRF quality',
                '  -vthreads <N>                        ffmpeg thread count',
                '  -pix_fmt <fmt>                       ffmpeg pixel format (default yuv420p; e.g. yuv444p)',
                '  -webapp_url <url>                    Base URL for _webapp_link.txt'
            ].join('\n'));
            process.exit(0);
        } else if (flag === '-worker') {
            global.__isWorkerMode = true;
        } else if (flag === '-output' && i + 1 < argvList.length) {
            global.outputDir = argvList[++i];
        } else if (flag === '-prefix' && i + 1 < argvList.length) {
            global.cliPrefixFlag = argvList[++i];
        } else if (flag === '-winner' && i + 1 < argvList.length) {
            global.stopOnWinner = parseBoolArg(argvList[++i]);
        } else if (flag === '-optimized' && i + 1 < argvList.length) {
            global.useOptimized = argvList[++i].toLowerCase() !== 'false';
        } else if (flag === '-strict' && i + 1 < argvList.length) {
            global.cliStrictFlag = parseBoolArg(argvList[++i]);
        } else if (flag === '-verbose' && i + 1 < argvList.length) {
            global.cliVerboseFlag = parseBoolArg(argvList[++i]);
            globalThis.__cliVerboseFlag = global.cliVerboseFlag;
        } else if (flag === '-tsv_rate' && i + 1 < argvList.length) {
            const parsedRate = parseInt(argvList[++i], 10);
            if (!Number.isNaN(parsedRate) && parsedRate >= 1) {
                global.__cliTsvRateFlag = parsedRate;
            }
        } else if (flag === '-export_final_arena' && i + 1 < argvList.length) {
            const rawExportVal = String(argvList[++i]).trim();
            const lowerExportVal = rawExportVal.toLowerCase();
            if (lowerExportVal === '' || lowerExportVal === 'false' || lowerExportVal === '0' || lowerExportVal === 'null') {
                global.cliExportFinalArenaFlag = null;
            } else {
                global.cliExportFinalArenaFlag = rawExportVal;
            }
        } else if (flag === '-params_file' && i + 1 < argvList.length) {
            const paramsFilePath = argvList[++i];
            if (!fs.existsSync(paramsFilePath)) {
                throw new Error(`Parameters file not found: ${paramsFilePath}`);
            }
            const rawFileParams = fs.readFileSync(paramsFilePath, 'utf8').trim();
            const cleanedFileParams = rawFileParams.startsWith('?') ? rawFileParams.slice(1) : rawFileParams;
            if (cleanedFileParams.length > 0) {
                if (urlParamStr.length > 0) urlParamStr += '&';
                urlParamStr += cleanedFileParams;
                if (cliRawParamsStr.length > 0) cliRawParamsStr += '&';
                cliRawParamsStr += cleanedFileParams;
            }
        } else if (flag === '-settings' && i + 1 < argvList.length) {
            settingsFilePath = argvList[++i];
            global.__cliSettingsFilePath = settingsFilePath;
            if (urlParamStr.length > 0) urlParamStr += '&';
            urlParamStr += 'settingsFileURL=' + encodeURIComponent(settingsFilePath);
        } else if (flag === '-arena' && i + 1 < argvList.length) {
            arenaFilePath = argvList[++i];
            global.__cliArenaFilePath = arenaFilePath;
            if (urlParamStr.length > 0) urlParamStr += '&';
            urlParamStr += 'arenaFileURL=' + encodeURIComponent(arenaFilePath);
        } else if (flag === '-images' && i + 1 < argvList.length) {
            global.cliImagesFlag = parseBoolArg(argvList[++i]);
        } else if (flag === '-imagesize' && i + 1 < argvList.length) {
            const parsedSize = parseInt(argvList[++i], 10);
            if (!Number.isNaN(parsedSize) && parsedSize > 0) {
                global.cliImageSizeFlag = parsedSize;
            }
        } else if (flag === '-video' && i + 1 < argvList.length) {
            global.cliVideoFlag = parseBoolArg(argvList[++i]);
        } else if (flag === '-fps' && i + 1 < argvList.length) {
            const parsedFps = parseFloat(argvList[++i]);
            if (!Number.isNaN(parsedFps) && parsedFps > 0) {
                global.cliVideoFpsFlag = parsedFps;
            }
        } else if (flag === '-vpreset' && i + 1 < argvList.length) {
            global.cliVideoPresetFlag = argvList[++i];
        } else if (flag === '-crf' && i + 1 < argvList.length) {
            const parsedCrf = parseInt(argvList[++i], 10);
            if (!Number.isNaN(parsedCrf) && parsedCrf >= 0) {
                global.cliVideoCrfFlag = parsedCrf;
            }
        } else if (flag === '-vthreads' && i + 1 < argvList.length) {
            const parsedThreads = parseInt(argvList[++i], 10);
            if (!Number.isNaN(parsedThreads) && parsedThreads > 0) {
                global.cliVideoThreadsFlag = parsedThreads;
            }
        } else if (flag === '-pix_fmt' && i + 1 < argvList.length) {
            global.cliVideoPixFmtFlag = argvList[++i];
        } else if (flag === '-webapp_url' && i + 1 < argvList.length) {
            global.cliWebAppBaseUrl = argvList[++i];
        } else {
            const cleaned = rawArg.startsWith('?') ? rawArg.slice(1) : rawArg;
            if (cleaned.length > 0) {
                if (urlParamStr.length > 0) urlParamStr += '&';
                urlParamStr += cleaned;
                if (cliRawParamsStr.length > 0) cliRawParamsStr += '&';
                cliRawParamsStr += cleaned;
            }
        }
    }

    const cliUrlParams = new URLSearchParams(cliRawParamsStr);
    const cliUrlParamKeys = new Set();
    const cliUrlParamMap = {};
    cliUrlParams.forEach((value, key) => {
        if (key !== 'settingsFileURL' && key !== 'arenaFileURL' && key !== 'sessionFileURL') {
            cliUrlParamKeys.add(key);
        }
        cliUrlParamMap[key] = value;
    });

    global.__cliUrlParamKeys = cliUrlParamKeys;
    global.__cliUrlParamMap = cliUrlParamMap;
    global.__settingsFileMap = null;
    if (!global.window) {
        global.window = {
            location: { search: '?' + urlParamStr },
            addEventListener: () => {},
            dispatchEvent: () => {}
        };
    } else {
        global.window.location.search = '?' + urlParamStr;
    }
}

applyCliArgs(process.argv.slice(2));
global.__applyCliArgs = applyCliArgs;
global.navigator = { locks: { request: async (name, cb) => { await cb(); } } };

global.fetch = async function(url) {
    return {
        ok: true,
        text: async () => {
            const rawText = fs.readFileSync(url, 'utf8');
            if (settingsFilePath && url === settingsFilePath) {
                global.__settingsFileMap = canvasBridge.parseSettingsTsvMap(rawText);
                const urlKeys = global.__cliUrlParamKeys;
                if (urlKeys && urlKeys.size > 0) {
                    return canvasBridge.filterSettingsTsvByKeys(rawText, urlKeys);
                }
            }
            return rawText;
        },
        arrayBuffer: async () => new Uint8Array(fs.readFileSync(url)).buffer
    };
};

global.indexedDB = {
    open: () => {
        const req = {};
        const dbMock = {
            transaction: () => {
                const tx = {
                    objectStore: () => ({
                        clear: () => {
                            const clearReq = {};
                            process.nextTick(() => clearReq.onsuccess && clearReq.onsuccess());
                            return clearReq;
                        },
                        put: () => {}
                    })
                };
                process.nextTick(() => tx.oncomplete && tx.oncomplete());
                return tx;
            },
            close: () => {}
        };
        process.nextTick(() => req.onsuccess && req.onsuccess({ target: { result: dbMock } }));
        return req;
    },
    deleteDatabase: () => {
        const req = {};
        process.nextTick(() => req.onsuccess && req.onsuccess());
        return req;
    },
    databases: async () => []
};

global.Path2D = class {
    moveTo() {}
    lineTo() {}
    closePath() {}
};

// Optional canvas factory: swapped to @napi-rs/canvas only when PNG/video export is enabled
global.__createCanvasElement = null;

// We need a robust DOM element mock that stores values
class MockElement {
    constructor(id) {
        this.id = id;
        this.value = '0'; // default to string '0' to avoid NaN if parsed
        this.checked = false;
        this.classList = { add: () => {}, remove: () => {}, toggle: () => {} };
        this.style = {};
        this.textContent = '';
        this.innerHTML = '';
        this.disabled = false;
        this._listeners = {};
        if (id.toLowerCase().includes('checkbox')) {
            this.type = 'checkbox';
        }
    }
    addEventListener(type, fn) {
        // Dispatch arenaGridRadiusInput changes so -settings + URL overrides resize CellMap before -arena loads
        if (this.id === 'arenaGridRadiusInput' && type === 'input' && typeof fn === 'function') {
            if (!this._listeners[type]) this._listeners[type] = [];
            if (!this._listeners[type].includes(fn)) {
                this._listeners[type].push(fn);
            }
        }
    }
    dispatchEvent(ev) {
        if (ev && ev.type && this._listeners[ev.type]) {
            for (const fn of this._listeners[ev.type]) {
                fn(ev);
            }
        }
    }
    getContext() {
        return {
            createImageData: () => ({ data: [] }),
            putImageData: () => {},
            clearRect: () => {},
            beginPath: () => {},
            moveTo: () => {},
            lineTo: () => {},
            closePath: () => {},
            fill: () => {},
            stroke: () => {},
            fillRect: () => {},
            fillText: () => {},
            drawImage: () => {}
        };
    }
}

const mockedElements = {};
global.__resetMockDomForNextJob = function() {
    for (const el of Object.values(mockedElements)) {
        el.value = '0';
        el.checked = false;
        el.textContent = '';
        el.innerHTML = '';
        el.disabled = false;
        el.style = {};
        if (el.id && el.id.toLowerCase().includes('checkbox')) {
            el.type = 'checkbox';
        }
    }
};
global.document = {
    getElementById: (id) => {
        if (!mockedElements[id]) mockedElements[id] = new MockElement(id);
        return mockedElements[id];
    },
    createElement: (tag) => {
        if (tag === 'canvas' && global.__createCanvasElement) {
            return global.__createCanvasElement();
        }
        return new MockElement('temp');
    },
    addEventListener: () => {}, // For DOMContentLoaded
    querySelectorAll: () => [],
    querySelector: () => new MockElement('temp')
};

global.OffscreenCanvas = class {
    getContext() {
        return {
            createImageData: () => ({ data: [] }),
            putImageData: () => {},
            clearRect: () => {},
            beginPath: () => {},
            moveTo: () => {},
            lineTo: () => {},
            closePath: () => {},
            fill: () => {},
            stroke: () => {}
        };
    }
};

// 2. Load the actual web app source code files
const configCode = fs.readFileSync(path.join(__dirname, 'config.js'), 'utf8');
let scriptCode = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');

// Optional optimizations: inject functions from optimized_functions.js into scriptCode.
if (global.useOptimized) {
    try {
        scriptCode += fs.readFileSync(path.join(__dirname, 'optimized_functions.js'), 'utf8');
    } catch (e) {
        // No optimized_functions.js - use original script.js (no-op)
    }
}

// Inject some variables that were defined locally inside DOMContentLoaded but are used globally
scriptCode = `
global.historyStepBackButton = document.getElementById('historyStepBackButton');
global.historyStepForwardButton = document.getElementById('historyStepForwardButton');
` + scriptCode;

// 3. Execution Engine Code (Appended and evaluated together to share scope)
global.__HEADLESS_CRITICAL_ONLY = false;
const cliCode = `
const fs = require('fs');
const path = require('path');
const msgpack = require(${JSON.stringify(path.join(__dirname, 'libs/msgpack.min.js'))});
const canvasBridge = require(${JSON.stringify(path.join(__dirname, 'canvas_bridge.js'))});

const __origSetTimeout = global.setTimeout;
let bft6Fd = null;
let bft6ArrayLengthPos = 0;
let bft6TotalFrames = 0;
let __cliEarlyStopMessage = null;

let __cliImageExportActive = false;
let __cliSavePngs = false;
let __cliSaveVideo = false;
let __cliImagesDir = null;
let __cliVideoWriter = null;
let __cliVideoWritePromise = Promise.resolve();
let __cliExportedFrames = 0;

// --- Direct Zero-Allocation MsgPack Streaming Encoder for .bft6 ---
const _MP_MAP19_HDR = new Uint8Array([0xde, 0x00, 0x13]);
const _MP_CELL_ARR32_HDR = new Uint8Array([0xdc, 0x00, 0x20]);
const _MP_KEYS = {};
for (const k of [
    'simulationStepCount', 'rngDrawCountAtStep', 'nextCellId', 'cumulativeFirings',
    'cumulativeKills', 'cumulativeLyses', 'totalCPRGConverted', 'remainingCPRGSubstrate',
    'totalActiveLacZReleased', 'firingsThisStep', 'killedThisStep', 'lysedThisStep',
    'activeFiringsThisStep', 'attackerAiGrid', 'preyAiGrid', 'preyToxinNLGrid',
    'preyToxinLGrid', 'cells', 'isOffloaded',
    'attacker', 'prey', 'defender', 'directionIndex', 'isPrecise'
]) {
    _MP_KEYS[k] = new Uint8Array(msgpack.encode(k));
}

let _mpBuf = Buffer.allocUnsafe(4 * 1024 * 1024);
let _mpPos = 0;
let _mpLastCapturedStep = -1;
let _mpCoordCache = null;
let _mpCoordCacheRadius = -1;
let _mpGridIdxScratch = new Int32Array(0);
let _mpGridValScratch = new Float64Array(0);

function _mpEnsureCap(extra) {
    if (_mpPos + extra <= _mpBuf.length) return;
    let newLen = _mpBuf.length * 2;
    while (newLen < _mpPos + extra) newLen *= 2;
    const next = Buffer.allocUnsafe(newLen);
    _mpBuf.copy(next, 0, 0, _mpPos);
    _mpBuf = next;
}

function _mpFlushToFd(force = false) {
    if (!bft6Fd) return;
    if (_mpPos > 0 && (force || _mpPos >= 1024 * 1024)) {
        fs.writeSync(bft6Fd, _mpBuf, 0, _mpPos);
        _mpPos = 0;
    }
}

function _mpWriteBytes(u8) {
    const len = u8.length;
    _mpEnsureCap(len);
    _mpBuf.set(u8, _mpPos);
    _mpPos += len;
}

function _mpWriteInt32(n) {
    _mpEnsureCap(5);
    if (n >= 0) {
        if (n < 128) { _mpBuf[_mpPos++] = n; }
        else if (n < 256) { _mpBuf[_mpPos++] = 0xcc; _mpBuf[_mpPos++] = n; }
        else if (n < 65536) { _mpBuf[_mpPos++] = 0xcd; _mpBuf[_mpPos++] = (n >>> 8) & 0xff; _mpBuf[_mpPos++] = n & 0xff; }
        else { _mpBuf[_mpPos++] = 0xce; _mpBuf.writeUInt32BE(n >>> 0, _mpPos); _mpPos += 4; }
    } else {
        if (n >= -32) { _mpBuf[_mpPos++] = 0x100 + n; }
        else if (n >= -128) { _mpBuf[_mpPos++] = 0xd0; _mpBuf[_mpPos++] = n & 0xff; }
        else if (n >= -32768) { _mpBuf[_mpPos++] = 0xd1; _mpBuf.writeInt16BE(n, _mpPos); _mpPos += 2; }
        else { _mpBuf[_mpPos++] = 0xd2; _mpBuf.writeInt32BE(n, _mpPos); _mpPos += 4; }
    }
}

function _mpWriteNum(val) {
    const n = val | 0;
    if (val === n) {
        _mpWriteInt32(n);
    } else {
        _mpEnsureCap(9);
        _mpBuf[_mpPos++] = 0xcb;
        _mpBuf.writeDoubleBE(val, _mpPos);
        _mpPos += 8;
    }
}

function _mpWriteStr(str) {
    if (str === null || str === undefined) {
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = 0xc0;
        return;
    }
    const byteLen = Buffer.byteLength(str, 'utf8');
    _mpEnsureCap(byteLen + 5);
    if (byteLen < 32) {
        _mpBuf[_mpPos++] = 0xa0 | byteLen;
    } else if (byteLen < 256) {
        _mpBuf[_mpPos++] = 0xd9;
        _mpBuf[_mpPos++] = byteLen;
    } else if (byteLen < 65536) {
        _mpBuf[_mpPos++] = 0xda;
        _mpBuf.writeUInt16BE(byteLen, _mpPos);
        _mpPos += 2;
    } else {
        _mpBuf[_mpPos++] = 0xdb;
        _mpBuf.writeUInt32BE(byteLen >>> 0, _mpPos);
        _mpPos += 4;
    }
    _mpPos += _mpBuf.write(str, _mpPos, byteLen, 'utf8');
}

function _mpWriteArrayHeader(len) {
    _mpEnsureCap(5);
    if (len < 16) {
        _mpBuf[_mpPos++] = 0x90 | len;
    } else if (len < 65536) {
        _mpBuf[_mpPos++] = 0xdc;
        _mpBuf.writeUInt16BE(len, _mpPos);
        _mpPos += 2;
    } else {
        _mpBuf[_mpPos++] = 0xdd;
        _mpBuf.writeUInt32BE(len >>> 0, _mpPos);
        _mpPos += 4;
    }
}

function _mpWriteTypeTriplet(keyMp, obj) {
    _mpWriteBytes(keyMp);
    _mpEnsureCap(1);
    _mpBuf[_mpPos++] = 0x83;
    _mpWriteBytes(_MP_KEYS.attacker); _mpWriteNum(obj.attacker);
    _mpWriteBytes(_MP_KEYS.prey);     _mpWriteNum(obj.prey);
    _mpWriteBytes(_MP_KEYS.defender); _mpWriteNum(obj.defender);
}

function _mpEnsureCoordCache(radius, maxCells) {
    if (_mpCoordCache && _mpCoordCacheRadius === radius) return;
    _mpCoordCacheRadius = radius;
    _mpCoordCache = new Array(maxCells);
    const w = (radius * 2) + 1;
    for (let q = -radius; q <= radius; q++) {
        const rMin = Math.max(-radius, -q - radius);
        const rMax = Math.min(radius, -q + radius);
        const rowBase = (q + radius) * w + radius;
        for (let r = rMin; r <= rMax; r++) {
            const idx = rowBase + r;
            const s = (coordKeyCache && coordKeyCache[idx]) ? coordKeyCache[idx] : (q + ',' + r);
            _mpCoordCache[idx] = new Uint8Array(msgpack.encode(s));
        }
    }
    if (_mpGridIdxScratch.length < maxCells) {
        _mpGridIdxScratch = new Int32Array(maxCells);
        _mpGridValScratch = new Float64Array(maxCells);
    }
}

function _mpWriteFloatGrid(keyMp, gridObj) {
    _mpWriteBytes(keyMp);
    if (!gridObj.hasNonZero || gridObj.minQ > gridObj.maxQ) {
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = 0x90;
        return;
    }
    const rad = gridObj.radius;
    const w = gridObj.width;
    const gArr = gridObj.grid;
    _mpEnsureCoordCache(rad, gridObj.maxCells);

    let count = 0;
    for (let q = gridObj.minQ; q <= gridObj.maxQ; q++) {
        const rMin = Math.max(gridObj.minR, -rad, -q - rad);
        const rMax = Math.min(gridObj.maxR, rad, -q + rad);
        const rowBase = (q + rad) * w + rad;
        for (let r = rMin; r <= rMax; r++) {
            const idx = rowBase + r;
            const val = gArr[idx];
            if (val > 0) {
                _mpGridIdxScratch[count] = idx;
                _mpGridValScratch[count] = val;
                count++;
            }
        }
    }

    _mpWriteArrayHeader(count);
    for (let i = 0; i < count; i++) {
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = 0x92;
        _mpWriteBytes(_mpCoordCache[_mpGridIdxScratch[i]]);
        _mpWriteNum(_mpGridValScratch[i]);
    }
}

function captureFullState() {
    if (!bft6Fd) return;
    if (simState.simulationStepCount === _mpLastCapturedStep) return;
    _mpLastCapturedStep = simState.simulationStepCount;

    _mpWriteBytes(_MP_MAP19_HDR);

    _mpWriteBytes(_MP_KEYS.simulationStepCount);     _mpWriteNum(simState.simulationStepCount);
    _mpWriteBytes(_MP_KEYS.rngDrawCountAtStep);      _mpWriteNum(simState.rngDrawCount);
    _mpWriteBytes(_MP_KEYS.nextCellId);              _mpWriteNum(simState.nextCellId);
    _mpWriteBytes(_MP_KEYS.cumulativeFirings);       _mpWriteNum(simState.cumulativeFirings);
    _mpWriteTypeTriplet(_MP_KEYS.cumulativeKills, simState.cumulativeKills);
    _mpWriteTypeTriplet(_MP_KEYS.cumulativeLyses, simState.cumulativeLyses);
    _mpWriteBytes(_MP_KEYS.totalCPRGConverted);      _mpWriteNum(simState.totalCPRGConverted);
    _mpWriteBytes(_MP_KEYS.remainingCPRGSubstrate);  _mpWriteNum(simState.remainingCPRGSubstrate);
    _mpWriteBytes(_MP_KEYS.totalActiveLacZReleased); _mpWriteNum(simState.totalActiveLacZReleased);
    _mpWriteBytes(_MP_KEYS.firingsThisStep);         _mpWriteNum(simState.firingsThisStep);
    _mpWriteTypeTriplet(_MP_KEYS.killedThisStep, simState.killedThisStep);
    _mpWriteTypeTriplet(_MP_KEYS.lysedThisStep, simState.lysedThisStep);

    // activeFiringsThisStep
    _mpWriteBytes(_MP_KEYS.activeFiringsThisStep);
    const afMap = simState.activeFiringsThisStep;
    _mpWriteArrayHeader(afMap.size);
    if (afMap.size > 0) {
        for (const [id, info] of afMap.entries()) {
            _mpEnsureCap(2);
            _mpBuf[_mpPos++] = 0x92;
            _mpWriteStr(id);
            _mpBuf[_mpPos++] = 0x82;
            _mpWriteBytes(_MP_KEYS.directionIndex); _mpWriteNum(info.directionIndex);
            _mpWriteBytes(_MP_KEYS.isPrecise);      _mpEnsureCap(1); _mpBuf[_mpPos++] = info.isPrecise ? 0xc3 : 0xc2;
        }
    }

    _mpWriteFloatGrid(_MP_KEYS.attackerAiGrid, simState.attackerAiGrid);
    _mpWriteFloatGrid(_MP_KEYS.preyAiGrid, simState.preyAiGrid);
    _mpWriteFloatGrid(_MP_KEYS.preyToxinNLGrid, simState.preyToxinNLGrid);
    _mpWriteFloatGrid(_MP_KEYS.preyToxinLGrid, simState.preyToxinLGrid);

    // cells (32-element schema array in exact insertionList order)
    _mpWriteBytes(_MP_KEYS.cells);
    const cellsMap = simState.cells;
    const cellCount = cellsMap.size;
    _mpWriteArrayHeader(cellCount);
    const arr = cellsMap.insertionList;
    const arrLen = arr.length;
    for (let i = 0; i < arrLen; i++) {
        const c = arr[i];
        if (c === null) continue;
        _mpWriteBytes(_MP_CELL_ARR32_HDR);
        _mpWriteNum(c.q);
        _mpWriteNum(c.r);
        _mpWriteNum(c.typeInt);
        _mpWriteNum(c.idNum !== undefined ? c.idNum : 0);
        _mpWriteNum(c.movementCooldown);
        _mpWriteNum(c.replicationCooldown);
        _mpWriteNum(c.accumulatedNonLyticToxins);
        _mpWriteNum(c.accumulatedLyticToxins);
        _mpWriteNum(c.accumulatedPreyToxinNL);
        _mpWriteNum(c.accumulatedPreyToxinL);
        _mpEnsureCap(22);
        _mpBuf[_mpPos++] = c.isDead ? 0xc3 : 0xc2;
        _mpBuf[_mpPos++] = c.isLysing ? 0xc3 : 0xc2;
        _mpWriteNum(c.lysisTimer);
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = c.isEffectivelyGone ? 0xc3 : 0xc2;
        _mpWriteNum(c.t6ssFireCooldownTimer);
        _mpWriteStr(c.sensedAttackFromKey);
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = c.isRetaliating ? 0xc3 : 0xc2;
        _mpWriteStr(c.retaliationTargetKey);
        _mpWriteNum(c.retaliationsRemainingThisBurst);
        _mpWriteNum(c.currentMaxRetaliationsForBurst);
        _mpWriteNum(c.t6ssRandomFireCooldownTimer);
        _mpWriteNum(c.capsuleLayers);
        _mpWriteNum(c.capsuleCooldown);
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = c.isFormingCapsule ? 0xc3 : 0xc2;
        _mpWriteNum(c.kills);
        _mpWriteNum(c.lyses);
        _mpWriteNum(c.claimedReplicationRewards);
        _mpWriteNum(c.internalPreyToxinNL);
        _mpWriteNum(c.internalPreyToxinL);
        _mpEnsureCap(1);
        _mpBuf[_mpPos++] = c.isPreyToxinProducer ? 0xc3 : 0xc2;
        if (c.preyToxinLysisThreshold === null || c.preyToxinLysisThreshold === undefined) {
            _mpEnsureCap(1);
            _mpBuf[_mpPos++] = 0xc0;
        } else {
            _mpWriteNum(c.preyToxinLysisThreshold);
        }
        _mpWriteNum(c.continuousToxinProduced);
    }

    _mpWriteBytes(_MP_KEYS.isOffloaded);
    _mpEnsureCap(1);
    _mpBuf[_mpPos++] = 0xc2;

    bft6TotalFrames++;
    _mpFlushToFd(false);
}

async function offloadHistoryToDB() {
    if (!bft6Fd) return;
    _mpFlushToFd(true);
    if (simState.optimizedHistoryFrames.size > 0) {
        const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
        for (const key of allKeys) {
            const frame = simState.optimizedHistoryFrames.get(key);
            const encoded = msgpack.encode(frame);
            fs.writeSync(bft6Fd, encoded);
            bft6TotalFrames++;
        }
        simState.optimizedHistoryFrames.clear();
    }
    simState.capturedHistoryTotalSize = 0;
}

async function runCLI() {
    console.log("==================================================");
    console.log(" BacFighT6 CLI Headless Engine (ver. 11.01 - 30.11.2026)");
    console.log("==================================================");
    console.log("Settings Source: ", global.window.location.search);

    if (global.__cliSettingsFilePath && !fs.existsSync(global.__cliSettingsFilePath)) {
        throw new Error("Settings file not found: " + global.__cliSettingsFilePath);
    }
    if (global.__cliArenaFilePath && !fs.existsSync(global.__cliArenaFilePath)) {
        throw new Error("Arena file not found: " + global.__cliArenaFilePath);
    }

    // Prevent UI banner/toast clear timers registered during init from keeping Node alive for 6s on exit
    global.setTimeout = (fn, delay) => { };

    if (global.cliVerboseFlag) {
        console.log("DEBUG: Calling initializeSimulationCore...");
    }
    globalThis.__earlyValidationResult = null;
    await initializeSimulationCore();

    const urlInfo = globalThis.__lastUrlValidationInfo || { unknownUrlKeys: [], unknownPresetName: null, unknownTsvKeys: [] };
    const urlMapEarly = global.__cliUrlParamMap || {};
    const hasCustomArenaCells = simState.cells.size > 0 && Boolean(global.__cliArenaFilePath || urlMapEarly.cellsData || urlMapEarly.arenaFileURL);
    const unknownAll = [...(urlInfo.unknownUrlKeys || []), ...(urlInfo.unknownTsvKeys || [])];
    const validation = globalThis.__earlyValidationResult
        ? globalThis.__earlyValidationResult
        : (typeof validateSimulationConfig === 'function'
            ? validateSimulationConfig(simState.config, {
                strict: Boolean(global.cliStrictFlag),
                unknownKeys: unknownAll,
                unknownPreset: urlInfo.unknownPresetName,
                hasCustomArenaCells: hasCustomArenaCells
            })
            : null);
    if (validation) {
        for (const w of validation.warnings) {
            console.warn("[Warning] " + w);
        }
        if (validation.errors.length > 0) {
            throw new Error("Invalid simulation configuration:\\n  - " + validation.errors.join("\\n  - "));
        }
    }

    // Ensure CellMap, FloatGrids, and neighborCacheIdx match final Arena_Radius
    // (covers default radius 20 and -settings + -arena runs where updateMainCanvasSizing was stubbed)
    ensureDataStructuresSize();
    const expectedNeighborLen = (((simState.config.hexGridActualRadius * 2) + 1) ** 2) * 6;
    if (!neighborCacheIdx || !validHexIndices || !coordKeyCache || neighborCacheIdx.length !== expectedNeighborLen) {
        rebuildNeighborCache(simState.config.hexGridActualRadius);
    }

    if (global.cliVerboseFlag) {
        console.log("DEBUG: initializeSimulationCore finished!");
    }

    const totalMinutes = simState.config.simulationControl.totalSimulationMinutes;
    if (!totalMinutes || totalMinutes <= 0) {
        throw new Error("Simulation_Duration_Minutes must be > 0.");
    }

    console.log("Initializing Arena (Radius: " + simState.config.hexGridActualRadius + ")...");
    simState.isInitialized = true;
    simState.isRunning = true;

    const urlKeys = global.__cliUrlParamKeys || new Set();
    const urlMap = global.__cliUrlParamMap || {};
    const settingsMap = global.__settingsFileMap || {};

    if (!simState.config.dataTableRecordRate && Object.prototype.hasOwnProperty.call(settingsMap, 'Data_Table_Record_Rate')) {
        const v = parseInt(settingsMap.Data_Table_Record_Rate, 10);
        if (!Number.isNaN(v) && v >= 1) simState.config.dataTableRecordRate = v;
    }

    // Determine .bft6 history recording:
    // Honor explicit Full_State_History_Enabled (from URL or -settings TSV);
    // otherwise enable only when Simulation_History_Record_Rate was explicitly provided.
    const hasExplicitHistoryFlag = urlKeys.has('Full_State_History_Enabled') ||
        Object.prototype.hasOwnProperty.call(settingsMap, 'Full_State_History_Enabled');
    if (!hasExplicitHistoryFlag) {
        const hasHistoryRate = urlKeys.has('Simulation_History_Record_Rate') ||
            Object.prototype.hasOwnProperty.call(settingsMap, 'Simulation_History_Record_Rate');
        simState.config.historyEnabled = Boolean(hasHistoryRate);
    }

    // Determine PNG and MP4 video export flags (CLI flag > URL param > -settings TSV)
    let savePngs = Boolean(simState.saveImagesEnabled);
    if (global.cliImagesFlag !== null) {
        savePngs = global.cliImagesFlag;
    }

    let saveVideo = false;
    if (Object.prototype.hasOwnProperty.call(settingsMap, 'Video_Export_Enabled')) {
        saveVideo = String(settingsMap.Video_Export_Enabled).trim().toLowerCase() === 'true';
    }
    if (Object.prototype.hasOwnProperty.call(urlMap, 'Video_Export_Enabled')) {
        saveVideo = String(urlMap.Video_Export_Enabled).trim().toLowerCase() === 'true';
    }
    if (global.cliVideoFlag !== null) {
        saveVideo = global.cliVideoFlag;
    }

    if (global.cliImageSizeFlag !== null) {
        simState.imageExportResolution = { width: global.cliImageSizeFlag, height: global.cliImageSizeFlag };
    }

    let videoFps = 30;
    if (Object.prototype.hasOwnProperty.call(settingsMap, 'Video_Export_FPS')) {
        const v = parseFloat(settingsMap.Video_Export_FPS);
        if (!Number.isNaN(v) && v > 0) videoFps = v;
    }
    if (Object.prototype.hasOwnProperty.call(urlMap, 'Video_Export_FPS')) {
        const v = parseFloat(urlMap.Video_Export_FPS);
        if (!Number.isNaN(v) && v > 0) videoFps = v;
    }
    if (global.cliVideoFpsFlag !== null) {
        videoFps = global.cliVideoFpsFlag;
    }

    let videoPreset = null;
    if (Object.prototype.hasOwnProperty.call(settingsMap, 'Video_Export_Preset')) {
        videoPreset = String(settingsMap.Video_Export_Preset).trim();
    }
    if (Object.prototype.hasOwnProperty.call(urlMap, 'Video_Export_Preset')) {
        videoPreset = String(urlMap.Video_Export_Preset).trim();
    }
    if (global.cliVideoPresetFlag !== null) {
        videoPreset = global.cliVideoPresetFlag;
    }

    let videoCrf = null;
    if (Object.prototype.hasOwnProperty.call(settingsMap, 'Video_Export_CRF')) {
        const v = parseInt(settingsMap.Video_Export_CRF, 10);
        if (!Number.isNaN(v) && v >= 0) videoCrf = v;
    }
    if (Object.prototype.hasOwnProperty.call(urlMap, 'Video_Export_CRF')) {
        const v = parseInt(urlMap.Video_Export_CRF, 10);
        if (!Number.isNaN(v) && v >= 0) videoCrf = v;
    }
    if (global.cliVideoCrfFlag !== null) {
        videoCrf = global.cliVideoCrfFlag;
    }

    const videoThreads = global.cliVideoThreadsFlag;

    let videoPixFmt = null;
    if (Object.prototype.hasOwnProperty.call(settingsMap, 'Video_Export_Pix_Fmt')) {
        videoPixFmt = String(settingsMap.Video_Export_Pix_Fmt).trim();
    }
    if (Object.prototype.hasOwnProperty.call(urlMap, 'Video_Export_Pix_Fmt')) {
        videoPixFmt = String(urlMap.Video_Export_Pix_Fmt).trim();
    }
    if (global.cliVideoPixFmtFlag !== null) {
        videoPixFmt = global.cliVideoPixFmtFlag;
    }

    __cliSavePngs = savePngs;
    __cliSaveVideo = saveVideo;
    __cliImageExportActive = savePngs || saveVideo;

    console.log("\\nStarting simulation for " + totalMinutes + " steps...\\n");

    const nowObj = new Date();
    const yy = String(nowObj.getFullYear()).slice(-2);
    const mm = String(nowObj.getMonth() + 1).padStart(2, '0');
    const dd = String(nowObj.getDate()).padStart(2, '0');
    const hh = String(nowObj.getHours()).padStart(2, '0');
    const min = String(nowObj.getMinutes()).padStart(2, '0');
    const ss = String(nowObj.getSeconds()).padStart(2, '0');
    const timestamp = yy + mm + dd + hh + min + ss;
    const sessionId = (global.cliPrefixFlag && global.cliPrefixFlag.trim())
        ? global.cliPrefixFlag.trim()
        : (global.__isWorkerMode
            ? (timestamp + "_" + process.pid + "_j" + (global.__workerJobSeq = (global.__workerJobSeq || 0) + 1))
            : (timestamp + "_" + process.pid));
    let outputDir = global.outputDir;
    if (!fs.existsSync(outputDir)) { fs.mkdirSync(outputDir, { recursive: true }); }

    // Generate clean WebApp-compatible settings TSV and shareable URL
    const prevSaveImagesState = simState.saveImagesEnabled;
    simState.saveImagesEnabled = __cliSavePngs;
    const exportedSettingsTsv = generateSettingsTSV();
    simState.saveImagesEnabled = prevSaveImagesState;

    function buildWebAppShareableLink(baseUrl) {
        const params = new URLSearchParams();
        const currentSeed = document.getElementById('simulationSeedInput').value;
        params.append('Simulation_Seed', currentSeed);

        const ALWAYS_INCLUDE_LINK_PARAMS = new Set([
            'Attacker_Initial_Count',
            'Prey_Initial_Count',
            'Defender_Initial_Count'
        ]);

        for (const [paramName, elementId] of Object.entries(parameterToElementIdMap)) {
            if (paramName === 'Simulation_Seed') continue;
            const element = document.getElementById(elementId);
            if (!element) continue;

            let currentValue;
            if (paramName === 'Image_Export_Enabled') {
                currentValue = __cliSavePngs;
            } else if (paramName === 'Image_Export_Size_px') {
                currentValue = simState.imageExportResolution.width;
            } else if (paramName === 'Full_State_History_Enabled') {
                currentValue = hasExplicitHistoryFlag ? simState.config.historyEnabled : element.checked;
            } else if (element.type === 'checkbox') {
                currentValue = element.checked;
            } else {
                const val = parseFloat(element.value);
                currentValue = isNaN(val) ? element.value : val;
            }

            const defaultValue = SIMULATION_DEFAULTS[paramName];
            if (defaultValue !== undefined && (currentValue !== defaultValue || ALWAYS_INCLUDE_LINK_PARAMS.has(paramName))) {
                params.append(paramName, currentValue);
            }
        }
        if (simState.config.dataTableRecordRate !== null &&
            simState.config.dataTableRecordRate !== undefined &&
            simState.config.dataTableRecordRate !== simState.config.historyRecordRate) {
            params.append('Data_Table_Record_Rate', simState.config.dataTableRecordRate);
        }
        if (urlMap.cellsData) {
            params.append('cellsData', urlMap.cellsData);
        }
        return baseUrl + '?' + params.toString();
    }

    const webappLink = buildWebAppShareableLink(global.cliWebAppBaseUrl);
    const settingsTsvPath = path.join(outputDir, sessionId + '_settings.tsv');
    const webappLinkPath = path.join(outputDir, sessionId + '_webapp_link.txt');
    fs.writeFileSync(settingsTsvPath, exportedSettingsTsv);
    fs.writeFileSync(webappLinkPath, webappLink + '\\n');
    if (global.__cliArenaFilePath) {
        console.log("Note: Custom -arena file ('" + global.__cliArenaFilePath + "') is not embedded in _webapp_link.txt; load it via the WebApp 'Import Arena' button or host via arenaFileURL=.");
    }

    // Disable per-step arena state TSV string generation in CLI (not exported in headless mode)
    const requestedArenaExport = String(urlMap.Arena_State_Export_Enabled || '').trim().toLowerCase() === 'true';
    if (requestedArenaExport) {
        console.warn("Note: Per-step Arena_State_Export_Enabled is browser-only; use Full_State_History_Enabled=true (.bft6) or -export_final_arena in CLI.");
    }
    simState.saveArenaStatesEnabled = false;

    let videoPath = null;
    if (__cliImageExportActive) {
        const canvasLib = canvasBridge.loadCanvasModule();
        const adapter = canvasBridge.createHtmlCanvasAdapter(canvasLib);
        global.__createCanvasElement = adapter.createCanvasElement;
        global.Path2D = adapter.Path2D;
        simState.saveImagesEnabled = true;

        if (__cliSavePngs) {
            __cliImagesDir = path.join(outputDir, sessionId + '_images');
            if (!fs.existsSync(__cliImagesDir)) {
                fs.mkdirSync(__cliImagesDir, { recursive: true });
            }
            console.log("PNG Image Export Enabled (" + simState.imageExportResolution.width + "x" + simState.imageExportResolution.height + ", every " + (simState.config.historyRecordRate || 1) + " steps) -> " + __cliImagesDir);
        }
        if (__cliSaveVideo) {
            videoPath = path.join(outputDir, sessionId + '_video.mp4');
            __cliVideoWriter = canvasBridge.createFfmpegVideoWriter(videoPath, videoFps, {
                preset: videoPreset,
                crf: videoCrf,
                threads: videoThreads,
                pixFmt: videoPixFmt
            });
            console.log("MP4 Video Export Enabled (" + simState.imageExportResolution.width + "x" + simState.imageExportResolution.height + " @ " + videoFps + " fps" + (videoPreset ? (", preset=" + videoPreset) : "") + (videoCrf !== null ? (", crf=" + videoCrf) : "") + (videoPixFmt ? (", pix_fmt=" + videoPixFmt) : "") + ") -> " + videoPath);
        }
    } else {
        simState.saveImagesEnabled = false;
    }

    let bft6Name = "";
    if (simState.config.historyEnabled) {
        bft6Name = path.join(outputDir, sessionId + '_history_steps_00000_to_' + String(totalMinutes).padStart(5, '0') + '.bft6');
        bft6Fd = fs.openSync(bft6Name, 'w');

        fs.writeSync(bft6Fd, new Uint8Array([0x84]));

        const encodeStr = (str) => msgpack.encode(str);
        fs.writeSync(bft6Fd, encodeStr("schema_version"));
        fs.writeSync(bft6Fd, msgpack.encode(3));
        fs.writeSync(bft6Fd, encodeStr("cell_schema"));
        fs.writeSync(bft6Fd, msgpack.encode(CELL_SCHEMA));
        fs.writeSync(bft6Fd, encodeStr("settingsTSV"));
        fs.writeSync(bft6Fd, msgpack.encode(exportedSettingsTsv));
        fs.writeSync(bft6Fd, encodeStr("history"));

        // Write placeholder for array length (0xdd followed by 4 zeros)
        const placeholder = new Uint8Array([0xdd, 0x00, 0x00, 0x00, 0x00]);
        bft6ArrayLengthPos = fs.fstatSync(bft6Fd).size; // Get exact offset before placeholder
        fs.writeSync(bft6Fd, placeholder);
    }

    // Force zero delay and mock setTimeout to run as fast as possible in CLI
    simState.config.simulationControl.stepDelayMs = 0;
    global.setTimeout = (fn, delay) => { };

    let lastPrintTime = Date.now();
    const simStartTimeMs = Date.now();
    let winnerDecidedStep = null;
    let exactWinnerString = null;

    try {
        while (simState.simulationStepCount <= totalMinutes && simState.isRunning) {
            const offloadMask = runSimulationStepCore();
            if (offloadMask & 1) {
                await offloadHistoryToDB();
            }
            if (__cliVideoWriter) {
                await __cliVideoWritePromise;
            }

            const lastData = simState.historicalData[simState.historicalData.length - 1];

            // 1. O(1) Winner Detection exploiting alphabetical partition ('attacker' < 'barrier' < 'defender' < 'prey')
            if (winnerDecidedStep === null) {
                const activeArr = simState.cells.sortedActiveCells;
                const len = activeArr.length;
                const currentGridRadius = simState.config.hexGridActualRadius;
                const allIn = simState.cells.allInBounds;
                let firstLive = null;
                let firstIdx = -1;
                for (let i = 0; i < len; i++) {
                    const c = activeArr[i];
                    if (!c.isDead && !c.isLysing && !c.isEffectivelyGone && c.typeInt !== 3 && (allIn || isWithinHexBounds(c.q, c.r, currentGridRadius))) {
                        firstLive = c;
                        firstIdx = i;
                        break;
                    }
                }

                if (firstLive === null) {
                    winnerDecidedStep = simState.simulationStepCount - 1;
                    exactWinnerString = "Empty Grid (Draw)";
                } else {
                    let lastLive = firstLive;
                    for (let i = len - 1; i > firstIdx; i--) {
                        const c = activeArr[i];
                        if (!c.isDead && !c.isLysing && !c.isEffectivelyGone && c.typeInt !== 3 && (allIn || isWithinHexBounds(c.q, c.r, currentGridRadius))) {
                            lastLive = c;
                            break;
                        }
                    }
                    if (firstLive.typeInt === lastLive.typeInt) {
                        // Verify no different type exists strictly in between (in case of non-prefix manual ID)
                        let secondType = false;
                        const t0 = firstLive.typeInt;
                        for (let i = firstIdx + 1; i < len; i++) {
                            const c = activeArr[i];
                            if (!c.isDead && !c.isLysing && !c.isEffectivelyGone && c.typeInt !== 3 && c.typeInt !== t0 && (allIn || isWithinHexBounds(c.q, c.r, currentGridRadius))) {
                                secondType = true;
                                break;
                            }
                        }
                        if (!secondType) {
                            winnerDecidedStep = simState.simulationStepCount - 1;
                            exactWinnerString = (t0 === 0) ? "Attackers" : (t0 === 1) ? "Prey" : "Defenders";
                        }
                    }
                }
            }

            if (global.stopOnWinner) {
                // 2. Safely break on the STRICTLY NEXT recording boundary
                const stepJustFinished = simState.simulationStepCount - 1;
                if (winnerDecidedStep !== null && stepJustFinished > winnerDecidedStep && stepJustFinished % (simState.config.historyRecordRate || 1) === 0) {
                    let finalLastData = simState.historicalData.length > 0 ? simState.historicalData[simState.historicalData.length - 1] : null;
                    if (!finalLastData || finalLastData.time < stepJustFinished) {
                        stepCountActiveCellsIntoHistorical(simState.cells, simState.config.hexGridActualRadius);
                        finalLastData = simState.historicalData[simState.historicalData.length - 1];
                    }
                    let winner = "Empty Grid (Draw)";
                    if (finalLastData) {
                        if (finalLastData.liveAttackers > 0) winner = "Attackers Won";
                        else if (finalLastData.livePrey > 0) winner = "Prey Won";
                        else if (finalLastData.liveDefenders > 0) winner = "Defenders Won";
                    }
                    __cliEarlyStopMessage = winner + ' (Winner at step ' + winnerDecidedStep + ', stopped at ' + stepJustFinished + ')';
                    console.log('\\nSimulation stopped early: ' + winner + '! (Winner at step ' + winnerDecidedStep + ', stopped at ' + stepJustFinished + ')');
                    break;
                }
            }

            // Yield to event loop every 100 steps to let Node GC breathe
            if (simState.simulationStepCount % 100 === 0) {
                await new Promise(resolve => setImmediate(resolve));
            }

            const now = Date.now();
            if (now - lastPrintTime >= 1000 || simState.simulationStepCount === totalMinutes) {
                lastPrintTime = now;
                const percent = Math.floor((simState.simulationStepCount / totalMinutes) * 100);
                const bar = '█'.repeat(Math.floor(percent / 5)) + '░'.repeat(20 - Math.floor(percent / 5));
                let preyCount = 0, attCount = 0, defCount = 0;
                for (let c of simState.cells.values()) {
                    if (!isWithinHexBounds(c.q, c.r, simState.config.hexGridActualRadius) || c.isEffectivelyGone) continue;
                    if (c.isDead || c.isLysing) continue;
                    if (c.type === 'prey') preyCount++;
                    else if (c.type === 'attacker') attCount++;
                    else if (c.type === 'defender') defCount++;
                }
                let extra = "   ";
                if (winnerDecidedStep !== null) extra = " | Winner: " + exactWinnerString + " @" + winnerDecidedStep + "   ";
                const statusStr = "[" + bar + "] " + percent + "% | Step: " + simState.simulationStepCount + "/" + totalMinutes + " | Att: " + attCount + ", Prey: " + preyCount + ", Def: " + defCount + extra;
                if (global.__isWorkerMode && typeof process.send === 'function') {
                    process.send({ type: 'status', text: statusStr.trim() });
                } else {
                    process.stdout.write("\\r" + statusStr);
                }
            }
        }
    } catch (simErr) {
        if (__cliVideoWriter) {
            try { await __cliVideoWriter.abort(); } catch (_) {}
            __cliVideoWriter = null;
        }
        throw simErr;
    }
    console.log();

    const simEndTimeMs = Date.now();
    const simElapsedMs = simEndTimeMs - simStartTimeMs;
    simState.isRunning = false;

    function formatTime(ms) {
        let s = Math.floor(ms / 1000);
        let m = Math.floor(s / 60);
        let h = Math.floor(m / 60);
        s %= 60;
        m %= 60;
        const msLeft = ms % 1000;
        let parts = [];
        if (h > 0) parts.push(h + ' h');
        if (m > 0 || h > 0) parts.push(m + ' m');
        if (s > 0 || m > 0 || h > 0) parts.push(s + ' s');
        parts.push(msLeft + ' ms');
        return parts.join(' ');
    }

    console.log("\\nSimulation Complete in: " + formatTime(simElapsedMs));

    function generateTSVOutput() {
        const lines = [];
        const headers = ['Time', 'LiveAttackers', 'LivePrey', 'LiveDefenders', 'DeadLysingAttackers', 'DeadLysingPrey', 'DeadLysingDefenders', 'CumulativeFirings', 'CumulativeAttKilled', 'CumulativePreyKilled', 'CumulativeDefKilled', 'CumulativeAttLysed', 'CumulativePreyLysed', 'CumulativeDefLysed', 'CPRGConverted'];
        lines.push(headers.join("\\t"));
        for (const row of simState.historicalData) {
            const values = [ row.time, row.liveAttackers, row.livePrey, row.liveDefenders, row.deadLysingAttackers, row.deadLysingPrey, row.deadLysingDefenders, row.firings, row.killedAttackers, row.killedPrey, row.killedDefenders, row.lysedAttackers, row.lysedPrey, row.lysedDefenders, row.cprgConverted ];
            lines.push(values.map(val => (val !== undefined && val !== null) ? val : '').join("\\t"));
        }
        return lines.join("\\n") + "\\n";
    }

    console.log("Generating Data Table...");

    const tsvData = generateTSVOutput();
    const statsFilename = path.join(outputDir, sessionId + '_data_table.tsv');
    fs.writeFileSync(statsFilename, tsvData);
    console.log("Saved: " + statsFilename);

    if (simState.config.historyEnabled && bft6Fd) {
        console.log("Finalizing .bft6 history file...");
        await offloadHistoryToDB(); // flush remaining

        // Overwrite the placeholder array length with actual 32-bit big-endian length
        const lengthBuffer = new Uint8Array([0xdd, (bft6TotalFrames >> 24) & 0xff, (bft6TotalFrames >> 16) & 0xff, (bft6TotalFrames >> 8) & 0xff, bft6TotalFrames & 0xff]);
        fs.writeSync(bft6Fd, lengthBuffer, 0, 5, bft6ArrayLengthPos);

        fs.closeSync(bft6Fd);
        bft6Fd = null;
        console.log("Saved: " + bft6Name);
    } else {
        console.log("History saving was disabled or no frames were recorded.");
    }

    if (__cliImagesDir) {
        console.log("Saved " + __cliExportedFrames + " PNG frames to: " + __cliImagesDir);
    }
    if (__cliVideoWriter) {
        try {
            console.log("Finalizing MP4 video (" + __cliExportedFrames + " frames)...");
            await __cliVideoWritePromise;
            await __cliVideoWriter.finalize();
            console.log("Saved: " + videoPath);
        } catch (vidErr) {
            try { await __cliVideoWriter.abort(); } catch (_) {}
            __cliVideoWriter = null;
            throw vidErr;
        }
    }

    // Generate text report
    const reportName = path.join(outputDir, sessionId + '_report.txt');
    let reportTxt = "Simulation Report\\n";

    const lastData = simState.historicalData.length > 0 ? simState.historicalData[simState.historicalData.length - 1] : null;
    if (lastData) {
        let typesAlive = 0;
        let winner = "Draw (Multiple surviving strains)";
        if (lastData.liveAttackers > 0) { typesAlive++; winner = "Attackers"; }
        if (lastData.livePrey > 0) { typesAlive++; winner = "Prey"; }
        if (lastData.liveDefenders > 0) { typesAlive++; winner = "Defenders"; }
        if (typesAlive > 1) winner = "Draw (Multiple surviving strains)";
        if (typesAlive === 0) winner = "Extinction (No survivors)";
        if (global.stopOnWinner && typesAlive <= 1) winner = "Simulation Stopped by Winner (" + winner + ")";

        reportTxt += "Outcome: " + winner + "\\n\\n";
        reportTxt += "Settings: " + global.window.location.search + "\\n\\n";
        reportTxt += "Seed: " + global.document.getElementById('simulationSeedInput').value + "\\n\\n";
        reportTxt += "Duration: " + (lastData ? lastData.time : 0) + " minutes\\n\\n";
        if (winnerDecidedStep !== null) {
            reportTxt += "Winner decided: " + winnerDecidedStep + " minutes\\n\\n";
        }
        reportTxt += "Calculation Time (s): " + (simElapsedMs / 1000).toFixed(2) + "\\n\\n";

        reportTxt += "Remaining - Attackers: " + lastData.liveAttackers.toLocaleString('en-US') + "; Prey: " + lastData.livePrey.toLocaleString('en-US') + "; Defenders: " + lastData.liveDefenders.toLocaleString('en-US') + "\\n\\n";
        reportTxt += "Dead/Lysing - Attackers: " + lastData.deadLysingAttackers.toLocaleString('en-US') + "; Prey: " + lastData.deadLysingPrey.toLocaleString('en-US') + "; Defenders: " + lastData.deadLysingDefenders.toLocaleString('en-US') + "\\n\\n";
        reportTxt += "Cumulative Killed - Attackers: " + lastData.killedAttackers.toLocaleString('en-US') + "; Prey: " + lastData.killedPrey.toLocaleString('en-US') + "; Defenders: " + lastData.killedDefenders.toLocaleString('en-US') + "\\n\\n";
        reportTxt += "Cumulative Lysed - Attackers: " + lastData.lysedAttackers.toLocaleString('en-US') + "; Prey: " + lastData.lysedPrey.toLocaleString('en-US') + "; Defenders: " + lastData.lysedDefenders.toLocaleString('en-US') + "\\n\\n";
        reportTxt += "Cumulative T6SS Firings (All Types): " + lastData.firings.toLocaleString('en-US') + "\\n\\n";
        reportTxt += "Total CPRG Converted: " + lastData.cprgConverted.toLocaleString('en-US') + "\\n";
    }

    fs.writeFileSync(reportName, reportTxt);
    console.log("Saved: " + reportName);
    console.log("Saved: " + settingsTsvPath);
    console.log("Saved: " + webappLinkPath);

    if (global.cliExportFinalArenaFlag) {
        const flagVal = String(global.cliExportFinalArenaFlag).trim();
        const finalArenaPath = (flagVal.toLowerCase() === 'true')
            ? path.join(outputDir, sessionId + '_final_arena.tsv')
            : path.resolve(flagVal);
        const arenaParent = path.dirname(finalArenaPath);
        if (!fs.existsSync(arenaParent)) fs.mkdirSync(arenaParent, { recursive: true });
        const exportLines = ['q\\tr\\ttype'];
        const activeCells = [];
        for (const c of simState.cells.insertionList) {
            if (!c || c.isDead || c.isLysing || c.isEffectivelyGone) continue;
            activeCells.push(c);
        }
        activeCells.sort((a, b) => (a.q - b.q) || (a.r - b.r));
        for (const c of activeCells) {
            exportLines.push(c.q + '\\t' + c.r + '\\t' + c.type);
        }
        fs.writeFileSync(finalArenaPath, exportLines.join('\\n') + '\\n');
        console.log("Saved: " + finalArenaPath);
    }

    console.log("Done.");
}

function resetCliAndSimStateForNextJob() {
    global.setTimeout = __origSetTimeout;
    globalThis.__lastUrlValidationInfo = null;
    globalThis.__earlyValidationResult = null;
    globalThis.__settingsDataTableRecordRate = null;
    if (bft6Fd) {
        try { fs.closeSync(bft6Fd); } catch (_) {}
    }
    bft6Fd = null;
    bft6ArrayLengthPos = 0;
    bft6TotalFrames = 0;
    _mpPos = 0;
    _mpLastCapturedStep = -1;
    _mpCoordCache = null;
    _mpCoordCacheRadius = -1;

    __cliEarlyStopMessage = null;
    __cliImageExportActive = false;
    __cliSavePngs = false;
    __cliSaveVideo = false;
    __cliImagesDir = null;
    __cliVideoWriter = null;
    __cliVideoWritePromise = Promise.resolve();
    __cliExportedFrames = 0;

    neighborCache.clear();
    neighborCacheIdx = null;
    validHexIndices = null;
    coordKeyCache = null;
    pixelCoordinatesCache.clear();
    mainEmptyGridCanvas = null;
    exportEmptyGridCanvas = null;
    exportEmptyGridCanvasKey = "";
    _sharedNextAiGrid = null;
    dbPromise = null;
    simulationChart = null;
    historyPlayTimeoutId = null;

    simState.cells = new CellMap(0);
    simState.nextCellId = 0;
    simState.isInitialized = false;
    simState.isRunning = false;
    simState.isStepping = false;
    simState.manualSetupActive = false;
    simState.selectedManualCellType = 'prey';
    simState.simulationStepCount = 0;
    simState.timeoutId = null;
    simState.historyEnabled = true;
    simState.saveArenaStatesEnabled = true;
    simState.saveImagesEnabled = false;
    simState.imageExportResolution = { width: 1000, height: 1000 };
    simState.capturedImagesDataURLs = [];
    simState.capturedArenaStatesTSV = [];
    simState.capturedArenaStatesTSVTotalSize = 0;
    simState.activePresetConfig = { ...AppConfig.presetDefaults };
    simState.config = {};
    simState.offsetX = 0;
    simState.offsetY = 0;
    simState.activeFiringsThisStep = new Map();
    simState.attackerAiGrid = new FloatGrid(0);
    simState.preyAiGrid = new FloatGrid(0);
    simState.preyToxinNLGrid = new FloatGrid(0);
    simState.preyToxinLGrid = new FloatGrid(0);
    simState.lastHoveredHexKey = null;
    simState.firingsThisStep = 0;
    simState.killedThisStep = { attacker: 0, prey: 0, defender: 0 };
    simState.lysedThisStep = { attacker: 0, prey: 0, defender: 0 };
    simState.cumulativeFirings = 0;
    simState.cumulativeKills = { attacker: 0, prey: 0, defender: 0 };
    simState.cumulativeLyses = { attacker: 0, prey: 0, defender: 0 };
    simState.totalCPRGConverted = 0;
    simState.remainingCPRGSubstrate = 0;
    simState.totalActiveLacZReleased = 0;
    simState.totalArenaSpaces = 0;
    simState.historicalData = [];
    simState.finalStateRecorded = false;
    simState.areCellsInSync = true;
    simState.rngDrawCount = 0;
    simState.history = [];
    simState.isScrubbing = false;
    simState.isRenderingFromHistory = false;
    simState.renderCancelled = false;
    simState.isImportingSession = false;
    simState.importSessionCancelled = false;
    simState.capturedImagesTotalSize = 0;
    simState.isWaitingForBatchDownload = false;
    simState.optimizedHistoryFrames = new Map();
    simState.capturedHistoryTotalSize = 0;
    simState.lastMouseX = null;
    simState.lastMouseY = null;
    simState.runTimestamp = null;
    simState.realTimeStartTime = null;
    simState.realTimeElapsedMs = 0;
    simState.lastUiUpdateTime = 0;
    simState.lastRngCounts = [];
    simState.isHistoryPlaying = false;
}

if (global.__isWorkerMode) {
    process.on('message', async (msg) => {
        if (!msg || msg.type !== 'run') return;
        try {
            global.__resetMockDomForNextJob();
            global.__applyCliArgs(msg.argv || []);
            resetCliAndSimStateForNextJob();
            await runCLI();
            if (typeof process.send === 'function') {
                process.send({ type: 'done', id: msg.id, code: 0, earlyStop: __cliEarlyStopMessage });
            }
        } catch (e) {
            console.error("Worker Job Error:", e && e.stack ? e.stack : e);
            if (typeof process.send === 'function') {
                process.send({ type: 'done', id: msg.id, code: 1, error: e ? (e.stack || e.message) : 'Unknown error' });
            }
        }
    });
    if (typeof process.send === 'function') {
        process.send({ type: 'ready' });
    }
} else {
    runCLI().catch(e => {
        console.error("Fatal Error: " + e.stack);
        process.exit(1);
    });
}


// --- STUBS: Override browser/UI functions from script.js (last-declaration-wins) ---
// CRITICAL: These MUST be stubbed or headless crashes (no canvas/IndexedDB/file APIs)
function drawGrid() {}
function captureArenaImage() {
    if (!__cliImageExportActive) return;
    const cprgBgColor = canvasBridge.computeCprgBgColor(
        simState.totalCPRGConverted,
        simState.config.cprg.initialSubstrate,
        DEFAULT_CANVAS_BG_COLOR
    );
    const pngBuffer = canvasBridge.renderArenaToPngBuffer({
        createCanvasElement: global.__createCanvasElement,
        setupCanvasAndHexSize,
        drawArenaOnContext,
        exportWidth: simState.imageExportResolution.width,
        exportHeight: simState.imageExportResolution.height,
        cells: simState.cells,
        activeFirings: simState.activeFiringsThisStep,
        preyAiGrid: simState.preyAiGrid,
        preyToxinNLGrid: simState.preyToxinNLGrid,
        preyToxinLGrid: simState.preyToxinLGrid,
        gridRadius: simState.config.hexGridActualRadius,
        cprgBgColor
    });
    if (__cliImagesDir) {
        const imgPath = path.join(__cliImagesDir, 'image_' + String(simState.simulationStepCount).padStart(5, '0') + '.png');
        fs.writeFileSync(imgPath, pngBuffer);
    }
    if (__cliVideoWriter) {
        __cliVideoWritePromise = __cliVideoWritePromise.then(() => __cliVideoWriter.writeFrame(pngBuffer));
    }
    __cliExportedFrames++;
}
function captureArenaImageForState() {}
function saveFile() {}
function exportCurrentStepState() {}
function generateShareableLink() {}
function getDirectoryHandle() { return null; }
function loadFullSimulationFromFile() {}
function importStepStateFromFile() {}
async function offloadImagesToDB() {}
async function offloadArenaStatesToDB() {}
async function truncateFutureHistory() {}
async function getHistoryFrame() { return null; }
async function getHistoryFramesBatch() { return []; }
async function getArenaStateFrame() { return null; }
async function getDB() { return { clearAll: async () => {} }; }
function showInfoAlert() { return Promise.resolve(); }
function showLinkModal() {}
function playHistory() {}
function stopHistory() {}
function advanceHistoryStep() {}
function renderImagesFromHistory() {}

// OPTIONAL: Performance stubs. May break simulation if mis-categorized.
// Set global.__HEADLESS_CRITICAL_ONLY = true to disable all optional stubs.
if (!__HEADLESS_CRITICAL_ONLY) {
    function updateStats() {}
    function updateButtonStatesAndUI() {}
    function updateTimeTravelSlider() {}
    function updateHoverInfoPanel() {}
    function updateImportSessionProgress() {}
    function updateRenderHistoryProgress() {}
    function updateSaveProgress() {}
    function updateRenderRangeInputs() {}
    function showConfirmationModal() { return Promise.resolve(true); }
    function promptForBatchSave() {}
    function downloadImagesAsZIP() {}
    function downloadArenaStatesAsZIP() {}
    function downloadDataAsTSV() {}
    function downloadSettingsAsTSV() {}
    function displayGraph() {}
    function handleSaveArenaStateToManual() {}
    function handleSaveAllData() {}
    function updateSliderDisplay() {}
    function updateBattleRoyaleSliders() {}
    function updatePercentFullDisplay() {}
    function setActivePresetGroup() {}
    function setActiveSubtypeButton() {}
    function updateUiFromState() {}
    function handleTimeTravelScrub() {}
    function updateMainCanvasSizing() {
        ensureDataStructuresSize();
        if (!neighborCacheIdx || !validHexIndices || !coordKeyCache) {
            rebuildNeighborCache(simState.config.hexGridActualRadius);
        }
    }
    function rebuildPixelCoordinatesCache() {}
    function handleCanvasHover() {}
    function setupTooltips() {}
    function performManualActionAtCoordinates() {}
}
// Always stub these (safe - never affect simulation state)
function rebuildEmptyGridCanvas() {}
function handleLoadArenaStateFromTSV() {}
function rebuildPixelCoordinatesCache() {}
function synchronizeRNG() {}
function checkForRngSpike() {}
function generateTimestamp() { return Date.now().toString(); }
function restoreStateForResume() { simState.isInitialized = true; }

`;

// Cache compiled bundle in OS tmpdir by content hash so V8 JIT + concurrent workers reuse it cleanly
const combinedBundle = configCode + "\n" + scriptCode + "\n" + cliCode;
const bundleHash = crypto.createHash('sha1').update(combinedBundle).digest('hex').slice(0, 16);
const cachedBundlePath = path.join(os.tmpdir(), `bacfight6_cli_${bundleHash}.js`);
if (!fs.existsSync(cachedBundlePath)) {
    const tmpWrite = `${cachedBundlePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpWrite, combinedBundle);
    try { fs.renameSync(tmpWrite, cachedBundlePath); } catch (e) { try { fs.unlinkSync(tmpWrite); } catch (_) {} }
}
require(cachedBundlePath);
