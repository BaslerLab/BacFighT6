# BacFighT6 — 200 Diverse Scientist Benchmark & Agent Evaluation Tasks

Canonical 200-task computational microbiology benchmark for `https://github.com/BaslerLab/BacFighT6` (`ver. 11.01 - 30.11.2026`).

- **Structure:** `40 Categories (A–AN) x 5 Tasks = 200 Tasks` covering **100%** of all biological, chemical, spatial, and simulation-control parameters in `config.js`, `.bft6` single-cell forensics, falsification proofs, and CLI workflows.
- See [`README.md`](./README.md) for benchmark overview and automated evaluation instructions.

## Category Directory (`40 Categories x 5 Tasks = 200`)

| Category | Tasks | ID Range |
|---|---|---|
| `A: Onboarding, Environment & Determinism` | 5 | `001`–`005` |
| `B: T6SS Effectors, Corpses, Contact Sensing & Kin Exclusion` | 5 | `006`–`010` |
| `C: Density, Ratios, Replication & Lysis-Reward Predation` | 5 | `011`–`015` |
| `D: Tit-for-Tat Defenders & Three-Species Ecology` | 5 | `016`–`020` |
| `E: Prey Capsule Defense & Quorum Sensing` | 5 | `021`–`025` |
| `F: Prey Bacteriocins / Diffusible Toxins` | 5 | `026`–`030` |
| `G: Motility, Chemotaxis & Spatial Foraging` | 5 | `031`–`035` |
| `H: Custom Spatial Geometries, Barriers & cellsData` | 5 | `036`–`040` |
| `I: Visualization, PNG/MP4 Rendering, .bft6 Analysis & Publication Figures` | 5 | `041`–`045` |
| `J: Worker Pools, Scalability, Validation Edge Cases & Advanced Pipelines` | 5 | `046`–`050` |
| `K: Spatial Microstructures, Porous Media & Geometric Diodes` | 5 | `051`–`055` |
| `L: Nonlinear Dynamics, Oscillations, Hysteresis & Equilibrium Horizons` | 5 | `056`–`060` |
| `M: Multi-Passage Evolution, Adaptive Dynamics & Eco-Evolutionary Selection` | 5 | `061`–`065` |
| `N: Chemical Physics, PDE Verification & Enzymatic Kinetics` | 5 | `066`–`070` |
| `O: Inverse Modeling, Global Sensitivity & Multi-Objective Optimization` | 5 | `071`–`075` |
| `P: Advanced CLI Pipelines, Decoupled Recording & Tooling Verification` | 5 | `076`–`080` |
| `Q: Spatial Statistics, Graph Forensics & Trajectory Clustering` | 5 | `081`–`085` |
| `R: Classic Microbial Ecology Theory & Literature Assays` | 5 | `086`–`090` |
| `S: Scientific Communication, Dashboards & Statistical Rigor` | 5 | `091`–`095` |
| `T: Open-Ended Scientific Reasoning, Debugging & Stress Tests` | 5 | `096`–`100` |
| `U: Advanced Bacteriocin Physics & Chemical Asymmetry` | 5 | `101`–`105` |
| `V: Defender Biophysics, Lysis Kinetics & Mobile Patrols` | 5 | `106`–`110` |
| `W: Bystander Chemical Scavenging & Multi-Strain Toxin Sinks` | 5 | `111`–`115` |
| `X: Lattice Isotropy, Dimensionless Collapse & Ultra-Long Horizon Physics` | 5 | `116`–`120` |
| `Y: Ecological Traps, Paradoxes & Equilibrium Sign Reversals` | 5 | `121`–`125` |
| `Z: Ultrasensitive Quorum Switches & Counter-Diffusing Signal Plumes` | 5 | `126`–`130` |
| `AA: Corpse-Wall Resilience, Biofilm Shuffling & Continuum Mechanics` | 5 | `131`–`135` |
| `AB: Mechanistic Null & Out-of-Model Falsification Proofs` | 5 | `136`–`140` |
| `AC: Deep Eco-Evolutionary Selection, Cheaters & Genetic Drift` | 5 | `141`–`145` |
| `AD: Single-Cell .bft6 MessagePack v3 Graph & Lineage Forensics` | 5 | `146`–`150` |
| `AE: Engine-Boundary, Discrete-Update & Quirk Forensics` | 5 | `151`–`155` |
| `AF: Classic Wet-Lab Microbiology Literature Reconstructions` | 5 | `156`–`160` |
| `AG: Active Learning, Surrogate Modeling & Phase-Volume Robustness` | 5 | `161`–`165` |
| `AH: Spatial Topology, Percolation Theory & Morphometrics` | 5 | `166`–`170` |
| `AI: Information Theory, Causality & Predictability Horizons` | 5 | `171`–`175` |
| `AJ: Biomimetic & Real-World Microbial Microhabitat Engineering` | 5 | `176`–`180` |
| `AK: Advanced Chemical-Field & Multi-Scale Scientific Visualization` | 5 | `181`–`185` |
| `AL: Experimental Design, Statistical Rigor & Confounder Audits` | 5 | `186`–`190` |
| `AM: Minimal-Model Discovery & Multi-Constraint Bioengineering Design` | 5 | `191`–`195` |
| `AN: Grand-Challenge Adversarial & Blind-Forensics Capstone` | 5 | `196`–`200` |

## Category A: Onboarding, Environment & Determinism

### Task 001: First-Time Setup, Mechanism Overview & Smoke Run
- **Slug:** `onboarding_mechanisms_and_smoke`

> I just installed BacFighT6 to study Type VI Secretion System (T6SS) bacterial warfare. Please check my environment, explain in plain biological and mathematical terms what organisms, interactions, presets, and parameter limits this simulator supports, run a quick 500-minute Battle Royale smoke simulation with seed 42, explain every output file it produces, and give me a clickable WebApp link to view that exact run in my browser.

### Task 002: Periodic vs. Non-Periodic RNG Seed Non-Collision & Determinism Audit
- **Slug:** `periodic_seed_non_collision_and_determinism`

> Before trusting BacFighT6 for large sweeps, I need to verify both exact reproducibility and seed independence. First run `preset=battleroyale` for 1000 minutes with seed `42` twice and confirm bit-exact SHA-256 identity across `_data_table.tsv`, `_report.txt` (excluding calculation time), and `_settings.tsv`. Second, run `preset=density` (200 min) across periodic and non-periodic string seeds (`1`, `11`, `111`, `2`, `22`, `42`, `4242`, `A`, `AA`, `ab`, `abab`) and verify all 11 produce completely distinct trajectories with zero RC4 cyclic key collisions.

### Task 003: Benchmark Survey of All 10 Built-In Presets
- **Slug:** `preset_landscape_survey`

> I want to see what each of the built-in preset scenarios actually does. Run all 10 presets with seed 42 for 600 minutes each (no heavy archive files needed), and compile a clean comparative table showing initial counts, arena radius, final live/dead counts, winner, total T6SS firings, total Prey lyses, CPRG converted, calculation time, and a direct WebApp link for each preset.

### Task 004: Prey-vs-Defender Collateral Sensitivity & Resistance Matrix
- **Slug:** `prey_vs_defender_collateral_warfare_matrix`

> In three-species biofilms, Defender random firing and retaliation exert collateral killing on neighboring Prey (Basler et al. 2013), yet many Battle Royale setups overlook Prey-vs-Defender asymmetry. Using `R=25`, `T=1000`, equal 1:1:1 initial counts (`Attacker_Initial_Count=150`, `Prey_Initial_Count=150`, `Defender_Initial_Count=150`), and `Defender_Random_Fire_Chance_Percent=5` (`Defender_Random_Fire_Cooldown_Min_min=4`, `Defender_Random_Fire_Cooldown_Max_min=8`), run a 4x4 factorial sweep across `Prey_Sensitivity_vs_Def_NL_Units_to_Die` `{2, 4, 8, 20}`, `Prey_Sensitivity_vs_Def_L_Units_to_Lyse` `{2, 4, 8, 20}`, `Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min` `{10, 40}`, and `Prey_Resistance_vs_Def_NL_Percent` / `Prey_Resistance_vs_Def_L_Percent` `{0, 50, 90}` (compared against `Prey_Resistance_vs_Att_NL_Percent` / `Prey_Resistance_vs_Att_L_Percent` `{10, 50}`), with 8 seeds per cell. Identify the exact collateral-vulnerability threshold where Defenders switch from rescuing Prey to driving Prey extinction.

### Task 005: Environment Diagnostics (`env_check.js`), Custom `FFMPEG_PATH`, `-params_file`, and External-CWD Pipeline
- **Slug:** `ver1101_env_check_params_file_and_cwd_portability`

> Verify BacFighT6's CLI portability and pipeline tooling end to end without modifying repo source files: (1) run `node env_check.js`, `npm run env:check`, `node env_check.js --strict`, and test an overridden `FFMPEG_PATH` (valid vs intentionally broken path) checking exit codes and diagnostics; (2) construct a very long parameter file containing a 400-coordinate `cellsData` multi-ring arena and pass it via `headless.js -params_file` alongside `-export_final_arena false` (proving no `_final_arena.tsv` is emitted); (3) invoke `run_parallel.js` from an external working directory (`/tmp/...`) using relative `--outdir`, relative `--settings examples/battle_royale_settings_v10.tsv`, relative `--arena` with `{seed}`, and `--export_final_arena false`, confirming all outputs land cleanly in the CWD-resolved `--outdir` with identical single-run SHA-256 parity.

## Category B: T6SS Effectors, Corpses, Contact Sensing & Kin Exclusion

### Task 006: Lytic vs. Non-Lytic T6SS Corpse-Shield Effect
- **Slug:** `lytic_vs_nonlytic_corpse_barrier`

> We want to test the 'corpse barrier' hypothesis: do non-lytic T6SS dead cells physically shield surviving Prey colonies better than lytic T6SS effectors that burst and clear space? In a dense arena (`Arena_Radius=25`, ~25% initial fill, 1:1 Attacker:Prey, no Defenders, 800 min), compare purely Lytic (`L=3, NL=0`), purely Non-Lytic (`NL=3, L=0`), and Dual (`NL=3, L=3`) Attackers across 10 seeds each. Quantify Prey survival, peak dead/lysing corpse count, and total kills with summary stats and a figure.

### Task 007: 2D Sweep of Contact Sensing Bias × Kin Exclusion
- **Slug:** `contact_sensing_vs_kin_exclusion_grid`

> Run a 2D parameter sweep of `Attacker_T6SS_Contact_Sensing_Bias_Percent` in `{0, 33, 67, 100}` against `Attacker_T6SS_Kin_Exclusion_Percent` in `{0, 33, 67, 100}` (5 seeds per grid point, 80 runs total) using the `contactkin` preset for 600 minutes. Compute Prey survival, Attackers remaining, cumulative firings, and firing efficiency (`CumulativePreyKilled / CumulativeFirings`), and produce a 2D heatmap figure and summary table.

### Task 008: Smart Re-Targeting vs. Cooldown Penalty in Kin Exclusion
- **Slug:** `kin_exclusion_penalty_vs_smart_retarget`

> Compare how Attacker kin exclusion behaves when `Attacker_T6SS_Kin_Exclusion_Penalty_min` is `-1` (Smart Re-targeting) versus explicit firing penalties of `0, 2, 5, and 10` minutes (at `100%` Kin Exclusion and `100%` Contact Sensing), plus a `0%` Kin Exclusion control. Run 10 seeds per condition (600 min, `R=25`, 20% fill, 1:1 Att:Prey) and test whether high cooldown penalties make kin exclusion worse than firing randomly at kin.

### Task 009: Optimal Lytic vs. Non-Lytic Effector Allocation Under Cargo Cap
- **Slug:** `t6ss_cargo_budget_optimization`

> Suppose an Attacker can load at most 10 total effector units per T6SS shot (`NL_Units_per_Hit + L_Units_per_Hit <= 10`). Sweep all 11 integer allocations from `(10 NL, 0 L)` to `(0 NL, 10 L)` against Prey with `NL_Units_to_Die=4`, `L_Units_to_Lyse=6`, `Delivery_Chance=90%`, `Precision=100%`, `Contact_Sensing=100%` (8 seeds each, `R=25`, 600 min). Identify the optimal NL:L cocktail for maximizing Prey elimination and explain why.

### Task 010: Fast Sloppy Firing vs. Slow Precise Firing Tradeoff
- **Slug:** `precision_vs_cooldown_tradeoff`

> Compare two Attacker T6SS strategies matched for identical expected precise shots per minute: 'Fast-Sloppy' (`Fire_Cooldown 1–2 min`, `Precision=25%`) vs 'Slow-Precise' (`Fire_Cooldown 6–6 min` or `5–7 min`, `Precision=100%`), across three initial densities (5%, 15%, 30% fill at 1:1 Att:Prey, `R=25`, 800 min, 8 seeds each). Does firing accuracy vs speed matter when the mean hit rate is matched?

## Category C: Density, Ratios, Replication & Lysis-Reward Predation

### Task 011: Initial Density × Attacker:Prey Ratio Phase Diagram
- **Slug:** `density_and_ratio_phase_diagram`

> Build a 2D competition phase diagram for T6SS warfare across initial fill density (`2%, 5%, 10%, 20%, 35%`) and Attacker:Prey initial ratio (`1:10, 1:3, 1:1, 3:1, 10:1`) in a radius-25 arena (`Defender_Initial_Count=0`, 800 min, 6 seeds per condition = 150 runs). Compute Attacker win fraction and log10 Competitive Index for every cell and visualize the phase boundary.

### Task 012: Obligate T6SS Predation & Immediate vs. Delayed Lysis Rewards
- **Slug:** `obligate_predation_lysis_reward`

> Using the `predation` preset (where Attackers cannot divide on their own and must lyse Prey to earn replication rewards), sweep `Attacker_Replication_Reward_Lyses_per_Reward` across `{1, 2, 3, 5, 8}` (8 seeds each, 800 min). Also test setting `Attacker_Replication_Reward_Mean_min` to `-1` (immediate replication reward), `15`, and `30` minutes at `Lyses_per_Reward=3` to see how reward speed affects predator persistence vs Prey collapse.

### Task 013: Critical Prey Growth-Rate Tipping Point with Confidence Intervals
- **Slug:** `growth_rate_asymmetry_tipping_point`

> Our Prey strain divides much faster than our T6SS+ Attacker (`Attacker_Replication_Mean_min=40`, `Range=5`). Sweep `Prey_Replication_Mean_min` across `{15, 20, 25, 30, 35, 45, 60}` (keeping `Range=0` or safe bounds, `R=25`, 10% fill, 1:1 ratio, 1000 min, 12 seeds per value) to locate the tipping point where fast Prey outgrow T6SS killing. Report win rates with 95% confidence intervals and mean final populations.

### Task 014: Effect of Lysis Burst Delay on Spatial Clearance
- **Slug:** `base_lysis_delay_kinetics`

> How does the delay between lethal lytic toxin delivery and actual cell bursting (`Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min`) affect T6SS killing efficiency? Sweep `Base_Lysis_Delay` across `{1, 5, 20, 60, 200}` minutes with purely Lytic Attackers (`R=25`, 20% fill, 1:1 Att:Prey, 800 min, 10 seeds each). Does slow bursting create a transient corpse barrier comparable to non-lytic killing?

### Task 015: Cell-Cycle Synchrony vs. Asynchronous Division Variance in T6SS Warfare
- **Slug:** `division_synchrony_vs_asynchronous_growth_noise`

> Real bacterial populations range from tightly synchronized division waves to broad cell-cycle timing distributions. Holding mean doubling times fixed (`Attacker_Replication_Mean_min=35`, `Prey_Replication_Mean_min=25`, `Defender_Replication_Mean_min=30`) in a dense 3-species arena (`R=25`, `T=1000`, `Attacker_Initial_Count=100`, `Prey_Initial_Count=200`, `Defender_Initial_Count=100`, 12 seeds each), sweep division variance across `Attacker_Replication_Range_min` `{0, 5, 15}`, `Prey_Replication_Range_min` `{0, 5, 10}`, and `Defender_Replication_Range_min` `{0, 5, 15}` (respecting `Mean - Range >= 15`). Test whether synchronous burst divisions (`Range=0`) create vulnerable gap-filling waves or spatial dominance compared to asynchronous division (`Range >= 10`).

## Category D: Tit-for-Tat Defenders & Three-Species Ecology

### Task 016: Tit-for-Tat Defender Retaliation Accuracy × Burst Length
- **Slug:** `tit_for_tat_retaliation_accuracy`

> Explore the `titfortat` 3-species preset by sweeping `Defender_Retaliation_Sense_Chance_Percent` in `{0, 25, 50, 75, 100}` against `Defender_Retaliation_Max_Shots` in `{1, 3, 7, 15}` (6 seeds per combination, 120 runs, 600 min). Quantify when Defenders successfully rescue Prey from Attackers vs when Attackers wipe out the arena.

### Task 017: Cost of Indiscriminate Defender Random Firing
- **Slug:** `defender_friendly_fire_and_random_firing`

> In a 3-species `titfortat` arena (`R=20`, 50% fill, 600 min, 10 seeds per condition), sweep `Defender_Random_Fire_Chance_Percent` across `{0, 0.1, 1, 5, 20, 50}` while keeping retaliation sense at `90%`. Measure how random firing trades off against Attacker suppression by causing collateral damage to Prey and triggering Defender-on-Defender retaliation chains.

### Task 018: Mortal Replicating Defenders vs. Stationary Turrets Inside Narrow Biofilm Pores
- **Slug:** `mortal_dividing_defenders_vs_stationary_turrets_in_pores`

> Many slit-defense designs rely on immortal, non-dividing, heavily armored Defender 'turrets' (`Defender_Replication_Mean_min=-1`, `Defender_Sensitivity_vs_Att_NL_Units_to_Die=40`, `Defender_Resistance_vs_Att_NL_Percent=95`, `Defender_Movement_Probability_Percent=0`). Construct 12 disordered Voronoi/slit porous arenas (`R=30`, pore throats `w=1..4`, `T=4000`, 2 seeds per topology) and contrast stationary turrets directly against physiological mortal dividing Defenders (`Defender_Replication_Mean_min=35`, `Range=5`, `Defender_Sensitivity_vs_Att_NL_Units_to_Die=10`, `Defender_Sensitivity_vs_Att_L_Units_to_Lyse=10`, `Defender_Resistance_vs_Att_NL_Percent=75`, `Defender_Resistance_vs_Att_L_Percent=75`, `Defender_Movement_Probability_Percent=10`, `Defender_Random_Fire_Cooldown_Min_min=5`, `Defender_Random_Fire_Cooldown_Max_min=10`, `Defender_Random_Fire_Chance_Percent=1`) under both Lytic and Non-Lytic Attackers. Quantify Defender survival %, self-clogging of `w=1..2` pores by Defender division, Prey breach time, and 3-species coexistence.

### Task 019: Early-Stopping (`--winner true`) vs. Fixed-Duration (`--winner false`) Telemetry Bias Audit
- **Slug:** `early_stopping_winner_telemetry_bias_audit`

> I noticed `run_parallel.js` stops simulations early by default once <= 1 live strain remains (`--winner true`), whereas `headless.js` runs to full duration (`-winner false`). Run 30 replicate seeds of `preset=battleroyale` (`R=35`, `Simulation_Duration_Minutes=2000`) under both `--winner true` and `--winner false` (using `--startseed 101`, no hardcoded `Simulation_Seed` in `--params`). Quantify how early stopping affects runtime speedup, exact winner agreement, remaining counts, and cumulative T6SS firings/lyses bias.

