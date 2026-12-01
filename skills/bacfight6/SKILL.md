---
name: bacfight6
description: Install, explain, configure, and run high-throughput spatial bacterial warfare simulations, custom hex-grid arenas, parameter sweeps, and MP4 videos using the BacFighT6 headless Node.js CLI (bit-identical to the BaslerLab BacFighT6 WebApp).
---

# BacFighT6 Headless Simulator Skill (`ver. 11.01 - 30.11.2026`)

*Developed by [Marek Basler](https://www.biozentrum.unibas.ch/basler) with Antigravity.*

Use this skill whenever the user asks to explain, install, parameterize, batch-run, visualize, or design spatial experiments for **BacFighT6** (`https://github.com/BaslerLab/BacFighT6`).

## Step 1: Locate or Bootstrap the Repository
Check if `headless.js`, `config.js`, and `script.js` exist in the current workspace. If not:
```bash
git clone https://github.com/BaslerLab/BacFighT6.git bacfight6_repo
cd bacfight6_repo
```
*(Fallback without `git`: download `config.js`, `script.js`, `optimized_functions.js`, `headless.js`, `canvas_bridge.js`, `render.js`, `package.json`, `AGENTS.md`, and `libs/seedrandom.min.js` + `libs/msgpack.min.js` from `https://raw.githubusercontent.com/BaslerLab/BacFighT6/main/` or `https://baslerlab.github.io/BacFighT6/`.)*

- **For tabular sweeps (`.tsv` metrics only):** Node.js >= 18 is sufficient; `npm install` is **not** required.
- **For PNG / MP4 rendering:** Run `npm ci` (or `npm install` for `@napi-rs/canvas`) and verify with `node env_check.js --video` (`FFMPEG_PATH` override supported if `ffmpeg` is not on `PATH`).

## Step 2: Read the Parameter & Arena Reference
Read [`AGENTS.md`](../../AGENTS.md) inside the cloned repo (instead of reading all of `script.js`) to get:
- All 100+ parameter names and hard physical bounds (`Replication_Mean - Range >= 15`, `Diffusion_Rate <= 0.166`, `NL + L <= 10`)
- All 10 preset keys (`density`, `sensitivity`, `contactkin`, `titfortat`, `capsule`, `predation`, `movement`, `qs`, `preytoxin`, `battleroyale`)
- Exact `-arena` TSV format (`q\tr\ttype`) and axial coordinate math (`max(|q|, |r|, |q+r|) <= Arena_Radius`)

## Step 3: Execute & Verify Analyses Cleanly
1. **Single Run / Batch (`run_parallel.js` or forked `headless.js --worker`):**
   - Put `preset=...` **before** overrides in the URL query string. Note `run_parallel.js` defaults to `--winner true` (pass `--winner false` for fixed-duration trajectories) and automatically assigns `Simulation_Seed` from `--startseed`.
   - Disable heavy exports during sweeps: `Full_State_History_Enabled=false&Arena_State_Export_Enabled=false&History_Buffer_Size_Limit_MB=100` (use `-tsv_rate 1` to keep 1-min TSV rows during sparse `.bft6`/video runs, `-params_file` for very long URL strings, `-strict true` to promote warnings/unknown keys into errors, and `-export_final_arena true` for serial-passage layouts).
   - When using `-arena <layout.tsv>` (note: any pre-placed cell or barrier sets `simState.cells.size > 0` and suppresses random spawning, whereas an empty TSV does not), pass `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0` so exported `_settings.tsv` and `_webapp_link.txt` stay clean.
2. **MP4 Video Rendering & `.bft6` Streaming:**
   - Append `CPRG_LacZ_kcat_Units_per_min_per_LacZ=0&Prey_LacZ_Units_per_Lysis=0` unless studying CPRG dye kinetics.
   - Set `Simulation_History_Record_Rate` to `Math.max(1, Math.ceil(Duration / 500))` and pass `-video true -images false -imagesize 1000 -fps 30` (add `-pix_fmt yuv444p` for crisp 1px outlines, and dispatch on `msg.type` if using `--worker` IPC because status events precede `done`).
   - Use `AGENTS.md` for exact `streamDecodeBft6` (`{ schemaVersion, cellSchema, ... }`) and 32 `CELL_SCHEMA` field names before opening `script.js`.
3. **Share Reproducible Links:** Read `*_webapp_link.txt` (or build `https://baslerlab.github.io/BacFighT6/index.html?...`) so the user can open any discovered regime interactively in their browser.
