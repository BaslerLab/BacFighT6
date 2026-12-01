// BacFighT6 CLI Offline Renderer (.bft6 -> PNG/MP4) - ver. 11.01 (30.11.2026)
// Developed by Marek Basler (https://www.biozentrum.unibas.ch/basler) with Antigravity
// Licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)

const fs = require('fs');
const path = require('path');
const seedrandom = require('./libs/seedrandom.min.js');
const canvasBridge = require('./canvas_bridge.js');

function printHelp() {
    console.log(`
BacFighT6 CLI Offline Renderer (.bft6 -> PNG sequence / MP4 video)

Usage:
  node render.js <session.bft6> [OPTIONS] ["URL_Params"]

Options:
  -output <dir>         Output directory (default: <bft6_dir>/<prefix>_images for PNGs,
                        <bft6_dir>/<prefix>.mp4 for video)
  -prefix <name>        Custom output filename prefix (default: <bft6_name>)
  -from <step>          First simulation step to render (default: 0)
  -to <step>            Last simulation step to render (default: end of file)
  -rate <N>             Render every Nth recorded frame in range, plus final frame (default: 1)
  -step_rate <N>        Render recorded frames where step % N === 0, plus final frame
  -size <px>            Output image width & height in px (overrides Image_Export_Size_px in .bft6)
  -images <true|false>  Save PNG frames (default: true, or false if -video true is set without -images)
  -video <true|false>   Encode MP4 video via ffmpeg (default: false)
  -fps <N>              Video framerate in FPS (default: 30)
  -vpreset <preset>     ffmpeg x264 encoding preset (e.g. fast, medium)
  -crf <N>              ffmpeg CRF quality factor (e.g. 23)
  -vthreads <N>         ffmpeg encoder thread count
  -pix_fmt <fmt>        ffmpeg pixel format (default: yuv420p; e.g. yuv444p)
  -h, --help            Show this help message
`);
}

function normalizeFlag(arg) {
    if (arg.startsWith('--')) return '-' + arg.slice(2);
    return arg;
}

function parseBoolArg(val) {
    return String(val).trim().toLowerCase() === 'true';
}

let bft6Path = null;
let outputDirArg = null;
let prefixFlag = null;
let fromStep = 0;
let toStep = Infinity;
let renderRate = 1;
let stepRate = null;
let sizeFlag = null;
let imagesFlag = null;
let videoFlag = null;
let fpsFlag = null;
let videoPresetFlag = null;
let videoCrfFlag = null;
let videoThreadsFlag = null;
let videoPixFmtFlag = null;
let rawUrlStr = '';

for (let i = 2; i < process.argv.length; i++) {
    const rawArg = process.argv[i];
    const flag = normalizeFlag(rawArg);
    if (flag === '-h' || flag === '-help') {
        printHelp();
        process.exit(0);
    } else if (flag === '-output' && i + 1 < process.argv.length) {
        outputDirArg = process.argv[++i];
    } else if (flag === '-prefix' && i + 1 < process.argv.length) {
        prefixFlag = process.argv[++i];
    } else if (flag === '-from' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v)) fromStep = v;
    } else if (flag === '-to' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v)) toStep = v;
    } else if (flag === '-rate' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v) && v >= 1) renderRate = v;
    } else if (flag === '-step_rate' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v) && v >= 1) stepRate = v;
    } else if (flag === '-size' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v) && v > 0) sizeFlag = v;
    } else if (flag === '-images' && i + 1 < process.argv.length) {
        imagesFlag = parseBoolArg(process.argv[++i]);
    } else if (flag === '-video' && i + 1 < process.argv.length) {
        videoFlag = parseBoolArg(process.argv[++i]);
    } else if (flag === '-fps' && i + 1 < process.argv.length) {
        const v = parseFloat(process.argv[++i]);
        if (!Number.isNaN(v) && v > 0) fpsFlag = v;
    } else if (flag === '-vpreset' && i + 1 < process.argv.length) {
        videoPresetFlag = process.argv[++i];
    } else if (flag === '-crf' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v) && v >= 0) videoCrfFlag = v;
    } else if (flag === '-vthreads' && i + 1 < process.argv.length) {
        const v = parseInt(process.argv[++i], 10);
        if (!Number.isNaN(v) && v > 0) videoThreadsFlag = v;
    } else if (flag === '-pix_fmt' && i + 1 < process.argv.length) {
        videoPixFmtFlag = process.argv[++i];
    } else if (!rawArg.startsWith('-') && !bft6Path && rawArg.toLowerCase().endsWith('.bft6')) {
        bft6Path = rawArg;
    } else if (!rawArg.startsWith('-') && rawArg.includes('=')) {
        const cleaned = rawArg.startsWith('?') ? rawArg.slice(1) : rawArg;
        if (rawUrlStr.length > 0) rawUrlStr += '&';
        rawUrlStr += cleaned;
    } else if (!rawArg.startsWith('-') && !bft6Path) {
        bft6Path = rawArg;
    } else {
        console.error(`Unknown or incomplete argument: ${rawArg}`);
        printHelp();
        process.exit(1);
    }
}