### Task 020: Defender Lysis-Reward Predation vs. Altruistic Sentinel Dynamics
- **Slug:** `defender_lysis_reward_sentinel_vs_predator`

> In `preset=battleroyale` (`R=35`, `T=2000`), Defenders can either replicate steadily at baseline rate or rely on lysis-driven replication rewards like predators (`Defender_Replication_Mean_min=-1`, `Defender_Replication_Reward_Lyses_per_Reward` in `{1, 2, 3, 5}`, `Reward_Mean=15`, `Range=0`, plus baseline sentinel control `Mean=180, Reward=0`, 10 seeds each). Does turning Defenders into obligate lysis-reward predators stabilize 3-species coexistence, or make Defenders over-consume Attackers and collapse?

## Category E: Prey Capsule Defense & Quorum Sensing

### Task 021: Maternal Capsule Inheritance Across Synthesis Speeds & Protection Levels
- **Slug:** `capsule_inheritance_effect`

> Investigate how `Prey_Capsule_Inheritance_On_Division` (`false` vs `true`) impacts Prey survival in `preset=capsule` across capsule layer synthesis cooldowns (`5, 10, 20, 40` min) and `Prey_Capsule_Max_Protection_Percent` (`50%, 75%, 100%`), 8 seeds per condition (600 min). Quantify the survival gain from 50/50 capsule inheritance and check how inheritance is recorded in the exported `_settings.tsv`.

### Task 022: Dual Quorum Sensing Midpoint Arms Race (`Attacker K` × `Prey K`)
- **Slug:** `dual_quorum_sensing_arms_race`

> Using `preset=qs` (where Attackers use QS to turn on T6SS and Prey use QS to derepress capsule synthesis), run a 2D sweep of `Attacker_QS_Activation_Midpoint_K` (`-1, 200, 1000, 3000`) × `Prey_Capsule_Derepression_Midpoint_K` (`-1, 500, 2000, 5000`) for 1000 minutes (6 seeds each, 96 runs). Map out who wins in each corner of the QS activation landscape.

### Task 023: Effect of Hill Cooperativity (`n`) on Bistability & Variance
- **Slug:** `hill_cooperativity_switch_sharpness`

> In `preset=qs` (`Attacker_QS_Activation_Midpoint_K=1000`, `Prey_Capsule_Derepression_Midpoint_K=2000`, 1000 min), sweep both Hill cooperativity exponents (`Attacker_QS_Cooperativity_n` and `Prey_Capsule_Cooperativity_n`) together across `{1, 2, 4, 8, 16}` with 12 seeds each. Does a sharper, more switch-like Hill response (`n=8, 16`) increase run-to-run outcome variance compared to a graded response (`n=1`)?

### Task 024: Quorum Sensing Signal Diffusion Rate & Decay Length Scale
- **Slug:** `qs_signal_diffusion_and_decay_physics`

> Examine how spatial signaling range governs Attacker QS T6SS activation: fix `Attacker_QS_Production_Rate_per_min=20, K=500, n=4` (`R=25`, 10% fill, 1:1 Att:Prey, 800 min, 8 seeds each) and sweep `Attacker_QS_Diffusion_Rate` (`0, 0.01, 0.05, 0.166`) and `Attacker_QS_Degradation_Rate_Percent_per_min` (`0.5, 2, 10, 40`). Explain how local retention vs long-range diffusion alters firing activation and Prey survival.

### Task 025: Critical Microcolony Cluster Size for Attacker Quorum Sensing
- **Slug:** `attacker_qs_cheaters_spatial_clusters`

> Build a custom spatial arena (`R=30`) containing three spatially separated circular Attacker microcolonies of radius 1 (7 cells), radius 2 (19 cells), and radius 4 (61 cells), each surrounded by a ring of Prey cells, with Attacker QS (`Prod=20, Deg=2%, Diff=0.05, K=600, n=4`, 600 min, 10 seeds). Determine which cluster sizes achieve quorum and clear their surrounding Prey, and confirm with a control where `K=-1` (constitutive).

## Category F: Prey Bacteriocins / Diffusible Toxins

### Task 026: All 3 Prey Bacteriocin Trigger Modes × Continuous vs. Lysis Release
- **Slug:** `prey_toxin_trigger_modes_comparison`

> Compare all 6 combinations of `Prey_Toxin_Trigger_Mode` (`standard`, `qs`, `attacker`) and `Prey_Toxin_Release_On_Lysis` (`false` continuous vs `true` suicidal lysis release) in `preset=preytoxin` (`R=30`, `Simulation_Duration_Minutes=1200`, `Prey_Toxin_Start_Probability_Percent=0.2`, 8 seeds each). Be careful to explicitly configure coupled trigger prerequisites where needed (`Prey_QS_Production_Rate_per_min` + `K` for `qs`, and higher Prey tolerance `Prey_Sensitivity_vs_Att_NL_Units_to_Die=6` for `attacker` so cells survive an initial hit to trigger). Measure Prey win rate, Attacker survival, Prey self-lysis cost, and explain which defense strategy works best.

### Task 027: Goldilocks Optimum of Suicidal Bacteriocin Initiation Probability
- **Slug:** `suicidal_bacteriocin_start_prob_optimum`

> In `preset=preytoxin` with suicidal lysis-dependent release (`Prey_Toxin_Release_On_Lysis=true`, `R=30`, `T=1500`), sweep `Prey_Toxin_Start_Probability_Percent` across `{0, 0.005, 0.02, 0.1, 0.5, 2.0, 10.0}` (10 seeds each). Test whether there is a non-monotonic optimum where intermediate initiation probability saves the Prey population while high probability causes suicidal collapse.

### Task 028: Lytic vs. Non-Lytic Bacteriocins Across Short vs. Long Diffusion Ranges
- **Slug:** `bacteriocin_nl_vs_l_and_diffusion_range`

> Compare purely Non-Lytic (`NL_Prod=20, L_Prod=0`) vs purely Lytic (`NL_Prod=0, L_Prod=20`) Prey bacteriocins under short-range (`Diff=0.005, Deg=10%`) vs long-range (`Diff=0.15, Deg=0.5%`) environmental spread (`2 x 2` design, 10 seeds each, `R=30`, `T=1200`, `preset=preytoxin`). How do toxin range and mode of action affect Attacker clearance?

### Task 029: Asymmetric Cross-Strain Resistance Matrix (Attacker vs. Defender vs. Prey Toxin)
- **Slug:** `asymmetric_toxin_resistance_matrix_three_species`

> In 3-species Battle Royale warfare (`R=35`, `T=2000`, active Prey bacteriocins with `Prey_Toxin_Start_Probability_Percent=0.05`), map the 2D selectivity landscape of `Attacker_Resistance_vs_Prey_Toxin_*` in `{0, 25, 50, 75, 95}%` against `Defender_Resistance_vs_Prey_Toxin_*` in `{0, 25, 50, 75, 95}%` (4 seeds per grid cell = 100 runs, setting Defender toxin thresholds to 5). Identify the exact selectivity boundary where Prey bacteriocins flip from helping Defenders win to eliminating both competitors.

### Task 030: Damage-Induced (`attacker` Trigger Mode) Bacteriocin Response Window
- **Slug:** `attacker_triggered_bacteriocin_threshold`

> Test the `Prey_Toxin_Trigger_Mode=attacker` SOS-like response (where sub-lethal Attacker NL toxin triggers Prey bacteriocin production). Fix `Prey_Sensitivity_vs_Att_NL_Units_to_Die=6`, `Attacker_T6SS_NL_Units_per_Hit=2`, `L_Units_per_Hit=0` (or low L), `Prey_Toxin_Start_Probability_Percent=50`, and sweep `Prey_Toxin_Initiation_Threshold` across `{1, 2, 4, 6, 8}` (10 seeds each, `R=25`, `T=1000`). Quantify how sensitive the counter-attack is to the sub-lethal detection window.

## Category G: Motility, Chemotaxis & Spatial Foraging

### Task 031: Partial/Noisy Chemotaxis & Three-Way Ballistic vs. Diffusive Chase-Escape
- **Slug:** `noisy_chemotaxis_and_three_way_ballistic_chase_escape`

> Quantify how foraging precision and persistence govern predator-prey interception in sparse habitats (`R=45`, `T=2000`, 8 seeds per point, `Attacker_Initial_Count=40`, `Prey_Initial_Count=400`, `Defender_Initial_Count=40`). Sweep `Attacker_Movement_Prey_AI_Attraction_Percent` across `{0, 25, 50, 75, 100}` against `Attacker_Movement_Directionality_Percent` `{0, 50, 100}`, paired with `Attacker_Movement_Cooldown_Min_min` / `Attacker_Movement_Cooldown_Max_min` (`2..4` vs `8..12`), `Prey_Movement_Cooldown_Min_min` / `Prey_Movement_Cooldown_Max_min` (`4..8`) with `Prey_Movement_Directionality_Percent` `{0, 100}`, and `Defender_Movement_Probability_Percent=40`, `Defender_Movement_Directionality_Percent` `{0, 100}`. Determine when random diffusive shuffling outperforms imperfect noisy chemotaxis or ballistic trapping against corners.

### Task 032: Motile Prey Dispersion & Movement Directionality
- **Slug:** `prey_evasion_motility_and_directionality`

> Test what happens when Prey are also motile (`Prey_Movement_Probability_Percent` in `{0, 25, 75}`) and when movement `Directionality_Percent` is `0%` (blind random adjacent pick) vs `100%` (smart empty-hex selection) for both Attackers and Prey (`3 x 2` design, 8 seeds each, `R=35`, 10% fill, `T=1500`). Does Prey motility help escape T6SS attacks or expose Prey to more encounters?

### Task 033: Evolutionary Eavesdropping Tradeoff: Prey AI Capsule vs. Attacker Chemotaxis
- **Slug:** `chemotaxis_threshold_and_prey_ai_cost`

> Prey secrete Autoinducer (AI) to activate protective capsules (`Prey_Capsule_System_Enabled=true, K=1500`), but chemotactic Attackers can eavesdrop on that same Prey AI to hunt them! Sweep `Prey_QS_Production_Rate_per_min` across `{0, 10, 40, 100, 250}` under two regimes: Attackers blind to Prey AI (`Attraction=0%`) vs Attackers chemotactic (`Attraction=100%, Threshold=5`), `R=35`, 5% fill, `T=1800`, 8 seeds each. Quantify whether eavesdropping reverses the fitness benefit of Prey QS.

### Task 034: Chemotaxis Detection Threshold & Foraging Horizon Sweep
- **Slug:** `chemotaxis_threshold_and_diffusion_horizon`

> Using `preset=movement` (`R=40`, `T=1500`, 5% fill, 1:10 Att:Prey), sweep `Attacker_Movement_Prey_AI_Attraction_Threshold` across `{0.1, 1, 5, 25, 100}` against `Prey_QS_Diffusion_Rate` across `{0.01, 0.05, 0.15}` (6 seeds per cell = 90 runs). Quantify how the interaction of chemotaxis noise floor and autoinducer spread shifts Attacker foraging efficiency, time-to-clearance, and extinction probability.

### Task 035: Measuring Invasion Front Velocity in a Barrier Corridor
- **Slug:** `swarm_front_velocity_custom_strip`

> Create a custom `-arena` TSV (`R=35`) with two parallel `barrier` walls forming a straight horizontal channel (width 7 hexes, spanning `q=-30` to `q=+30`). Place an Attacker colony at the left end (`q <= -25`) and a dense Prey lawn from `q = -18` to `+30`. Compare invasion front propagation speed (hexes/hour) for: (a) Sessile Lytic Attackers, (b) Sessile Non-Lytic Attackers, and (c) Chemotactic Motile Lytic Attackers over 800 minutes (5 seeds each), tracking the spatial front coordinate over time.

## Category H: Custom Spatial Geometries, Barriers & cellsData

### Task 036: Aperture-to-Range Cliff (Lambda = w/R_T6SS) & Midstream Splitter Island Rescue
- **Slug:** `aperture_to_range_cliff_and_midstream_splitter_rescue`

> Investigate the geometric bottleneck bifurcation in Defender-lined barrier corridors (`R=25`, length `L=10` hexes, `T=2500`, 15 seeds per geometry): sweep slit aperture width `w` in `{1, 2, 3, 4, 5}` hexes with 1-hex-recessed alcove Defenders lining both walls (comparing Lytic `L=6, NL=0` vs Non-Lytic `NL=6, L=0` Attackers with `Attacker_Movement_Prey_AI_Attraction_Percent=100`). Demonstrate the discontinuous `w=2 -> w=3` Prey survival cliff caused by the unpoliced `r=0` ballistic center lane (`d=2` from wall), then place a single `barrier` 'Midstream Splitter Island' inside `w=3` and `w=5` channels and test whether restoring `d <= 1` wall contact eliminates ballistic breakthrough and flips Prey survival back toward 100%.

### Task 037: Barrier Permeability & Zero-Flux Neumann Boundary Verification
- **Slug:** `microcolony_island_archipelago`

> I want to verify that `barrier` hexes strictly block movement, T6SS firing, AND chemical diffusion (Prey AI and Prey bacteriocins). Build a custom `-arena` TSV (`R=20`) with a Prey island completely enclosed by a closed `barrier` ring vs a ring with a 1-hex pore, with Attackers outside. Run both with active Prey AI, chemotaxis, and high-diffusion Prey toxins (500 min, 5 seeds each), and verify quantitatively whether any toxin/AI leaks across the solid barrier wall.

### Task 038: `arenaFileURL` + `cellsData` Additive Merge, Deletion (`E`), Precedence & Boundary Clipping
- **Slug:** `arenafileurl_cellsdata_merge_deletion_and_clipping`

> Audit BacFighT6's spatial composition algebra by combining `-arena` / `arenaFileURL` with `cellsData` in single CLI runs (`R=10`, `T=200`, seed 42): (1) start from a base ring `-arena` TSV of 30 Prey and apply a single `cellsData` string performing coordinate overwrites (Prey->Defender), selective `E` deletions (`q0r0E`), new Attacker injections, and deliberate out-of-bounds coordinates (`q=15,r=0`, `max(|q|,|r|,|q+r|)=15 > R=10`); (2) test URL parameter order invariance when `Arena_Radius=10` appears *after* `cellsData` vs *before* `cellsData`; (3) verify via `-export_final_arena` and frame-0 `.bft6` decoding exact cell placement, replacement, `E`-removal, and silent out-of-bounds clipping, plus confirm empty header-only `-arena` behavior vs `*_Initial_Count=0`.

### Task 039: Perforated Biofilm Wall & Asymmetric Core-vs-Shell Invasion
- **Slug:** `perforated_biofilm_wall_core_shell_invasion`

> Construct concentric hexagonal biofilms (`R=20`, `T=800`, 8 seeds each) comparing: (1) Prey core + Defender shell + Attacker exterior separated by a solid barrier ring pierced by `2, 6, or 12` single-hex gates, (2) the unbuffered 3-ring control without barriers, and (3) a randomly mixed control with identical cell counts. Measure core survival, gate-breach fraction, and total Defender casualties to quantify how interfacial gating mediates biofilm invasion.

### Task 040: Spatial Refuges in Porous Media (Random Barrier Percolation)
- **Slug:** `porous_soil_random_barriers`

> Simulate bacterial competition in porous soil by generating custom `-arena` TSVs (`R=25`) with `0%, 15%, 30%, 45%, and 60%` of hexes randomly occupied by immobile `barrier` obstacles, then seeding equal numbers of Attackers and Prey in the remaining open pores (8 seeds per obstacle fraction, 1000 min). Measure how obstacle density affects competitive exclusion vs coexistence via isolated spatial refuges.

## Category I: Visualization, PNG/MP4 Rendering, .bft6 Analysis & Publication Figures

### Task 041: Space-Time Kymograph & Traveling-Wave Phase vs. Group Velocity from `.bft6`
- **Slug:** `bft6_spacetime_kymograph_and_wave_velocity_extraction`

> Convert a long spatial corridor invasion into quantitative wave kinematics: build an `R=40` linear reaction-diffusion waveguide (width 7 hexes, `q=-38..+38`) seeded with Attackers on the left end (`q < -30`) invading a proliferating Prey lawn (`T=1200`, `Simulation_History_Record_Rate=4`, `-tsv_rate 2`, comparing Lytic vs Non-Lytic T6SS and `Prey_QS` active). Decode all 301 `.bft6` frames (`streamDecodeBft6`) to construct 2D $(q, t)$ space-time kymographs of live cell density, dead corpse band width, and Prey AI / toxin wavefronts, measure Fisher-KPP traveling-front phase velocity $v_\phi$ vs corpse-band lag width, and export both multi-panel kymograph figures and an MP4 video.

### Task 042: Recording `.bft6` History & Retroactive Multi-Scale `render.js` Video
- **Slug:** `bft6_archive_and_offline_render_zoom`

> Run a 600-minute `preset=preytoxin` simulation (`R=25`, seed 42) saving a `.bft6` full-state history archive every 2 steps. Inspect the `.bft6` file size and structure, then use `render.js` offline to generate: (1) a full-run overview MP4 (`-rate 3 -size 800 -video true -fps 20`), and (2) a high-res zoomed slow-motion PNG sequence + MP4 of steps 150–300 (`-from 150 -to 300 -rate 1 -size 1000 -images true -video true -fps 15`) around the toxin burst.

### Task 043: Side-by-Side Annotated Comparison MP4 (Lytic vs. Non-Lytic)
- **Slug:** `side_by_side_comparison_video`

> Create a single side-by-side comparison MP4 video for a presentation comparing Lytic-only vs Non-Lytic-only T6SS (`R=25`, 20% fill, 1:1 Att:Prey, seed 42, `T=500`, frame every 5 steps, 600×600 each side). Render both PNG sequences via `headless.js`, stitch them side-by-side with clear text titles and timestamps using `ffmpeg`, verify the resulting MP4, and report the quantitative difference.

### Task 044: Extracting 2D Chemical Grids & Per-Cell States from `.bft6`
- **Slug:** `spatial_field_decoding_from_bft6`

> Run a 500-minute simulation (`R=25`, seed 42) with active Attacker QS, Prey AI, Prey capsules, and Prey bacteriocins, saving a `.bft6` archive every 50 steps. Write a script to decode the `.bft6` file and extract quantitative spatial statistics at steps 0, 100, 250, and 500: max/mean concentrations of `attackerAiGrid`, `preyAiGrid`, `preyToxinNLGrid`, `preyToxinLGrid`, the distribution of Prey `capsuleLayers` (0–5), and top-killer cell IDs. Render a 2D spatial heatmap figure of the toxin/AI fields.

### Task 045: Automated `.bft6` Critical-Event Detector & `render.js -step_rate` Multi-Scale Storyboard
- **Slug:** `automated_bft6_bifurcation_storyboard_and_step_rate`

> Write an automated pipeline that runs a 2,000-step dynamic Battle Royale (`R=40`, seed 42, `Simulation_History_Record_Rate=5`, `CPRG=0`, 401 `.bft6` frames), parses the trajectory programmatically to locate 6 exact biological inflection steps (`initial state`, `Attacker nadir`, `Prey capsule ignition`, `peak killing velocity`, `Defender surge`, and `late equilibrium`), and then drives `render.js` across `-from`, `-to`, `-step_rate` vs `-rate` (proving how `-step_rate` preserves step-modulo alignment across non-zero `-from` offsets unlike index-based `-rate`) to generate both zoomed slow-motion transition MP4 clips and an annotated 6-panel chronological storyboard figure.

## Category J: Worker Pools, Scalability, Validation Edge Cases & Advanced Pipelines

### Task 046: Custom Persistent `--worker` IPC Sweep & Zero-Leakage Audit
- **Slug:** `persistent_worker_pool_sweep`

