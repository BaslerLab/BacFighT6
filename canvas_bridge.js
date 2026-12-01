// BacFighT6 Canvas & Video Streaming Bridge - ver. 11.01 (30.11.2026)
// Developed by Marek Basler (https://www.biozentrum.unibas.ch/basler) with Antigravity
// Licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)

const fs = require('fs');
const { spawn } = require('child_process');

/**
 * Lazy-load @napi-rs/canvas only when PNG/video rendering is requested.
 */
function loadCanvasModule() {
    try {
        return require('@napi-rs/canvas');
    } catch (err) {
        throw new Error(
            `PNG/video export requires "@napi-rs/canvas". Run "npm install" in ${__dirname}. (${err.message})`
        );
    }
}

/**
 * Create an HTML5-compatible canvas factory and Path2D wrapper backed by @napi-rs/canvas.
 */
function createHtmlCanvasAdapter(canvasLib) {
    return {
        Path2D: canvasLib.Path2D,
        createCanvasElement() {
            return canvasLib.createCanvas(1, 1);
        }
    };
}

/**
 * Compute CPRG background tint color matching script.js captureArenaImageForState().
 */
function computeCprgBgColor(totalCPRGConverted, initialSubstrate, defaultBg) {
    if (initialSubstrate > 0 && totalCPRGConverted !== undefined) {
        const cprgRatio = Math.min(1, totalCPRGConverted / initialSubstrate);
        const r_val = Math.round(255 + (255 - 255) * cprgRatio);
        const g_val = Math.round(255 + (0 - 255) * cprgRatio);
        const b_val = Math.round(255 + (255 - 255) * cprgRatio);
        return `rgb(${r_val}, ${g_val}, ${b_val})`;
    }
    return defaultBg;
}

/**
 * Render an arena state to a PNG Buffer using the exact WebApp geometry and draw pipeline.
 */
function renderArenaToPngBuffer({
    createCanvasElement,
    setupCanvasAndHexSize,
    drawArenaOnContext,
    exportWidth,
    exportHeight,
    cells,
    activeFirings,
    preyAiGrid,
    preyToxinNLGrid,
    preyToxinLGrid,
    gridRadius,
    cprgBgColor
}) {
    const sizing = setupCanvasAndHexSize(exportWidth, exportHeight, gridRadius);

    const offscreenCanvas = createCanvasElement();
    offscreenCanvas.width = sizing.actualCanvasWidth;
    offscreenCanvas.height = sizing.actualCanvasHeight;
    const offscreenCtx = offscreenCanvas.getContext('2d');

    drawArenaOnContext(
        offscreenCtx,
        sizing.actualCanvasWidth,
        sizing.actualCanvasHeight,
        cells,
        activeFirings,
        preyAiGrid,
        preyToxinNLGrid,
        preyToxinLGrid,
        gridRadius,
        sizing.visualHexRadius,
        sizing.calculatedOffsetX,
        sizing.calculatedOffsetY,
        cprgBgColor
    );

    const finalCanvas = createCanvasElement();
    finalCanvas.width = exportWidth;
    finalCanvas.height = exportHeight;
    const finalCtx = finalCanvas.getContext('2d');
    finalCtx.fillStyle = cprgBgColor;
    finalCtx.fillRect(0, 0, exportWidth, exportHeight);

    const scale = Math.min(exportWidth / sizing.actualCanvasWidth, exportHeight / sizing.actualCanvasHeight);
    const drawWidth = sizing.actualCanvasWidth * scale;
    const drawHeight = sizing.actualCanvasHeight * scale;
    const drawX = (exportWidth - drawWidth) / 2;
    const drawY = (exportHeight - drawHeight) / 2;

    finalCtx.drawImage(
        offscreenCanvas,
        0,
        0,
        sizing.actualCanvasWidth,
        sizing.actualCanvasHeight,
        drawX,
        drawY,
        drawWidth,
        drawHeight
    );

    return finalCanvas.toBuffer('image/png');
}

/**
 * Stream PNG buffers into ffmpeg over stdin to produce an H.264 MP4 video.
 */
