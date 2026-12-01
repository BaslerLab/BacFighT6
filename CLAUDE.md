# Claude Code Instructions — BacFighT6 (`ver. 11.01 - 30.11.2026`)

*Developed by [Marek Basler](https://www.biozentrum.unibas.ch/basler) (University of Basel, Biozentrum) with Antigravity.*

Please read [AGENTS.md](./AGENTS.md) before inspecting `script.js` (`>9,000` lines). `AGENTS.md` contains the complete CLI usage, `config.js` parameter schema & physiological bounds, preset descriptions, `-arena` TSV coordinate format, worker IPC protocol, and output schemas.

## Key Commands & Rules
- **Single-Run Simulation (stats/TSV only — zero npm dependencies needed):**
  ```bash
  node --max-old-space-size=8192 headless.js -output out -prefix sim "preset=battleroyale&Simulation_Seed=42&Simulation_Duration_Minutes=3000&Full_State_History_Enabled=false&Arena_State_Export_Enabled=false"
  ```
- **Worker Pool & `.bft6` Decoding:** In `headless.js --worker` IPC mode, dispatch on `msg.type` (`ready`, `status`, `done`) rather than `.once('message')`. Check `AGENTS.md` for the exact camelCase `onMetadata` fields and 32 `CELL_SCHEMA` keys before reading `script.js`.
- **PNG / MP4 Export (optional):** Run `node env_check.js` (`npm run env:check`) to verify Node.js, `@napi-rs/canvas` (`npm ci` / `npm install`), and `ffmpeg` with `libx264` (`FFMPEG_PATH` override supported). Use `-pix_fmt yuv444p` for crisp 1px borders and append `CPRG_LacZ_kcat_Units_per_min_per_LacZ=0&Prey_LacZ_Units_per_Lysis=0` unless visualizing CPRG dye conversion.
- **Custom `-arena` TSVs:** Any pre-placed cell/barrier via `-arena` (`simState.cells.size > 0`, including barrier-only TSVs) suppresses random spawning; an empty TSV does not. Append `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0` whenever using `-arena` so `_settings.tsv` and `_webapp_link.txt` stay accurate.
- **Parallel Batches:** `run_parallel.js` defaults to `--winner true` (pass `--winner false` for fixed durations, and note early-stop `_report.txt` uses `Outcome: Simulation Stopped by Winner (...)`) and manages `Simulation_Seed` via `--startseed` (do not hardcode `Simulation_Seed` in `--params`).
- **Engine Integrity:** Do not edit `script.js` or `config.js` unless explicitly asked; both the WebApp (`index.html`) and `headless.js` execute the exact same files so browser and CLI results stay 100% bit-identical.
