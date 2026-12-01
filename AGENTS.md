# BacFighT6 — AI Agent Operating Guide (`ver. 11.01 - 30.11.2026`)

*Developed by [Marek Basler](https://www.biozentrum.unibas.ch/basler) (University of Basel, Biozentrum) with Antigravity.*

Read this file before reading `script.js` (`>9,000` lines). It gives you everything required to install, explain, configure, script, execute, visualize, and analyze **BacFighT6** experiments using the headless Node.js CLI while keeping **100% bit-for-bit deterministic parity** with the browser WebApp (`https://baslerlab.github.io/BacFighT6/`).

---

## 1. Repository Architecture (Single Source of Truth)

Both the browser WebApp and the headless CLI share the exact same physics engine (`config.js`, `script.js`, `libs/`):

| File | Role |
|---|---|
| `index.html`, `style.css` | Interactive Browser WebApp (served on GitHub Pages) |
| `config.js` | Master parameter dictionary (`AppConfig.defaults`), 10 preset configurations (`baselineOverrides`, `presetLogic`), and UI colors |
| `script.js` | Complete cellular automaton, T6SS physics, QS/toxin PDE diffusion grids, RNG (`seedrandom`), and export generators |
| `headless.js` | Headless Node.js runner wrapping `config.js` + `script.js` (`--worker` IPC mode supported) |
| `optimized_functions.js` | Optional CLI override hook & V8 optimization/failed-experiment notes (`-optimized true` default; core accelerations are built into `script.js`) |
| `canvas_bridge.js` | Skia `@napi-rs/canvas` + `ffmpeg` streaming video/PNG adapter (only loaded when PNG/video export is active) |
| `render.js` | Offline `.bft6` history renderer (exports PNG sequences or MP4 videos from saved `.bft6` files) |
| `run_parallel.js` | Built-in multi-worker parallel batch CLI orchestrator |
| `env_check.js` | Zero-dependency prerequisite checker for Node.js >= 18, `@napi-rs/canvas`, and `ffmpeg` (`FFMPEG_PATH` / `--strict`) |
| `universal_summary.py` | Recursive summarizer scanning output trees of `*_report.txt` files into summary TSVs |
| `benchmarks/` | 200-task Agentic Scientist Benchmark (`README.md`, `bacfight6_200_scientist_tasks.md`, `tasks_manifest.json`) |
| `examples/` | Sample exported WebApp settings (`battle_royale_settings_v10.tsv`) and arena (`battle_royale_arena_layout_v10.tsv`) |

---

## 2. Installation & Smoke Verification

1. **Headless TSV / Statistics / `.bft6` Mode (Zero External Dependencies):**
   - Requires **Node.js >= 18**. Nothing else needs to be installed; `libs/` is bundled.
2. **PNG Sequence & MP4 Video Export Mode (Optional):**
   - Install `@napi-rs/canvas` for website-identical frame rendering (`npm ci` for reproducible lockfile installs, or `npm install`):
     ```bash
     npm ci
     ```
   - Run `node env_check.js` (or `npm run env:check`; pass `--strict` or `--video` to require PNG + `libx264` readiness) to check Node.js >= 18, core files, `@napi-rs/canvas`, and `ffmpeg`. Set `FFMPEG_PATH=/path/to/ffmpeg` if `ffmpeg` is not on `PATH`.
3. **5-Second Verification Smoke Test:**
   ```bash
   node --max-old-space-size=8192 headless.js -output /tmp/bft6_smoke -prefix test \
     "preset=battleroyale&Simulation_Seed=42&Simulation_Duration_Minutes=200&Full_State_History_Enabled=false&Arena_State_Export_Enabled=false"
   ```
   Check `/tmp/bft6_smoke/test_report.txt` and `/tmp/bft6_smoke/test_data_table.tsv` (and delete `/tmp/bft6_smoke` afterward).

---

## 3. Conceptual Model Summary (What BacFighT6 Simulates)

BacFighT6 is a discrete-time (`1 step = 1 minute`), spatially explicit 2D **axial-hexagonal cellular automaton** of bacterial warfare (`N_hex = 3*R*(R+1) + 1`, with zero-flux reflective outer boundaries at hex distance `R = Arena_Radius` from `(0, 0)`):

1. **Four Grid Occupants:**
   - **Attacker (`attacker`, red):** T6SS-armed predator/competitor. Secretes Attacker Autoinducer (AI) for Quorum Sensing (`Attacker_QS_*`) to gate T6SS firing, performs chemotaxis up Prey AI gradients (`Attacker_Movement_Prey_AI_Attraction_*`), fires Lytic (`L`) and/or Non-Lytic (`NL`) T6SS effectors at adjacent hexes, and can gain replication acceleration after lysing targets (`Attacker_Replication_Reward_*`).
   - **Prey (`prey`, blue):** Target strain. Secretes Prey AI (`Prey_QS_*`) which Attackers can sense; can synthesize a 5-layer protective polysaccharide capsule (`Prey_Capsule_*`, optionally inherited 50/50 on division when `Prey_Capsule_Inheritance_On_Division=true`); can produce/release diffusible Non-Lytic (`NL`) and Lytic (`L`) bacteriocins (`Prey_Toxin_*`); and releases LacZ upon lysis (`Prey_LacZ_Units_per_Lysis`), converting CPRG substrate into magenta background tint.
   - **Defender (`defender`, yellow-orange):** Resident sentinel/competitor. Fires randomly (`Defender_Random_Fire_*`, picking uniformly among all **6 axial directions**, firing into empty space if unoccupied) or **retaliates** against neighbors that hit it (`Defender_Retaliation_*` — "Tit-for-Tat"). Can also earn lysis-driven replication rewards (`Defender_Replication_Reward_*`) and absorb environmental Prey toxins (`Defender_Prey_Toxin_*_Absorption_Rate_Percent`).
   - **Barrier (`barrier`, dark brown):** Static, impassable hex obstacles that block movement, T6SS firing, and signal/toxin diffusion (zero-flux Neumann boundaries).

2. **Key Spatial Mechanisms (Critical for Designing Experiments):**
   - **Lytic vs. Non-Lytic Corpses:** Non-Lytic (`NL`) toxins arrest cell growth (`Dead` dark gray cells that **physically occupy hexes indefinitely** and sponge adjacent contact hits if contact-biased), building diffusion/spatial corpse barriers. Lytic (`L`) toxins trigger bursting after `ceil(Base_Lysis_Delay / effectiveLyticUnits)` steps, freeing the hex for division/movement.
   - **Contact Sensing Bias (`Attacker_T6SS_Contact_Sensing_Bias_Percent`):** Any occupied neighbor hex (`attacker`, `prey`, `defender`, `barrier`, or `Dead` NL corpse) counts as a physical "contact" when selecting contact-biased targets; barriers and dead cells still count as contacts and absorb hits.
   - **Step Update Order (`runSimulationStep`):** Clean up expired lysing cells & decrement cooldowns (`division`, `fire`, `move`, `capsule`) -> Prey toxin absorption & damage -> Attacker QS & T6SS firing -> Defender random/retaliatory firing -> Cell replication (`50/50` split of `capsuleLayers` when `Prey_Capsule_Inheritance_On_Division=true`; note committed Prey toxin producers with `isPreyToxinProducer === true` **halt cell division immediately** in both continuous and lysis-release modes because `canReplicate()` returns `false`) -> Cell movement -> AI & Toxin production/diffusion/decay -> CPRG enzymatic kinetics -> History/stats logging.

---

## 4. Exact CLI Usage & Worker IPC Protocol

### A. Single Run (`headless.js`)
Always pass `--max-old-space-size=8192` directly on `node` to avoid an internal respawn:
```bash
node --max-old-space-size=8192 headless.js [OPTIONS] "URL_Parameter_String"
```
**CLI Flags:**
- `-output <dir>`: Output folder (created automatically; default `.`)
- `-prefix <name>`: Custom output file prefix (replaces `[YYMMDDHHMMSS]_[PID]`)
- `-winner <true|false>`: Stop early if `<= 1` live strain remains (default `false`)
- `-optimized <true|false>`: Load optional CLI override hook `optimized_functions.js` (default `true`; core accelerations are built into `script.js`)
- `-settings <file.tsv>`: Load exported WebApp `_settings.tsv` before applying CLI URL overrides (`*_Initial_Count` values in `_settings.tsv` are preserved)
- `-arena <file.tsv>`: Load exact cell/barrier hex placements (`q\tr\ttype`)
- `-params_file <file.txt>`: Load URL parameter string from a file (avoids shell length/quoting limits)
- `-tsv_rate <N>`: Record `_data_table.tsv` rows every `N` steps (defaults to `Simulation_History_Record_Rate`; decouples TSV cadence from sparse `.bft6`/video `Simulation_History_Record_Rate`)
- `-export_final_arena <true|file.tsv|false>`: Write final live/barrier hex layout TSV (`q\tr\ttype`) at run completion (`false`/`0`/`null` disables export)
- `-strict <true|false>`: Promote unknown parameter keys (URL or `-settings` TSV), capacity overflow, and physiological warning bounds into fatal errors
- `-verbose <true|false>`: Print diagnostic RNG reset and init logs in CLI mode (default `false`)
- `-images <true|false>`: Override `Image_Export_Enabled` to export `image_XXXXX.png` frames into `<prefix>_images/` (requires `@napi-rs/canvas`)
- `-imagesize <px>`: Override `Image_Export_Size_px` (default `1000`)
- `-video <true|false>`: Encode `<prefix>_video.mp4` directly via `ffmpeg` (requires `@napi-rs/canvas` + `ffmpeg`)
- `-fps <N>`: Video FPS (default `30`)
- `-vpreset <preset>`: `ffmpeg` x264 preset (e.g. `fast`, `medium`)
- `-crf <N>`: `ffmpeg` CRF quality (e.g. `23`)
- `-vthreads <N>`: `ffmpeg` thread count (set `2`–`3` when rendering multiple videos concurrently to avoid container thread-pool exhaustion)
- `-pix_fmt <fmt>`: `ffmpeg` pixel format (default `yuv420p`; e.g. `yuv444p` for crisp 1px lines)
- `-webapp_url <url>`: Base URL used in `<prefix>_webapp_link.txt` (default `https://baslerlab.github.io/BacFighT6/index.html`)

### B. Multi-Core Parallel CLI (`run_parallel.js`)
```bash
node run_parallel.js --workers 8 --iterations 50 --outdir ./out \
  --params "preset=battleroyale&Simulation_Duration_Minutes=3000" \
  [--winner true|false] [--startseed 1] [--settings file.tsv] [--arena "arenas/soil_{seed}.tsv"] \
  [--prefix myrun] [--tsv_rate 1] [--export_final_arena true] [--strict false] \
  [--images true|false] [--imagesize 1000] [--video true|false] [--fps 30] [--vpreset fast] [--crf 23] [--vthreads 2] [--pix_fmt yuv420p]
```
- **Defaults & Seed Rule:** `run_parallel.js` defaults to `--winner true` (unlike `headless.js -winner false` — pass `--winner false` for fixed-duration trajectories). Do not put `Simulation_Seed=` inside `--params`; `run_parallel.js` automatically strips it with a warning and appends `&Simulation_Seed=<currentSeed>` at the end so `--startseed` always governs each replicate. `--arena` and `--prefix` support `{seed}` placeholder interpolation; without `{seed}`, `--prefix myrun` appends `_seed<N>` (`myrun_seed<N>_*`).

### C. High-Throughput Persistent Worker Pool (`headless.js --worker`)
For parameter sweeps (`>50` runs), fork persistent worker processes instead of spawning fresh `node` processes per run:
1. Fork `child_process.fork('headless.js', ['--worker'], { execArgv: ['--max-old-space-size=8192'] })`.
2. Wait for `{ type: 'ready' }` on IPC (workers emit periodic `{ type: 'status', text }` progress updates while running, so always dispatch on `msg.type` rather than using `.once('message')` to await completion).
3. Send `{ type: 'run', id: jobId, argv: ['-output', dir, '-prefix', prefix, '-winner', 'false', '-optimized', 'true', paramStr] }`.
4. Receive `{ type: 'done', id: jobId, code: 0, earlyStop }` (invalid configs return `code: 1` cleanly without crashing the worker).
5. Reuse the same worker immediately for the next run, then shut down when the queue is empty.

### D. Offline `.bft6` Renderer (`render.js`)
```bash
node render.js <session.bft6> [-output <dir>] [-prefix name] [-from 0] [-to 5000] [-rate 10] [-step_rate 100] [-size 1000] [-images true|false] [-video true|false] [-fps 30] [-vpreset fast] [-crf 23] [-vthreads 2] [-pix_fmt yuv420p]
```
- `-rate <N>` renders every `N`th *recorded in-range frame* (index-based, plus the final frame in range), whereas `-step_rate <N>` filters by `step % N === 0` (plus the final frame in range).

---

## 5. Essential Recipes & Common Agent Pitfalls

### Recipe 1: Generating & Running Custom Spatial `-arena` TSVs
An `-arena` TSV file has a header plus tab-separated axial coordinates (`attacker`, `prey`, `defender`, `barrier`):
```tsv
q	r	type
0	0	barrier
1	0	defender
-10	2	attacker
12	-3	prey
```
**Axial Hex Geometry Helpers (`R = Arena_Radius`):**
- Valid hex condition: `Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= R`
- Total hexes in disk: `3 * R * (R + 1) + 1` (e.g. `R=20 -> 1,261`; `R=25 -> 1,951`; `R=30 -> 2,791`; `R=35 -> 3,781`)
- Cartesian conversion: `x = q + 0.5 * r`, `y = (Math.sqrt(3) / 2) * r`
- 6 Hex neighbors: `[1,0], [1,-1], [0,-1], [-1,0], [-1,1], [0,1]`
- **Hygiene with `-arena`:** Any pre-placed cell or barrier via `-arena`, `arenaFileURL`, or `cellsData` makes `simState.cells.size > 0` and suppresses all random `*_Initial_Count` spawning (even for barrier-only TSVs; conversely, an empty/header-only TSV leaves `simState.cells.size === 0` so random spawning still runs unless counts are `0`). Still append `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0` whenever using `-arena` so exported `_settings.tsv` and `_webapp_link.txt` do not misreport default counts (`30 / 20 / 10`). Also set `Arena_Radius` to match the radius used to construct the TSV.

### Recipe 2: Parameter Order, Defaults & Validation
- **Left-to-Right Override Rule:** Both Browser WebApp and CLI load `-settings` / `settingsFileURL` **first**, then apply scalar URL parameters left-to-right (`preset=...` before overrides), and finally apply `arenaFileURL` followed by `cellsData` after all scalar/radius settings are in place. Put `preset=...` and `Simulation_Seed=...` before parameter overrides.
- **Seed Handling:** Non-periodic string seeds (`"42"`, `"1"`, `"101"`, `"A"`) pass directly to `seedrandom`; periodic string seeds (`"11"`, `"111"`, `"22"`, `"4242"`) are NUL-terminated to prevent RC4 key schedule collisions.
- **CLI History / Export Behavior:** In `headless.js`, `.bft6` saving is OFF by default unless `Full_State_History_Enabled=true` OR `Simulation_History_Record_Rate` is explicitly passed; pass `Full_State_History_Enabled=false` alongside `Simulation_History_Record_Rate=N` for sparse video/TSV cadence without generating `.bft6`. Per-step `Arena_State_Export_Enabled` is a CLI no-op (use `-export_final_arena true` or `Full_State_History_Enabled=true` instead). Pass `-tsv_rate 1` (or `Data_Table_Record_Rate=1`) to keep 1-minute rows in `_data_table.tsv` even when `Simulation_History_Record_Rate > 1`.
- **Runtime Validation (`validateSimulationConfig`):** Invalid physics/grid values (`Arena_Radius < 1`, `Simulation_Duration_Minutes <= 0`, `Diffusion_Rate > 0.166`, unknown `preset=`) or missing `-settings`/`-arena`/`-params_file` files throw fatal errors immediately. Misspelled parameter keys (URL or `-settings` TSV, with closest-match hint) and soft physiological guideline violations (including capacity overflow, non-positive `Base_Lysis_Delay_min`, single-hit lethal bypass in `Prey_Toxin_Trigger_Mode=attacker`, and `Prey_Toxin_QS_Derepression_Midpoint_K < 0` in `qs` mode) log `[Warning]` by default and become fatal under `-strict true`.

### Recipe 3: Clean White-Background Videos
- By default, Prey lysis releases LacZ (`Prey_LacZ_Units_per_Lysis=5`, `CPRG_LacZ_kcat_Units_per_min_per_LacZ=5`), turning the white background dark magenta. Unless specifically visualizing the CPRG reporter assay, pass:
  `CPRG_LacZ_kcat_Units_per_min_per_LacZ=0&Prey_LacZ_Units_per_Lysis=0`
- Choose `Simulation_History_Record_Rate = Math.max(1, Math.ceil(Simulation_Duration_Minutes / 500))` alongside `-video true -fps 30 -imagesize 1000` so output videos contain ~500 frames (`~16.7s`, clean equilibrium playback).

### Recipe 4: Parsing Outputs & Returning Shareable WebApp URLs
Every run produces (in `-output`):
- `<prefix>_data_table.tsv`: Columns:
  `Time`, `LiveAttackers`, `LivePrey`, `LiveDefenders`, `DeadLysingAttackers`, `DeadLysingPrey`, `DeadLysingDefenders`, `CumulativeFirings`, `CumulativeAttKilled`, `CumulativePreyKilled`, `CumulativeDefKilled`, `CumulativeAttLysed`, `CumulativePreyLysed`, `CumulativeDefLysed`, `CPRGConverted`
- `<prefix>_report.txt`: Outcome (`Attackers` / `Prey` / `Defenders` / `Draw (Multiple surviving strains)` / `Extinction (No survivors)`, or `Simulation Stopped by Winner (...)` when `-winner true` / `--winner true` stops early — note early-stop checks live cells, so residual `DeadLysing` cells may still burst afterward meaning `CumulativeKilled > CumulativeLysed`, and `Winner decided:` is also recorded during `--winner false` runs), remaining counts, cumulative kills/lyses/firings, CPRG conversion.
- `<prefix>_settings.tsv`: Exact effective configuration (only emits `Prey_Capsule_Inheritance_On_Division\ttrue` when enabled).
- `<prefix>_webapp_link.txt`: Direct clickable URL (`https://baslerlab.github.io/BacFighT6/index.html?...`, always emitting `Simulation_Seed` and all three `*_Initial_Count` values for exact replay even under non-20 radii or presets; note custom `-arena` geometries must also be loaded via the UI's Import Arena button or hosted via `arenaFileURL=...`).
- Optional media/history filenames: `<prefix>_history_steps_00000_to_NNNNN.bft6` (when history saving is active), `<prefix>_images/image_00000.png` (when `-images true`), `<prefix>_video.mp4` (when `-video true`), and `<prefix>_final_arena.tsv` (when `-export_final_arena true`).

---

## 6. Complete Parameter Dictionary & Hard Bounds (`config.js`)

### Built-In Presets (`preset=<key>`, Dynamic Defaults from `config.js`)
| Preset | Default `R` | Duration | Fill & Ratio (`Att:Prey:Def`) | `CPRG kcat` | Core Defaults & Dynamic Rule Highlights |
|---|---|---|---|---|---|
| `density` | `20` | `600` | `10%` (`1:1`, `Def=0`) | `5` | Baseline T6SS contact killing (`Att/Prey=63/63` at `R=20`) |
| `sensitivity` | `20` | `600` | `10%` (`1:1`, `Def=0`) | `5` | `both_sensitive` (`Prey_Sensitivity_vs_Att NL=3, L=3, Res=0%`) |
| `contactkin` | `20` | `600` | `20%` (`1:1`, `Def=0`) | `5` | `Contact_Sensing_Bias=50%`, `Kin_Exclusion=50%`, `Penalty=-1` |
| `titfortat` | `20` | `600` | `50%` (`1:1:1`) | `0` | `Prey vs Att` tolerant (`50/50`, `90%` res); `Def` `Sense=50%`, `MaxShots=5`, `Rand=1%` (`CD 8–12`) |
| `capsule` | `20` | `600` | `10%` (`1:1`, `Def=0`) | `0` | `Prey_Capsule=true`, `MaxProt=100%`, `K=-1`, `CD=5..5m`, `Inherit=false` |
| `predation` | `20` | `600` | `10%` (`1:1`, `Def=0`) | `0` | `Att_Rep_Mean=-1`, `Reward_Lyses=3`, `Precision=100%`, `Contact=100%`, `Kin=100%` |
| `movement` | `50` | `3000` | `5%` (`1:10`, `Def=0`) | `0` | `Att_Rep=300±50`, `Reward=3`, `AttMove=50%` (`CD 2–4`, `AI_Attraction=100%`), `Prey_QS=100` |
| `qs` | `20` | `1200` | `10%` (`1:1`, `Def=0`) | `0` | `Att_QS` (`Prod=20, K=1000, n=4`) + `Prey_QS` (`Prod=30, Cap_K=3000, n=4`) |
| `preytoxin` | `30` | `600` | `10%` (`1:1`, `Def=0`) | `0` | `Trigger=standard`, `Release_On_Lysis=true`, `StartProb=0.1%`, `NL/L Prod=10/10` |
| `battleroyale` | `50` | `3000` | `30%` (`10% Att / 80% Prey / 10% Def`) | `0` | `230/1835/230` at `R=50`; `Att` (`CD 1–3, Precision 100%, Kin 100%, Contact 100%, AI Move 50%, Reward 3`); `Prey` (`Rep 60±10, Cap 75%, K=5000, Prey_QS 100, Toxin 20/20 Lysis Start 0.01%`); `Def` (`Move 50%, Sense 90%, Res 80/80%, Reward 3`) |

*(Note: `preset=density` uses default `10%` Prey resistance vs `preset=sensitivity` with `0%` resistance. Setting `Arena_Radius` dynamically scales cell counts for every preset if `*_Initial_Count` is not explicitly set in the URL or `-settings` TSV. For `preset=preytoxin`, `Prey_Toxin_Trigger_Mode=qs` or `=attacker` are individual overrides after `preset=preytoxin` finishes, so also explicitly set `Prey_QS_Production_Rate_per_min` + `K` for `qs`, or `Prey_Sensitivity_vs_Att_NL_Units_to_Die=6` for `attacker`.)*

### Hard Parameter Bounds & Exact Mathematical Kinetics (`script.js`)
1. `Arena_Radius`: integer `>= 1` (`<= 35–50` recommended in browser UI `<= 100`; larger arenas work in CLI within memory).
2. **Replication Cooldowns (`Mean` / `Range`):**
   - When active (`Mean >= 0`): **`Mean >= 15`** and **`Mean - Range >= 15`** (note: lowering `Mean=15` from defaults like `Range=5` requires also setting `Range=0`).
   - Setting `Mean = -1` disables baseline replication for **any** cell type (**Attacker, Prey, and Defender**).
   - When `Reward_Lyses_per_Reward > 0`: **`Reward_Mean >= 15`** and **`Reward_Mean - Reward_Range >= 15`**, OR **`Reward_Mean = -1`** (immediate replication reward: `replicationCooldown = 0`).
3. **Diffusion Coefficients (`Prey_QS_Diffusion_Rate`, `Attacker_QS_Diffusion_Rate`, `Prey_Toxin_NL_Diffusion_Rate`, `Prey_Toxin_L_Diffusion_Rate`):**
   - Must stay within **`[0, 0.166]`** (`6 * 0.166 = 0.996 < 1.0` on a 6-neighbor hex grid; values `> 1/6` are rejected).
4. **Integer Cooldowns & Lysis Delays:** `Fire_Cooldown_Min/Max`, `Movement_Cooldown_Min/Max`, `Capsule_Cooldown_Min/Max`, `Base_Lysis_Delay_min` are parsed as integers (`>= 1`, `Max >= Min`).
   - `Attacker_T6SS_Kin_Exclusion_Penalty_min`: `-1` triggers **smart re-targeting** (filter out kin before picking target); `>= 0` cancels the shot, resets the normal firing cooldown (`Fire_Cooldown_Min..Max`), and **adds** `Penalty` extra minutes on top (`0` still resets the normal cooldown).
5. **T6SS Cargo & Percentages:** `NL_Units_per_Hit >= 0`, `L_Units_per_Hit >= 0`, `NL + L <= 10` per shot (physiological cap). All `*Percent`, `*Probability*`, `*Chance*` keys lie in `[0, 100]`.
6. **Core Kinetics Formulas (`script.js`):**
   - **Hill Switch (Attacker QS & Prey Capsule / Toxin QS):** `K < 0 -> 1.0`; `K === 0 -> (AI > 0 ? 1.0 : 0.0)`; `K > 0 -> AI^n / (K^n + AI^n)`.
   - **Hex PDE Diffusion & Decay (`updateAiGrid`):** `newC = (C + sum_{nb} D * (C_nb - C)) * (1 - degRate)` with zero-flux reflective outer walls & barrier cells (`barrier` hexes block movement, T6SS firing, and chemical flux), rounded to 5 decimals; writes `0` below `minWrite` (`4.9e-6` for AI, `0.01` for toxins).
   - **Environmental Toxin Uptake:** `absorbed = Math.floor(localToxin * absorptionRate)` (integer floor — concentrations below `1 / absorptionRate` yield zero uptake per step), **gated by the cell's resistance roll (`rng() >= resistanceChance`)**. Consequently, **`100%`-resistant cells absorb `0` toxin and do not deplete the grid**; building a living toxin sponge requires `< 100%` resistance (e.g., `90–95%`) combined with a high lethal threshold.
   - **Lysis Timing:** T6SS / toxin lysis sets `lysisTimer = Math.ceil(baseLysisDelay / effectiveLyticUnits)`. Suicidal bacteriocin lysis in `Prey_Toxin_Release_On_Lysis=true` uses a fixed 10-step burst delay once accumulated internal toxins cross the cell's random threshold (`[Min, Max]`). Committed producers (`isPreyToxinProducer === true`) halt replication (`canReplicate()` returns `false`).
   - **SOS / `attacker` Toxin Trigger:** Activated by accumulated Attacker NL hits (`>= Prey_Toxin_Initiation_Threshold`), so `Initiation_Threshold` **must** be `< Prey_Sensitivity_vs_Att_NL_Units_to_Die` (otherwise Prey dies before initiating toxin).
   - **CPRG / Report Notes:** `_data_table.tsv` logs every `Data_Table_Record_Rate` (or `Simulation_History_Record_Rate` if unset) steps. `_report.txt` includes wall-clock `Calculation Time (s)` (exclude when byte-diffing determinism).

### `.bft6` MessagePack v3 Archive Schema (`canvas_bridge.streamDecodeBft6`)
A `.bft6` archive is stored on disk as a MessagePack map `{ schema_version: 3, cell_schema: [...32 keys...], settingsTSV: "...", history: [...] }`.
- Decode efficiently via `canvasBridge.streamDecodeBft6(path, { onMetadata, onFrame })` (`canvas_bridge.js`):
  - `onMetadata` receives **camelCase** `{ schemaVersion, cellSchema, settingsTSV, totalFrames }`.
  - `onFrame` receives `{ simulationStepCount, rngDrawCountAtStep, nextCellId, cumulativeFirings, cumulativeKills, cumulativeLyses, totalCPRGConverted, remainingCPRGSubstrate, totalActiveLacZReleased, firingsThisStep, killedThisStep, lysedThisStep, activeFiringsThisStep, attackerAiGrid, preyAiGrid, preyToxinNLGrid, preyToxinLGrid, cells, isOffloaded }` (sparse `[ "q,r", val ]` entries for grids).
  - Each `cells` entry is a 32-element array matching exact `CELL_SCHEMA` names (`script.js`):
    `0:q, 1:r, 2:type(0=att,1=prey,2=def,3=bar), 3:id_num, 4:movementCooldown, 5:replicationCooldown, 6:accumulatedNonLyticToxins, 7:accumulatedLyticToxins, 8:accumulatedPreyToxinNL, 9:accumulatedPreyToxinL, 10:isDead, 11:isLysing, 12:lysisTimer, 13:isEffectivelyGone, 14:t6ssFireCooldownTimer, 15:sensedAttackFromKey, 16:isRetaliating, 17:retaliationTargetKey, 18:retaliationsRemainingThisBurst, 19:currentMaxRetaliationsForBurst, 20:t6ssRandomFireCooldownTimer, 21:capsuleLayers, 22:capsuleCooldown, 23:isFormingCapsule, 24:kills, 25:lyses, 26:claimedReplicationRewards, 27:internalPreyToxinNL, 28:internalPreyToxinL, 29:isPreyToxinProducer, 30:preyToxinLysisThreshold, 31:continuousToxinProduced`.

### `universal_summary.py` Output Schemas
- Per-folder `batch_summary_<TS>.tsv`: `File Name Prefix | Seed | Settings | Total Steps | Winner Decided Step | Calculation Time | LiveAttackers | LivePrey | LiveDefenders | Winner` (sorted numerically by `Seed`).
- Parent `universal_cross_summary_<TS>.tsv`: Top table (`Folder | Runs | Settings | Calc Time (s) | Attackers | Prey | Defenders | Extinction | Att+Prey | Att+Def | Prey+Def | Att+Prey+Def`) followed by a blank line and per-folder iteration rows (`Folder | iter_1 | iter_2 | ...`).

### All `AppConfig.defaults` Keys
- **Simulation & Exports:** `Arena_Radius` (`20`), `Simulation_Duration_Minutes` (`600`), `Simulation_Seed` (URL/UI only; not in `AppConfig.defaults`), `Simulation_Step_Delay_ms` (`50`), `Simulation_Render_Rate_every_N_steps` (`1`), `Simulation_History_Record_Rate` (`1`), `Data_Table_Record_Rate` (optional URL/TSV rate override; defaults to `Simulation_History_Record_Rate`), `Arena_State_Export_Enabled` (`true` in browser; ignored in CLI), `Full_State_History_Enabled` (`true` in browser; off in CLI unless passed or `Simulation_History_Record_Rate` set), `Image_Export_Enabled` (`false`), `Image_Export_Size_px` (`1000`), `History_Buffer_Size_Limit_MB` (`1200`), `Arena_State_Buffer_Size_Limit_MB` (`200`), `Image_Buffer_Size_Limit_MB` (`500`).
- **Attacker:** `Attacker_Initial_Count` (`30`), `Attacker_Replication_Mean_min` (`30`), `Attacker_Replication_Range_min` (`5`), `Attacker_Replication_Reward_Lyses_per_Reward` (`0`), `Attacker_Replication_Reward_Mean_min` (`30`), `Attacker_Replication_Reward_Range_min` (`5`), `Attacker_T6SS_Fire_Cooldown_Min_min` (`3`), `Attacker_T6SS_Fire_Cooldown_Max_min` (`5`), `Attacker_T6SS_Precision_Percent` (`25`), `Attacker_T6SS_Contact_Sensing_Bias_Percent` (`0`), `Attacker_T6SS_Kin_Exclusion_Percent` (`0`), `Attacker_T6SS_Kin_Exclusion_Penalty_min` (`-1` = smart retarget; `>=0` resets cooldown + adds penalty min), `Attacker_T6SS_NL_Units_per_Hit` (`3`), `Attacker_T6SS_NL_Delivery_Chance_Percent` (`90`), `Attacker_T6SS_L_Units_per_Hit` (`3`), `Attacker_T6SS_L_Delivery_Chance_Percent` (`90`), `Attacker_Sensitivity_NL_Units_to_Die` (`5`), `Attacker_Sensitivity_L_Units_to_Lyse` (`5`), `Attacker_Sensitivity_Base_Lysis_Delay_min` (`20`), `Attacker_Resistance_vs_Prey_Toxin_NL_Percent` (`25`), `Attacker_Resistance_vs_Prey_Toxin_L_Percent` (`25`), `Attacker_Prey_Toxin_NL_Threshold` (`5`), `Attacker_Prey_Toxin_L_Threshold` (`5`), `Attacker_Prey_Toxin_NL_Absorption_Rate_Percent` (`20`), `Attacker_Prey_Toxin_L_Absorption_Rate_Percent` (`20`), `Attacker_Movement_Cooldown_Min_min` (`5`), `Attacker_Movement_Cooldown_Max_min` (`10`), `Attacker_Movement_Probability_Percent` (`0`), `Attacker_Movement_Directionality_Percent` (`100`), `Attacker_Movement_Prey_AI_Attraction_Percent` (`100`), `Attacker_Movement_Prey_AI_Attraction_Threshold` (`5`), `Attacker_QS_Production_Rate_per_min` (`0`), `Attacker_QS_Degradation_Rate_Percent_per_min` (`2`), `Attacker_QS_Diffusion_Rate` (`0.05`), `Attacker_QS_Activation_Midpoint_K` (`-1`), `Attacker_QS_Cooperativity_n` (`4`).
- **Prey:** `Prey_Initial_Count` (`20`), `Prey_Replication_Mean_min` (`20`), `Prey_Replication_Range_min` (`5`), `Prey_Sensitivity_vs_Att_NL_Units_to_Die` (`3`), `Prey_Sensitivity_vs_Att_L_Units_to_Lyse` (`5`), `Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min` (`20`), `Prey_Resistance_vs_Att_NL_Percent` (`10`), `Prey_Resistance_vs_Att_L_Percent` (`10`), `Prey_Sensitivity_vs_Def_NL_Units_to_Die` (`3`), `Prey_Sensitivity_vs_Def_L_Units_to_Lyse` (`5`), `Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min` (`20`), `Prey_Resistance_vs_Def_NL_Percent` (`10`), `Prey_Resistance_vs_Def_L_Percent` (`10`), `Prey_LacZ_Units_per_Lysis` (`5`), `Prey_Movement_Cooldown_Min_min` (`5`), `Prey_Movement_Cooldown_Max_min` (`10`), `Prey_Movement_Probability_Percent` (`0`), `Prey_Movement_Directionality_Percent` (`100`), `Prey_QS_Production_Rate_per_min` (`0`), `Prey_QS_Degradation_Rate_Percent_per_min` (`2`), `Prey_QS_Diffusion_Rate` (`0.05`), `Prey_Toxin_NL_Production_Rate_per_min` (`10`), `Prey_Toxin_NL_Degradation_Rate_Percent_per_min` (`2`), `Prey_Toxin_NL_Diffusion_Rate` (`0.01`), `Prey_Toxin_L_Production_Rate_per_min` (`10`), `Prey_Toxin_L_Degradation_Rate_Percent_per_min` (`2`), `Prey_Toxin_L_Diffusion_Rate` (`0.01`), `Prey_Toxin_Trigger_Mode` (`"standard"` | `"qs"` | `"attacker"`), `Prey_Toxin_QS_Derepression_Midpoint_K` (`-1`), `Prey_Toxin_QS_Cooperativity_n` (`4`), `Prey_Toxin_Release_On_Lysis` (`false`), `Prey_Toxin_Lysis_Threshold_Min` (`200`), `Prey_Toxin_Lysis_Threshold_Max` (`1000`), `Prey_Toxin_Start_Probability_Percent` (`0`), `Prey_Toxin_Initiation_Threshold` (`2`), `Prey_Capsule_System_Enabled` (`false`), `Prey_Capsule_Max_Protection_Percent` (`100`), `Prey_Capsule_Derepression_Midpoint_K` (`-1`), `Prey_Capsule_Cooperativity_n` (`4`), `Prey_Capsule_Cooldown_Min_min` (`10`), `Prey_Capsule_Cooldown_Max_min` (`20`), `Prey_Capsule_Inheritance_On_Division` (`false`).
- **Defender:** `Defender_Initial_Count` (`10`), `Defender_Replication_Mean_min` (`25`), `Defender_Replication_Range_min` (`5`), `Defender_Replication_Reward_Lyses_per_Reward` (`0`), `Defender_Replication_Reward_Mean_min` (`25`), `Defender_Replication_Reward_Range_min` (`5`), `Defender_Retaliation_Sense_Chance_Percent` (`50`), `Defender_Retaliation_Max_Shots` (`7`), `Defender_Random_Fire_Cooldown_Min_min` (`25`), `Defender_Random_Fire_Cooldown_Max_min` (`35`), `Defender_Random_Fire_Chance_Percent` (`0.1`), `Defender_T6SS_NL_Units_per_Hit` (`2`), `Defender_T6SS_NL_Delivery_Chance_Percent` (`80`), `Defender_T6SS_L_Units_per_Hit` (`2`), `Defender_T6SS_L_Delivery_Chance_Percent` (`80`), `Defender_Sensitivity_vs_Att_NL_Units_to_Die` (`10`), `Defender_Sensitivity_vs_Att_L_Units_to_Lyse` (`10`), `Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min` (`40`), `Defender_Resistance_vs_Att_NL_Percent` (`50`), `Defender_Resistance_vs_Att_L_Percent` (`50`), `Defender_Resistance_vs_Prey_Toxin_NL_Percent` (`90`), `Defender_Resistance_vs_Prey_Toxin_L_Percent` (`90`), `Defender_Prey_Toxin_NL_Threshold` (`20`), `Defender_Prey_Toxin_L_Threshold` (`20`), `Defender_Prey_Toxin_NL_Absorption_Rate_Percent` (`10`), `Defender_Prey_Toxin_L_Absorption_Rate_Percent` (`10`), `Defender_Movement_Cooldown_Min_min` (`5`), `Defender_Movement_Cooldown_Max_min` (`10`), `Defender_Movement_Probability_Percent` (`0`), `Defender_Movement_Directionality_Percent` (`100`).
- **CPRG Reporter:** `CPRG_Initial_Substrate_Units` (`1000000`), `CPRG_LacZ_kcat_Units_per_min_per_LacZ` (`5`), `CPRG_LacZ_Km_Units` (`1000000`).