if (!bft6Path) {
    console.error('Error: Please provide a .bft6 session file path.');
    printHelp();
    process.exit(1);
}

if (!fs.existsSync(bft6Path)) {
    console.error(`Error: File not found: ${bft6Path}`);
    process.exit(1);
}

if (fromStep > toStep) {
    console.error(`Error: -from (${fromStep}) cannot be greater than -to (${toStep}).`);
    process.exit(1);
}

const urlParams = new URLSearchParams(rawUrlStr);
if (sizeFlag === null && urlParams.has('Image_Export_Size_px')) {
    const v = parseInt(urlParams.get('Image_Export_Size_px'), 10);
    if (!Number.isNaN(v) && v > 0) sizeFlag = v;
}
if (imagesFlag === null && urlParams.has('Image_Export_Enabled')) {
    imagesFlag = parseBoolArg(urlParams.get('Image_Export_Enabled'));
}
if (videoFlag === null && urlParams.has('Video_Export_Enabled')) {
    videoFlag = parseBoolArg(urlParams.get('Video_Export_Enabled'));
}
if (fpsFlag === null && urlParams.has('Video_Export_FPS')) {
    const v = parseFloat(urlParams.get('Video_Export_FPS'));
    if (!Number.isNaN(v) && v > 0) fpsFlag = v;
}

const saveVideo = videoFlag === true;
const saveImages = imagesFlag !== null ? imagesFlag : !saveVideo;
const videoFps = fpsFlag !== null ? fpsFlag : 30;

if (!saveImages && !saveVideo) {
    console.error('Error: Nothing to render (both -images and -video are false).');
    process.exit(1);
}

const canvasLib = canvasBridge.loadCanvasModule();
const adapter = canvasBridge.createHtmlCanvasAdapter(canvasLib);

// Setup browser mocks required to load config.js and script.js
global.Math.seedrandom = seedrandom;
global.performance = { now: () => 1 };
if (typeof global.Event === 'undefined') {
    global.Event = class Event {
        constructor(type, options = {}) {
            this.type = type;
            Object.assign(this, options);
        }
    };
}
global.Path2D = adapter.Path2D;
global.window = { location: { search: '' }, addEventListener: () => {}, dispatchEvent: () => {} };
global.navigator = { locks: { request: async (name, cb) => { await cb(); } } };
global.indexedDB = {
    open: () => ({}),
    deleteDatabase: () => ({}),
    databases: async () => []
};