function createFfmpegVideoWriter(outputMp4Path, fps = 30, options = {}) {
    const safeFps = Number.isFinite(fps) && fps > 0 ? fps : 30;
    const threadCount = (options.threads !== undefined && options.threads !== null && Number.isFinite(Number(options.threads)) && Number(options.threads) > 0)
        ? String(options.threads)
        : null;
    const rawPixFmt = options.pixFmt ? String(options.pixFmt).trim() : '';
    const pixFmt = (rawPixFmt && /^[a-z0-9_]+$/i.test(rawPixFmt)) ? rawPixFmt : 'yuv420p';
    const args = [
        '-y'
    ];
    if (threadCount) {
        args.push('-threads', threadCount, '-filter_threads', threadCount, '-filter_complex_threads', threadCount);
    }
    args.push(
        '-f', 'image2pipe',
        '-vcodec', 'png',
        '-framerate', String(safeFps),
        '-i', '-',
        '-c:v', 'libx264'
    );
    if (options.preset) {
        args.push('-preset', String(options.preset));
    }
    if (options.crf !== undefined && options.crf !== null && !Number.isNaN(Number(options.crf))) {
        args.push('-crf', String(options.crf));
    }
    if (threadCount) {
        args.push('-threads', threadCount);
    }
    args.push(
        '-pix_fmt', pixFmt,
        '-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2',
        '-movflags', '+faststart',
        outputMp4Path
    );

    const ffmpegBin = process.env.FFMPEG_PATH || 'ffmpeg';
    const proc = spawn(ffmpegBin, args, { stdio: ['pipe', 'ignore', 'pipe'] });
    let stderrTail = '';
    let spawnError = null;
    let closed = false;
    let exitCode = null;
    let exitSignal = null;
    let finalized = false;

    function unlinkPartialOutput() {
        try {
            if (fs.existsSync(outputMp4Path)) {
                fs.unlinkSync(outputMp4Path);
            }
        } catch (_) {}
    }

    const closePromise = new Promise((resolve) => {
        proc.on('error', (err) => {
            spawnError = err;
            closed = true;
            unlinkPartialOutput();
            resolve();
        });
        proc.on('close', (code, signal) => {
            closed = true;
            exitCode = code;
            exitSignal = signal;
            if (spawnError || code !== 0) {
                unlinkPartialOutput();
            }
            resolve();
        });
    });

    proc.stderr.on('data', (chunk) => {
        stderrTail += chunk.toString();
        if (stderrTail.length > 8192) {
            stderrTail = stderrTail.slice(-8192);
        }
    });

    proc.stdin.on('error', (err) => {
        if (!spawnError) spawnError = err;
    });

    function buildError(prefix) {
        if (spawnError && spawnError.code === 'ENOENT') {
            return new Error(`ffmpeg binary (${ffmpegBin}) not found in PATH. Install ffmpeg or set FFMPEG_PATH to enable MP4 video export.`);
        }
        const detail = spawnError ? spawnError.message : `exit code ${exitCode}${exitSignal ? ` (${exitSignal})` : ''}`;
        return new Error(`${prefix}: ${detail}${stderrTail ? `\n${stderrTail.trim()}` : ''}`);
    }

    return {
        outputPath: outputMp4Path,
        async writeFrame(pngBuffer) {
            if (spawnError || closed) {
                unlinkPartialOutput();
                throw buildError('ffmpeg video writer failed');
            }
            const ok = proc.stdin.write(pngBuffer);
            if (!ok) {
                await new Promise((resolve, reject) => {
                    const onDrain = () => {
                        cleanup();
                        resolve();
                    };
                    const onClose = () => {
                        cleanup();
                        unlinkPartialOutput();
                        reject(buildError('ffmpeg closed unexpectedly while writing frame'));
                    };
                    const onError = (err) => {
                        if (!spawnError) spawnError = err;
                        cleanup();
                        unlinkPartialOutput();
                        reject(buildError('ffmpeg stdin error'));
                    };
                    function cleanup() {
                        proc.stdin.removeListener('drain', onDrain);
                        proc.stdin.removeListener('error', onError);
                        proc.removeListener('close', onClose);
                    }
                    proc.stdin.once('drain', onDrain);
                    proc.stdin.once('error', onError);
                    proc.once('close', onClose);
                });
            }
        },
        async finalize() {
            if (finalized) return;
            finalized = true;
            if (!closed && proc.stdin.writable) {
                proc.stdin.end();
            }
            await closePromise;
            if (spawnError || exitCode !== 0) {
                unlinkPartialOutput();
                throw buildError('ffmpeg failed to encode video');
            }
        },
        async abort() {
            if (finalized) {
                unlinkPartialOutput();
                return;
            }
            finalized = true;
            try {
                if (proc.stdin && !proc.stdin.destroyed) {
                    proc.stdin.destroy();
                }
            } catch (_) {}
            try {
                if (!closed) {
                    proc.kill('SIGTERM');
                }
            } catch (_) {}
            await closePromise;
            unlinkPartialOutput();
        }
    };
}

