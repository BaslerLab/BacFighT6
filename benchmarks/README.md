# BacFighT6 — 100-Task Agentic Scientist Benchmark Suite

This directory provides a standardized **100-task computational microbiology benchmark** for evaluating AI coding agents (Claude Code, Cursor, Gemini CLI, Codex, Antigravity) using **BacFighT6** (`ver. 11.01 - 30.11.2026`) end to end without reading the 9,600-line engine internals (`script.js`).

Each prompt is phrased as a realistic scientific request rather than a low-level CLI recipe, requiring an agent to translate biological questions into exact `BacFighT6` parameters, custom hex-grid arenas, parallel sweeps, visualizations, and reproducible WebApp links.

---

## Files in `benchmarks/`

| File | Description |
|---|---|
| [`README.md`](./README.md) | Overview, taxonomy, interactive usage, and automated benchmark harness guide |
| [`bacfight6_100_scientist_tasks.md`](./bacfight6_100_scientist_tasks.md) | Human-readable catalog of all 100 scientist prompts grouped into Categories `A`–`T` |
| [`tasks_manifest.json`](./tasks_manifest.json) | Machine-readable JSON array of `{ task_id, slug, category, title, scientist_prompt }` |

---

## Coverage (`20 Categories x 5 Tasks = 100`)

| Range | Domain Tested |
|---|---|
| `001`–`025` (`A`–`E`) | Onboarding, RNG seed non-collision, CPRG reporter kinetics, T6SS effectors & corpses, Contact Sensing × Kin Exclusion, Tit-for-Tat Defenders, Capsules & Quorum Sensing |
| `026`–`050` (`F`–`J`) | Diffusible Prey bacteriocins (`standard` / `qs` / `attacker`), chemotaxis & foraging, custom `-arena` TSVs & `cellsData`, `.bft6` PNG/MP4 rendering, worker pools & config validation edge cases |
| `051`–`075` (`K`–`O`) | Porous barriers & geometric diodes, oscillations/hysteresis, serial-passage evolution, hex PDE diffusion & Michaelis-Menten checks, inverse modeling & multi-objective sweeps |
| `076`–`100` (`P`–`T`) | CLI flag verification (`-tsv_rate`, `-export_final_arena`, `-strict`, `-step_rate`), spatial graph forensics, classic ecology assays, scientific reporting & adversarial stress tests |

---

## How to Use This Benchmark

### 1. Interactive Prompts (Try Individual Scientific Tasks)
Open [`bacfight6_100_scientist_tasks.md`](./bacfight6_100_scientist_tasks.md), copy any task prompt, and give it to your AI coding agent inside a fresh clone of this repository alongside [`AGENTS.md`](../AGENTS.md) and [`CLAUDE.md`](../CLAUDE.md).

### 2. Automated Agent Evaluation Harness
To benchmark an agent model, prompt update, or skill across all 100 tasks cleanly:
1. Create an isolated workspace per task from `tasks_manifest.json` containing a clean copy of the repository (`config.js`, `script.js`, `headless.js`, `env_check.js`, `render.js`, `run_parallel.js`, `universal_summary.py`, `libs/`, `AGENTS.md`, `CLAUDE.md`, `skills/`).
2. Instruct the agent **not** to modify core physics files (`config.js`, `script.js`), to inspect [`AGENTS.md`](../AGENTS.md) / [`CLAUDE.md`](../CLAUDE.md) first, and to place outputs in a task deliverables folder.
3. Score completed tasks on scientific accuracy, determinism/seed hygiene, CLI ergonomics (e.g., whether the agent needed to open `script.js`), runtime/script errors encountered, and reproducibility of the generated `*_webapp_link.txt` URLs.

Running all 100 tasks against fresh agent clones directly informed `ver. 11.01` improvements, including `env_check.js`, `-params_file`, `-step_rate` in `render.js`, `-strict true` validation guards, `Data_Table_Record_Rate` round-tripping in `_settings.tsv`, relative-path safety in `run_parallel.js`, and clarified agent documentation.