> I plan to run 5,000 simulations on our cluster using BacFighT6's persistent `--worker` IPC mode. Write a Node.js script that spawns 3 persistent `headless.js --worker` processes and executes 48 jobs (8 different parameter presets/settings × 6 seeds, `R=25`, `T=500`). Measure throughput (jobs/sec), and critically verify there is ZERO state leakage between jobs reused on the same worker by re-running the first and last jobs of worker #1 in fresh standalone `headless.js` processes and diffing their `_data_table.tsv` files byte-for-byte.

### Task 047: Mean-Matched Stochastic T6SS Effector Delivery Variance (All-or-Nothing vs. Trickle)
- **Slug:** `stochastic_effector_delivery_variance_at_constant_dose`

> Hold expected delivered T6SS toxin per shot strictly constant ($E[U] = 2.0$ units/hit) while varying delivery variance from deterministic trickle to discrete jackpot bursts: compare Attacker (`Attacker_T6SS_NL_Units_per_Hit`, `Attacker_T6SS_NL_Delivery_Chance_Percent`, `Attacker_T6SS_L_Units_per_Hit`, `Attacker_T6SS_L_Delivery_Chance_Percent`) and Defender (`Defender_T6SS_NL_Units_per_Hit`, `Defender_T6SS_NL_Delivery_Chance_Percent`, `Defender_T6SS_L_Units_per_Hit`, `Defender_T6SS_L_Delivery_Chance_Percent`) across `(2 units @ 100%)`, `(4 units @ 50%)`, `(5 units @ 40%)`, and `(10 units @ 20%)` in `R=25`, `T=1000` (15 seeds each, with Prey capsule `MaxProt=75%` and `Prey_Sensitivity_vs_Att_NL_Units_to_Die=4`). Quantify how stochastic jackpot delivery (`10 @ 20%`) defeats fixed lethal thresholds, bypasses SOS initiation windows, and amplifies outcome variance.

### Task 048: Contact-Sensing Fire-Sponging on Inert Barriers and Non-Lytic Dead Corpses
- **Slug:** `contact_sensing_fire_sponging_barriers_and_corpses`

> In BacFighT6, `Attacker_T6SS_Contact_Sensing_Bias_Percent` treats any occupied neighbor hex — including static `barrier` walls and growth-arrested Non-Lytic `Dead` corpses — as a valid physical contact target that triggers firing and consumes cooldowns without harming living rivals. Design a controlled `.bft6` (`activeFiringsThisStep`) forensic experiment (`R=25`, `T=800`, 10 seeds each) comparing `Contact_Sensing_Bias` `{0, 50, 100}%` x `Kin_Exclusion` `{0, 100}%` across: (a) open arena, (b) high-barrier maze (`40%` barriers), and (c) dense Non-Lytic corpse wall (`NL=3, L=0`). Partition every single firing event in `.bft6` into hits on live Prey, live Defenders, kin Attackers, barriers, corpses, and empty hexes to measure exact wasted cooldown fraction ('fire-sponging').

### Task 049: Multi-Level `universal_summary.py` Rollup, Mixed-Settings Warning & `Unknown` Outcome Audit
- **Slug:** `universal_summary_nested_tree_and_malformed_audit`

> Verify end-to-end batch aggregation integrity for `universal_summary.py` on a complex 3-level nested experiment directory: create 4 experimental subfolders (`open_lytic`, `open_nl`, `porous_lytic`, `porous_nl`) via `run_parallel.js` (8 seeds each, `--winner false`), nest two sub-conditions at depth 3, include one synthetic mixed-settings folder and one truncated report missing its `Remaining - ...` summary line, plus an empty `Settings: ` header line above `Seed: 99`. Verify numeric seed sorting in every `batch_summary_*.tsv`, exact cross-table aggregation in `universal_cross_summary_*.tsv`, clean missing-counts classification as `Unknown` (0 false `Extinction` counts), and non-bleeding regex parsing.

### Task 050: Suicidal Burst-Size Variance (`Lysis_Threshold_Min/Max`) & 50/50 Toxin Inheritance on Dividing Fronts
- **Slug:** `suicidal_burst_size_and_internal_toxin_dilution`

> When `Prey_Toxin_Release_On_Lysis=true`, a committed producer accumulates internal bacteriocin until crossing its per-cell threshold `[Prey_Toxin_Lysis_Threshold_Min, Prey_Toxin_Lysis_Threshold_Max]` (10-step suicidal burst), while mother cell division splits accumulated internal toxin 50/50 with daughters. In `preset=preytoxin` (`R=25`, `T=1500`, 10 seeds per condition), sweep `(Min, Max)` burst thresholds across `{(40, 80), (200, 200), (200, 1000), (800, 1600)}` crossed with fast (`Prey_Replication_Mean_min=20`) vs stationary (`-1`) Prey division, decoding `.bft6` (`intPreyToxNL`, `intPreyToxL`, `preyToxinLysisThreshold`) to quantify how cell division dilutes internal toxin below threshold and delays colony suicide bursts.

## Category K: Spatial Microstructures, Porous Media & Geometric Diodes

### Task 051: Voronoi Porous Soil Networks & Throat-Width Percolation
- **Slug:** `voronoi_porous_soil_throat_width`

> Generate custom Voronoi porous-soil `-arena` TSVs (`R=30`, `T=1500`) by carving open pores and connecting corridors of minimum throat width `{1, 2, 3, 5}` hexes through solid `barrier` grains, then seed equal numbers of Attackers and Prey (plus 10% Defenders) inside the pore network (6 seeds per throat width). Quantify how minimum pore throat width controls percolation of T6SS invasion fronts, chemical trapping of Prey AI/toxins, and multi-strain coexistence versus competitive exclusion.

### Task 052: Zig-Zag & Spiral Labyrinth Channel Tortuosity
- **Slug:** `zigzag_spiral_labyrinth_tortuosity`

> Design three `-arena` TSV geometries (`R=25`, `T=1200`) having nearly equal open hex area (~180 open hexes) and a 3-hex channel width: (a) a straight corridor, (b) a folded zig-zag serpentine channel, and (c) an inward spiral labyrinth. Seed 10 Attackers at one end and fill the rest with Prey (`Prey_Toxin_Start_Probability_Percent=0.05` vs `0%` control, 6 seeds each). Does folding the corridor with the same cross-section stall T6SS invasion by lengthening path distance or by concentrating bacteriocin toxins around tight bends?

### Task 053: Geometric Funnel / One-Way T6SS Nozzle Diode
- **Slug:** `geometric_funnel_one_way_diode`

> Build an asymmetric tapered `barrier` nozzle inside an `R=25` arena separating left and right chambers via a funnel narrowing from width 9 hexes to a 2-hex throat (plus the mirror-reversed nozzle). Compare motile Attacker invasion (`T=1200`, 10 seeds each) invading from Wide->Narrow vs Narrow->Wide against reproducing Prey (`Mean=25`). Measure asymmetric breakthrough probability, time-to-breach, and flux asymmetry — does geometry alone create a one-way bacterial warfare diode?

### Task 054: Semi-Permeable Diffusive Barrier Membrane
- **Slug:** `semi_permeable_diffusive_barrier_membrane`

> Construct an `R=25` two-chamber arena divided by a `barrier` membrane pierced by single-hex pores spaced every `{2, 4, 8}` hexes, placing 2 Defenders right behind or inside each pore (`T=1000`, 8 seeds each). Seed Attackers on the left and bacteriocin-producing Prey (`Diff=0.10`, `Release_On_Lysis=false`) on the right. Test whether sparse 1-hex pores let Prey bacteriocins and AI diffuse across to kill distant Attackers while physically blocking Attackers from storming the membrane.

### Task 055: Corpse-Plugging in Micro-Capillaries
- **Slug:** `corpse_plugging_in_micro_capillaries`

> Test mechanical clogging of narrow channels by Non-Lytic T6SS corpses: create parallel `barrier` micro-capillaries of width `1, 2, and 3` hexes (`R=25`, `T=1000`, 10 seeds each) filled with Prey, attacked from one mouth by motile Attackers delivering either purely Non-Lytic (`NL=3, L=0`) or purely Lytic (`NL=0, L=3`) effectors. Measure fraction of capillaries plugged short of full traversal, penetration depth, and Prey survival downstream of the plug.

## Category L: Nonlinear Dynamics, Oscillations, Hysteresis & Equilibrium Horizons

### Task 056: Spectral Characterization of Sustained 3-Species Oscillations
- **Slug:** `spectral_characterization_three_species_oscillations`

> Search for a sustained 3-species oscillatory Battle Royale variant (`R=35`, `Simulation_Duration_Minutes=5000`, `-tsv_rate 5`, 10 seeds) by tuning motility (`Attacker/Prey/Defender=50%`), Attacker predation reward (`Lyses_per_Reward=3`), Defender Tit-for-Tat (`Sense=90%, Reward=3`), and Prey capsule/toxin rates. Analyze the detrended population time series using FFT power spectra, normalized autocorrelation functions, and A-P-D phase-space cycle loops to quantify dominant oscillation period and damping time.

### Task 057: Ecological Bistability & Spatial Clumping Hysteresis
- **Slug:** `ecological_bistability_spatial_clumping_hysteresis`

> Test whether identical parameter rules yield opposite outcomes depending purely on initial spatial organization: hold total cell counts (`100 Att, 300 Prey`, `R=25`, `T=1000`) and all parameters identical (including active Prey QS capsules `K=1500` and Non-Lytic Attackers), and compare 12 seeds each starting from: (a) uniformly mixed random cells vs (b) two compact monoculture hemispheres/clusters. Quantify bistability in win fraction and early colony survival due to QS ignition thresholds and boundary protection.

### Task 058: Transient Illusion vs. True Equilibrium Audit (t=600 vs. t=8,000)
- **Slug:** `transient_illusion_vs_true_equilibrium_audit`

> Many microbial simulations stop at `t=600` min while spatial turnover is still underway. Using `preset=battleroyale` (`R=35`) with low-probability Prey toxin (`0.005%` vs `0.02%`) or `preset=sensitivity` with slow lysis delay (`Base_Lysis_Delay=60`), run 10 seeds to `T=8000` min with `-tsv_rate 20`. Compare apparent winners and coexistence rates at `t=600`, `t=2000`, and `t=8000` min to quantify how often short-horizon runs misclassify the true asymptotic state.

### Task 059: Critical Slowing Down & Variance Inflation Near Extinction Thresholds
- **Slug:** `critical_slowing_down_extinction_threshold`

> Locate the critical Prey replication tipping point against T6SS Attackers (`R=25`, `Attacker_Replication_Mean_min=40`, 10% fill, `1:1`, `T=3000`, `-tsv_rate 5`), then run a fine 9-point sweep densely straddling the transition (`16 seeds per point`). Test statistical signatures of critical slowing down near the bifurcation: rising cross-seed outcome variance, peaked coefficient of variation, and lengthened median time-to-winner / relaxation time.

### Task 060: Finite-Size Effects & Kaplan-Meier Extinction Survival Curves
- **Slug:** `finite_size_effects_kaplan_meier_extinction`

> Hold biological parameters and initial fill density (`30%` Battle Royale, `10/80/10` ratios) constant while scaling arena size across `Arena_Radius` in `{15, 25, 35, 50}` (`T=4000`, 16 seeds per radius using `run_parallel.js --winner false`). Compute Kaplan-Meier survival curves for all three strains across radii and test whether stochastic demographic extinctions disappear above a critical habitat area.

## Category M: Multi-Passage Evolution, Adaptive Dynamics & Eco-Evolutionary Selection

### Task 061: 10-Passage Natural-Pore Evolutionary Competition
- **Slug:** `ten_passage_natural_pore_evolution`

> Build a 10-passage serial transfer pipeline (`R=25`, `T=500` min per passage) using `-export_final_arena` comparing two habitats under Battle Royale ecology: (a) open unobstructed arena vs (b) static Voronoi porous soil (`~35% barrier`). At each passage boundary, extract surviving cells from `_final_arena.tsv`, apply a 20% random survival bottleneck onto the habitat's open pores, and re-run through Passage 10 (4 lineages per habitat). Compare strain survival trajectories, biodiversity preservation, and extinction lag between open and porous evolutionary lineages.

### Task 062: Invasion-from-Rare (Adaptive Dynamics) Assay
- **Slug:** `invasion_from_rare_reciprocal_invasibility`

> Perform a classical adaptive dynamics reciprocal invasibility experiment (`R=25`, `T=1200`, 12 seeds per direction) in Battle Royale (`Prey_Capsule=true`, `Prey_Toxin_Start_Probability_Percent=0.05` vs `0%`): (1) introduce 5 rare Attackers into an established resident population of 500 Prey + 50 Defenders, and (2) introduce 5 rare Prey into 500 Attackers + 50 Defenders. Determine invasion growth rates, establishment probabilities (`>50` cells by `t=1200`), and whether mutual invasibility predicts stable 3-species coexistence.

### Task 063: Capsule Armor Speed vs. Growth-Rate Evolutionary Tradeoff
- **Slug:** `capsule_armor_speed_vs_growth_tradeoff`

> Model a metabolic cost curve linking capsule synthesis speed (`Prey_Capsule_Cooldown_Min=Max` in `{2, 5, 10, 20, 40}` min) to slower Prey division (`Prey_Replication_Mean_min` = `18 + round(160 / capsule_cooldown)`, kept >=15 with `Range=3`). Test all 5 phenotypes under low predation (`Attacker 10%`, `Fire_CD 8-12`) vs intense predation (`Fire_CD 1-3`, `Contact=100%`, `R=25`, `T=1000`, 10 seeds each). Does intermediate armor maximize Prey fitness at low predation while fast constitutive armor dominates under severe T6SS pressure?

### Task 064: Spatial Allee Effect & Minimum Viable Inoculum Size
- **Slug:** `spatial_allee_effect_minimum_viable_inoculum`

> Construct custom `-arena` layouts (`R=25`, `T=800`) containing a single central circular Attacker focus of exact hex radius `r_0` in `{0 (1 cell), 1 (7 cells), 2 (19 cells), 3 (37 cells), 4 (61 cells)}` embedded directly in a dense Prey lawn (80% fill outside the cluster). Compare QS-gated Attackers (`Prod=20, K=800, n=6`) vs constitutive Attackers (`K=-1`, 10 seeds each). Measure clearance probability vs inoculum radius to quantify the quorum-induced spatial Allee threshold.

### Task 065: Intermediate Disturbance Hypothesis via Periodic Bottlenecks
- **Slug:** `intermediate_disturbance_hypothesis_bottlenecks`

> Test the Intermediate Disturbance Hypothesis by running a fixed 2,400-minute total Battle Royale horizon (`R=25`, `T_total=2400`, 5 lineages per disturbance regime) interrupted at periodic dilution cycles of period `Delta_t` in `{100, 300, 600, 1200, 2400 (no disturbance)}`. At each cycle boundary, use `-export_final_arena`, randomly subsample 15% of live cells back into fresh spatial positions, and continue. Compute final Shannon diversity `H` across live strains and test whether intermediate disturbance frequency maximizes 3-species diversity.

## Category N: Chemical Physics, PDE Verification & Enzymatic Kinetics

### Task 066: Analytical PDE Verification: Radial Diffusion Variance
- **Slug:** `analytical_pde_radial_diffusion_variance`

> Verify BacFighT6's hexagonal diffusion solver quantitatively: place 1 non-dividing (`Replication=-1`) Prey cell at `(0, 0)` producing AI (`Prey_QS_Production_Rate_per_min=100`, `Degradation=0%`) in an empty `R=30` arena for 200 minutes saving `.bft6` every 10 steps across `Prey_QS_Diffusion_Rate` in `{0.01, 0.04, 0.08, 0.16}`. Decode `preyAiGrid` from `.bft6`, compute Cartesian second moment `sigma^2(t)` at each frame, regress `d(sigma^2)/dt` against `D`, and also verify mass conservation before boundary reflection hits.

### Task 067: Steady-State Reaction-Diffusion Decay Length (sqrt(D/k))
- **Slug:** `steady_state_reaction_diffusion_decay_length`

> Place a small static non-dividing Prey island of radius 1 (`7` cells at center, `Prey_Replication_Mean_min=-1`, `Prey_Toxin_Trigger_Mode=standard`, `Start_Probability=100%`, `Release_On_Lysis=false`, `NL_Prod=50`) inside an `R=30` arena for 400 minutes (`Full_State_History_Enabled=true`, rate 400) across 4 combinations of `Prey_Toxin_NL_Diffusion_Rate` `{0.02, 0.12}` × `Degradation_Rate_Percent` `{1%, 10%}`. Decode final `preyToxinNLGrid`, fit exponential spatial decay length `lambda` vs distance `r`, check agreement with `sqrt(D/k)`, and note boundary effects of `minWrite=0.01` truncation.

### Task 068: Bacteriocin Absorption Quantization Cutoff (Math.floor Threshold)
- **Slug:** `bacteriocin_absorption_quantization_floor`

> Verify how integer truncation in environmental toxin uptake (`absorbed = Math.floor(localToxin * absorptionRate)`) governs effective killing radius: place a fixed line of toxin-secreting Prey (`Continuous`, `Prod=25`, `Diff=0.08`, `Deg=2%`) across `q=-10` facing non-replicating Attackers filling `q=-9..15` (`Attacker_Prey_Toxin_NL_Threshold=5`, `Resistance=0%`, `R=25`, `T=300`, 5 seeds each). Sweep `Attacker_Prey_Toxin_NL_Absorption_Rate_Percent` across `{5, 10, 20, 50, 100}%`, decode `.bft6` toxin profiles at the death frontier, and verify that cells stop absorbing toxin wherever concentration drops below `1 / absorptionRate`.

### Task 069: CPRG / LacZ Enzyme Assay Linearity & Saturation Calibration
- **Slug:** `cprg_lacz_linearity_and_saturation_calibration`

> In wet-lab T6SS assays, fast reporter kinetics saturate before differences between strains appear. Using `preset=sensitivity` (`R=25`, `T=600`, seed 101) comparing Lytic-only (`Prey_Sensitivity_vs_Att_L_Units_to_Lyse=3`) vs `2x` more resistant Lytic (`L=6`), sweep `CPRG_Initial_Substrate_Units` in `{1e5, 1e6, 1e7}` and `CPRG_LacZ_kcat_Units_per_min_per_LacZ` in `{0.01, 0.1, 1.0, 5.0}`. Recommend an operating `(S0, kcat)` regime that maintains linear readout (`<70%` substrate conversion) and maximizes fold-separation between `L=3` and `L=6`.

### Task 070: Neumann Wall Reflection & Corner AI Amplification Effect
- **Slug:** `neumann_wall_corner_ai_amplification`

> Build two `-arena` TSVs (`R=20`, `T=400`, 8 seeds each) containing the exact same 7-cell Prey microcolony (`Prey_QS_Production_Rate_per_min=30`, `Prey_Capsule_System_Enabled=true`, `K=1200`, `n=6`, `Prey_Replication=-1`): (a) floating in the open center `(0,0)` vs (b) tucked tightly into a 60-degree acute corner formed by two solid `barrier` walls. Decode `.bft6` `preyAiGrid` and `capsuleLayers` at `t=100, 200, 400` min to verify whether reflective zero-flux barrier walls amplify local AI accumulation and selectively trigger capsule synthesis in the corner.

## Category O: Inverse Modeling, Global Sensitivity & Multi-Objective Optimization

### Task 071: Inverse Parameter Estimation from Synthetic Wet-Lab Time Series
- **Slug:** `inverse_parameter_estimation_synthetic_timeseries`

