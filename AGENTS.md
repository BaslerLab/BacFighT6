# BacFighT6 — AI Agent Operating Guide (`ver. 11 - 29.11.2026`)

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
| `optimized_functions.js` | Bit-exact performance accelerations loaded by default (`-optimized true`) |
| `canvas_bridge.js` | Skia `@napi-rs/canvas` + `ffmpeg` streaming video/PNG adapter (only loaded when PNG/video export is active) |
| `check_env.js` | Zero-dependency prerequisite checker (`node check_env.js` / `npm run check`) for Node.js, `@napi-rs/canvas`, and `ffmpeg` (`libx264`) |
| `render.js` | Offline `.bft6` history renderer (exports PNG sequences or MP4 videos from saved `.bft6` files) |
| `run_parallel.js` | Built-in multi-worker parallel batch CLI orchestrator |
| `universal_summary.py` | Recursive summarizer scanning output trees of `*_report.txt` files into summary TSVs |
| `examples/` | Sample exported WebApp settings (`battle_royale_settings_v10.tsv`) and arena (`battle_royale_arena_layout_v10.tsv`) |

---

## 2. Installation & Smoke Verification

0. **Fresh Clone & Environment Check:**
   ```bash
   git clone https://github.com/BaslerLab/BacFighT6.git && cd BacFighT6   # or append . for an empty workspace
   node check_env.js                                                    # pass --strict to require PNG + MP4 tools
   ```
   Run `node check_env.js` first to see which capabilities (`Core Headless`, `PNG Export`, `MP4 Video Export`) are already available before installing extra dependencies.
1. **Headless TSV / Statistics / `.bft6` Mode (Zero External Dependencies):**
   - Requires **Node.js >= 18**. Nothing else needs to be installed; `libs/` is bundled.
2. **PNG Sequence & MP4 Video Export Mode (Optional):**
   - Install `@napi-rs/canvas` for website-identical frame rendering (ships prebuilt cross-platform Skia binaries; no C++ compiler required):
     ```bash
     npm ci   # or: npm install
     ```
   - Ensure `ffmpeg` (built with `libx264`) is available on `PATH` if exporting `-video true` MP4s, or set `FFMPEG_PATH=/path/to/ffmpeg`:
     ```bash
     node -v && ffmpeg -version && ffmpeg -encoders 2>/dev/null | grep x264
     ```
   - Universal cross-platform install options if `node` or `ffmpeg` is missing:
     - **Ubuntu / Debian:** `sudo apt-get update && sudo apt-get install -y nodejs npm ffmpeg`
     - **macOS (Homebrew):** `brew install node ffmpeg`
     - **Windows (`winget`):** `winget install OpenJS.NodeJS.LTS Gyan.FFmpeg`
     - **Non-root / HPC (`conda` / `mamba` / `pixi`):** `conda install -c conda-forge nodejs ffmpeg`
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
   - **Defender (`defender`, yellow-orange):** Resident sentinel/competitor. Fires randomly (`Defender_Random_Fire_*`) or **retaliates** against neighbors that hit it (`Defender_Retaliation_*` — "Tit-for-Tat"). Can also earn lysis-driven replication rewards (`Defender_Replication_Reward_*`) and absorb environmental Prey toxins (`Defender_Prey_Toxin_*_Absorption_Rate_Percent`).
   - **Barrier (`barrier`, dark brown):** Static, impassable hex obstacles that block movement, T6SS firing, and signal/toxin diffusion (zero-flux Neumann boundaries).

