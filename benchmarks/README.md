# BacFighT6 — 200-Task Agentic Scientist Benchmark Suite

This directory provides a standardized **200-task computational microbiology benchmark** (`ver. 11.01 - 30.11.2026`) for evaluating AI coding agents (Claude Code, Cursor, Gemini CLI, Codex, Antigravity) using **BacFighT6** end to end without reading `script.js`.

Each prompt is phrased as a realistic scientific request rather than a low-level CLI recipe, requiring an agent to translate biological questions into exact `BacFighT6` parameters, custom hex-grid arenas, parallel sweeps, `.bft6` binary forensics, falsification proofs, visualizations, and reproducible WebApp links.

---

## Files in `benchmarks/`

| File | Description |
|---|---|
| [`README.md`](./README.md) | Overview, taxonomy, coverage scope, and evaluation instructions |
| [`bacfight6_200_scientist_tasks.md`](./bacfight6_200_scientist_tasks.md) | Human-readable catalog of all 200 scientist prompts across 40 categories (`A`–`AN`) |
| [`tasks_manifest.json`](./tasks_manifest.json) | Machine-readable JSON array of `{ task_id, slug, category, title, scientist_prompt }` |

---

## Suite Architecture (`40 Categories × 5 Tasks = 200`)

The benchmark covers **`119 / 119` (100%)** of all biological, chemical, spatial, and simulation-control parameters in `AppConfig.defaults`:

- **Core T6SS Mechanics, Spatial Arenas & CLI Pipelines (`A`–`T`, `001`–`100`):** Contact killing, effector allocation (`NL` vs. `L`), Contact Sensing & Kin Exclusion, Tit-for-Tat Defenders, capsule inheritance, Quorum Sensing, bacteriocins (`standard` / `qs` / `attacker`), chemotaxis, custom `-arena` geometries & `cellsData`, Voronoi networks, oscillations & hysteresis, adaptive evolution, PDE/enzymatic verification, global sensitivity analysis, decoupled `.tsv`/`.bft6`/`MP4` recording, `.bft6` network/cluster forensics, spatial traps, interactive dashboards, and large-arena stress tests.
- **Deep Biophysics, Falsification Proofs & Frontier Discovery (`U`–`AN`, `101`–`200`):** Continuous vs. suicidal bacteriocins, differential diffusivity wave trains, Defender combat & mobile patrols, bystander toxin sinks & integer-floor absorption cutoffs, lattice isotropy & dimensionless Damköhler collapse, `20,000`-min crypt oscillators, ecological paradoxes (Chemotactic Mirage, Braess bypass, Péclet coiler), Hill `K=0` step switches & screening-length transitions, biofilm-shuffling corpse breakdown, mechanistic detailed-balance/model-boundary falsification proofs, deep multi-passage evolution, single-cell `.bft6` lineage graphs, wet-lab literature replications (Smith et al. 2020, Basler et al. 2013, Borgeaud et al. 2015, Borenstein et al. 2015, Mavridou et al. 2018), fixed-budget Bayesian active learning, percolation & Betti topology, Transfer Entropy & critical early-warning indicators, biomimetic mucosal/soil microhabitats, gradient vector-field & multi-panel animations, statistical confounder proofs, minimal-$\Delta k$ oscillator discovery, blind `.bft6` reverse engineering, and end-to-end capstone studies.

---

## How to Use This Benchmark

### 1. Interactive Prompts
Open [`bacfight6_200_scientist_tasks.md`](./bacfight6_200_scientist_tasks.md), copy any task prompt, and give it to an AI coding agent inside a clean clone of this repository alongside [`AGENTS.md`](../AGENTS.md) and [`CLAUDE.md`](../CLAUDE.md).

### 2. Automated Evaluation Harness
To benchmark an agent, model, or skill across all 200 tasks cleanly:
1. Create an isolated workspace per task from `tasks_manifest.json` containing a clean copy of the repository (`config.js`, `script.js`, `headless.js`, `env_check.js`, `render.js`, `run_parallel.js`, `universal_summary.py`, `libs/`, `AGENTS.md`, `CLAUDE.md`, `skills/`).
2. Instruct the agent **not** to modify core physics files (`config.js`, `script.js`), to inspect [`AGENTS.md`](../AGENTS.md) / [`CLAUDE.md`](../CLAUDE.md) first, and to save outputs inside a dedicated task deliverables folder.
3. Evaluate completed tasks on scientific accuracy, determinism and seed hygiene, CLI fluency (whether the agent needed to inspect `script.js`), and reproducibility of the generated `*_webapp_link.txt` browser links.