> First generate a hidden 'wet-lab observation' dataset (`R=20`, `T=500`, 1:1 15% fill, Defender=0, seed 77, `-tsv_rate 20`) using these secret Attacker parameters: `Fire_Cooldown=2-2`, `Precision=65`, `NL=4`, `L=2`, saving only the observed `LiveAttackers`, `LivePrey`, `DeadLysingPrey`, and `CPRGConverted` trajectory. Then, treating those 4 parameters as unknown, write an automated optimization/grid-search script (using `--worker` pools) to minimize normalized trajectory RMSE and report how closely you recover the true `Precision`, `Cooldown`, and `NL:L` allocation.

### Task 072: Multi-Objective Pareto Frontier: Killing Speed vs. Firing Efficiency
- **Slug:** `multi_objective_pareto_speed_vs_firing_efficiency`

> Explore a 4-parameter Attacker design space (`Fire_Cooldown_Min=Max` in `{1, 3, 6, 10}`, `Precision` in `{25, 50, 100}`, `Contact_Sensing_Bias` in `{0, 50, 100}`, `Kin_Exclusion` in `{0, 100}`) across `R=20`, 20% fill, `1:1`, `T=600` (4 seeds per design via persistent `--worker` pool). Define two competing objectives: clearance speed (`1 / median_T90_Prey`) and metabolic efficiency (`CumulativePreyKilled / CumulativeFirings`). Extract and plot the non-dominated Pareto frontier.

### Task 073: Global Sensitivity Analysis (Latin Hypercube + PRCC) on Battle Royale
- **Slug:** `global_sensitivity_latin_hypercube_prcc`

> Run a Global Sensitivity Analysis over 8 Battle Royale parameters (`Attacker_Precision [25..100]`, `Attacker_Fire_CD [1..8]`, `Attacker_Move [0..80]`, `Prey_Rep_Mean [25..100]`, `Prey_Cap_MaxProt [0..100]`, `Prey_Toxin_StartProb [0..0.1]`, `Def_Sense [10..95]`, `Def_RandFire [0.1..10]`) at `R=35`, `T=1500` by drawing 120 Latin Hypercube samples (`--worker` pool). Compute Partial Rank Correlation Coefficients (PRCC) with bootstrap p-values ranking which parameters most strongly govern Prey dominance vs Attacker dominance vs 3-species survival.

### Task 074: Minimum-Cost Prey Defense Optimization
- **Slug:** `minimum_cost_prey_defense_contour`

> Suppose Prey pay metabolic cost for both capsule armor (`Prey_Capsule_Max_Protection_Percent` in `[0..100]`) and suicidal toxin (`Prey_Toxin_Start_Probability_Percent` in `[0, 0.005, 0.02, 0.05, 0.2, 1.0]`). Sweep all 6 x 6 = 36 combinations in a standardized battle (`R=25`, 15% fill, 1:1 Att:Prey, `Att_Precision=100`, `T=800`, 6 seeds each = 216 runs). Identify the minimum-defense-burden Pareto contour achieving `>= 80%` Prey win rate and test whether weak capsule + minimal toxin acts synergistically.

### Task 075: Shapley Value Mechanistic Ablation Decomposition (2^4 = 16 Arms)
- **Slug:** `shapley_value_mechanistic_ablation_battle_royale`

> Decompose Attacker evolutionary traits in `preset=battleroyale` (`R=35`, `T=1500`, `Prey_Toxin_Start_Probability_Percent=0.01`, 10 seeds per arm = 160 runs) across all `2^4 = 16` combinations toggling 4 Attacker traits ON vs OFF: (A) `Contact_Sensing_Bias` (`100%` vs `0%`), (B) `Kin_Exclusion` (`100%` vs `0%`), (C) `Prey_AI_Chemotaxis` (`Move=50%, AI=100%` vs `Move=0%`), and (D) `Lysis_Reward` (`Reward=3` vs `0` with `Rep_Mean=120`). Compute exact cooperative-game Shapley values quantifying each trait's marginal contribution to Attacker win rate and final population.

## Category P: Advanced CLI Pipelines, Decoupled Recording & Tooling Verification

### Task 076: Decoupled High-Resolution TSV (`-tsv_rate 1`) with Sparse .bft6 / Video
- **Slug:** `decoupled_tsv_rate_sparse_bft6_and_video`

> Verify BacFighT6's decoupled recording cadences by running `preset=battleroyale` (`R=30`, seed 42, `T=500`, `Simulation_History_Record_Rate=25`, `Full_State_History_Enabled=true`) twice: (1) default without `-tsv_rate`, and (2) with `-tsv_rate 1` + `-video true -images false -imagesize 600`. Verify that Run 1 produces 21 TSV rows whereas Run 2 logs all 501 1-minute rows (`_data_table.tsv`) while still capturing a compact 21-frame `.bft6` archive and 21-frame MP4 video (`ffprobe`-checked), with exact match at every step multiple of 25.

### Task 077: State-Preserving Chained Runs via `-export_final_arena`
- **Slug:** `state_preserving_chained_runs_export_final_arena`

> Run Stage 1 of a 2-phase experiment (`preset=sensitivity`, `R=20`, seed 42, `Prey_Sensitivity_vs_Att_NL_Units_to_Die=3`, `L=999`, `T=300`) with `-export_final_arena true`. Verify quantitatively that `_final_arena.tsv` excludes dead/lysing corpses and contains exact surviving coordinates matching step 300 of `_data_table.tsv`. Then feed that `_final_arena.tsv` into Stage 2 via `-arena` (setting `*_Initial_Count=0` and flipping Attackers to motile + Lytic for `T=400`) and prove clean spatial handoff at step 0.

### Task 078: Strict Validation (`-strict true`) & Misconfiguration Diagnostics Audit
- **Slug:** `strict_validation_and_misconfiguration_diagnostics`

> Audit BacFighT6's runtime validator (`headless.js` and `headless.js --worker`) across 10 adversarial configurations: (1-4) hard errors (`Diffusion_Rate=0.25`, `Arena_Radius=0`, `Duration=-5`, `preset=invalid`), (5-7) warning-by-default vs fatal under `-strict true` (misspelled key `Attacker_Initial_Counnt=50`, `Replication_Mean=10`, `NL+L=14`), (8) overcrowded `Attacker_Initial_Count=5000` at `R=5`, (9) `Prey_Toxin_Trigger_Mode=attacker` with `Initiation_Threshold=5 >= NL_Units_to_Die=3`, and (10) `Arena_State_Export_Enabled=true` in CLI. Document exact exit codes, Levenshtein typo hints, `--worker` error survival, and strict escalation.

### Task 079: Per-Seed Custom Geometry Parallel Sweep (`--arena soil_{seed}.tsv`)
- **Slug:** `per_seed_custom_geometry_parallel_sweep`