/**
 * Stream-decode a .bft6 MsgPack file from disk using a bounded sliding buffer.
 */
async function streamDecodeBft6(filePath, callbacks) {
    const fd = fs.openSync(filePath, 'r');
    try {
        const fileSize = fs.fstatSync(fd).size;
        const defaultBlockSize = 10 * 1024 * 1024;
        const textDecoder = new TextDecoder('utf-8');
        let filePos = 0;
        let currentBuffer = new Uint8Array(0);
        let currentBufferOffset = 0;
        let sharedDataView = null;
        let lastSuccessfulFrameSize = 10000;

        function ensureBytes(requiredBytes) {
            const remainingBuffered = currentBuffer.length - currentBufferOffset;
            if (remainingBuffered >= requiredBytes) {
                return;
            }
            if (filePos >= fileSize) {
                return;
            }
            const readSize = Math.min(fileSize - filePos, Math.max(defaultBlockSize, requiredBytes - remainingBuffered));
            const readBuf = Buffer.allocUnsafe(readSize);
            const bytesRead = fs.readSync(fd, readBuf, 0, readSize, filePos);

            const newBuffer = new Uint8Array(remainingBuffered + bytesRead);
            newBuffer.set(currentBuffer.subarray(currentBufferOffset));
            newBuffer.set(readBuf.subarray(0, bytesRead), remainingBuffered);

            filePos += bytesRead;
            currentBuffer = newBuffer;
            currentBufferOffset = 0;
        }

        function decodeMsgPackPart(bytes, offset) {
            let pos = offset;
            if (pos >= bytes.length) {
                throw new RangeError('Out of bounds');
            }
            const type = bytes[pos];
            if (type === undefined) {
                throw new RangeError('Out of bounds');
            }

            if (type <= 0x7f) return { value: type, bytesRead: 1 };
            if (type >= 0xe0) return { value: type - 0x100, bytesRead: 1 };

            if (type >= 0x80 && type <= 0x8f) {
                const size = type & 0x0f;
                pos += 1;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }
            if (type >= 0x90 && type <= 0x9f) {
                const size = type & 0x0f;
                pos += 1;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type >= 0xa0 && type <= 0xbf) {
                const length = type & 0x1f;
                if (pos + 1 + length > bytes.length) throw new RangeError('Out of bounds');
                pos += 1;
                const str = textDecoder.decode(bytes.subarray(pos, pos + length));
                return { value: str, bytesRead: 1 + length };
            }
            if (type === 0xc0) return { value: null, bytesRead: 1 };
            if (type === 0xc2) return { value: false, bytesRead: 1 };
            if (type === 0xc3) return { value: true, bytesRead: 1 };

            if (type === 0xca) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                if (!sharedDataView || sharedDataView.buffer !== bytes.buffer) {
                    sharedDataView = new DataView(bytes.buffer);
                }
                const val = sharedDataView.getFloat32(bytes.byteOffset + pos + 1, false);
                return { value: val, bytesRead: 5 };
            }
            if (type === 0xcb) {
                if (pos + 9 > bytes.length) throw new RangeError('Out of bounds');
                if (!sharedDataView || sharedDataView.buffer !== bytes.buffer) {
                    sharedDataView = new DataView(bytes.buffer);
                }
                const val = sharedDataView.getFloat64(bytes.byteOffset + pos + 1, false);
                return { value: val, bytesRead: 9 };
            }
            if (type === 0xcc) {
                if (pos + 2 > bytes.length) throw new RangeError('Out of bounds');
                return { value: bytes[pos + 1], bytesRead: 2 };
            }
            if (type === 0xcd) {
                if (pos + 3 > bytes.length) throw new RangeError('Out of bounds');
                return { value: (bytes[pos + 1] << 8) | bytes[pos + 2], bytesRead: 3 };
            }
            if (type === 0xce) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                const val = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                return { value: val, bytesRead: 5 };
            }
            if (type === 0xd0) {
                if (pos + 2 > bytes.length) throw new RangeError('Out of bounds');
                return { value: new Int8Array([bytes[pos + 1]])[0], bytesRead: 2 };
            }
            if (type === 0xd1) {
                if (pos + 3 > bytes.length) throw new RangeError('Out of bounds');
                const raw = (bytes[pos + 1] << 8) | bytes[pos + 2];
                return { value: raw >= 0x8000 ? raw - 0x10000 : raw, bytesRead: 3 };
            }
            if (type === 0xd2) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                const val = (bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4];
                return { value: val, bytesRead: 5 };
            }
            if (type === 0xd9) {
                if (pos + 2 > bytes.length) throw new RangeError('Out of bounds');
                const length = bytes[pos + 1];
                if (pos + 2 + length > bytes.length) throw new RangeError('Out of bounds');
                const str = textDecoder.decode(bytes.subarray(pos + 2, pos + 2 + length));
                return { value: str, bytesRead: 2 + length };
            }
            if (type === 0xda) {
                if (pos + 3 > bytes.length) throw new RangeError('Out of bounds');
                const length = (bytes[pos + 1] << 8) | bytes[pos + 2];
                if (pos + 3 + length > bytes.length) throw new RangeError('Out of bounds');
                const str = textDecoder.decode(bytes.subarray(pos + 3, pos + 3 + length));
                return { value: str, bytesRead: 3 + length };
            }
            if (type === 0xdb) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                const length = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                if (pos + 5 + length > bytes.length) throw new RangeError('Out of bounds');
                const str = textDecoder.decode(bytes.subarray(pos + 5, pos + 5 + length));
                return { value: str, bytesRead: 5 + length };
            }
            if (type === 0xdc) {
                if (pos + 3 > bytes.length) throw new RangeError('Out of bounds');
                const size = (bytes[pos + 1] << 8) | bytes[pos + 2];
                pos += 3;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type === 0xdd) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                const size = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                pos += 5;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type === 0xde) {
                if (pos + 3 > bytes.length) throw new RangeError('Out of bounds');
                const size = (bytes[pos + 1] << 8) | bytes[pos + 2];
                pos += 3;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }
            if (type === 0xdf) {
                if (pos + 5 > bytes.length) throw new RangeError('Out of bounds');
                const size = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                pos += 5;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }

            throw new Error(`Unsupported MsgPack type byte: 0x${type.toString(16)}`);
        }

        function readMsgPackPart() {
            ensureBytes(9);
            if (currentBufferOffset >= currentBuffer.length) {
                throw new RangeError('Out of bounds: Unexpected end of session file');
            }
            const type = currentBuffer[currentBufferOffset];

            let estimatedSize = 1;
            if (type >= 0xa0 && type <= 0xbf) estimatedSize = 1 + (type & 0x1f);
            else if (type === 0xca) estimatedSize = 5;
            else if (type === 0xcb) estimatedSize = 9;
            else if (type === 0xcc) estimatedSize = 2;
            else if (type === 0xcd) estimatedSize = 3;
            else if (type === 0xce) estimatedSize = 5;
            else if (type === 0xd0) estimatedSize = 2;
            else if (type === 0xd1) estimatedSize = 3;
            else if (type === 0xd2) estimatedSize = 5;
            else if (type === 0xd9) {
                ensureBytes(2);
                estimatedSize = 2 + currentBuffer[currentBufferOffset + 1];
            } else if (type === 0xda) {
                ensureBytes(3);
                estimatedSize = 3 + ((currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2]);
            } else if (type === 0xdb) {
                ensureBytes(5);
                estimatedSize = 5 + (((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0);
            } else {
                estimatedSize = Math.max(10000, lastSuccessfulFrameSize);
            }

            ensureBytes(estimatedSize);

            while (true) {
                try {
                    const result = decodeMsgPackPart(currentBuffer, currentBufferOffset);
                    currentBufferOffset += result.bytesRead;
                    if (result.bytesRead > 100) {
                        lastSuccessfulFrameSize = result.bytesRead;
                    }
                    return result.value;
                } catch (err) {
                    if (err instanceof RangeError || (err.message && err.message.includes('Out of bounds'))) {
                        if (filePos >= fileSize) {
                            throw new RangeError('Out of bounds: Truncated or corrupted session file');
                        }
                        estimatedSize *= 2;
                        if (estimatedSize > fileSize + defaultBlockSize) {
                            throw err;
                        }
                        ensureBytes(estimatedSize);
                    } else {
                        throw err;
                    }
                }
            }
        }

        ensureBytes(9);
        const mapType = currentBuffer[currentBufferOffset];
        let mapSize = 0;
        if (mapType >= 0x80 && mapType <= 0x8f) {
            mapSize = mapType & 0x0f;
            currentBufferOffset += 1;
        } else if (mapType === 0xde) {
            mapSize = (currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2];
            currentBufferOffset += 3;
        } else if (mapType === 0xdf) {
            mapSize = ((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0;
            currentBufferOffset += 5;
        } else {
            throw new Error('Invalid .bft6 session file: outer object is not a Map.');
        }

        let schemaVersion = null;
        let cellSchema = null;
        let settingsTSV = null;
        let metadataSent = false;

        for (let entry = 0; entry < mapSize; entry++) {
            const key = readMsgPackPart();
            if (key === 'schema_version') {
                schemaVersion = readMsgPackPart();
                if (schemaVersion < 3) {
                    throw new Error(`Outdated .bft6 schema version: ${schemaVersion}`);
                }
            } else if (key === 'cell_schema') {
                cellSchema = readMsgPackPart();
            } else if (key === 'settingsTSV') {
                settingsTSV = readMsgPackPart();
            } else if (key === 'history') {
                ensureBytes(9);
                const arrayType = currentBuffer[currentBufferOffset];
                let numFrames = 0;
                if (arrayType >= 0x90 && arrayType <= 0x9f) {
                    numFrames = arrayType & 0x0f;
                    currentBufferOffset += 1;
                } else if (arrayType === 0xdc) {
                    numFrames = (currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2];
                    currentBufferOffset += 3;
                } else if (arrayType === 0xdd) {
                    numFrames = ((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0;
                    currentBufferOffset += 5;
                } else {
                    throw new Error("Invalid .bft6 session file: 'history' field is not an Array.");
                }

                if (callbacks.onMetadata && !metadataSent) {
                    metadataSent = true;
                    await callbacks.onMetadata({
                        schemaVersion,
                        cellSchema,
                        settingsTSV,
                        totalFrames: numFrames
                    });
                }

                for (let frameIndex = 0; frameIndex < numFrames; frameIndex++) {
                    const frameObj = readMsgPackPart();
                    if (callbacks.onFrame) {
                        const shouldContinue = await callbacks.onFrame(frameObj, frameIndex, numFrames);
                        if (shouldContinue === false) {
                            break;
                        }
                    }
                }
            } else {
                // Skip unknown metadata keys cleanly
                readMsgPackPart();
            }
        }
    } finally {
        fs.closeSync(fd);
    }
}

/**
 * Filter parameter lines in a settings TSV whose keys are explicitly overridden via CLI URL params.
 */
function filterSettingsTsvByKeys(tsvContent, overrideKeysSet) {
    if (!overrideKeysSet || overrideKeysSet.size === 0) return tsvContent;
    const lines = tsvContent.split(/\r?\n/);
    const kept = [];
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) {
            kept.push(line);
            continue;
        }
        const tabIdx = trimmed.indexOf('\t');
        if (tabIdx !== -1) {
            const key = trimmed.slice(0, tabIdx).trim();
            if (overrideKeysSet.has(key)) {
                continue;
            }
        }
        kept.push(line);
    }
    return kept.join('\n');
}

/**
 * Parse a TSV settings string into a key->value map for quick inspection.
 */
function parseSettingsTsvMap(tsvContent) {
    const map = {};
    if (!tsvContent) return map;
    for (const line of tsvContent.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const parts = trimmed.split('\t');
        if (parts.length === 2 && parts[0].trim().toLowerCase() !== 'parameter') {
            map[parts[0].trim()] = parts[1].trim();
        }
    }
    return map;
}

module.exports = {
    loadCanvasModule,
    createHtmlCanvasAdapter,
    computeCprgBgColor,
    renderArenaToPngBuffer,
    createFfmpegVideoWriter,
    streamDecodeBft6,
    filterSettingsTsvByKeys,
    parseSettingsTsvMap
};