2. **Key Spatial Mechanisms (Critical for Designing Experiments):**
   - **Lytic vs. Non-Lytic Corpses:** Non-Lytic (`NL`) toxins arrest cell growth (`Dead` dark gray cells that **physically occupy hexes indefinitely** and sponge adjacent contact hits if contact-biased), building diffusion/spatial corpse barriers. Lytic (`L`) toxins trigger bursting after `ceil(Base_Lysis_Delay / effectiveLyticUnits)` steps, freeing the hex for division/movement.
   - **Step Update Order (`runSimulationStep`):** Clean up expired lysing cells & decrement cooldowns (`division`, `fire`, `move`, `capsule`) -> Prey toxin absorption & damage -> Attacker QS & T6SS firing -> Defender random/retaliatory firing -> Cell replication (`50/50` split of `capsuleLayers` when `Prey_Capsule_Inheritance_On_Division=true` or accumulated internal toxins in lysis-release mode) -> Cell movement -> AI & Toxin production/diffusion/decay -> CPRG enzymatic kinetics -> History/stats logging.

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
- `-optimized <true|false>`: Load `optimized_functions.js` (default `true`)
- `-settings <file.tsv>`: Load exported WebApp `_settings.tsv` before applying CLI URL overrides
- `-arena <file.tsv>`: Load exact cell/barrier hex placements (`q\tr\ttype`)
- `-images <true|false>`: Override `Image_Export_Enabled` to export `image_XXXXX.png` frames (requires `@napi-rs/canvas`; cadence controlled by `Simulation_History_Record_Rate`)
- `-imagesize <px>`: Override `Image_Export_Size_px` (default `1000`)
- `-video <true|false>`: Encode `<prefix>_video.mp4` directly via `ffmpeg` (requires `@napi-rs/canvas` + `ffmpeg` with `libx264` on `PATH` or via `FFMPEG_PATH`; cadence controlled by `Simulation_History_Record_Rate`, while `Simulation_Render_Rate_every_N_steps` is browser-only)
- `-fps <N>`: Video FPS (default `30`)
- `-vpreset <preset>`: `ffmpeg` x264 preset (e.g. `fast`, `medium`)
- `-crf <N>`: `ffmpeg` CRF quality (e.g. `23`)
- `-vthreads <N>`: `ffmpeg` thread count (set `2`–`3` when rendering multiple videos concurrently)
- `-webapp_url <url>`: Base URL used in `<prefix>_webapp_link.txt` (default `https://baslerlab.github.io/BacFighT6/index.html`)

### B. Multi-Core Parallel CLI (`run_parallel.js`)
```bash
node run_parallel.js --workers 8 --iterations 50 --outdir ./out \
  --params "preset=battleroyale&Simulation_Seed=42&Simulation_Duration_Minutes=3000" \
  [--winner true|false] [--startseed 1] [--settings file.tsv] [--arena file.tsv] \
  [--images true|false] [--imagesize 1000] [--video true|false] [--fps 30]
```

### C. High-Throughput Persistent Worker Pool (`headless.js --worker`)
For parameter sweeps (`>50` runs), fork persistent worker processes instead of spawning fresh `node` processes per run:
1. Fork `child_process.fork('headless.js', ['--worker'], { execArgv: ['--max-old-space-size=8192'] })`.
2. Wait for `{ type: 'ready' }` on IPC.
3. Send `{ type: 'run', id: jobId, argv: ['-output', dir, '-prefix', prefix, '-winner', 'false', '-optimized', 'true', paramStr] }`.
4. Receive `{ type: 'done', id: jobId, code: 0, earlyStop }`.
5. Reuse the same worker immediately for the next run, then shut down when the queue is empty.

### D. Offline `.bft6` Renderer (`render.js`)
```bash
node render.js <session.bft6> [-output <dir>] [-from 0] [-to 5000] [-rate 10] [-size 1000] [-images true|false] [-video true|false] [-fps 30]
```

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
- **CRITICAL GOTCHA:** When passing `-arena my_layout.tsv`, you **MUST** explicitly append:
  `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0`
  Otherwise `headless.js` spawns random default `30 / 20 / 10` cells *on top* of your custom arena! Also set `Arena_Radius` to match the radius used to construct the TSV.

### Recipe 2: Parameter Order & Fast Sweep Flags
- **Left-to-Right Override Rule:** Always put `preset=...` and `Simulation_Seed=...` **before** parameter overrides (e.g. `"preset=battleroyale&Simulation_Seed=42&Prey_Capsule_Inheritance_On_Division=true"`). If `preset=...` is placed *last*, it overwrites earlier settings!
- **Disable Heavy Disk Buffers in Parameter Sweeps:** Always include:
  `Full_State_History_Enabled=false&Arena_State_Export_Enabled=false&History_Buffer_Size_Limit_MB=100`
  unless you specifically need `.bft6` time-travel history or per-step arena TSVs. Remember that setting `Simulation_History_Record_Rate` alone implicitly turns `.bft6` saving ON unless `Full_State_History_Enabled=false` is explicitly passed!

