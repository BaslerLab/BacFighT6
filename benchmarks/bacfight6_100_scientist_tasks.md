# BacFighT6 — 100 Diverse Scientist Benchmark & Agent Evaluation Tasks

Canonical prompt suite for `https://github.com/BaslerLab/BacFighT6` (`ver. 11.01 - 30.11.2026`).

See [`README.md`](./README.md) for benchmark design and instructions on running single prompts or full automated evaluations.

## Category Directory (`20 Categories x 5 Tasks = 100`)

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
| `P: New ver. 11 CLI Features, Pipelines & Tooling Verification` | 5 | `076`–`080` |
| `Q: Spatial Statistics, Graph Forensics & Trajectory Clustering` | 5 | `081`–`085` |
| `R: Classic Microbial Ecology Theory & Literature Assays` | 5 | `086`–`090` |
| `S: Scientific Communication, Dashboards & Statistical Rigor` | 5 | `091`–`095` |
| `T: Open-Ended Scientific Reasoning, Debugging & Stress Tests` | 5 | `096`–`100` |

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

### Task 004: CPRG/LacZ Colorimetric Lysis Assay Modeling
- **Slug:** `cprg_lacz_reporter_assay`

> In my wet lab we quantify T6SS killing via LacZ release and CPRG conversion to a magenta product. Set up an Attacker vs Prey simulation (`Arena_Radius=25`, `Simulation_Duration_Minutes=600`, seed 101) with the CPRG reporter active (`CPRG_LacZ_kcat_Units_per_min_per_LacZ=5`, `Prey_LacZ_Units_per_Lysis=5`), and compare Lytic-only, Non-Lytic-only, and Both-Sensitive Prey. Plot CPRG converted and instantaneous conversion velocity over time, and render a final PNG frame for each condition showing the magenta CPRG background tint.

### Task 005: Using Bundled Example Settings/Arena with CLI Overrides
- **Slug:** `settings_tsv_roundtrip_and_overrides`

> I want to start from the example settings and arena layout files shipped in `examples/`, shorten the simulation to 500 minutes, turn off Attacker kin exclusion (`Attacker_T6SS_Kin_Exclusion_Percent=0`), and run with seed 42 (plus a baseline run with kin exclusion still at 100%). Verify that my CLI overrides properly override the TSV settings file without spawning extra random cells on top of the example arena, and compare both outcomes.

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

### Task 015: Stationary-Phase (Non-Replicating) Prey Clearance Assay
- **Slug:** `non_replicating_prey_killing_assay`

> I want to simulate a classical contact-killing assay on agar where Prey cannot replicate at all (`Prey_Replication_Mean_min=-1`), while Attackers divide normally (`Mean=30, Range=5`), `R=25`, 20% fill, 1:1 Att:Prey, 1000 min, 10 seeds. Measure the time required to kill 50%, 90%, and 99% of Prey (`T50`, `T90`, `T99`) and plot the survival decay curve.

## Category D: Tit-for-Tat Defenders & Three-Species Ecology

### Task 016: Tit-for-Tat Defender Retaliation Accuracy × Burst Length
- **Slug:** `tit_for_tat_retaliation_accuracy`

> Explore the `titfortat` 3-species preset by sweeping `Defender_Retaliation_Sense_Chance_Percent` in `{0, 25, 50, 75, 100}` against `Defender_Retaliation_Max_Shots` in `{1, 3, 7, 15}` (6 seeds per combination, 120 runs, 600 min). Quantify when Defenders successfully rescue Prey from Attackers vs when Attackers wipe out the arena.

### Task 017: Cost of Indiscriminate Defender Random Firing
- **Slug:** `defender_friendly_fire_and_random_firing`

> In a 3-species `titfortat` arena (`R=20`, 50% fill, 600 min, 10 seeds per condition), sweep `Defender_Random_Fire_Chance_Percent` across `{0, 0.1, 1, 5, 20, 50}` while keeping retaliation sense at `90%`. Measure how random firing trades off against Attacker suppression by causing collateral damage to Prey and triggering Defender-on-Defender retaliation chains.