class MockElement {
    constructor(id) {
        this.id = id;
        this.value = '0';
        this.checked = false;
        this.classList = { add: () => {}, remove: () => {}, toggle: () => {} };
        this.style = {};
        this.textContent = '';
        this.innerHTML = '';
        this.disabled = false;
        if (id.toLowerCase().includes('checkbox')) {
            this.type = 'checkbox';
        }
    }
    addEventListener() {}
    dispatchEvent() {}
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
global.document = {
    getElementById: (id) => {
        if (!mockedElements[id]) mockedElements[id] = new MockElement(id);
        return mockedElements[id];
    },
    createElement: (tag) => {
        if (tag === 'canvas') return adapter.createCanvasElement();
        return new MockElement('temp');
    },
    addEventListener: () => {},
    querySelectorAll: () => [],
    querySelector: () => new MockElement('temp')
};

global.OffscreenCanvas = class {
    getContext() { return new MockElement('offscreen').getContext(); }
};

global.__renderOptions = {
    bft6Path,
    outputDirArg,
    prefixFlag,
    fromStep,
    toStep,
    renderRate,
    stepRate,
    sizeFlag,
    saveImages,
    saveVideo,
    videoFps,
    videoPresetFlag,
    videoCrfFlag,
    videoThreadsFlag,
    videoPixFmtFlag
};

const configCode = fs.readFileSync(path.join(__dirname, 'config.js'), 'utf8');
let scriptCode = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
scriptCode = `
global.historyStepBackButton = document.getElementById('historyStepBackButton');
global.historyStepForwardButton = document.getElementById('historyStepForwardButton');
` + scriptCode;

const renderDriverCode = `
const fs = require('fs');
const path = require('path');
const canvasBridge = require('./canvas_bridge.js');

async function runRender() {
    const opts = global.__renderOptions;
    const absBft6 = path.resolve(opts.bft6Path);
    const bft6Dir = path.dirname(absBft6);
    const bft6Base = (opts.prefixFlag && opts.prefixFlag.trim())
        ? opts.prefixFlag.trim()
        : path.basename(absBft6, path.extname(absBft6));

    const pngOutputDir = opts.saveImages
        ? (opts.outputDirArg
            ? (opts.prefixFlag ? path.join(path.resolve(opts.outputDirArg), bft6Base + '_images') : path.resolve(opts.outputDirArg))
            : path.join(bft6Dir, bft6Base + '_images'))
        : null;
    const videoOutputPath = opts.saveVideo
        ? path.join(opts.outputDirArg ? path.resolve(opts.outputDirArg) : bft6Dir, bft6Base + '.mp4')
        : null;

    if (pngOutputDir && !fs.existsSync(pngOutputDir)) {
        fs.mkdirSync(pngOutputDir, { recursive: true });
    }
    if (videoOutputPath) {
        const videoParent = path.dirname(videoOutputPath);
        if (!fs.existsSync(videoParent)) {
            fs.mkdirSync(videoParent, { recursive: true });
        }
    }

    console.log("==================================================");
    console.log(" BacFighT6 CLI Offline Renderer (ver. 11.01 - 30.11.2026)");
    console.log("==================================================");
    console.log("Source: " + absBft6);

    let activeCellSchema = CELL_SCHEMA;
    let exportSize = 1000;
    let videoWriter = null;
    let renderedCount = 0;
    let inRangeSeen = 0;
    let pendingLastInRange = null;
    let lastPrintTime = Date.now();
    const startMs = Date.now();

    async function renderSingleFrame(frameObj) {
        const step = frameObj.simulationStepCount;
        frameObj.cell_schema = activeCellSchema;
        const rehydrated = rehydrateOptimizedStep(frameObj);
        simState.activeFiringsThisStep = rehydrated.activeFiringsThisStep;

        const cprgBgColor = canvasBridge.computeCprgBgColor(
            rehydrated.totalCPRGConverted,
            simState.config.cprg.initialSubstrate,
            DEFAULT_CANVAS_BG_COLOR
        );

        const pngBuffer = canvasBridge.renderArenaToPngBuffer({
            createCanvasElement: () => document.createElement('canvas'),
            setupCanvasAndHexSize,
            drawArenaOnContext,
            exportWidth: exportSize,
            exportHeight: exportSize,
            cells: rehydrated.cells,
            activeFirings: rehydrated.activeFiringsThisStep,
            preyAiGrid: rehydrated.preyAiGrid,
            preyToxinNLGrid: rehydrated.preyToxinNLGrid,
            preyToxinLGrid: rehydrated.preyToxinLGrid,
            gridRadius: simState.config.hexGridActualRadius,
            cprgBgColor
        });

        if (pngOutputDir) {
            const imgPath = path.join(pngOutputDir, 'image_' + String(step).padStart(5, '0') + '.png');
            fs.writeFileSync(imgPath, pngBuffer);
        }
        if (videoWriter) {
            await videoWriter.writeFrame(pngBuffer);
        }
        renderedCount++;
    }

    try {
        await canvasBridge.streamDecodeBft6(absBft6, {
            onMetadata: async ({ schemaVersion, cellSchema, settingsTSV, totalFrames }) => {
                if (cellSchema) activeCellSchema = cellSchema;
                applySettingsObject(SIMULATION_DEFAULTS);
                updateConfigFromUI(true);
                if (settingsTSV) {
                    importSettingsFromTSV(settingsTSV);
                    updateConfigFromUI(true);
                }
                ensureDataStructuresSize();
                rebuildNeighborCache(simState.config.hexGridActualRadius);

                exportSize = opts.sizeFlag !== null
                    ? opts.sizeFlag
                    : (simState.imageExportResolution.width || 1000);

                if (opts.saveVideo) {
                    videoWriter = canvasBridge.createFfmpegVideoWriter(videoOutputPath, opts.videoFps, {
                        preset: opts.videoPresetFlag,
                        crf: opts.videoCrfFlag,
                        threads: opts.videoThreadsFlag,
                        pixFmt: opts.videoPixFmtFlag
                    });
                }

                console.log("Schema v" + schemaVersion + " | Total frames in file: " + totalFrames + " | Arena radius: " + simState.config.hexGridActualRadius);
                console.log("Output size: " + exportSize + "x" + exportSize + " | Range: [" + opts.fromStep + ", " + (opts.toStep === Infinity ? "end" : opts.toStep) + "] | " + (opts.stepRate ? ("Step rate: " + opts.stepRate) : ("Rate: " + opts.renderRate)));
                if (pngOutputDir) console.log("PNG output dir: " + pngOutputDir);
                if (videoOutputPath) console.log("MP4 output: " + videoOutputPath + " @ " + opts.videoFps + " fps");
            },
            onFrame: async (frameObj, frameIndex, totalFrames) => {
                const step = frameObj.simulationStepCount;

                if (step < opts.fromStep) {
                    return true;
                }
                if (step > opts.toStep) {
                    if (pendingLastInRange) {
                        await renderSingleFrame(pendingLastInRange);
                        pendingLastInRange = null;
                    }
                    return false;
                }

                const isRateMatch = opts.stepRate
                    ? (step % opts.stepRate === 0 && (inRangeSeen % opts.renderRate === 0))
                    : (inRangeSeen % opts.renderRate === 0);
                inRangeSeen++;

                if (isRateMatch) {
                    pendingLastInRange = null;
                    await renderSingleFrame(frameObj);
                } else {
                    pendingLastInRange = frameObj;
                }

                const now = Date.now();
                if (now - lastPrintTime >= 500 || frameIndex === totalFrames - 1) {
                    lastPrintTime = now;
                    const pct = totalFrames > 0 ? Math.floor(((frameIndex + 1) / totalFrames) * 100) : 100;
                    process.stdout.write("\\rProgress: " + pct + "% (frame " + (frameIndex + 1) + "/" + totalFrames + ", step " + step + ", rendered " + renderedCount + ")");
                }
                return true;
            }
        });

        if (pendingLastInRange) {
            await renderSingleFrame(pendingLastInRange);
            pendingLastInRange = null;
        }
        process.stdout.write("\\n");

        if (videoWriter) {
            console.log("Finalizing MP4 video...");
            await videoWriter.finalize();
        }
    } catch (err) {
        if (videoWriter) {
            try { await videoWriter.abort(); } catch (_) {}
        }
        throw err;
    }

    const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(2);
    console.log("Rendered " + renderedCount + " frames in " + elapsedSec + " s.");
    if (pngOutputDir) console.log("Saved PNGs: " + pngOutputDir);
    if (videoOutputPath) console.log("Saved Video: " + videoOutputPath);
}

runRender().catch(err => {
    console.error("\\nFatal Render Error: " + (err.stack || err.message));
    process.exit(1);
});

function drawGrid() {}
function updateStats() {}
function updateButtonStatesAndUI() {}
function updateTimeTravelSlider() {}
function updateHoverInfoPanel() {}
function updateImportSessionProgress() {}
function updateRenderHistoryProgress() {}
function updateSaveProgress() {}
function updateRenderRangeInputs() {}
function rebuildEmptyGridCanvas() {}
function rebuildPixelCoordinatesCache() {}
function updateMainCanvasSizing() {}
function setupTooltips() {}
function setActivePresetGroup() {}
function setActiveSubtypeButton() {}
function updateSliderDisplay() {}
function updateBattleRoyaleSliders() {}
function updatePercentFullDisplay() {}
`;

const tempFilename = path.join(__dirname, `render_engine_compiled_${process.pid}.js`);
fs.writeFileSync(tempFilename, configCode + "\n" + scriptCode + "\n" + renderDriverCode);
require(tempFilename);
try {
    fs.unlinkSync(tempFilename);
} catch (e) {
    // Ignore cleanup errors
}