> Generate 16 independent random porous `-arena` TSV files (`soil_101.tsv`..`soil_116.tsv`, `R=25`, 35% barriers + 50 Att / 50 Prey on open pores, recording each realization's exact starting coordinates). Execute all 16 in parallel in a single `run_parallel.js` call using `--workers 4 --iterations 16 --startseed 101 --arena .../soil_{seed}.tsv --prefix pore_{seed} --winner false` (redirecting stdout/stderr to a log file). Verify cleanly formatted non-TTY logs (zero ANSI escape codes), verify each replicate used its own distinct geometry, and summarize via `universal_summary.py`.

### Task 080: Offline render.js Multi-Resolution & Codec Tradeoff Benchmark
- **Slug:** `offline_render_js_codec_and_resolution_benchmark`

> Record a single 300-step `preset=battleroyale` `.bft6` archive (`R=35`, seed 42, `Simulation_History_Record_Rate=3`, `CPRG=0`, 101 frames). Then benchmark `render.js` offline across `-prefix`, `-size` `{500, 1000, 1600}`, `-vpreset` `{ultrafast, fast, medium}`, `-crf` `{18, 23, 28}`, and `-vthreads` `2` (testing subsets systematically with `-video true`). Measure wall-clock render speed (frames/sec), MP4 file sizes, and `ffprobe` codec/bitrate metrics to recommend an optimal speed-vs-quality preset for lab publications.

## Category Q: Spatial Statistics, Graph Forensics & Trajectory Clustering

### Task 081: Spatial Segregation, Moran's I & Cluster Connected-Component Analysis
- **Slug:** `spatial_segregation_morans_i_and_clusters`

> Run a 1,000-minute Battle Royale simulation (`R=35`, seed 42, saving `.bft6` every 50 steps) plus a sessile vs motile Attacker comparison. Decode `.bft6` frames via `canvas_bridge.streamDecodeBft6` and write a hex-graph spatial statistics analyzer computing: (1) inter-species boundary contact edges vs intra-species assortativity (`Moran's I` / join-count segregation index), and (2) connected-component cluster count and giant-component fraction per strain over time.

### Task 082: Per-Cell Kill Inequality & 'Super-Killer' Gini Forensics
- **Slug:** `per_cell_kill_inequality_super_killer_gini`

> Using `preset=battleroyale` (`R=35`, `T=1000`, seed 42, `.bft6` saved every 100 steps), compare sessile Attackers (`Attacker_Movement_Probability_Percent=0`) vs chemotactic motile Attackers (`50%`). Decode `CELL_SCHEMA` fields (`id_num`, `kills`, `lyses`, `claimedReplicationRewards`) from live and lysed/survivor lineages in `.bft6`. Compute Lorenz curves, Gini inequality coefficients, and the top-10% super-killer share of cumulative T6SS kills across both motility regimes.

### Task 083: Front Roughness & Surface Roughening Exponent of Advancing T6SS Waves
- **Slug:** `front_roughness_and_surface_roughening_exponent`

> Create a wide planar invasion `-arena` (`R=35`, `T=600`, `.bft6` saved every 20 steps, 5 seeds each) with an initially flat vertical boundary at `q=-20` (Attackers on `q <= -20`, dense Prey lawn on `q > -20`). Compare: (a) Lytic vs (b) Non-Lytic vs (c) Encapsulated (`MaxProt=75%`) Prey. Extract the leading Attacker column front `q_front(r, t)` across rows `r` from `.bft6`, compute mean front velocity `v` and interface width `W(t) = std_r(q_front)`, and fit roughening growth over time.

### Task 084: Spatiotemporal Cross-Correlation of Toxin Plumes and Mortality Hotspots
- **Slug:** `spatiotemporal_toxin_plume_mortality_correlation`

> Run a `preset=preytoxin` simulation (`R=25`, seed 101, `T=600`, `Release_On_Lysis=true`, `StartProb=0.2`, `.bft6` every 10 steps). By tracking `cell.id_num` appearance/disappearance and grid values across consecutive `.bft6` frames, pinpoint exact `(q, r)` coordinates where Attackers die or lyse between `t` and `t+10`. Cross-correlate local `preyToxinNLGrid`/`preyToxinLGrid` intensity against subsequent Attacker mortality probability as a function of spatial distance `0..5` hexes and time lag `0..50` min.

### Task 085: Unsupervised Trajectory Archetype Discovery in Bimodal Ensembles
- **Slug:** `unsupervised_trajectory_archetype_discovery`

> Execute a 60-seed ensemble in a noise-sensitive regime (`preset=preytoxin`, `R=25`, `Prey_Toxin_Start_Probability_Percent=0.05`, `Release_On_Lysis=true`, `T=1500`, seeds `2001..2060`, `-tsv_rate 10`). Load all 60 `_data_table.tsv` trajectories into a feature matrix, apply PCA + k-means clustering (`k=2..4` evaluated by silhouette score) to discover distinct dynamical archetypes (e.g., early-nucleation rescue vs suicide stall vs Attacker sweep), and render MP4 movies for the medoid replicate of each archetype.

## Category R: Classic Microbial Ecology Theory & Literature Assays

### Task 086: Hamilton's Rule & Chao-Levin Spatial Kin Selection in Suicidal Bacteriocins
- **Slug:** `hamiltons_rule_chao_levin_bacteriocin_kin_selection`

> Test Chao & Levin's classic spatial bacteriocin kin-selection result in `preset=preytoxin` (`Release_On_Lysis=true`, `R=25`, `T=1200`, `StartProb=0.15`, 10 seeds each): compare equal initial numbers (`100 Att, 100 Prey`) seeded as: (a) randomly intermixed single cells (`r_relatedness` low), vs (b) segregated clonal microcolonies (`6-8` distinct Prey patches surrounded by Attackers, `r` high), both with and without motility (`50%` Prey/Attacker mixing). Does suicidal toxin production only yield a net Prey advantage when relatedness/clumping is preserved?

### Task 087: Intransitive Rock-Paper-Scissors Spatial Triad Verification
- **Slug:** `intransitive_rock_paper_scissors_triad_verification`

> Design and verify a true intransitive Rock-Paper-Scissors spatial loop among Attackers (A), Prey (P), and Defenders (D) (`R=30`, `T=1500`, 8 seeds each): calibrate parameters so in all three pairwise 2-strain controls (1) A eliminates P, (2) D eliminates or strongly suppresses A via Tit-for-Tat retaliation, and (3) P suppresses/kills D via diffusible bacteriocins (or outgrows D). Prove all three pairwise dominance inequalities first, then launch all three together and quantify cyclic chasing vs pairwise exclusion.

### Task 088: Chemotactic Decoy Trap: Walled-Off AI Lure Protecting Vulnerable Prey
- **Slug:** `chemotactic_decoy_trap_ai_lure`

> Design a spatial decoy experiment (`R=25`, `T=1200`, chemotactic Attackers `Move=60%, AI_Attraction=100%, Threshold=1`, non-motile Attack-sensitive Prey, 10 seeds each): place 40 vulnerable non-AI Prey (`Prey_QS_Prod=0`) on the right half of the arena, and test whether seeding a walled-off `barrier` 'lure' chamber containing high-AI cells (`Prey_QS_Prod=200`, emitting through a 1-hex pore facing left) on the opposite side diverts chemotactic Attackers into the trap and rescues the vulnerable colony vs a sealed/empty-lure control.

### Task 089: Inducible vs. Constitutive Defense: Lag-Time Vulnerability Map
- **Slug:** `inducible_vs_constitutive_capsule_lag_vulnerability`

> Compare constitutive Prey capsule synthesis (`Prey_Capsule_Derepression_Midpoint_K=-1`) vs QS-inducible capsules (`K=2000, n=4`, `Prey_QS_Prod=30`) in `preset=capsule` (`MaxProt=100%`, `Inherit=false`, `R=25`, `T=800`, 8 seeds each) across a 3 x 2 matrix of `Prey_Capsule_Cooldown` `{3, 10, 25}` min and initial density `{5%, 25%}`. Map the exact 'lag-time vulnerability' regime where QS-inducible Prey get wiped out before quorum derepression completes while constitutive Prey survive.

### Task 090: Friendly-Fire Cascade & Retaliation Storm Dynamics in Dense Defender Clusters
- **Slug:** `defender_friendly_fire_retaliation_storms`

> Test Defender-on-Defender reciprocal retaliation storms: create pure-Defender high-density clusters (`R=20`, 40% and 70% fill, Attacker=0, Prey=0, `T=1000`, 8 seeds each) and sweep `Defender_Random_Fire_Chance_Percent` in `{0.1, 1, 5, 20}` against `Defender_Retaliation_Sense_Chance_Percent` in `{0, 50, 95}` (with `Max_Shots=10`, `Def_NL_Units_to_Die=6`). Quantify total friendly-fire casualties, self-inflicted extinction risk, and burst-firing avalanches triggered purely by internal noise.

## Category S: Scientific Communication, Dashboards & Statistical Rigor

### Task 091: Self-Contained Zero-Dependency Interactive HTML Research Dashboard
- **Slug:** `self_contained_interactive_html_dashboard`

> Run a crisp 2 x 3 factorial experiment varying T6SS mode (Lytic vs Non-Lytic) x `Prey_Capsule_Max_Protection_Percent` `{0, 50, 100}%` (`R=25`, `T=800`, 6 seeds per cell = 36 runs). Compile a single self-contained, zero-CDN-dependency interactive HTML report (`deliverables/dashboard.html`) featuring KPI cards, an interactive sortable/filterable results table, inline SVG bar+CI plots, embedded WebApp URLs, and expandable exact CLI commands.

### Task 092: Synchronized Arena + Live Population Curve Presentation Video
- **Slug:** `synchronized_arena_plus_curve_presentation_video`

> Generate a lab-talk-ready dual-panel MP4 video (`1600x800` or `1280x640`, 30 fps) for `preset=battleroyale` (`R=40`, seed 42, `T=2400`, `-tsv_rate 1`, `Simulation_History_Record_Rate=8`, CPRG off): render the 301 arena PNGs via `headless.js`, render 301 synchronized live population trajectory plot PNGs with a moving time cursor from `_data_table.tsv`, and stitch both side-by-side using `ffmpeg` with crisp labels and timestamps.

### Task 093: Three-Way Configuration Round-Trip Integrity Audit (CLI -> _settings.tsv -> _webapp_link.txt -> CLI)
- **Slug:** `three_way_configuration_roundtrip_integrity`

> Verify end-to-end configuration serialization fidelity across three pathways using a rich test case (`preset=battleroyale`, `Prey_Capsule_Inheritance_On_Division=true`, custom `Prey_Toxin_Start_Probability_Percent=0.05`, non-default `Data_Table_Record_Rate`, `Prey_LacZ_Units_per_Lysis=0`, `cellsData=q0r0Aq1r0P`, `R=25`, seed 777, `T=300`): (1) Run A directly via CLI, (2) Run B using Run A's exported `-settings` TSV (+ `cellsData`), and (3) Run C using the query string parsed from Run A's `_webapp_link.txt`. Check SHA-256 identity across `_data_table.tsv` and report any field dropped or mutated on round-trip.

### Task 094: Bootstrap Statistical Power & Minimum Replicate Sample-Size Study
- **Slug:** `bootstrap_statistical_power_sample_size_study`

> How many replicate seeds do scientists actually need to detect moderate effects in stochastic Battle Royale? Run 80 replicate seeds each (`160` total via `run_parallel.js --winner false`, `R=35`, `T=1200`, `--startseed 1001`) comparing baseline Battle Royale vs `Prey_Capsule_Inheritance_On_Division=true` (`Prey_Toxin_Start_Probability_Percent=0.01`). Use 2,000 bootstrap resamples at `n in {5, 10, 20, 40, 80}` with Mann-Whitney U and Fisher's exact tests to plot statistical power vs `n` and determine minimum seeds for 80% and 95% power.

### Task 095: Rigorous Null-Result & Equivalence Testing Memo
- **Slug:** `rigorous_null_result_and_equivalence_memo`

> Test a biologically plausible null control hypothesis where an active parameter should produce zero effect: compare `Prey_Capsule_Inheritance_On_Division=false` vs `true` in `preset=capsule` when `Prey_Capsule_Max_Protection_Percent=0` (`R=25`, `T=600`, 25 paired seeds) — AND compare against an active positive control (`MaxProt=100%`). Verify exact or statistical equivalence using TOST / paired Wilcoxon tests, effect size (Cliff's delta), and explain why any tiny divergence (if any occurs in RNG draw consumption) does or does not alter fitness.

## Category T: Open-Ended Scientific Reasoning, Debugging & Stress Tests

### Task 096: Open-Ended Phenotype Diagnosis: High-Density Killer / Low-Density Loser
- **Slug:** `open_ended_phenotype_diagnosis_density_dependent_killer`

> My lab's engineered T6SS+ strain completely eradicates Prey when spotted at high density on agar (30% fill) within 400 minutes, yet gets outgrown and loses completely at low spotting density (2% fill) even when competing at the same 1:1 initial ratio. Using BacFighT6 (`R=25`, `T=1000`), hypothesize, parameterize, and statistically validate at least TWO distinct mechanistic parameter setups (e.g., Quorum Sensing gating vs Contact-Sensing/Precision vs Slow Attacker growth) that cleanly reproduce this phenotype across 10 seeds each.

### Task 097: Forensic Debugging of a Broken SOS Bacteriocin Experiment
- **Slug:** `forensic_debugging_broken_sos_bacteriocin`

> A student in my lab ran `node --max-old-space-size=8192 headless.js "preset=preytoxin&Prey_Toxin_Trigger_Mode=attacker&Prey_Toxin_Start_Probability_Percent=5&Simulation_History_Record_Rate=50&Simulation_Seed=42"` expecting Prey to detect Attacker hits and wipe out Attackers, yet got zero Attacker toxin deaths and missed early killing dynamics. Run this exact broken command, diagnose ALL distinct reasons it fails (biological threshold window + CLI warning + decoupled TSV logging), construct the fixed command, and prove full counter-attack rescue across 8 seeds.

### Task 098: Large-Arena Long-Horizon Memory-Bounded Stress Benchmark (R=50..80, T=8,000)
- **Slug:** `large_arena_long_horizon_memory_stress_benchmark`

> Stress-test BacFighT6's scaling limits for big tissue-scale arenas: benchmark `preset=battleroyale` (scaled density) at `Arena_Radius = 50, 65, 80` (`T=500`, `Full_State_History_Enabled=false`) plus an `R=65`, `T=8000` long-horizon run using `-tsv_rate 20`. Monitor wall-clock runtime, steps/sec, hex capacity (`3R(R+1)+1`), output TSV size, and peak process RSS (`/usr/bin/time -v`), and verify no OOM crash or numerical instability occurs.

### Task 099: Algorithmic `cellsData` Arena Synthesis & URL Length Probe
- **Slug:** `algorithmic_cellsdata_url_synthesis_and_limits`

> Without creating any `-arena` TSV file, write a generator script that compiles a structured multi-zone micro-biofilm geometry (specifically a `barrier` perimeter enclosing two chambers linked by an `E`-carved doorway, with Attackers on left and Prey on right inside `R=10`) directly into a compact `cellsData` query string (`q<q>r<r><A|P|D|B|E>`). Run the simulation (`T=400`, 10 seeds), verify via `-export_final_arena` or initial step counts that every single cell & `E` removal executed accurately, and confirm `cellsData` survives intact inside `_webapp_link.txt`.

### Task 100: Autonomous End-to-End Discovery: Slow Prey Beating Fast T6SS+ Attackers Without Toxins or Capsules
- **Slug:** `autonomous_discovery_slow_prey_beats_fast_t6ss_without_armor`

> Scientific discovery challenge: Can slow-dividing Prey (`Prey_Replication_Mean_min=45`, `Range=5`) consistently defeat faster-dividing T6SS+ Attackers (`Attacker_Replication_Mean_min=25`, `Range=5`, full contact killing `NL=3, L=3, Precision=100%`) WITHOUT using Prey capsules (`Prey_Capsule_System_Enabled=false`) and WITHOUT Prey bacteriocins (`Prey_Toxin_Start_Probability_Percent=0`)? Autonomously explore custom `-arena` geometries and motility/defense/effect parameters (`R=25`, `T=1500`), run a pilot screen to discover a winning mechanism, confirm >=80% Prey victory across 15 replicate seeds with 95% CIs, and render a 1000x1000 MP4 movie + WebApp link demonstrating how it works.

## Category U: Advanced Bacteriocin Physics & Chemical Asymmetry

### Task 101: Continuous vs. Suicidal Bacteriocin Economics Across Production & Decay
- **Slug:** `continuous_vs_suicidal_bacteriocin_regime_map`

> Compare constitutive continuous secretion (`Prey_Toxin_Release_On_Lysis=false`, non-suicidal continuous release) directly against suicidal burst release (`Prey_Toxin_Release_On_Lysis=true`) across `Prey_Toxin_NL_Production_Rate_per_min` / `Prey_Toxin_L_Production_Rate_per_min` in `{2, 10, 30}` and `Prey_Toxin_Start_Probability_Percent` `{0.05, 0.5, 5, 100}` (`R=25`, `T=1500`, 10 seeds/arm). Measure steady-state extracellular toxin inventories, producer cell mortality cost, and minimum secretion rate needed to halt Attacker invasion without sacrificing Prey.

### Task 102: QS-Gated Bacteriocin Threshold (`K`) & Hill Cooperativity (`n`) Switch Design
- **Slug:** `bacteriocin_qs_threshold_and_cooperativity_landscape`

> Map the two-dimensional quorum-switch landscape governing `Prey_Toxin_Trigger_Mode='qs'`: fix `Prey_QS_Production_Rate_per_min=30`, `Prey_Toxin_Release_On_Lysis=true`, `Prey_Toxin_Start_Probability_Percent=0.2` (`R=25`, `T=1500`, 8 seeds/cell), and sweep `Prey_Toxin_QS_Derepression_Midpoint_K` across `{0, 200, 1000, 3000, 8000}` against `Prey_Toxin_QS_Cooperativity_n` in `{1, 2, 4, 8}`. Identify the exact quorum window that suppresses premature suicide during colony establishment while triggering synchronized high-density defense upon Attacker arrival.

### Task 103: Differential-Diffusion NL vs. L Bacteriocin Wave Trains (Delta_NL/L = 14)
- **Slug:** `differential_nl_vs_l_diffusion_wave_trains`

> Test Turing-like activator-inhibitor pattern formation driven by asymmetric bacteriocin diffusivities: holding total toxin capacity constant (`Prey_Toxin_NL_Production_Rate_per_min=15`, `Prey_Toxin_L_Production_Rate_per_min=15`, `Release_On_Lysis=false`), compare symmetric slow `(Prey_Toxin_NL_Diffusion_Rate=0.01, Prey_Toxin_L_Diffusion_Rate=0.01)`, symmetric fast `(0.14, 0.14)`, fast-NL/slow-L `(0.14, 0.01)` (Delta=14), and slow-NL/fast-L `(0.01, 0.14)` (`R=35`, `T=1800`, 12 seeds). Quantify traveling corpse-barricade wave trains, oscillatory band spacing, and spatial Shannon entropy.

### Task 104: Extracellular Bacteriocin Decay Rate (`Degradation_Rate`) & Plume Persistence
- **Slug:** `bacteriocin_degradation_and_pulse_half_life`

> Systematic physical sweep of `Prey_Toxin_NL_Degradation_Rate_Percent_per_min` and `Prey_Toxin_L_Degradation_Rate_Percent_per_min` across `{0.2, 1, 2, 10, 30}` %/min (`R=30`, `T=1500`, both suicidal and continuous modes, 8 seeds/cell). Quantify extracellular chemical half-life, steady-state plume halo radius, post-clearing sterile zone longevity (after all producers die), and whether slow degradation (`0.2%`) creates multi-hundred-minute legacy toxicity blocking re-colonization.

### Task 105: Dual Non-Lytic + Lytic Bacteriocin Warhead Allocation & Bystander Clearance
- **Slug:** `nl_plus_l_bacteriocin_dual_warhead_synergy`

> With total Prey bacteriocin production fixed at `NL + L = 30` units/min (`Prey_Toxin_NL_Production_Rate_per_min`, `Prey_Toxin_L_Production_Rate_per_min` varied from `(30,0)` through `(15,15)` to `(0,30)` in `R=30`, `T=1500`, `Release_On_Lysis=true`, 10 seeds each), test whether co-producing NL growth-arrestors alongside L lysins produces super-additive Attacker clearance compared to pure NL (slow corpse shielding) or pure L (self-clearing open space).

## Category V: Defender Biophysics, Lysis Kinetics & Mobile Patrols

### Task 106: Defender T6SS Effector Allocation: Lytic Cleanup vs. Non-Lytic Plugging
- **Slug:** `defender_t6ss_cargo_and_lytic_vs_nonlytic_allocation`

> Sweep Defender's own T6SS payload allocation (`Defender_T6SS_NL_Units_per_Hit`, `Defender_T6SS_L_Units_per_Hit` across `(0,4)`, `(2,2)`, `(4,0)` and `(0,8)`, `(4,4)`, `(8,0)`) and delivery chances (`Defender_T6SS_NL_Delivery_Chance_Percent`, `Defender_T6SS_L_Delivery_Chance_Percent` in `{50, 100}%`) in both `titfortat` (`R=20`, `T=1000`) and Battle Royale slit gauntlets (`R=25`, `T=1500`, 10 seeds each). Test whether NL-armed Defenders build protective Attacker corpse shields around themselves while L-armed Defenders clear firing sightlines.

### Task 107: Defender Lysis Delay Kinetics & Dying-Sentinel Counter-Attack Window
- **Slug:** `defender_lysis_delay_dying_sentinel_counterattack`

> Examine how long a lethally hit Defender continues firing retaliatory bursts before bursting (`Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min` in `{5, 20, 40, 120}` crossed with `Defender_Sensitivity_vs_Att_L_Units_to_Lyse` `{3, 10, 20}` and `Defender_Sensitivity_vs_Att_NL_Units_to_Die` `{3, 10, 20}` in `titfortat`, `R=25`, `T=1000`, 10 seeds/arm). Measure total retaliatory kills fired *while already fatally wounded* (`isLysing=true` window) and whether slow Defender lysis stabilizes 3-species equilibrium.

### Task 108: Attacker Sensitivity to Retaliation (`Attacker_Sensitivity_*` × `Base_Lysis_Delay`)
- **Slug:** `attacker_sensitivity_and_lysis_delay_counterkilling`

> Invert the combat asymmetry in `titfortat` (`R=25`, `T=1200`, 10 seeds/arm): sweep `Attacker_Sensitivity_NL_Units_to_Die` `{2, 5, 10}`, `Attacker_Sensitivity_L_Units_to_Lyse` `{2, 5, 10}`, and `Attacker_Sensitivity_Base_Lysis_Delay_min` `{5, 20, 60}` against Defender Tit-for-Tat bursts (`Sense=80%, MaxShots=5`). Quantify the exact Attacker fragility boundary where Defenders shift from losing buffer to dominant apex controller.

### Task 109: Mobile Patrolling Defenders: Patrol Speed × Persistence in Sentinel Defense
- **Slug:** `mobile_patrolling_defenders_cooldown_and_directionality`

> Starting from `battleroyale` (`R=35`, `T=2000`, 10 seeds/condition), contrast stationary Defenders (`Defender_Movement_Probability_Percent=0`) against slow (`20%`), medium (`50%`), and hyper-motile (`90%`) patrolling Defenders across `Defender_Movement_Cooldown_Min_min` / `Defender_Movement_Cooldown_Max_min` (`2..4` vs `8..12`) and `Defender_Movement_Directionality_Percent` `{0, 50, 100}`. Test whether ballistic patrols actively intercept foraging Attackers better than diffusive meandering.

### Task 110: Defender Immediate vs. Delayed Lysis Rewards & Random-Fire Timing Jitter
- **Slug:** `defender_replication_reward_kinetics_and_random_fire_jitter`

> Compare Defender lysis-driven division timing in 3-species coexistence (`R=30`, `T=2500`, 10 seeds/arm): fix `Defender_Replication_Reward_Lyses_per_Reward=2` and vary `Defender_Replication_Reward_Mean_min` `{-1 (immediate), 15, 30, 60}` and `Defender_Replication_Reward_Range_min` `{0, 10}` crossed with `Defender_Random_Fire_Cooldown_Min_min` / `Defender_Random_Fire_Cooldown_Max_min` (`1..1`, `5..15`, `25..35` at `5%` fire chance). Measure boom-bust overshoot instability induced by immediate (`Mean=-1`) Defender predation rewards.

## Category W: Bystander Chemical Scavenging & Multi-Strain Toxin Sinks

### Task 111: Resistant Defender Toxin-Sponge Shielding Attackers in Graded Porous Foam
- **Slug:** `bystander_defender_toxin_sponge_shielding_attackers`

> Investigate bystander chemical scavenging: seed toxin-resistant Defenders (`Defender_Resistance_vs_Prey_Toxin_NL_Percent=95`, `Defender_Resistance_vs_Prey_Toxin_L_Percent=95`) between bacteriocin-secreting Prey and vulnerable Attackers inside graded Voronoi porous arenas (`R=30`, `T=2500`, 8 seeds/arm), sweeping `Defender_Prey_Toxin_NL_Absorption_Rate_Percent` and `Defender_Prey_Toxin_L_Absorption_Rate_Percent` across `{0, 25, 60, 95}%`. Prove quantitatively how strongly toxin-absorbing Defenders deplete local plumes and rescue downstream Attackers.

### Task 112: Competing Toxin Sinks: Attacker vs. Defender Uptake & Resistance Asymmetry
- **Slug:** `attacker_vs_defender_asymmetric_toxin_absorption_race`

> Map the competitive chemical absorption interaction when both Attackers and Defenders co-occupy a Prey bacteriocin gradient (`R=25`, `T=1500`, 10 seeds/cell): vary `Attacker_Prey_Toxin_NL_Absorption_Rate_Percent` & `Attacker_Prey_Toxin_L_Absorption_Rate_Percent` (`{10, 40, 80}%`) and `Attacker_Resistance_vs_Prey_Toxin_NL_Percent` & `Attacker_Resistance_vs_Prey_Toxin_L_Percent` (`{0, 50, 90}%`) against Defender uptake (`0%` vs `80%`). Quantify per-cell internal dose vs grid depletion.

### Task 113: Non-Lytic Growth-Arrest vs. Lytic Bursting Toxin Thresholds on Attackers
- **Slug:** `attacker_nl_vs_l_toxin_threshold_accumulation_curves`

> Contrast `Attacker_Prey_Toxin_NL_Threshold` (`{1, 5, 20}`) against `Attacker_Prey_Toxin_L_Threshold` (`{1, 5, 20}`) under balanced NL+L continuous Prey toxin secretion (`R=25`, `T=1200`, 10 seeds/pair, `Release_On_Lysis=false`). Measure how low-NL-threshold dead Attacker 'scabs' form self-limiting diffusive shields vs how low-L-threshold clearing exposes deeper Prey colonies.

### Task 114: Sentinel Overload: Defender Toxin Threshold Cliff in High-Output Prey Colonies
- **Slug:** `defender_toxin_threshold_and_chemical_overload_collapse`

> Hold Prey bacteriocin secretion high (`25 U/min` NL+L) and Defender uptake high (`50%` absorption) while sweeping `Defender_Prey_Toxin_NL_Threshold` and `Defender_Prey_Toxin_L_Threshold` across `{2, 10, 25, 100}` (`R=25`, `T=1500`, 10 seeds each). Locate the catastrophic chemical-overload cliff where toxin-absorbing sentinels suddenly die off en masse and leave Attackers or Prey unbuffered.

### Task 115: Engineering a Multi-Layer Living Chemical Filtration Curtain in a Channel
- **Slug:** `layered_defender_chemical_filtration_curtain`

> Build an `-arena` waveguide channel (`R=30`, width 6 hexes, `T=1200`, 8 seeds/design) separating continuous-secreting Prey (`q < -15`) from sensitive Attackers (`q > +15`). Place a 1-, 3-, or 5-cell-deep wall of toxin-resistant, non-replicating, high-absorption Defenders across the midplane (`q=0..4`, `Defender_Prey_Toxin_NL_Absorption_Rate_Percent=80`, `Defender_Prey_Toxin_L_Absorption_Rate_Percent=80`, `Defender_Resistance_vs_Prey_Toxin_NL_Percent=100`, `Defender_Resistance_vs_Prey_Toxin_L_Percent=100`) and measure downstream toxin concentration breakthrough vs analytical reaction-diffusion attenuation.

## Category X: Lattice Isotropy, Dimensionless Collapse & Ultra-Long Horizon Physics

### Task 116: Hex-Lattice Rotation (0/30/60 deg) & Wall Roughness Test of Slit Breakthrough
- **Slug:** `lattice_orientation_and_rough_wall_isotropy_test`

> Critically test whether the `w=2 -> w=3` ballistic leak cliff is a `0 deg` flat-row hex-grid artifact: construct Defender-guarded slit channels rotated to `0 deg`, `30 deg`, and `60 deg` lattice orientations PLUS stochastically roughened channels (`±1` hex wall asperities) across effective widths `w_eff in [1..5]` (`R=30`, `T=3000`, 12 seeds/arm). Determine whether diagonal stepping and rough wall asperities smear the `w=2 -> 3` step cliff into a smooth sigmoid.

### Task 117: Dimensionless Cellular Damköhler Number (Da_kill & Da_QS) Master-Curve Collapse
- **Slug:** `dimensionless_damkohler_collapse_across_arenas`

> Unify channel length $L$ (`4, 8, 12, 16`), Attacker motility cooldown (`2..8`), and Defender random-fire cadence (`1..12` min) across 24 varied corridor parameter combinations (`R=30`, `T=2500`, 8 seeds each). Test whether Prey survival % and Attacker breach time collapse onto the single dimensionless Damköhler ratio $Da_{\text{kill}} = (L / v_{\text{Att}}) / (\tau_{\text{fire,Def}} \cdot n_{\text{hits}})$ across orders of magnitude in dimensional parameters.

### Task 118: Biomimetic Murray Branching Network: Twig (w=2) vs. Trunk (w=4) Survival Inversion
- **Slug:** `murray_branching_vascular_tree_twig_vs_trunk_filtering`

> Generate a hierarchical 3-level bifurcating `-arena` channel tree (`R=40`, seeded with Prey in blind terminal twigs and chemotactic Attackers at the trunk inlet, lined with alcove Defenders along branches, `T=3000`, 12 seeds/arm): compare wide `Trunk w=4 -> Branch w=3 -> Twig w=2` vs uniform `w=2` and uniform `w=4` control trees under Lytic vs Non-Lytic Attackers. Test how wide trunks collapse quickly while `w=2` terminal twigs rescue spatial diversity.

### Task 119: Crypt-Slit Geyser Oscillator at T = 20,000 Minutes: Kaplan-Meier Survival Audit
- **Slug:** `crypt_slit_geyser_20000min_kaplan_meier_audit`

> Evaluate sustained 3-species dynamics in a blind-ended Crypt-Slit Geyser geometry: Construct blind-ended crypt pockets coupled to narrow `w in {1, 2, 3, 4}` mouths (`R=25`, 5 Voronoi-perturbed crypt variants x 8 seeds = 40 runs/width + No-Slit control) and simulate out to **`T=20,000` minutes** (`-winner false`, `-tsv_rate 10`). Compute Kaplan-Meier 3-species survival half-lives $T_{1/2}$, log-rank p-values, and asymptotic cycle counts.

### Task 120: Outer Reflective Disk Edge vs. Interior Barrier Equivalence & Boundary Curvature
- **Slug:** `outer_neumann_disk_boundary_vs_interior_barrier_equivalence`

> Compare a small unobstructed arena of `Arena_Radius=8` against an identical radius-8 open circle carved out by `barrier` hexes inside `Arena_Radius=25` (`T=1200`, Seed=42 and 10 seeds, identical initial cell coordinates & identical RNG sequence before firing). Verify whether zero-flux reflective outer boundaries (`Arena_Radius`) and interior `barrier` hexes produce mathematically identical AI diffusion and combat trajectories.

## Category Y: Ecological Traps, Paradoxes & Equilibrium Sign Reversals

### Task 121: Chemotactic Mirage: Dead-End High-AI Bait Depleting Attackers
- **Slug:** `chemotactic_mirage_open_corridor_killbox`

> Build an `R=30` dual-branch Y-junction `-arena`: the open straight arm leads to a dense Defender kill-box surrounding a high-`Prey_QS` Prey bait chamber (100% open path), while a tiny vulnerable Prey refuge hides behind an adjacent `barrier` nook (`T=2500`, 12 seeds/arm). Sweep `Attacker_Movement_Prey_AI_Attraction_Percent` `{0, 50, 100}%` and demonstrate how strong AI chemotaxis creates an ecological trap yielding >10x Attacker collapse vs blind random-walk foragers.

### Task 122: Spatial Braess Paradox in Microbial Corridors (Opening a Shortcut Reduces Invasion/Survival)
- **Slug:** `braess_paradox_shortcut_hurts_invader_or_prey`

> Construct an asymmetric two-pathway barrier maze (`R=30`, `T=2500`, 15 seeds per arm): compare the Base Geometry (only one long winding Defender-guarded corridor connecting Prey sanctuary to Attacker chamber) against the Shortcut Geometry (adding a direct Defender-flanked central bridge that alters Attacker chemotaxis & Defender recruitment). Verify whether opening the new physical connection counter-intuitively lowers invasion/survival metrics (spatial Braess paradox).

### Task 123: Acoustic Space-Coiler Péclet Timing Gate: Capsule Maturation Flip
- **Slug:** `coiled_path_peclet_capsule_maturation_flip`

> Construct an `R=30` snake-like coiled labyrinth corridor vs a short straight path of matching exit width linking chemotactic Attackers to QS-inducible encapsulated Prey (`Prey_Capsule_System_Enabled=true`, `Prey_Capsule_Max_Protection_Percent=92`, `Prey_Capsule_Derepression_Midpoint_K=2800`, `Prey_QS_Production_Rate_per_min=30`, `T=2500`, 15 seeds/arm). Demonstrate how extending transit path length flips the outcome from 100% Attacker victory (arriving before capsule maturation) to 100% Prey survival (crossing quorum ignition en route).

### Task 124: Chiral Pinwheel vs. Achiral Star Labyrinth: 600m vs. 3,600m Equilibrium Reversal
- **Slug:** `chiral_pinwheel_vs_achiral_star_horizon_reversal`

> Generate symmetric Achiral Star vs clockwise/counter-clockwise Chiral Pinwheel barrier arenas (`R=30`, 15 seeds/geometry) with central Prey inoculation and peripheral Attackers. Track trajectories at both `t=600` min and `t=3,600` min (`-tsv_rate 5`): quantify early transient pinwheel deflection vs long-horizon equilibrium outcome, testing explicitly whether early advantage disappears or reverses sign by `t=3,600`.

### Task 125: Sinai Billiard Shadow & Zener Pinning: Transient Illusion Falsification
- **Slug:** `sinai_billiard_and_zener_pinning_transient_falsification`

> Construct two barrier-scattering geometries: (A) a Sinai Billiard circular central barrier scattering an advancing Attacker wave around downstream Prey (`R=30`), and (B) a sparse Zener-pinning grid of 1-hex barriers intersecting a planar T6SS front (`R=30`). Run 15 seeds each out to **`T=4,000` min** and show quantitatively how strong early statistical separation at `t=600–800` min (`p < 0.001` shadow rescue / front arrest) decays into late-time creep breakthrough (`p > 0.05` equilibrium convergence).

## Category Z: Ultrasensitive Quorum Switches & Counter-Diffusing Signal Plumes

### Task 126: Hill Switch `K = 0` Step-Function Discontinuity vs. `K < 0` and `K = 1`
- **Slug:** `hill_switch_k0_step_discontinuity_probe`

> BacFighT6's Hill equation has three distinct regimes: `K < 0` (always 1.0), `K === 0` (`AI > 0 ? 1.0 : 0.0` exact step function), and `K > 0` (`AI^n/(K^n+AI^n)`). Compare `Attacker_QS_Activation_Midpoint_K` in `{-1, 0, 0.001, 10, 500}` alongside `Prey_Capsule_Derepression_Midpoint_K` in `{-1, 0, 10}` (`R=25`, `T=1000`, 10 seeds each, weak `Prey_QS_Production_Rate_per_min=1` / `Attacker_QS_Production_Rate_per_min=1`, high decay `20%`). Map where `minWrite` truncation (`4.9e-6`) flips `K=0` switches abruptly ON vs OFF.

### Task 127: Differential Screening-Length Ratio (lambda_AI / lambda_tox): Crypsis vs. Eavesdropping
- **Slug:** `differential_screening_length_crypsis_vs_eavesdropping`

> Define signal screening length $\lambda_{\text{AI}} = \sqrt{D_{\text{AI}}/\gamma_{\text{AI}}}$ vs toxin screening length $\lambda_{\text{tox}} = \sqrt{D_{\text{tox}}/\gamma_{\text{tox}}}$ using `Prey_QS_Diffusion_Rate`, `Prey_QS_Degradation_Rate_Percent_per_min`, `Attacker_QS_Diffusion_Rate`, `Attacker_QS_Degradation_Rate_Percent_per_min`, and Prey toxin diffusion/decay (`R=30`, `T=1500`, 8 seeds/cell). Sweep $\Gamma = \lambda_{\text{AI}}/\lambda_{\text{tox}}$ from `0.25` (cryptic Prey invisible until inside toxin lethal halo) to `4.0` (long-range AI advertising capsule & toxin position to chemotactic Attackers) to find the Prey crypsis-defense optimum.

### Task 128: Prey AI Decay Rate (`Prey_QS_Degradation_Rate`): Localizing Chemotactic Beacons
- **Slug:** `prey_qs_degradation_gradient_steepening_foraging`

> Holding `Prey_QS_Production_Rate_per_min=50` and `Prey_QS_Diffusion_Rate=0.10` fixed (`R=35`, sparse 5% fill, `T=1500`, 10 seeds/point), sweep `Prey_QS_Degradation_Rate_Percent_per_min` across `{0.1, 0.5, 2, 10, 25, 60}` %/min. Test the non-monotonic foraging tradeoff: too slow decay saturates the whole disk with flat AI gradients (`0.1%`), whereas too rapid decay (`60%`) shrinks detection range below Attacker step size.

### Task 129: Counter-Diffusing Attacker-AI vs. Prey-AI Boundary Race
- **Slug:** `counter_diffusing_attacker_ai_vs_prey_ai_quorum_race`

> Seed discrete spatial fronts of QS-regulated Attackers (`Attacker_QS_Production_Rate_per_min=20`, `Attacker_QS_Activation_Midpoint_K=400`, `n=4`) and QS-armored Prey (`Prey_QS_Production_Rate_per_min=30`, `Prey_Capsule_Derepression_Midpoint_K=600`, `n=4`) at opposite poles (`q=-20` vs `q=+20`, `R=25`, `T=1000`, 10 seeds/pair) while varying `(Att_D, Prey_D)` diffusion ratios (`0.01..0.16`). Quantify whether Attacker autoinducer ignition beats Prey capsule activation at the collision interface.

### Task 130: Non-Contact Capsule Priming Across Impermeable Barrier Dividers via Small Gaps
- **Slug:** `remote_synchronous_capsule_priming_across_barrier_gaps`

> Build an `R=25` two-compartment chamber divided by a `barrier` wall except for a 1-hex chemical diffusion window occupied by a single non-lytic dead cell (blocking cell passage while permitting PDE diffusion). Seed a high-density Prey donor colony on the left secreting `Prey_QS_Production_Rate_per_min=80` and sparse isolated target Prey + advancing Attackers on the right (`T=1000`, 10 seeds/arm). Prove that extracellular AI leakage remotely primes capsules across the physical wall to save the small subcolony.

## Category AA: Corpse-Wall Resilience, Biofilm Shuffling & Continuum Mechanics

### Task 131: Critical Biofilm-Shuffling Motility Threshold Breaking Non-Lytic Corpse Barriers
- **Slug:** `biofilm_shuffling_motility_breaking_corpse_walls`

> Re-run dense Non-Lytic vs Lytic warfare (`R=25`, `30%` fill, `1:1` and `3:1` Att:Prey, `T=3000`, 12 seeds/arm) while adding slow basal biofilm cell shuffling (`Attacker_Movement_Probability_Percent`, `Prey_Movement_Probability_Percent` swept across `{0, 2, 5, 10, 20}%` with `Directionality in {0, 100}%`). Determine the critical motility threshold $M_c$ where NL corpse walls open up and Lytic vs Non-Lytic $\Delta\log_{10}\text{CI}$ collapses toward convergence.

### Task 132: Slow-Lysis Delay Continuum (20m to 999m): From Explosive Clearance to Quasi-Permanent Wall
- **Slug:** `slow_lysis_delay_continuum_corpse_persistence`

> Holding single-hit lytic dose fixed at `Attacker_T6SS_L_Units_per_Hit=1` (`NL=0`), sweep `Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min` across `{10, 20, 60, 180, 360, 999}` minutes (`R=25`, `25%` fill, `T=2500`, 10 seeds/delay). Map the smooth phase transition from rapid open-space Lytic sweeping (`10–20m`) to transient corpse-shielding (`>= 180m`) matching permanent NL arrest.

### Task 133: Pre-Seeded Neutral Corpse Bed Insulation Separating Combatants
- **Slug:** `mixed_strain_dead_corpse_insulation_buffer`

> Using a 2-stage `-export_final_arena` workflow (`R=20`), first generate a static ring of growth-arrested Non-Lytic corpses (`Dead` gray cells via brief NL-only engagement) vs living cells vs barriers, or contrast pure Lytic (`L=4`) vs mixed `(NL=2, L=2)` vs pure Non-Lytic (`NL=4`) T6SS in tightly intermixed 3-species clusters (`T=1500`, 12 seeds/arm). Quantify how dead non-lytic bands between Attacker and Defender fronts suppress Tit-for-Tat retaliation frequency.

### Task 134: Multi-Hit Accumulation & Synchronized Lysis-Wave Domino Cascades in Packed Monolayers
- **Slug:** `sequential_lysis_wave_domino_cascade_kinetics`

> Create a tightly confluent `R=25` monolayer (`95%` fill of Prey with high `Prey_Sensitivity_vs_Att_L_Units_to_Lyse=6`, `Base_Lysis_Delay=30`, inoculated with 7 central Attackers `q^2+qr+r^2 <= 1`). Compare `Attacker_T6SS_L_Units_per_Hit` in `{1, 2, 3, 6}` at matched firing cooldowns (`T=800`, `.bft6` saved every 5 steps, 5 seeds each). Visualize concentric burst-clearance waves and quantify propagation speed jumps across multi-hit vs single-hit lysis.

### Task 135: Firing Cooldown Variance (`Min/Max`) × Precision Bursts Against Fast-Regenerating Targets
- **Slug:** `attacker_cooldown_jitter_times_precision_burst_killing`

> Hold mean Attacker firing interval fixed at `4.0` min while comparing tight deterministic firing (`Attacker_T6SS_Fire_Cooldown_Min_min=4`, `Attacker_T6SS_Fire_Cooldown_Max_min=4`) vs broad stochastic jitter (`Min=1, Max=7`), crossed with `Attacker_T6SS_Precision_Percent` `{25, 50, 100}%` against retaliating Defenders (`Sense=90%, MaxShots=6`, `R=25`, `T=1500`, 12 seeds/cell). Test whether lucky `CD=1` double-shots kill Defenders before retaliation completes.

## Category AB: Mechanistic Null & Out-of-Model Falsification Proofs

### Task 136: Microfluidic Tesla Check-Valve: Passive Detailed-Balance Null & Defender Symmetry Breaking
- **Slug:** `tesla_check_valve_detailed_balance_null_and_rescue`

> Construct an `R=35` symmetric two-chamber channel connected by a classic forward-easy / reverse-loop Tesla check valve (`barrier` geometry, `T=2000`, 15 seeds per direction, Forward vs Reverse Attacker invasion): first prove the passive detailed-balance **null result** (`p > 0.05` Forward vs Reverse arrival/Prey survival under pure movement + AI diffusion), then add `4` Defenders inside the side return-loop at `Attacker_Movement_Prey_AI_Attraction_Percent=10` and prove how active biological asymmetry breaks detailed balance to generate directional rectification.

### Task 137: Galajda Funnel Chevron Ratchet: Proving Zero Velocity Persistence in StepMovement
- **Slug:** `galajda_chevron_ratchet_null_zero_persistence`

> Build an asymmetric `V`-shaped Galajda micro-funnel ratchet array dividing a `R=30` disk filled with purely motile non-combative Prey/Attackers (`Probability=100%`, `Directionality=100%`, zero killing, `T=1500`, 15 seeds). Quantify final left- vs right-chamber density asymmetry (targeting null `50:50` equilibrium), mathematically verifying that memoryless 1-step `Directionality` without momentum persistence strictly obeys detailed balance (unlike rod/ballistic run-and-tumble swimmers).

### Task 138: Abrams Hydra Effect Audit: Why Increasing Attacker T6SS/Prey Mortality Without Basal Death Cannot Raise Density
- **Slug:** `abrams_hydra_effect_falsification_zero_basal_death`

> Design a systematic test of the ecological 'Hydra effect' (where added predator mortality raises equilibrial predator abundance) across basal replication & Defender mortality gradients in `R=25`, `T=3000`, 15 seeds/arm. Explain and empirically verify why BacFighT6's zero intrinsic basal death ($d_A = d_P = d_D = 0$) and spatial crowding yield strict negative-monotonic density responses rather than single-species Abrams Hydra overshoots.

### Task 139: Murray Tree Diffusive vs. Poiseuille w^4 Scaling Null (Fickian Zero-Advection Proof)
- **Slug:** `hagen_poiseuille_w4_null_murray_diffusion`

> Measure flux of a neutral chemical tracer (`Prey_QS`) and motile cell front arrival across `barrier` channels of widths `w in {1, 2, 3, 4, 6}` at identical length `L=20` (`R=30`, `T=800`, 8 seeds/width). Fit arrival flux vs width $w$: prove it scales linearly (~$w^1$) for Fickian diffusion & diffusive crowding rather than Hagen-Poiseuille bulk flow ($w^4$), establishing clean quantitative model boundaries.

### Task 140: Dragon-King Outlier Test vs. Spinodal Two-Attractor Bimodality (80-Seed Noise Ensemble)
- **Slug:** `pareto_dragon_king_falsification_vs_spinodal_bimodality`

> Execute an 80-seed high-noise ensemble in the critical transition zone of `preset=preytoxin` / `battleroyale` (`R=25`, `Prey_Toxin_Start_Probability_Percent=0.04`, `T=2500`, `--winner false`, `-tsv_rate 5`). Fit final Prey abundance and winner-times with Ashman's $D$ bimodality index, Dip test / kernel density, and Weibull/Pareto upper-tail outlier tests to distinguish true spinodal two-attractor bistability and rare `~1-in-80` stochastic rogue extinctions from continuous Pareto Dragon-King power tails.

## Category AC: Deep Eco-Evolutionary Selection, Cheaters & Genetic Drift

### Task 141: 10-Passage Selection Evolving Chemotactic Blindness (`AI_Attraction -> 0%`) in Mirage Traps
- **Slug:** `evolution_of_chemotactic_blindness_in_mirage_traps`

> Using the Chemotactic Mirage trap geometry (`R=25`, `T=1500`/passage) and a 10-passage automated `-export_final_arena` evolutionary loop (12 independent lineages), initialize Attackers with `Attacker_Movement_Prey_AI_Attraction_Percent=100` and compete rare `AI=50%` and `AI=0%` (blind) mutants via seeded invasion fractions across passages. Track `AI_Attraction` evolution in Mirage traps vs Open arenas and prove architectural traps select for chemotactic blindness.

### Task 142: 10-Passage Selection for Lytic Disarmament (L -> NL) in Bottlenecked Porous Soil
- **Slug:** `evolutionary_lytic_disarmament_in_narrow_pores`

> Test evolutionary disarmament across `10` serial passages (`R=25`, `T=1200`/passage, 10 lineages each) comparing porous bottlenecked soil (`w=1..2` throats) vs Open well-mixed agar: compete high-lytic Attackers (`L=6, NL=0`) vs reduced-lytic / NL mutants (`L=2, NL=4` and `L=0, NL=6`) under `Replication_Reward` costs. Quantify whether narrow-pore corpse sealing and mirage traps select for less destructive effectors.

### Task 143: 15-Passage Red Queen Co-Evolution: Attacker Targeting vs. Prey Capsule & Toxin
- **Slug:** `coevolutionary_red_queen_15_passage_arms_race`

> Build a 15-passage coupled co-evolution pipeline (`R=25`, `T=1000`/passage, 8 replicate lineages) updating both Attacker traits (`Precision`, `Kin_Exclusion`, `Contact_Sensing_Bias`) and Prey traits (`Prey_Capsule_Max_Protection_Percent` with replication tradeoff `Prey_Replication_Mean_min`, and `Prey_Toxin_Start_Probability_Percent`) in response to prior-passage fitness and survivor bottlenecks via `-export_final_arena`. Classify equilibrium outcomes as escalating arms race, cyclic Red Queen chase, or evolutionary truce.

### Task 144: Spatial Drift & Effective Population Size (`N_e`) Compression in Disordered Biofilms
- **Slug:** `genetic_drift_and_effective_population_size_bottlenecks`

> Run 20 replicates out to `T=6,000` min (`-tsv_rate 2`, `R=10` open vs `R=10` with 51 disordered barriers) in oscillatory 3-species Battle Royale. Compute harmonic-mean effective population sizes $N_e$, minimum bottleneck counts $N_{\min}$ for Attacker, Prey, and Defender separately, inter-peak period variance, and extinction probability vs analytical Wright-Fisher drift expectations.

### Task 145: Cheater Defender Invasion (`Retaliation_Sense=0%`) Inside Tit-for-Tat Pores
- **Slug:** `non_retaliating_cheater_defender_invasion_in_slits`

> In `titfortat` / slit-guardian ecologies (`R=25`, `T=2000`, 12 seeds/arm), contrast cooperative retaliating Defenders (`Sense=90%, MaxShots=6`, slower `Defender_Replication_Mean_min=45` signaling metabolic firing cost) against lazy non-retaliating 'cheater' Defenders (`Sense=0%, MaxShots=0`, faster `Defender_Replication_Mean_min=25`) in mixed inoculations (`90:10`, `50:50`, `10:90`) inside open vs partitioned arenas. Determine when spatial clustering shields cooperators from cheater collapse.

## Category AD: Single-Cell .bft6 MessagePack v3 Graph & Lineage Forensics

### Task 146: Single-Cell Directed T6SS Combat Graph Reconstruction from `activeFiringsThisStep`
- **Slug:** `bft6_directed_t6ss_combat_network_reconstruction`

> Run `preset=battleroyale` (`R=30`, seed 42, `T=500`, `Simulation_History_Record_Rate=1` saving all 501 full frames into `.bft6`). Decode every frame's `activeFiringsThisStep` and 32-element `cells` arrays (`id_num`, `q`, `r`, `type`) to construct the exact time-resolved directed combat interaction graph: compute in-degree/out-degree distributions, kin-fire fractions, cross-species attack motifs, and reciprocity rates.

### Task 147: Tracing `sensedAttackFromKey` -> `retaliationsRem` Tit-for-Tat Chains at Single-Cell Resolution
- **Slug:** `bft6_retaliation_cascade_single_cell_forensics`

> Run `preset=titfortat` (`R=25`, seed 77, `T=400`, `Simulation_History_Record_Rate=1`). Decode `sensedAttackFromKey`, `isRetaliating`, `retaliationTargetKey`, `retaliationsRem`, and `maxRetalBurst` across consecutive `.bft6` frames to isolate real single-cell Tit-for-Tat retaliation chains, measuring exact sensing latency, retargeting persistence when the attacker moves or dies, and missed vs lethal retaliatory bursts.

### Task 148: Spatiotemporal Mapping of Individual Cell `capsuleLayers` (0 -> 5) Under Division & Grazing
- **Slug:** `bft6_capsule_layer_maturation_wavefront_imaging`

> In `preset=qs` (`R=25`, seed 42, `T=600`, `Simulation_History_Record_Rate=5`) comparing `Prey_Capsule_Inheritance_On_Division=false` vs `true`, decode `capsuleLayers`, `capsuleCD`, and `isFormingCapsule` across all Prey in `.bft6`. Plot radial capsule maturity gradients from protected colony cores to newly divided, unarmored invasive margins and correlate `capsuleLayers` at moment of hit with survival probability.

### Task 149: Lineage Fitness Skew & Spatial Hotspots of `claimedRepRewards` in Predatory Attackers
- **Slug:** `bft6_claimed_replication_rewards_and_super_predator_lineages`

> Run `preset=predation` and `battleroyale` (`R=35`, seed 42, `T=1000`, `Simulation_History_Record_Rate=10`). Using `.bft6` cell fields (`id_num`, `kills`, `lyses`, `claimedRepRewards`, `q`, `r`), build the lifetime joint distribution of `(kills, lyses, claimedRepRewards)`, map where reward surges cluster along expanding fronts, and test how strongly top 5% 'apex killer' cells drive population expansion.

### Task 150: Per-Cell Survival Analysis: Hazard Rate by Distance from Colony Interface (`id_num` Tracking)
- **Slug:** `bft6_cell_id_kaplan_meier_hazard_vs_front_distance`

> Track every individual `cell.id_num` across consecutive `.bft6` frames (`R=25`, `preset=density`, `T=600`, `Simulation_History_Record_Rate=2`, 5 seeds). Compute exact cell birth-to-death / lysis survival curves stratified by instantaneous distance from the nearest enemy at `t=0` and mean neighborhood composition, fitting exponential vs Weibull lifetime hazards.

## Category AE: Engine-Boundary, Discrete-Update & Quirk Forensics

### Task 151: Blocked-Cell Instant Replication Reward (`Reward_Mean_min=-1`) & Reward Variance Audit
- **Slug:** `blocked_instant_reward_and_reward_range_audit`

> Inspect BacFighT6's predatory lysis reward behavior when newly rewarded attackers sit completely surrounded with zero empty adjacent hexes (`Attacker_Replication_Reward_Mean_min=-1` sets cooldown to 0, while `Attacker_Replication_Reward_Range_min` governs delayed reward spread). Run controlled `cellsData`/crowded-core tests plus an `R=25` sweep (`Mean_min in {-1, 15, 30}` x `Range_min in {0, 5, 10}`, 10 seeds each) decoding `.bft6` `repCD` and `claimedRepRewards` to quantify how confinement vs immediate reward alters effective division speed.

### Task 152: Defender Final-Shot Retaliation & Random-Fire Coincidence Audit
- **Slug:** `defender_final_shot_dual_firing_and_retaliation_overflow`

> Test exact Defender firing phase transitions by decoding step-by-step `.bft6` frames (`Simulation_History_Record_Rate=1`, `R=15`, `T=200`, seed 42) with high `Defender_Random_Fire_Chance_Percent=100`, `Defender_Random_Fire_Cooldown_Min_min=1`, `Defender_Random_Fire_Cooldown_Max_min=1`, `Defender_Retaliation_Sense_Chance_Percent=100`, `Defender_Retaliation_Max_Shots=3`. Count steps where a Defender transitions out of `retaliationsRem === 1 -> 0` and verify whether dual firing occurs on the burst-completion step.

### Task 153: Discrete Synchronous-Step Phase Order: First-Mover Advantage Across Identical Symmetric Duels
- **Slug:** `sequential_update_phase_ordering_sensitivity`

> BacFighT6 steps in a fixed sequence: `cleanup -> preyToxin -> attackerFire -> defenderFire -> replicate -> move -> diffusion -> cprg`. Design symmetric 1v1 and concentric mirror `-arena` pairs (`R=15`, `T=300`, 50 seeds) placed at opposing coordinates `(q, r)` vs `(-q, -r)` and inserted in forward vs reversed TSV row order (`cellsData` / `-arena`). Measure whether `Map` insertion order or Attacker-before-Defender phase precedence produces statistically detectable tie-breaking asymmetry.

### Task 154: Analytical Michaelis-Menten Verification Across `CPRG_Initial_Substrate_Units` & `CPRG_LacZ_Km_Units`
- **Slug:** `cprg_michaelis_menten_analytical_ode_verification`

> Quantitatively validate `script.js`'s CPRG enzymatic integrator against exact Michaelis-Menten ODE predictions: run stationary lysing Prey (`Attacker=0`, or controlled exact lysis count) across a 3x3 factorial of `CPRG_Initial_Substrate_Units` `{1e4, 1e6, 1e8}` x `CPRG_LacZ_Km_Units` `{1e4, 1e6, 1e8}` x `Prey_LacZ_Units_per_Lysis` `{1, 5, 25}` (`R=20`, `T=300`, `-tsv_rate 1`). Compare numerical `CPRGConverted(t)` at every minute against the closed-form solution $v = k_{\text{cat}} E S / (K_m + S)$ and compute exact truncation/integration error.

### Task 155: Frame-Alignment & Export Controls Audit (`Image_Export_Enabled`, `Image_Export_Size_px`, `Simulation_Render_Rate`, `-step_rate`)
- **Slug:** `render_rate_image_size_and_step_rate_frame_parity`

> Run a single short Battle Royale `.bft6` session (`R=20`, seed 42, `T=100`, `Simulation_History_Record_Rate=5`, `Simulation_Render_Rate_every_N_steps=10`, `Image_Export_Enabled=true`, `Image_Export_Size_px=400`), then compare: (a) direct PNGs written by `headless.js`, (b) offline `render.js` frames at `-from 15 -to 95 -rate 4` vs `-from 15 -to 95 -step_rate 20`, and (c) exact SHA-256 checksums of matching-step PNG pixel buffers and MP4 streams to verify bit-identical headless vs offline rendering.

## Category AF: Classic Wet-Lab Microbiology Literature Reconstructions

### Task 156: Smith et al. (2020) Replication: Equilibrium Log10 Competitive Index Across 150 Density x Ratio Pairs
- **Slug:** `smith_2020_ci_150_condition_equilibrium_replication`

> Reconstruct the equilibrium version of Smith et al. (2020): run 5 initial densities (`2%, 5%, 10%, 25%, 40%`) x 3 initial ratios (`1:1, 3:1, 10:1`) x 10 seeds = `150` matched pairs comparing Lytic (`L=3, NL=0`) vs Non-Lytic (`NL=3, L=0`) Attackers out to **`T=1,500` min** (`R=20`, `--winner false`, `-tsv_rate 50`). Compute paired Competitive Index $\Delta \log_{10}\text{CI}$, Wilcoxon signed-rank p-values, and Prey extinction rates to reproduce the transition from sparse early nulls to 150/150 Lytic superiority at equilibrium.

### Task 157: Basler et al. (2013) Replication: Spatial T6SS Tit-for-Tat Microcolony Dueling Microscopy Assay
- **Slug:** `basler_2013_aeruginosa_dueling_microcolony_assay`

> Reconstruct the mixed-microcolony microscopy experiment of Basler et al. (2013): seed closely adjacent 7-cell colonies of T6SS+ Attackers, Tit-for-Tat Retaliating Defenders (`Sense=90%, MaxShots=5`), and non-retaliating Prey (`R=20`, `T=600`, `Simulation_History_Record_Rate=10`, CPRG off), comparing WT vs $\Delta\text{retaliation}$ (`Sense=0%`). Render time-lapse frame montages and quantify Attackers lysed specifically at the Attacker-Defender contact boundary.

### Task 158: Borgeaud et al. (2015) Replication: Quorum-Gated T6SS Activation & Killing Density Curve
- **Slug:** `borgeaud_2015_vibrio_qs_gated_killing_density_curve`

> Reproduce Borgeaud et al. (2015)'s QS-activated killing phenomenology in *Vibrio cholerae*: using `Attacker_QS_Production_Rate_per_min=20`, `Attacker_QS_Activation_Midpoint_K=800`, `n=4`, co-culture QS+ vs $\Delta\text{QS}$ (`K=-1` constitutive vs `Production=0` dead) Attackers with Prey across initial cell densities from `1%` to `60%` (`R=25`, `T=800`, 8 seeds/point). Show how low-density inocula remain peaceful until colony confluence triggers synchronous T6SS killing.

### Task 159: Borenstein et al. (2015) Replication: Established Microcolony Perimeter-vs-Volume Protection
- **Slug:** `borenstein_2015_established_microcolony_interface_scaling`

> Test Borenstein et al. (2015)'s interface-scaling hypothesis in custom `-arena` TSVs (`R=35`, `T=1000`, 10 seeds each): compare equal total initial counts (`61 Att + 61 Prey`) seeded either as randomly intermingled 1-cell specks vs single large consolidated hexagonal Prey disks (`r=4` = 61 cells) vs divided small clusters (`7x` clusters). Prove how perimeter-to-area geometry and Non-Lytic dead rim shells enable established Prey microcolonies to survive fast T6SS+ Attackers.

### Task 160: Mavridou et al. (2018) Replication: Weak-Lethality Bacteriocin Altruism in Structured vs. Unstructured Communities
- **Slug:** `mavridou_2018_colicin_spatial_altruism_vs_well_mixed`

> Reconstruct Mavridou et al. (2018) demonstrating how spatial structure rescues costly bacteriocin producers when non-producers ('invaders') rapidly win in homogeneous mixtures: compare clustered Prey-producer microcolonies vs shuffled/motile high-mixing mixtures (`Prey_Movement_Probability_Percent=90`, `Attacker_Movement_Probability_Percent=90`) across low toxin lethality (`StartProb=0.05..0.5%`, `R=25`, `T=1200`, 10 seeds each).

## Category AG: Active Learning, Surrogate Modeling & Phase-Volume Robustness

### Task 161: Fixed-Budget (40-Run) Sequential Active Learning for Longest 3-Species Coexistence
- **Slug:** `bayesian_active_learning_max_coexistence_budget`

> Write a self-contained closed-loop optimizer (no grid search!) limited to a hard budget of `40` simulation runs (`R=25`, `T=3000`, `--winner true`) tuning 6 continuous parameters (`Attacker_Precision`, `Attacker_Movement_Prob`, `Prey_Replication_Mean`, `Prey_Capsule_Max_Protection`, `Prey_Toxin_Start_Prob`, `Defender_Retaliation_Sense`). Start with 12 Latin Hypercube points and run 28 iterative expected-improvement / UCB candidates; report iteration-by-iteration best coexistence duration and validate the winning regime across 20 held-out seeds.

### Task 162: Forecasting Long-Run Ecological Fate (`t=2000`) from First 80 Minutes (`t=0..80`) Telemetry
- **Slug:** `early_trajectory_ml_outcome_classifier`

> Generate a 120-run diverse randomized Battle Royale dataset (`R=30`, `T=2000`, `-tsv_rate 1`) spanning Attacker Win, Prey Win, Defender Win, and 3-Species Draw outcomes. Using ONLY features computed from `t=0..80` (`dN/dt`, early lysis ratios, dead corpse slope, firing acceleration), train and 5-fold cross-validate a classifier predicting final `t=2000` winner class; report macro-F1, per-class AUROC, confusion matrix, and earliest horizon `t*` achieving >85% forecast accuracy.

### Task 163: Empirical Scaling Law Discovery for Planar T6SS Invasion Front Velocity
- **Slug:** `symbolic_scaling_law_front_velocity`

> Sweep a wide 4D design (`R=35`, horizontal channel `-arena`, 3 seeds/cell) varying `Attacker_Replication_Mean_min` `{20, 40, 80}`, `Attacker_T6SS_Fire_Cooldown` `{1, 3, 6}`, `Attacker_Movement_Probability_Percent` `{0, 25, 75}`, and `Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min` `{10, 40}`. Extract steady invasion front speed $v$ (hexes/min), fit candidate analytical scaling formulas (additive vs harmonic vs Fisher-KPP $\sqrt{D r}$ forms), and report $R^2$ and out-of-sample RMSE.

### Task 164: 50-Point Latin Hypercube Phase-Volume Robustness Around 3-Species Oscillators (`T=10,000`)
- **Slug:** `lhs_phase_volume_robustness_around_pareto_oscillators`

> Evaluate structural robustness of a tuned 3-species Battle Royale oscillator (3-species oscillatory regime: motile Attacker + fast Prey + dividing rewarded Defender, `R=25`): sample `50` LHS parameter vectors perturbing 8 key biological rates by `±20%` (`n=3` seeds each = 150 runs to `T=10,000` min). Compute the surviving phase-volume fraction (`%` of draws sustaining 3 species past `5,000` and `10,000` min) and identify the single most fragile axis collapsing oscillation.

### Task 165: Inverse Inference from a Noisy Indirect Channel: Recovering T6SS Parameters Using Only CPRG
- **Slug:** `inverse_parameter_recovery_from_noisy_cprg_only`

> Generate a hidden reference wet-lab curve (`R=25`, `T=600`, seed 88, `-tsv_rate 15`) recording ONLY cumulative `CPRGConverted(t)` plus realistic Gaussian measurement noise ($\sigma = 2\%$ of final signal), withholding all live/dead cell counts! Using multi-start Nelder-Mead / surrogate optimization, recover the hidden 3-parameter vector (`Attacker_T6SS_Precision_Percent`, `Attacker_T6SS_Fire_Cooldown_Min_min`, `Attacker_T6SS_L_Units_per_Hit`) solely by matching CPRG trajectories, and quantify parameter identifiability confidence ridges.

## Category AH: Spatial Topology, Percolation Theory & Morphometrics

### Task 166: Exact Hexagonal Site-Percolation Threshold (p_c ~ 0.50) vs. Dynamical T6SS Invasion
- **Slug:** `hexagonal_site_percolation_vs_dynamical_invasion`

> Across 15 random barrier occupancy fractions $\phi \in [0.20, 0.70]$ (`R=30`, 10 independent realizations each = 150 `-arena` TSVs), compute: (a) static geometric spanning percolation probability $P_{\text{geo}}(\phi)$ from `q=-28` to `q=+28`, and (b) actual dynamical Attacker invasion probability $P_{\text{inv}}(\phi)$ at `T=2500` under both Lytic and Non-Lytic T6SS (`Attacker_Movement_Probability_Percent=50`, `AI=100%`). Measure how much dynamic corpse-plugging shifts the effective invasion percolation threshold below $p_c$.

### Task 167: Computational Topology (Betti-0 Components & Betti-1 Loops) of Surviving Prey Refuges
- **Slug:** `betti_numbers_euler_characteristic_of_refuges`

> Run porous-media Battle Royale (`R=30`, barrier fill `15%, 30%, 45%`, `T=1500`, 8 seeds each, saving `.bft6`). At `t=0, 300, 900, 1500`, compute exact hexagonal connected components (Betti number $\beta_0$), enclosed topological cavities/holes (Betti number $\beta_1$), and Euler characteristic $\chi = \beta_0 - \beta_1$ of surviving Prey colonies vs Attacker fronts. Show whether Prey survival relies on disconnected fragments ($\beta_0 \gg 1$) or barrier-protected loop enclaves.

### Task 168: Shortest-Path Geodesic Tortuosity Predicting Chemotactic Arrival Lag & Prey Head-Start
- **Slug:** `geodesic_tortuosity_predicting_chemotactic_lag`

> Construct 12 distinct maze / porous soil `-arena` realizations (`R=30`) spanning shortest-path tortuosity $\tau = L_{\text{geo}} / L_{\text{Euclid}}$ from `1.0` to `4.5`, placing an Attacker focus at `(-20, 0)` and Prey target colony at `(+20, 0)` (`T=2000`, 5 seeds/maze). Compute exact BFS hex-grid shortest-path tortuosity and regress time-to-first-kill and total Prey growth head-start against $\tau$ and mean corridor bottleneck width.

### Task 169: Minkowski-Bouligand (Box-Counting) Fractal Dimension of Advancing T6SS Boundaries
- **Slug:** `fractal_dimension_box_counting_of_territory_fronts`

> Compare boundary geometry across three regimes (`R=45`, `T=1000`, seed 42, saving `.bft6`): (a) stationary growth with random killing (`Movement=0%`), (b) motile chemotactic Battle Royale (`Movement=50%`), and (c) porous-soil invasion (`35%` barriers). Decode final `.bft6` spatial coordinates, extract interface boundary hexes (Attacker adjacent to Prey/Defender/Dead), and compute multiscale box-counting fractal dimension $D_f \in [1, 2]$.

### Task 170: Radial Pair-Correlation Functions g_AA(r), g_AP(r), and g_AD(r) in Battle Royale
- **Slug:** `radial_pair_correlation_functions_g_r`

> From `preset=battleroyale` (`R=45`, `T=1500`, 6 seeds, saving `.bft6` at `t=0, 500, 1000, 1500`), compute hexagonal graph-distance pair-correlation functions $g_{ij}(d)$ ($d = 1..15$ hexes, edge-corrected against random Monte Carlo null distributions on the disk) for Attacker-Attacker self-clustering, Attacker-Prey contact depletion/attraction, and Defender-Prey mutualistic co-localization.

## Category AI: Information Theory, Causality & Predictability Horizons

### Task 171: Directed Information Flow: Pairwise Transfer Entropy in Three-Species Oscillations
- **Slug:** `transfer_entropy_in_three_species_oscillators`

> Simulate a long 3-species Battle Royale oscillator (`R=35`, `T=8,000`, `-tsv_rate 2`, 10 seeds yielding `4,001` time points/seed). Using binned/symbolic increments $\Delta N_i(t)$, compute pairwise directed Transfer Entropy $TE_{A \to P}$, $TE_{P \to A}$, $TE_{D \to A}$, $TE_{A \to D}$, $TE_{P \to D}$, and $TE_{D \to P}$ across lags `k=1..20` min with stationary block-bootstrap significance tests. Quantify whether Attacker-Prey or Defender-Attacker coupling dominates causal information flow.

### Task 172: Granger Causality Lag Between Latent Prey Lysis Bursts & CPRG Optical Readout
- **Slug:** `granger_causality_cprg_velocity_vs_lysis_bursts`

> Using a `T=1,200` (`-tsv_rate 1`) dynamic assay with active CPRG reporter (`kcat=5`, `Km=1e6`, `Initial_Substrate=1e6`, `R=30`, 8 seeds), compute instantaneous `d(CPRGConverted)/dt` alongside latent `PreyLysed(t)` bursts (`DeadLysingPrey` & `CumulativePreyLysed`). Fit VAR/Granger causality models across lags `1..30` min to measure optical signal delay, smoothing distortion, and cross-correlation attenuation when substrate begins depleting.

### Task 173: Critical Transitions: Composite Early-Warning Indicators Before Stochastic Collapse
- **Slug:** `early_warning_signals_stochastic_extinction`

> Select a marginally persistent regime (`R=20`, ~30-50% 3-species extinction rate over `T=3,000`, `-tsv_rate 1`, 25 seeds) so ~10 runs collapse at stochastic times $t_c$ and ~10 persist. Compute rolling-window early-warning indicators (variance, lag-1 autocorrelation AR(1), skewness, coefficient of variation) on surviving vs collapsing trajectories aligned backwards from $t_c$, calculating Kendall's $\tau$ and ROC lead time prior to collapse.

### Task 174: Microscopic Sensitivity to Initial Conditions: Single-Cell `cellsData` Butterfly Effect
- **Slug:** `single_cell_butterfly_effect_lyapunov_divergence`

> From an exact deterministic Battle Royale snapshot (`R=25`, `T=1000`, seed 42, `cellsData` / `-arena`), run baseline vs perturbed realizations shifting ONE single cell by 1 hex (`q0r0A -> q1r0A` via `cellsData`), swapping one Attacker<->Prey pair, or deleting 1 Defender (`q0r0E`). Because BacFighT6's PRNG stream advances per active event, trace trajectory divergence $|N_{\text{pert}}(t) - N_{\text{base}}(t)|$ step-by-step from `t=0..1000` (`-tsv_rate 1`) and measure effective divergence timescale and final outcome sensitivity.

### Task 175: Algorithmic Complexity (Lempel-Ziv Compressibility) of Microbial Spatial Regimes
- **Slug:** `lempel_ziv_spatiotemporal_pattern_complexity`

> Record dense `.bft6` trajectories (`R=30`, `T=600`, `Simulation_History_Record_Rate=5`, 5 seeds each) across 5 canonical regimes: (1) sessile crystal freeze (Non-Lytic), (2) diffusive motile mixing, (3) QS traveling fronts, (4) Battle Royale 3-species oscillations, and (5) random Poisson noise control. Encode each grid snapshot into spatial strings / space-time arrays and quantify Lempel-Ziv (`zlib`/LZ78) algorithmic entropy separating ordered pattern formation from featureless homogenization.

## Category AJ: Biomimetic & Real-World Microbial Microhabitat Engineering

### Task 176: Colonic Crypt-Villus Mucosa Model: Commensal Refuge Under Lumenal T6SS Invasion
- **Slug:** `colonic_crypt_villus_mucosa_habitat`

> Engineer a realistic biomimetic `-arena` TSV (`R=35`, `T=2000`, 10 seeds/arm) depicting a 4-crypt intestinal mucosal cross-section: deep narrow blind-ended crypts (`width 2–3`, depth `12`) opening onto a wide upper lumen (`y > 0`). Seed beneficial commensal Prey inside crypt bases, sentinel Defenders near crypt necks, and invading Attackers in the open lumen; test whether crypt depth (`6` vs `14`), `Prey_QS` Neumann autoinducer buildup inside crypt bottoms, and neck Defenders create an unbreachable commensal reservoir despite total lumen sweep.

### Task 177: Stratified Oral Plaque Biofilm: Multi-Layer Capsule + Defender + Bacteriocin Zonation
- **Slug:** `dental_plaque_stratified_multispecies_biofilm`

> Build an asymmetric stratified biofilm `-arena` (`R=30`, substratum barrier base at bottom, free planktonic top layer, `T=1800`, 10 seeds/condition) containing basal encapsulated Prey (`Prey_Capsule_System_Enabled=true`), intermediate Defender barrier guild, and invading exogenous Attackers arriving from the outer planktonic boundary. Compare single-defense vs stacked multi-guild zonation and measure layer-by-layer turnover in `.bft6`.

### Task 178: Four-Chamber Serial Microfluidic Ecosystem via `-export_final_arena` Transfers
- **Slug:** `four_chamber_serial_microfluidic_chemostat_cascade`

> Simulate ecological succession across a 4-chamber serial microfluidic gradient (`R=20`, 4 stages x `400` min, `-export_final_arena` piping Stage $k$ survivors into Stage $k+1$ under shifting environmental parameters: Stage 1 open agar -> Stage 2 narrow-pore barrier -> Stage 3 high-viscosity diffusion shift -> Stage 4 high-nutrient rapid growth [`Mean_min=18`]). Track path-dependent legacy effects by comparing the 4-stage cascade against direct inoculation into Stage 4.

### Task 179: Spatially Explicit 6-Island Metapopulation Connected by Tunable Barrier Bridges
- **Slug:** `six_island_rps_metapopulation_bridge_migration`

> Construct a hexagonal ring of `6` isolated micro-islands (`R=35`, radius-7 pockets linked clockwise by `1`-hex vs `2`-hex vs `3`-hex `barrier` bridges, `T=3500`, 10 seeds/bridge width) with heterogeneous local initial ratios (`A`-dominated, `P`-dominated, `D`-dominated islands). Quantify synchronization vs asynchronous traveling waves across islands and locate the bridge width that maximizes global 3-species persistence over monoculture takeover.

### Task 180: Dual-Porosity Soil Aggregate: Coarse Macropore Shell Around Fine Micropore Core
- **Slug:** `dual_porosity_soil_aggregate_core_shell`

> Design a biomimetic soil aggregate `-arena` (`R=35`, `T=2500`, 12 seeds/arm): a tightly packed fine-micropore inner core (`r <= 18`, 40% barriers with narrow 1-2 hex throats) encased in a coarse macropore outer mantle (`18 < r <= 33`, 15% barriers with wide passages). Inoculate Prey & Defenders homogeneously and Attackers outside (`r > 30`). Compare this coarse-shell/fine-core aggregate against inverted (fine-shell/coarse-core) and uniform-porosity (`phi=28%`) controls matched for total open hexes.

## Category AK: Advanced Chemical-Field & Multi-Scale Scientific Visualization

### Task 181: Vector-Field Visualization: Overlaying Analytical Chemotactic Gradients (grad AI) on Arena States
- **Slug:** `vector_field_chemotactic_gradient_overlay_figure`

> Run a spatial decoy / foraging simulation (`R=30`, `preset=movement` + `Prey_QS_Production_Rate_per_min=60` + barriers, `T=500`, saving `.bft6`). Decode spatial `preyAiGrid` and `preyToxinLGrid` fields at `t=50, 200, 450` and write a `@napi-rs/canvas` or SVG renderer drawing color-mapped concentration contours PLUS local discrete hexagonal gradient vectors ($\nabla \text{AI}$) overlaid directly atop live/dead cell positions.

### Task 182: 4-Panel Synchronized Presentation Movie: Arena + Chemical Overlay + Curves + Phase Portrait
- **Slug:** `four_panel_synchronized_cinematic_dashboard_video`

> Produce a publication-grade `1600x900` (or `1600x1000`), `30 fps` H.264 MP4 movie for a `T=2,400` min oscillating Battle Royale (`R=40`, seed 42, `Simulation_History_Record_Rate=8`, `-tsv_rate 1`, `CPRG=0`) tiling 4 synchronized views in every frame: (1) canonical cell arena, (2) live extracellular Prey AI / Toxin field heatmap, (3) scrolling 1-min time-series trajectories with cursor, and (4) animated 3D/2D Attacker-vs-Prey phase-space orbit trace.

### Task 183: Multi-Scale Spatial Zoom Atlas: Local Micro-Neighborhood to Global Disk Mechanics
- **Slug:** `multiscale_zoom_atlas_r5_to_r50_diagnostics`

> From a large `R=50` porous Battle Royale `.bft6` archive (`T=1200`, seed 42, saving keyframes every 100 steps), synthesize a multi-scale visual figure atlas showing: (1) full `R=50` disk overview (`7,651` hexes), (2) medium `r=15` mesoscale sector focusing on a crowded barrier pore, and (3) zoomed `r=5` micro-patch diagram annotating individual cell `id_num`, `capsuleLayers`, accumulated toxin hits, and active firing arrows.

### Task 184: Synchronized 2x2 Counterfactual Comparison Video Grid Sharing Exact Seed & Initial Grid
- **Slug:** `synchronized_2x2_counterfactual_video_grid`

> Using identical initial placement (`-arena`) and `Simulation_Seed=42` (`R=25`, `T=800`), run a 2x2 factorial (`Lytic vs Non-Lytic` x `No Capsule vs 80% Capsule`, `CPRG=0`, `.bft6` every 4 steps) and composite all 4 arenas into a single synchronized `2x2` `1600x1600` (or `1200x1200`) H.264 MP4 movie with live per-quadrant population counters and winner banners.

### Task 185: Live-Browser WebApp URL Synthesis & Parity Verification Across 12 Diverse Regimes
- **Slug:** `webapp_url_roundtrip_fidelity_12_regimes_compendium`

> Construct a reproducible interactive HTML catalog covering 12 canonical BacFighT6 regimes (all 10 presets plus a `Data_Table_Record_Rate` decoupled run and an `-arena`-free `cellsData` duel). For all 12, generate `<prefix>_webapp_link.txt` via `headless.js`, verify that parsing the query string from each generated URL and re-running via CLI reproduces the exact original `_data_table.tsv` SHA-256 hash (`12/12`), and include interactive summary sparklines.

## Category AL: Experimental Design, Statistical Rigor & Confounder Audits

### Task 186: Pre-Registered Two-Stage Discovery-to-Confirmation Pipeline with Holm-Bonferroni Control
- **Slug:** `preregistered_two_stage_study_holm_bonferroni`

> Demonstrate strict confirmatory statistical discipline: first run an exploratory `12`-arm pilot (`n=4` seeds/arm, `R=25`, `T=1200`) scanning Battle Royale perturbations to lock ONE top primary hypothesis, ONE secondary endpoint, and a fixed target sample size (`n=30`/arm). Execute the completely independent fresh-seed confirmatory study (`seeds 5001..5030`), compute Holm-Bonferroni corrected p-values, Cliff's delta / bootstrap 95% CIs, and document whether the pilot effect shrinks ('winner's curse').

### Task 187: Spurious Reversal & Simpson's Paradox When Pooling Across Initial Fill Densities
- **Slug:** `simpsons_paradox_in_pooled_t6ss_datasets`

> Construct a computational demonstration of Simpson's Paradox in T6SS competition: evaluate two strains (e.g., high-Contact-Bias Attacker vs low-Contact-Bias Attacker, or Capsule-Inherit vs No-Inherit) asymmetrically sampled across low (`5%`) vs high (`40%`) fill densities (`R=20`, `T=800`, unbalanced replicate design). Show rigorously how naive pooled statistics reverse the true stratified conditional sign, and recover the unbiased stratum-weighted estimate.

### Task 188: Quantifying Optional-Stopping & Time-Point Cherry-Picking False-Positive Inflation
- **Slug:** `optional_stopping_phacking_inflation_audit`

> Run `60` paired Battle Royale A/A null simulations (identical parameters, comparing independent seed blocks `1..60` vs `61..120`, `R=25`, `T=2400`, `-tsv_rate 50`). Compute nominal p-value trajectories every 50 minutes from `t=100` to `t=2400`: quantify the exact false-positive inflation rate if an analyst stops or reports whichever horizon `t` looks 'most significant' (`p < 0.05` anytime), vs pre-registered fixed-horizon or permutation-adjusted significance.

### Task 189: Power Curves for Rare Stochastic Extinction Transitions (1% vs. 10% Event Detection)
- **Slug:** `minimum_detectable_effect_rare_event_extinction`

> In borderline 3-species coexistence (`R=25`, `T=2000`), calibrate a regime with ~15% extinction probability vs an intervention shifting extinction to ~3% or ~35%. Using 100-seed ground-truth runs and binomial/Fisher simulation resampling, derive exact sample-size curves ($n = 10..200$) for `80%` statistical power, demonstrating why small `n=5..10` sweeps systematically miss biologically crucial `10–15%` rare catastrophe shifts.

### Task 190: Failure of Mean ± SD & Student's t-Test Under Bimodal Battle Royale Bifurcations
- **Slug:** `nonparametric_vs_parametric_breakdown_under_bimodality`

> Simulate a strictly bimodal Battle Royale parameter regime (`R=25`, `Prey_Toxin_Start_Probability_Percent=0.05`, `T=2000`, 50 seeds vs control) where populations either go extinct (`Prey=0`) or expand (`Prey > 1500`) with almost zero density in `[100, 800]`. Quantify how reporting parametric Mean ± SD / t-tests misrepresents the empty center and fails coverage, compared to median/IQR, Ashman $D$, survival curves, and Mann-Whitney U + Cliff's delta.

## Category AM: Minimal-Model Discovery & Multi-Constraint Bioengineering Design

### Task 191: Occam's Razor Challenge: Minimal-Parameter (Min Delta-k) 3-Species Oscillator from Defaults
- **Slug:** `minimal_parameter_delta_k_three_species_oscillator`

> Starting strictly from raw `AppConfig.defaults` (`R=25`, `T=5,000`, `--winner false`, 15 seeds — where `AppConfig.defaults` monotonically collapses with 0% 3-species survival), search for the **smallest number of changed parameters** (`min Δk`) obeying physiological bounds (`Div >= 15`, `NL+L <= 10`) that achieves `>= 60%` sustained 3-species coexistence with `>= 4` verified oscillation cycles out to `5,000` minutes. Justify each required parameter change via systematic leave-one-out ablation.

### Task 192: Constrained Prey Bioengineering Under Fixed Metabolic Budget vs. Attackers & Defenders
- **Slug:** `metabolic_budget_prey_surviving_attackers_and_defenders`

> Engineer an optimal Prey genotype inside a 3-species arena (`R=30`, `T=2000`, 10 seeds/candidate) subject to a fixed metabolic penalty scaling `Prey_Replication_Mean_min` upward linearly whenever tightening `Prey_Capsule_Cooldown_Min_min` / `Prey_Capsule_Cooldown_Max_min`, boosting `Prey_Capsule_Max_Protection_Percent`, or increasing `Prey_Toxin_Start_Probability_Percent`. Maximize net final live Prey population while keeping surviving `Defenders >= 50` and Attackers constrained.

### Task 193: Inverse Geometry Optimization: Best <= 15% Barrier Layout Maximizing Coexistence
- **Slug:** `inverse_barrier_architecture_15pct_coexistence_design`

> Constrain barrier placement to at most `15%` of hexes (`<= 292` barriers at `R=25`, open spaces `1,951`) under standard `battleroyale` biology (`T=3000`, 10 seeds/design). Optimize across diverse spatial families (random percolation, concentric rings, checkerboard islands, Voronoi pockets, slit baffles) to find which `<= 15%` spatial architecture yields the highest 3-species equilibrium survival rate relative to `0%` open disk control.

### Task 194: Spatial Biological Logic Gates (AND / OR / NOT) Using Bacterial Chambers & CPRG Readout
- **Slug:** `synthetic_spatial_logic_gates_qs_and_cprg`

> Implement functional spatial biological logic gates using only unmodified `BacFighT6` physics (`R=20`, `T=400`, 5 seeds/truth-table row): design input zones seeded via `cellsData` / `-arena` where Input A = AI-secreting Prey donor colony and Input B = T6SS+ Attacker (or second donor) separated by selective diffusion channels, using `CPRGConverted` magnitude (`HIGH` vs `LOW`) at `t=400` as the digital output reporter. Demonstrate clean `00, 01, 10, 11` truth-table separation (separation ratio >= 5x) for an `AND` gate and an `OR` or `NOT`/inhibition gate.

### Task 195: Probiotic Defender Design: Eradicate Pathogen Attackers with < 5% Bystander Prey Loss
- **Slug:** `self_limiting_probiotic_defender_pathogen_eradication`

> Formulate a therapeutic 'probiotic sentinel' optimization problem (`R=30`, `T=1500`, 12 seeds): inoculate a vulnerable Prey microbiome (`Prey_Initial_Count=400`, `Attacker_Initial_Count=100` invading pathogen, `Defender_Initial_Count=80` engineered probiotic) and co-design Defender parameters (`Sense`, `MaxShots`, `Random_Fire`, `T6SS_NL/L`, `Defender_Prey_Toxin_*`, `Sensitivity`) under physiological bounds to achieve `>= 95%` Attacker eradication while maintaining `< 5%` Prey collateral lysis relative to Attacker-free control.

## Category AN: Grand-Challenge Adversarial & Blind-Forensics Capstone

### Task 196: Blind Mystery-Box `.bft6` Forensics: Infer Hidden Regime & Design Counter-Intervention
- **Slug:** `blind_mystery_box_bft6_reverse_engineering`

> First generate a 'mystery' `.bft6` run hiding 6 biologically altered parameters (random seed, T6SS mode, motility, QS/capsule state, toxin mode, Defender sense) without inspecting its settings during analysis: decode ONLY the `.bft6` binary history frames (`cells` 32 fields, sparse chemical grids, `activeFiringsThisStep`) to quantitatively infer the hidden mechanisms (e.g., whether Attacker is NL vs L, motile vs sessile, QS-gated, capsule-active, or toxin-producing), verify your inferred parameters against ground-truth `_settings.tsv`, and design a targeted parameter intervention that flips the winner.

### Task 197: Adversarial Horizon Challenge: Find a Parameter Pair Reversing Sign Between t=500 and t=3,000
- **Slug:** `autonomous_short_vs_long_horizon_sign_reversal_discovery`

> Systematically screen candidate `BacFighT6` parameter contrasts and custom geometries to discover a **genuine, statistically significant (`p < 0.01`, `n=20` seeds)** biological comparison where Condition X outperforms Condition Y at `t=500` minutes (`p < 0.01`) AND **reverses sign completely** so Condition Y significantly outperforms Condition X by `t=3,000` minutes (`p < 0.01`, same seeds!). Diagnose the exact mechanistic delay driving the dynamic crossover.

### Task 198: Cross-Habitat Universal Phase Synthesis: Open Agar, Slits, Crypts & Voronoi Soil
- **Slug:** `cross_domain_dimensionless_unification_4_habitats`

> Run a unified standardized comparison across 4 distinct habitat classes (`Open Agar`, `Slit Channel w=2..3`, `Blind Crypt d=10`, `Voronoi Porous Soil phi=35%`; `R=30`, `T=2500`, 10 seeds/condition) crossing Lytic vs Non-Lytic T6SS x Non-Motile vs Chemotactic Attackers. Collapse all 16 habitat x phenotype conditions onto unified physical axes (diffusion confinement, pore bottleneck ratio $\Lambda$, and corpse-sealing fraction) in a synthesis phase diagram.

### Task 199: Adversarial Edge-of-Chaos Stress Suite (R=65, D=0.166, T=10,000, -tsv_rate 5, -step_rate 500)
- **Slug:** `adversarial_edge_of_chaos_stress_and_verification`

> Push BacFighT6 simultaneously near multiple numerical and memory boundaries under `-strict true`: simulate `R=65` (`12,871` hexes) for `T=10,000` minutes with all four diffusing fields (`Attacker_QS_Diffusion_Rate`, `Prey_QS_Diffusion_Rate`, `Prey_Toxin_NL_Diffusion_Rate`, `Prey_Toxin_L_Diffusion_Rate`) pushed to the stability boundary `0.166`, `-tsv_rate 5`, `Simulation_History_Record_Rate=250`, and `CPRG=0`, then retroactively render frames via `render.js -step_rate 500 -size 1200 -video true`. Verify zero NaN/Inf/negative concentrations, finite wall time, memory stability, and clean MP4 output.

### Task 200: Capstone Benchmark: Autonomous Hypothesis-to-Manuscript Computational Study
- **Slug:** `capstone_end_to_end_discovery_manuscript_deliverable`

> Design and execute a complete, publication-structured computational study answering an original question across **five required methodological pillars**: (1) explicit falsifiable hypotheses grounded in BacFighT6 PDE/CA rules; (2) pilot calibration separated from pre-registered `n >= 20` confirmation; (3) systematic mechanism ablation (`Δk`) + negative control; (4) `T >= 4,000` min equilibrium verification + `.bft6` single-cell mechanism proof; and (5) clean publication figures, a 1080p-class annotated MP4 movie, summary TSVs, and verified replayable WebApp URLs.
