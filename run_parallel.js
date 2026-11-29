// BacFighT6 Parallel Batch Runner - ver. 11 (29.11.2026)
// Developed by Marek Basler (https://www.biozentrum.unibas.ch/basler) with Antigravity
// Licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)

const { spawn, fork } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const readline = require('readline'); // Built-in Node library for terminal UI

// --- Default Configuration ---
let WORKERS = 8;
let TOTAL_ITERATIONS = 100;
let OUTPUT_DIR = path.join(os.tmpdir(), 'BacFighT6_out');
let URL_PARAMS = "preset=battleroyale";
let hasExplicitParams = false;
let WINNER_FLAG = "true";
let SUMMARIZE_FLAG = "true";
let OPTIMIZED_FLAG = "true";
let PERSISTENT_FLAG = "true";
let START_SEED = 1;
let SETTINGS_FILE = null;
let ARENA_FILE = null;
let IMAGES_FLAG = null;
let IMAGE_SIZE_FLAG = null;
let VIDEO_FLAG = null;
let FPS_FLAG = null;

// --- Command-Line Argument Parser ---
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--workers' && args[i+1]) WORKERS = parseInt(args[++i], 10);
    else if (args[i] === '--iterations' && args[i+1]) TOTAL_ITERATIONS = parseInt(args[++i], 10);
    else if (args[i] === '--outdir' && args[i+1]) OUTPUT_DIR = args[++i];
    else if (args[i] === '--params' && args[i+1]) { URL_PARAMS = args[++i]; hasExplicitParams = true; }
    else if (args[i] === '--winner' && args[i+1]) WINNER_FLAG = args[++i];
    else if (args[i] === '--summarize' && args[i+1]) SUMMARIZE_FLAG = args[++i];
    else if (args[i] === '--startseed' && args[i+1]) START_SEED = parseInt(args[++i], 10);
    else if (args[i] === '--optimized' && args[i+1]) OPTIMIZED_FLAG = args[++i];
    else if (args[i] === '--persistent' && args[i+1]) PERSISTENT_FLAG = args[++i];
    else if (args[i] === '--settings' && args[i+1]) SETTINGS_FILE = args[++i];
    else if (args[i] === '--arena' && args[i+1]) ARENA_FILE = args[++i];
    else if (args[i] === '--images' && args[i+1]) IMAGES_FLAG = args[++i];
    else if (args[i] === '--imagesize' && args[i+1]) IMAGE_SIZE_FLAG = args[++i];
    else if (args[i] === '--video' && args[i+1]) VIDEO_FLAG = args[++i];
    else if (args[i] === '--fps' && args[i+1]) FPS_FLAG = args[++i];
}

if (SETTINGS_FILE && !hasExplicitParams) {
    URL_PARAMS = "";
}

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// --- Global Queue & State ---
let nextSeedToRun = START_SEED;
let tasksDispatched = 0;
let completedSimulations = 0;
let failedSimulations = 0;
let isShuttingDown = false;

const workersState = Array.from({ length: WORKERS }, (_, i) => ({
    id: i + 1,
    seed: '-',
    startTime: null,
    statusText: 'Initializing...',
    lastOutcome: ''
}));

const usePersistentPool = PERSISTENT_FLAG.toLowerCase() !== 'false' && OPTIMIZED_FLAG.toLowerCase() !== 'false';
const activeWorkerChildren = new Set();

console.clear();
const dashboardInterval = setInterval(renderDashboard, 1000);

for (let w = 1; w <= WORKERS; w++) {
    startWorker(w);
}