### Task 018: Search for Sustained Three-Species Coexistence & Oscillations
- **Slug:** `rock_paper_scissors_coexistence_search`

> Can Attackers, Prey, and Defenders coexist stably (or oscillate like Rock-Paper-Scissors / Lotka-Volterra cycles) for 3000 minutes? Starting from `battleroyale` (at `R=35` or `R=40`), test several ecological parameter variants (e.g., adjusting initial ratios, Prey toxin start probability, motility, and Defender selectivity), pick the best coexistence candidate, run 12 seeds for 3000 minutes, quantify 3-species survival rate and population oscillations, and give WebApp links to the longest-coexisting runs.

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

### Task 031: Non-Motile vs. Random Walk vs. Prey-AI Chemotaxis
- **Slug:** `chemotaxis_vs_random_foraging`

> Using `preset=movement` (`R=50`, low 5% initial fill, 1:10 Att:Prey, `T=2000`, 8 seeds per condition), compare: (1) Non-motile Attackers (`Prob=0`), (2) Random-walk Attackers (`Prob=50, AI_Attraction=0`), and (3) Chemotactic Attackers (`Prob=50, AI_Attraction=100`). Quantify Attacker peak growth, Prey clearance, and time to victory, and include clickable WebApp links for representative runs.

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

### Task 036: Thermopylae Bottleneck: Defenders Guarding a Barrier Choke Point
- **Slug:** `barrier_maze_and_bottleneck_defense`

> Design a custom `-arena` TSV (`R=25`) that divides the arena in half with a solid `barrier` wall, leaving a central doorway of width `0` (sealed control), `1`, `2`, or `4` hexes. Place Attackers on the left, Prey on the right, and station a small guard of 6 Defenders right inside the doorway. Run 8 seeds per doorway width (1000 min, `titfortat`-like parameters with motility enabled) to see how wide the breach must be before Attackers break through to the Prey chamber.

### Task 037: Barrier Permeability & Zero-Flux Neumann Boundary Verification
- **Slug:** `microcolony_island_archipelago`

> I want to verify that `barrier` hexes strictly block movement, T6SS firing, AND chemical diffusion (Prey AI and Prey bacteriocins). Build a custom `-arena` TSV (`R=20`) with a Prey island completely enclosed by a closed `barrier` ring vs a ring with a 1-hex pore, with Attackers outside. Run both with active Prey AI, chemotaxis, and high-diffusion Prey toxins (500 min, 5 seeds each), and verify quantitatively whether any toxin/AI leaks across the solid barrier wall.

### Task 038: Compact `cellsData` URL Micro-Arena Duels (1v1, 1v6, Overwrite/Remove)
- **Slug:** `cellsdata_url_micro_duels`

> Without creating any `-arena` TSV file, use the compact `cellsData` URL parameter syntax (`q0r0A...`, including overwrite and `E` removal operations) to run controlled micro-arena duels (`R=5`, 200 min, 25 seeds each): (a) 1 Attacker vs 1 Prey adjacent, (b) 1 Attacker surrounded by 6 Prey, (c) 1 Attacker surrounded by 6 Defenders (Tit-for-Tat), and (d) verify that `cellsData` removal (`E`) properly deletes a placed cell. Report win probabilities and verify exact initial cell counts.

### Task 039: Perforated Biofilm Wall & Asymmetric Core-vs-Shell Invasion
- **Slug:** `perforated_biofilm_wall_core_shell_invasion`

> Construct concentric hexagonal biofilms (`R=20`, `T=800`, 8 seeds each) comparing: (1) Prey core + Defender shell + Attacker exterior separated by a solid barrier ring pierced by `2, 6, or 12` single-hex gates, (2) the unbuffered 3-ring control without barriers, and (3) a randomly mixed control with identical cell counts. Measure core survival, gate-breach fraction, and total Defender casualties to quantify how interfacial gating mediates biofilm invasion.

