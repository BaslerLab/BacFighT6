# Claude Code Instructions — BacFighT6 (`ver. 11 - 29.11.2026`)

*Developed by [Marek Basler](https://www.biozentrum.unibas.ch/basler) (University of Basel, Biozentrum) with Antigravity.*

Please read [AGENTS.md](./AGENTS.md) before inspecting `script.js` (`>9,000` lines). `AGENTS.md` contains the complete CLI usage, `config.js` parameter schema & physiological bounds, preset descriptions, `-arena` TSV coordinate format, worker IPC protocol, and output schemas.

## Key Commands & Rules
- **Fresh Install & Environment Check:** `git clone https://github.com/BaslerLab/BacFighT6.git && cd BacFighT6`, then run `node check_env.js` (add `npm ci` if PNG/MP4 rendering is needed).
- **Single-Run Simulation (stats/TSV only — zero npm dependencies needed):**
  ```bash
  node --max-old-space-size=8192 headless.js -output out -prefix sim "preset=battleroyale&Simulation_Seed=42&Simulation_Duration_Minutes=3000&Full_State_History_Enabled=false&Arena_State_Export_Enabled=false"
  ```
- **PNG / MP4 Export (optional):** Run `npm ci` (or `npm install`) for `@napi-rs/canvas` and ensure `ffmpeg` (with `libx264`) is in `PATH` or set `FFMPEG_PATH`. Frame cadence is controlled by `Simulation_History_Record_Rate` (add `Full_State_History_Enabled=false&Arena_State_Export_Enabled=false` unless `.bft6` output is needed).
- **Custom `-arena` TSVs:** Always pass `Attacker_Initial_Count=0&Prey_Initial_Count=0&Defender_Initial_Count=0` so random cells are not spawned on top of your custom layout.
- **Engine Integrity:** Do not edit `script.js` or `config.js` unless explicitly asked; both the WebApp (`index.html`) and `headless.js` execute the exact same files so browser and CLI results stay 100% bit-identical.