// --- The Live Terminal UI ---
function renderDashboard() {
    readline.cursorTo(process.stdout, 0, 0);
    readline.clearScreenDown(process.stdout);

    let ui = `\n🚀 BacFighT6 Live Dashboard | ${completedSimulations} / ${TOTAL_ITERATIONS} Completed${failedSimulations > 0 ? ` (${failedSimulations} failed)` : ''}\n`;
    ui += `📦 Output:   ${OUTPUT_DIR}\n`;
    if (SETTINGS_FILE) ui += `📄 Settings: ${SETTINGS_FILE}${ARENA_FILE ? ` | Arena: ${ARENA_FILE}` : ''}\n`;
    ui += `⚙️ Params:   ${URL_PARAMS || '(none)'}\n`;
    ui += `🏁 Stop on Winner: ${WINNER_FLAG} | 📊 Auto-Summarize: ${SUMMARIZE_FLAG}`;
    if (IMAGES_FLAG !== null) ui += ` | 🖼️ Images: ${IMAGES_FLAG}`;
    if (VIDEO_FLAG !== null) ui += ` | 🎬 Video: ${VIDEO_FLAG}`;
    ui += `\n=========================================================================================\n`;

    for (let i = 0; i < WORKERS; i++) {
        const w = workersState[i];
        const name = `[Worker ${w.id.toString().padStart(2, '0')}]`;
        const seedStr = `Seed: ${w.seed.toString().padEnd(6)}`;

        let timeStr = "0.0s";
        if (w.startTime) {
             timeStr = ((Date.now() - w.startTime) / 1000).toFixed(1) + "s";
        }
        timeStr = timeStr.padEnd(6);

        const prefix = `${name} ${seedStr} | ⏱️ ${timeStr} | `;
        ui += `${prefix}${w.statusText}\n`;
    }

    process.stdout.write(ui);
}

// --- The TSV Summarizer Logic ---
function summarizeBatch(targetDir) {
    console.log(`\n📊 Generating batch summary...`);
    const files = fs.readdirSync(targetDir).filter(f => f.endsWith('_report.txt'));

    if (files.length === 0) {
        console.log(`⚠️ No report files found in ${targetDir}`);
        return;
    }

    const now = new Date();
    const timestamp = now.getFullYear().toString() +
                      (now.getMonth() + 1).toString().padStart(2, '0') +
                      now.getDate().toString().padStart(2, '0') +
                      now.getHours().toString().padStart(2, '0') +
                      now.getMinutes().toString().padStart(2, '0') +
                      now.getSeconds().toString().padStart(2, '0');

    const outPath = path.join(targetDir, `batch_summary_${timestamp}.tsv`);

    const headers = ["File Name Prefix", "Seed", "Settings", "Total Steps", "Winner Decided Step", "Calculation Time", "LiveAttackers", "LivePrey", "LiveDefenders", "Winner"];
    const results = [];
    results.push(headers.join('\t'));

    for (const file of files) {
        try {
            const filePath = path.join(targetDir, file);
            const content = fs.readFileSync(filePath, 'utf8');
            const filePrefix = file.replace('_report.txt', '');

            let seed = "N/A", settings = "N/A", totalSteps = "N/A", winnerDecidedStep = "N/A", calcTime = "N/A";
            let attackers = "N/A", prey = "N/A", defenders = "N/A", winner = "N/A";

            const winnerMatch = content.match(/Outcome:\s*(.+)/);
            if (winnerMatch) winner = winnerMatch[1].trim();

            const settingsMatch = content.match(/Settings:\s*(.+)/);
            if (settingsMatch) settings = settingsMatch[1].trim();

            const seedMatch = content.match(/Seed:\s*(.+)/);
            if (seedMatch) seed = seedMatch[1].trim();

            const iterMatch = content.match(/Duration:\s*(\d+)\s*minutes/);
            if (iterMatch) totalSteps = iterMatch[1].trim();
            const iterMatch2 = content.match(/Winner decided:\s*(\d+)\s*minutes/);
            if (iterMatch2) winnerDecidedStep = iterMatch2[1].trim();
            const calcMatch = content.match(/Calculation Time(?:\s*\(s\))?:\s*(.+)/);
            if (calcMatch) calcTime = calcMatch[1].trim();

            const popMatch = content.match(/Remaining - Attackers:\s*([\d,]+);\s*Prey:\s*([\d,]+);\s*Defenders:\s*([\d,]+)/);
            if (popMatch) {
                attackers = popMatch[1].replace(/,/g, '').trim();
                prey = popMatch[2].replace(/,/g, '').trim();
                defenders = popMatch[3].replace(/,/g, '').trim();
            }

            results.push([filePrefix, seed, settings, totalSteps, winnerDecidedStep, calcTime, attackers, prey, defenders, winner].join("\t"));
        } catch (err) {
            console.log(`⚠️ Warning: Could not parse ${file}. Error: ${err.message}`);
        }
    }

    try {
        fs.writeFileSync(outPath, results.join('\n') + '\n', 'utf8');
        console.log(`✅ Successfully processed ${files.length} reports.`);
        console.log(`💾 Batch summary saved to: ${outPath}\n`);
    } catch (err) {
        console.log(`❌ Error saving summary: ${err.message}\n`);
    }
}