### Task 040: Spatial Refuges in Porous Media (Random Barrier Percolation)
- **Slug:** `porous_soil_random_barriers`

> Simulate bacterial competition in porous soil by generating custom `-arena` TSVs (`R=25`) with `0%, 15%, 30%, 45%, and 60%` of hexes randomly occupied by immobile `barrier` obstacles, then seeding equal numbers of Attackers and Prey in the remaining open pores (8 seeds per obstacle fraction, 1000 min). Measure how obstacle density affects competitive exclusion vs coexistence via isolated spatial refuges.

## Category I: Visualization, PNG/MP4 Rendering, .bft6 Analysis & Publication Figures

### Task 041: End-to-End Direct MP4 Video & Keyframe Extraction
- **Slug:** `direct_mp4_video_battle_royale`

> I want a crisp video of a Battle Royale competition for my lab meeting talk. Install any required rendering dependencies, run `preset=battleroyale` (`R=40`, seed 42, `T=1200`), export a `1000x1000` 30fps MP4 video directly from `headless.js` (~200–300 frames, no giant `.bft6` needed), verify the MP4 metadata (codec, resolution, frame count, duration), extract 4 keyframe PNG snapshots (steps 0, 400, 800, 1200), and provide a clickable WebApp link.

### Task 042: Recording `.bft6` History & Retroactive Multi-Scale `render.js` Video
- **Slug:** `bft6_archive_and_offline_render_zoom`

> Run a 600-minute `preset=preytoxin` simulation (`R=25`, seed 42) saving a `.bft6` full-state history archive every 2 steps. Inspect the `.bft6` file size and structure, then use `render.js` offline to generate: (1) a full-run overview MP4 (`-rate 3 -size 800 -video true -fps 20`), and (2) a high-res zoomed slow-motion PNG sequence + MP4 of steps 150–300 (`-from 150 -to 300 -rate 1 -size 1000 -images true -video true -fps 15`) around the toxin burst.

### Task 043: Side-by-Side Annotated Comparison MP4 (Lytic vs. Non-Lytic)
- **Slug:** `side_by_side_comparison_video`

> Create a single side-by-side comparison MP4 video for a presentation comparing Lytic-only vs Non-Lytic-only T6SS (`R=25`, 20% fill, 1:1 Att:Prey, seed 42, `T=500`, frame every 5 steps, 600×600 each side). Render both PNG sequences via `headless.js`, stitch them side-by-side with clear text titles and timestamps using `ffmpeg`, verify the resulting MP4, and report the quantitative difference.

### Task 044: Extracting 2D Chemical Grids & Per-Cell States from `.bft6`
- **Slug:** `spatial_field_decoding_from_bft6`

> Run a 500-minute simulation (`R=25`, seed 42) with active Attacker QS, Prey AI, Prey capsules, and Prey bacteriocins, saving a `.bft6` archive every 50 steps. Write a script to decode the `.bft6` file and extract quantitative spatial statistics at steps 0, 100, 250, and 500: max/mean concentrations of `attackerAiGrid`, `preyAiGrid`, `preyToxinNLGrid`, `preyToxinLGrid`, the distribution of Prey `capsuleLayers` (0–5), and top-killer cell IDs. Render a 2D spatial heatmap figure of the toxin/AI fields.

### Task 045: Publication-Ready Multi-Panel Figure with 95% CI Envelopes
- **Slug:** `publication_figure_and_interactive_dashboard`

> Run a 3-arm Battle Royale ablation study (`R=35`, `T=1200`, 10 seeds per arm = 30 runs): (A) Unarmed Prey (no capsule, no toxin), (B) Capsule-only Prey, (C) Capsule + Bacteriocin Prey. Aggregate all 30 `_data_table.tsv` trajectories to compute mean and 95% CI envelopes for Attackers, Prey, and Defenders over time, and generate a clean standalone publication-quality multi-panel figure (HTML/SVG or PNG) with win-rate bars, lysis curves, and clickable WebApp links to median replicates.