### Recipe 3: PNG Sequences & MP4 Video Export
- Frame sampling cadence in headless CLI mode is controlled by `Simulation_History_Record_Rate` (`N`), capturing step `0`, every `N`th step, and the final step (`floor(Duration / N) + 1` frames when `Duration` is divisible by `N`; `Simulation_Render_Rate_every_N_steps` is ignored in headless CLI).
- Include `Full_State_History_Enabled=false&Arena_State_Export_Enabled=false` when you only want PNG/MP4 output without saving a `.bft6` archive (since passing `Simulation_History_Record_Rate` alone implicitly turns `.bft6` recording ON).
- When no frame cadence is specified by the user, `Simulation_History_Record_Rate = Math.max(1, Math.ceil(Simulation_Duration_Minutes / 500))` alongside `-video true -images false -imagesize 1000 -fps 30` produces a ~500-frame overview video:
  ```bash
  node --max-old-space-size=8192 headless.js -output out -prefix movie -video true -images false -imagesize 1000 -fps 30 \
    "preset=battleroyale&Simulation_Seed=42&Simulation_Duration_Minutes=3000&Simulation_History_Record_Rate=6&Full_State_History_Enabled=false&Arena_State_Export_Enabled=false"
  ```

### Recipe 4: Parsing Outputs & Returning Shareable WebApp URLs
Every run produces (in `-output`):
- `<prefix>_data_table.tsv`: Columns:
  `Time`, `LiveAttackers`, `LivePrey`, `LiveDefenders`, `DeadLysingAttackers`, `DeadLysingPrey`, `DeadLysingDefenders`, `CumulativeFirings`, `CumulativeAttKilled`, `CumulativePreyKilled`, `CumulativeDefKilled`, `CumulativeAttLysed`, `CumulativePreyLysed`, `CumulativeDefLysed`, `CPRGConverted`
