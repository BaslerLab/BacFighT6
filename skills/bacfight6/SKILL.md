---
name: bacfight6
description: Install, explain, configure, and run high-throughput spatial bacterial warfare simulations, custom hex-grid arenas, parameter sweeps, and MP4 videos using the BacFighT6 headless Node.js CLI (bit-identical to the BaslerLab BacFighT6 WebApp).
---

# BacFighT6 Headless Simulator Skill (`ver. 11 - 29.11.2026`)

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
- **For PNG / MP4 rendering:** Run `npm install` (for `@napi-rs/canvas`) and verify `ffmpeg -version`.

## Step 2: Read the Parameter & Arena Reference
Read [`AGENTS.md`](../../AGENTS.md) inside the cloned repo (instead of reading all of `script.js`) to get:
- All 100+ parameter names and hard physical bounds (`Replication_Mean - Range >= 15`, `Diffusion_Rate <= 0.166`, `NL + L <= 10`)
- All 10 preset keys (`density`, `sensitivity`, `contactkin`, `titfortat`, `capsule`, `predation`, `movement`, `qs`, `preytoxin`, `battleroyale`)
- Exact `-arena` TSV format (`q\tr\ttype`) and axial coordinate math (`max(|q|, |r|, |q+r|) <= Arena_Radius`)

## Step 3: Execute & Verify Analyses Cleanly
1. **Single Run / Batch (`run_parallel.js` or forked `headless.js --worker`):**
   - Put `preset=...` **before** overrides in the URL query string.
   - Disable heavy exports during sweeps: `Full_State_History_Enabled=false&Arena_State_Export_Enabled=false&History_Buffer_Size_Limit_MB=100`.
   - When using `-arena <layout.tsv>`, pass `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0`.
2. **MP4 Video Rendering:**
   - Append `CPRG_LacZ_kcat_Units_per_min_per_LacZ=0&Prey_LacZ_Units_per_Lysis=0` unless studying CPRG dye kinetics.
   - Set `Simulation_History_Record_Rate` to `Math.max(1, Math.ceil(Duration / 500))` and pass `-video true -images false -imagesize 1000 -fps 30`.
3. **Share Reproducible Links:** Read `*_webapp_link.txt` (or build `https://baslerlab.github.io/BacFighT6/index.html?...`) so the user can open any discovered regime interactively in their browser.