// --- The Worker Logic ---
function buildJobArgv(currentSeed) {
    const fullParams = URL_PARAMS
        ? `Simulation_Seed=${currentSeed}&${URL_PARAMS}`
        : `Simulation_Seed=${currentSeed}`;

    const jobArgs = [
        '-output', OUTPUT_DIR,
        '-winner', WINNER_FLAG,
        '-optimized', OPTIMIZED_FLAG
    ];
    if (SETTINGS_FILE) jobArgs.push('-settings', SETTINGS_FILE);
    if (ARENA_FILE) jobArgs.push('-arena', ARENA_FILE);
    if (IMAGES_FLAG !== null) jobArgs.push('-images', IMAGES_FLAG);
    if (IMAGE_SIZE_FLAG !== null) jobArgs.push('-imagesize', IMAGE_SIZE_FLAG);
    if (VIDEO_FLAG !== null) jobArgs.push('-video', VIDEO_FLAG);
    if (FPS_FLAG !== null) jobArgs.push('-fps', FPS_FLAG);
    jobArgs.push(fullParams);
    return jobArgs;
}

async function startWorker(workerId) {
    const wIndex = workerId - 1;
    let persistentChild = null;
    let readyPromise = null;

    if (usePersistentPool) {
        persistentChild = fork(path.join(__dirname, 'headless.js'), ['--worker'], {
            execArgv: ['--max-old-space-size=8192'],
            cwd: __dirname,
            silent: true
        });
        activeWorkerChildren.add(persistentChild);
        readyPromise = new Promise((resolve, reject) => {
            const onMsg = (msg) => {
                if (msg && msg.type === 'ready') {
                    persistentChild.off('message', onMsg);
                    resolve();
                }
            };
            persistentChild.on('message', onMsg);
            persistentChild.once('exit', (code) => {
                reject(new Error(`Persistent worker ${workerId} exited during startup (${code})`));
            });
        });
        try {
            await readyPromise;
        } catch (err) {
            console.error(err.message);
            persistentChild = null;
        }
    }

    // Loop runs until we have DISPATCHED the total number of iterations required
    while (tasksDispatched < TOTAL_ITERATIONS) {
        tasksDispatched++; // Claim a task slot
        const currentSeed = nextSeedToRun++; // Claim the specific seed

        workersState[wIndex].seed = currentSeed;
        workersState[wIndex].startTime = Date.now();
        workersState[wIndex].statusText = 'Starting simulation...';

        const jobArgs = buildJobArgv(currentSeed);

        let result;
        if (persistentChild && persistentChild.connected) {
            result = await new Promise((resolve) => {
                let outputLog = "";
                const jobId = currentSeed;

                const onMsg = (msg) => {
                    if (!msg) return;
                    if (msg.type === 'status' && msg.text) {
                        workersState[wIndex].statusText = msg.text;
                    } else if (msg.type === 'done' && msg.id === jobId) {
                        cleanup();
                        resolve({ code: msg.code, outputLog, earlyStop: msg.earlyStop || null });
                    }
                };
                const onErrData = (data) => { outputLog += data.toString(); };
                const onExit = (code) => {
                    cleanup();
                    activeWorkerChildren.delete(persistentChild);
                    persistentChild = null;
                    resolve({ code: code || 1, outputLog: outputLog + `\nWorker exited unexpectedly (${code})` });
                };
                function cleanup() {
                    persistentChild.off('message', onMsg);
                    if (persistentChild.stderr) persistentChild.stderr.off('data', onErrData);
                    persistentChild.off('exit', onExit);
                }

                persistentChild.on('message', onMsg);
                if (persistentChild.stderr) persistentChild.stderr.on('data', onErrData);
                persistentChild.once('exit', onExit);
                persistentChild.send({ type: 'run', id: jobId, argv: jobArgs });
            });
        } else {
            const childArgs = ['--max-old-space-size=8192', path.join(__dirname, 'headless.js'), ...jobArgs];
            result = await new Promise((resolve) => {
                let outputLog = "";
                const child = spawn('node', childArgs);

                child.stdout.on('data', (data) => {
                    const text = data.toString();
                    outputLog += text;

                    const lines = text.split(/[\r\n]+/);
                    const lastLine = lines.filter(l => l.trim().length > 0).pop();
                    if (lastLine) {
                        workersState[wIndex].statusText = lastLine.trim();
                    }
                });

                child.stderr.on('data', (data) => {
                    outputLog += data.toString();
                });

                child.on('close', (code) => {
                    resolve({ code, outputLog, earlyStop: null });
                });
            });
        }

        completedSimulations++;

        let outcomeMsg = "Finished";
        if (result.code !== 0) {
            failedSimulations++;
            outcomeMsg = `Failed (exit code ${result.code})`;
            console.error(`\n[Worker ${workerId}] Seed ${currentSeed} failed (exit code ${result.code}).\n${result.outputLog.slice(-1000)}`);
        } else if (result.earlyStop) {
            outcomeMsg = result.earlyStop;
        } else if (result.outputLog.includes("Simulation stopped early:")) {
            const winnerLine = result.outputLog.split('\n').find(l => l.includes("Simulation stopped early:"));
            if (winnerLine) outcomeMsg = winnerLine.replace('Simulation stopped early:', '').trim();
        }

        workersState[wIndex].lastOutcome = outcomeMsg;
    }

    if (persistentChild) {
        activeWorkerChildren.delete(persistentChild);
        try { persistentChild.kill(); } catch (_) {}
    }

    workersState[wIndex].seed = '-';
    workersState[wIndex].startTime = null;
    const finalResult = workersState[wIndex].lastOutcome || "Finished";
    workersState[wIndex].statusText = failedSimulations > 0 && finalResult.startsWith('Failed')
        ? `❌ ${finalResult}`
        : `✅ Done! (Last Run: ${finalResult})`;

    if (completedSimulations >= TOTAL_ITERATIONS && !isShuttingDown) {
        isShuttingDown = true;
        for (const ch of activeWorkerChildren) {
            try { ch.kill(); } catch (_) {}
        }
        clearInterval(dashboardInterval);
        renderDashboard();

        if (failedSimulations > 0) {
            console.log(`\n⚠️ Completed ${TOTAL_ITERATIONS} simulations with ${failedSimulations} failure(s).`);
        } else {
            console.log(`\n🎉 All ${TOTAL_ITERATIONS} simulations completed successfully!`);
        }

        if (SUMMARIZE_FLAG.toLowerCase() === 'true') {
            summarizeBatch(OUTPUT_DIR);
        } else {
            console.log();
        }

        process.exit(failedSimulations > 0 ? 1 : 0);
    }
}