- `<prefix>_report.txt`: Outcome (`Winner` / `Draw` / `Extinction`), remaining counts, cumulative kills/lyses/firings, CPRG conversion.
- `<prefix>_settings.tsv`: Exact effective configuration (only emits `Prey_Capsule_Inheritance_On_Division\ttrue` when enabled).
- `<prefix>_webapp_link.txt`: Direct clickable URL (`https://baslerlab.github.io/BacFighT6/index.html?...`) reproducing that exact seed & parameter set in the browser! Include this link when reporting notable discoveries to the user (note: custom `-arena` geometries must also be loaded via the UI's Import Arena button or hosted via `arenaFileURL=...`).

---

## 6. Complete Parameter Dictionary & Hard Bounds (`config.js`)

### Built-In Presets (`preset=<key>`)
1. `density` — Packing density (`1–30%`) & Attacker:Prey ratio sweeps (Defenders=0)
2. `sensitivity` — Lytic vs Non-Lytic vs Both-Sensitive effectors (`3/3` hits, Defenders=0)
3. `contactkin` — Contact sensing bias (`0–100%`) & Kin exclusion (`0–100%`)
4. `titfortat` — Defender retaliation accuracy (`high/medium/poor`, all 3 strains)
5. `capsule` — Constitutive Prey capsule protection (`0–100%`, `K=-1`, inheritance toggle)
6. `predation` — Lysis-reward Attacker replication (`Att_Rep=-1`, `Reward_Lyses=3`, Defenders=0)
7. `movement` — Chemotaxis & motility (`Radius=50`, `Att_Move`, `Prey_QS_Prod`)
8. `qs` — Dual Quorum Sensing (Attacker QS T6SS activation + Prey QS Capsule derepression)
9. `preytoxin` — Prey diffusible bacteriocins (`standard`, `qs`, or `attacker` trigger; `lysis=yes/no`)
10. `battleroyale` — Complete 3-species ecological sandbox (`R=50`, `30%` fill, `T=3000m`, Def retaliation + Prey capsule + Prey toxin)

### Hard Parameter Bounds (Do Not Violate)
1. `Arena_Radius`: integer `>= 1` (default `20`; built-in presets use up to `50`; CLI recommended `<= 50` for fast runs).
2. **Replication Cooldowns (`Mean` / `Range`):**
   - When active (`Mean >= 0`): **`Mean >= 15`** and **`Mean - Range >= 15`**.
   - Setting `Mean = -1` disables baseline replication (`Attacker` and `Defender` only; `Prey_Replication_Mean_min` cannot be `-1`).
   - When `Reward_Lyses_per_Reward > 0`: **`Reward_Mean >= 15`** and **`Reward_Mean - Reward_Range >= 15`**.
3. **Diffusion Coefficients (`Prey_QS_Diffusion_Rate`, `Attacker_QS_Diffusion_Rate`, `Prey_Toxin_NL_Diffusion_Rate`, `Prey_Toxin_L_Diffusion_Rate`):**
   - Must stay within **`[0, 0.166]`** (`6 * 0.166 = 0.996 < 1.0` on a 6-neighbor hex grid; larger values cause negative concentrations!).
4. **Integer Cooldowns & Lysis Delays:** `Fire_Cooldown_Min/Max`, `Movement_Cooldown_Min/Max`, `Capsule_Cooldown_Min/Max`, `Base_Lysis_Delay_min` are parsed as integers (`>= 1`, `Max >= Min`).
5. **T6SS Cargo:** `NL_Units_per_Hit >= 0`, `L_Units_per_Hit >= 0`, `NL + L <= 10` per shot (physiological cap).
6. **Percentages / Probabilities:** All `*Percent`, `*Probability*`, `*Chance*` keys must be in `[0, 100]`.

### All `AppConfig.defaults` Keys
- **Simulation & Exports:** `Arena_Radius` (`20`), `Simulation_Duration_Minutes` (`600`), `Simulation_Seed`, `Simulation_History_Record_Rate` (`1`), `Arena_State_Export_Enabled` (`true`), `Full_State_History_Enabled` (`true`), `Image_Export_Enabled` (`false`), `Image_Export_Size_px` (`1000`), `History_Buffer_Size_Limit_MB` (`1200`), `Arena_State_Buffer_Size_Limit_MB` (`200`), `Image_Buffer_Size_Limit_MB` (`500`).
- **Attacker:** `Attacker_Initial_Count` (`30`), `Attacker_Replication_Mean_min` (`30`), `Attacker_Replication_Range_min` (`5`), `Attacker_Replication_Reward_Lyses_per_Reward` (`0`), `Attacker_Replication_Reward_Mean_min` (`30`), `Attacker_Replication_Reward_Range_min` (`5`), `Attacker_T6SS_Fire_Cooldown_Min_min` (`3`), `Attacker_T6SS_Fire_Cooldown_Max_min` (`5`), `Attacker_T6SS_Precision_Percent` (`25`), `Attacker_T6SS_Contact_Sensing_Bias_Percent` (`0`), `Attacker_T6SS_Kin_Exclusion_Percent` (`0`), `Attacker_T6SS_Kin_Exclusion_Penalty_min` (`-1` = smart retarget; `>0` adds firing cooldown penalty), `Attacker_T6SS_NL_Units_per_Hit` (`3`), `Attacker_T6SS_NL_Delivery_Chance_Percent` (`90`), `Attacker_T6SS_L_Units_per_Hit` (`3`), `Attacker_T6SS_L_Delivery_Chance_Percent` (`90`), `Attacker_Sensitivity_NL_Units_to_Die` (`5`), `Attacker_Sensitivity_L_Units_to_Lyse` (`5`), `Attacker_Sensitivity_Base_Lysis_Delay_min` (`20`), `Attacker_Resistance_vs_Prey_Toxin_NL_Percent` (`25`), `Attacker_Resistance_vs_Prey_Toxin_L_Percent` (`25`), `Attacker_Prey_Toxin_NL_Threshold` (`5`), `Attacker_Prey_Toxin_L_Threshold` (`5`), `Attacker_Prey_Toxin_NL_Absorption_Rate_Percent` (`20`), `Attacker_Prey_Toxin_L_Absorption_Rate_Percent` (`20`), `Attacker_Movement_Cooldown_Min_min` (`5`), `Attacker_Movement_Cooldown_Max_min` (`10`), `Attacker_Movement_Probability_Percent` (`0`), `Attacker_Movement_Directionality_Percent` (`100`), `Attacker_Movement_Prey_AI_Attraction_Percent` (`100`), `Attacker_Movement_Prey_AI_Attraction_Threshold` (`5`), `Attacker_QS_Production_Rate_per_min` (`0`), `Attacker_QS_Degradation_Rate_Percent_per_min` (`2`), `Attacker_QS_Diffusion_Rate` (`0.05`), `Attacker_QS_Activation_Midpoint_K` (`-1`), `Attacker_QS_Cooperativity_n` (`4`).
- **Prey:** `Prey_Initial_Count` (`20`), `Prey_Replication_Mean_min` (`20`), `Prey_Replication_Range_min` (`5`), `Prey_Sensitivity_vs_Att_NL_Units_to_Die` (`3`), `Prey_Sensitivity_vs_Att_L_Units_to_Lyse` (`5`), `Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min` (`20`), `Prey_Resistance_vs_Att_NL_Percent` (`10`), `Prey_Resistance_vs_Att_L_Percent` (`10`), `Prey_Sensitivity_vs_Def_NL_Units_to_Die` (`3`), `Prey_Sensitivity_vs_Def_L_Units_to_Lyse` (`5`), `Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min` (`20`), `Prey_Resistance_vs_Def_NL_Percent` (`10`), `Prey_Resistance_vs_Def_L_Percent` (`10`), `Prey_LacZ_Units_per_Lysis` (`5`), `Prey_Movement_Cooldown_Min_min` (`5`), `Prey_Movement_Cooldown_Max_min` (`10`), `Prey_Movement_Probability_Percent` (`0`), `Prey_Movement_Directionality_Percent` (`100`), `Prey_QS_Production_Rate_per_min` (`0`), `Prey_QS_Degradation_Rate_Percent_per_min` (`2`), `Prey_QS_Diffusion_Rate` (`0.05`), `Prey_Toxin_NL_Production_Rate_per_min` (`10`), `Prey_Toxin_NL_Degradation_Rate_Percent_per_min` (`2`), `Prey_Toxin_NL_Diffusion_Rate` (`0.01`), `Prey_Toxin_L_Production_Rate_per_min` (`10`), `Prey_Toxin_L_Degradation_Rate_Percent_per_min` (`2`), `Prey_Toxin_L_Diffusion_Rate` (`0.01`), `Prey_Toxin_Trigger_Mode` (`"standard"` | `"qs"` | `"attacker"`), `Prey_Toxin_QS_Derepression_Midpoint_K` (`-1`), `Prey_Toxin_QS_Cooperativity_n` (`4`), `Prey_Toxin_Release_On_Lysis` (`false`), `Prey_Toxin_Lysis_Threshold_Min` (`200`), `Prey_Toxin_Lysis_Threshold_Max` (`1000`), `Prey_Toxin_Start_Probability_Percent` (`0`), `Prey_Toxin_Initiation_Threshold` (`2`), `Prey_Capsule_System_Enabled` (`false`), `Prey_Capsule_Max_Protection_Percent` (`100`), `Prey_Capsule_Derepression_Midpoint_K` (`-1`), `Prey_Capsule_Cooperativity_n` (`4`), `Prey_Capsule_Cooldown_Min_min` (`10`), `Prey_Capsule_Cooldown_Max_min` (`20`), `Prey_Capsule_Inheritance_On_Division` (`false`).
- **Defender:** `Defender_Initial_Count` (`10`), `Defender_Replication_Mean_min` (`25`), `Defender_Replication_Range_min` (`5`), `Defender_Replication_Reward_Lyses_per_Reward` (`0`), `Defender_Replication_Reward_Mean_min` (`25`), `Defender_Replication_Reward_Range_min` (`5`), `Defender_Retaliation_Sense_Chance_Percent` (`50`), `Defender_Retaliation_Max_Shots` (`7`), `Defender_Random_Fire_Cooldown_Min_min` (`25`), `Defender_Random_Fire_Cooldown_Max_min` (`35`), `Defender_Random_Fire_Chance_Percent` (`0.1`), `Defender_T6SS_NL_Units_per_Hit` (`2`), `Defender_T6SS_NL_Delivery_Chance_Percent` (`80`), `Defender_T6SS_L_Units_per_Hit` (`2`), `Defender_T6SS_L_Delivery_Chance_Percent` (`80`), `Defender_Sensitivity_vs_Att_NL_Units_to_Die` (`10`), `Defender_Sensitivity_vs_Att_L_Units_to_Lyse` (`10`), `Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min` (`40`), `Defender_Resistance_vs_Att_NL_Percent` (`50`), `Defender_Resistance_vs_Att_L_Percent` (`50`), `Defender_Resistance_vs_Prey_Toxin_NL_Percent` (`90`), `Defender_Resistance_vs_Prey_Toxin_L_Percent` (`90`), `Defender_Prey_Toxin_NL_Threshold` (`20`), `Defender_Prey_Toxin_L_Threshold` (`20`), `Defender_Prey_Toxin_NL_Absorption_Rate_Percent` (`10`), `Defender_Prey_Toxin_L_Absorption_Rate_Percent` (`10`), `Defender_Movement_Cooldown_Min_min` (`5`), `Defender_Movement_Cooldown_Max_min` (`10`), `Defender_Movement_Probability_Percent` (`0`), `Defender_Movement_Directionality_Percent` (`100`).
- **CPRG Reporter:** `CPRG_Initial_Substrate_Units` (`1000000`), `CPRG_LacZ_kcat_Units_per_min_per_LacZ` (`5`), `CPRG_LacZ_Km_Units` (`1000000`).