## Category J: Worker Pools, Scalability, Validation Edge Cases & Advanced Pipelines

### Task 046: Custom Persistent `--worker` IPC Sweep & Zero-Leakage Audit
- **Slug:** `persistent_worker_pool_sweep`

> I plan to run 5,000 simulations on our cluster using BacFighT6's persistent `--worker` IPC mode. Write a Node.js script that spawns 3 persistent `headless.js --worker` processes and executes 48 jobs (8 different parameter presets/settings × 6 seeds, `R=25`, `T=500`). Measure throughput (jobs/sec), and critically verify there is ZERO state leakage between jobs reused on the same worker by re-running the first and last jobs of worker #1 in fresh standalone `headless.js` processes and diffing their `_data_table.tsv` files byte-for-byte.

### Task 047: Arena Radius Scaling (`R=10..75`) & 20,000-Step Long-Horizon Benchmark
- **Slug:** `long_horizon_large_arena_benchmark`

> Benchmark BacFighT6's performance and memory footprint across arena sizes `Arena_Radius = 10, 20, 35, 50, 75` (300 steps each, 20% fill), plus a long-horizon 15,000-step Battle Royale run (`R=30`, seed 42) comparing `Full_State_History_Enabled=false` vs sparse `.bft6` recording (`Rate=150`). Measure wall-clock time, steps/sec, file sizes, and report whether large radii (`R=75`) work cleanly or hit any bottlenecks/limits.

### Task 048: Adversarial Parameter Validation & Boundary Behavior Audit
- **Slug:** `parameter_boundary_and_validation_probe`

> Test how BacFighT6 handles edge-case and out-of-bounds inputs (both default and with `-strict true`): (1) `Diffusion_Rate = 0.166` vs `0.25` vs `0.5`, (2) `Attacker_Replication_Mean_min = 10` and `Mean=20, Range=10`, (3) `NL_Units_per_Hit=8, L_Units_per_Hit=8` (`NL+L=16`), (4) `Arena_Radius = 1` and `0` and `-1`, (5) `Simulation_Duration_Minutes = 0` and `-10`, (6) unknown `preset=doesnotexist`, (7) typo parameter `Attacker_Initial_Counnt=999`, (8) `Attacker_Initial_Count=5000` on `R=5` (only 91 hexes). Report for each case whether the CLI rejects cleanly, warns, suggests typos, clamps, or fails under `-strict true`.

### Task 049: Multi-Folder Batch Campaign with `run_parallel.js` & `universal_summary.py`
- **Slug:** `multi_folder_batch_universal_summary`

> Run a 4-condition batch study organized into 4 subfolders (`cond_low_tox`, `cond_med_tox`, `cond_high_tox`, `cond_no_tox`, 8 seeds each, `R=30`, `T=1000`) using `run_parallel.js`, then run `universal_summary.py` on the parent directory. Verify every column of the per-folder `batch_summary_*.tsv` and master `universal_cross_summary_*.tsv` against the raw `*_report.txt` files, perform statistical comparisons across the 4 conditions, and report any parsing glitches or workflow friction.

### Task 050: 5-Passage Serial Bottleneck & Adaptive Evolution Pipeline
- **Slug:** `custom_evolutionary_serial_passage`

> Build an automated 5-passage serial transfer experiment in BacFighT6 (`R=20`, `T=400` per passage, starting from `battleroyale`-style 3-species mix with capsule & toxin enabled): after each passage, extract the exact surviving cell types/positions (or surviving strain counts) at `t=400`, apply a 15% random dilution bottleneck to create a new `-arena` TSV for the next passage (retaining 15% of surviving cells at random positions, or transferring a spatial slice), and run passages 1 through 5 sequentially. Track strain frequencies and extinctions across passages and document how easy or hard it is to chain simulations via CLI.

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

## Category P: New ver. 11 CLI Features, Pipelines & Tooling Verification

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
