// BacFighT6: Simulation of T6SS-mediated Bacterial Interactions - ver. 11.01 (30.11.2026)
// Developed by Marek Basler (https://www.biozentrum.unibas.ch/basler) with Antigravity
// Copyright (c) 2025-2026 Marek Basler
// Licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0)
// Details: https://creativecommons.org/licenses/by/4.0/
//
// If you use, adapt, or redistribute this software or its derivatives, 
// please provide attribution to: Marek Basler - University of Basel

	// --- Global Constants & Colors ---
	// Transparency can be set, but for clarity it is off (alpha = 1.0)
	// --- Global Constants & Colors (Mapped from config.js) ---
	const ATTACKER_COLOR = AppConfig.colors.ATTACKER;
	const PREY_COLOR = AppConfig.colors.PREY;
	const DEFENDER_COLOR = AppConfig.colors.DEFENDER;
	const DEAD_CELL_COLOR = AppConfig.colors.DEAD_CELL;
	const BARRIER_COLOR = AppConfig.colors.BARRIER;
	const LYSING_CELL_COLOR = AppConfig.colors.LYSING_CELL;
	const EMPTY_COLOR_STROKE = AppConfig.colors.EMPTY_STROKE;
	const FIRING_SECTOR_COLOR = AppConfig.colors.FIRING_SECTOR;
	const MISS_FIRING_SECTOR_COLOR = AppConfig.colors.MISS_FIRING_SECTOR;
	const DEFAULT_CANVAS_BG_COLOR = AppConfig.colors.DEFAULT_CANVAS_BG;

	const AXIAL_DIRECTIONS = [
		{ q:  1, r:  0 }, { q:  1, r: -1 }, { q:  0, r: -1 },
		{ q: -1, r:  0 }, { q: -1, r:  1 }, { q:  0, r:  1 }
	];

	// --- DOM Elements ---
	// Canvas and general UI
	const canvasContainer = document.getElementById('canvasContainer');
	const canvas = document.getElementById('simulationCanvas');
	const ctx = canvas.getContext('2d');
	const simulationErrorDisplay = document.getElementById('simulationErrorDisplay');
	const hoverInfoPanel = document.getElementById('hoverInfoPanel');

	// Cell type param selection
	const cellTypeSelectionButtons = document.getElementById('cellTypeSelectionButtons');
	const attackerParamsSection = document.getElementById('attackerParamsSection');
	const preyParamsSection = document.getElementById('preyParamsSection');
	const defenderParamsSection = document.getElementById('defenderParamsSection');
	const selectAttackerParamsButton = document.getElementById('selectAttackerParamsButton');
	const selectPreyParamsButton = document.getElementById('selectPreyParamsButton');
	const selectDefenderParamsButton = document.getElementById('selectDefenderParamsButton');
	// Setup mode
	const manualPlacementControls = document.getElementById('manualPlacementControls');
	const selectAttackerButton = document.getElementById('selectAttackerButton');
	const selectPreyButton = document.getElementById('selectPreyButton');
	const selectDefenderButton = document.getElementById('selectDefenderButton');
	const selectBarrierButton = document.getElementById('selectBarrierButton');
	const selectRemoveButton = document.getElementById('selectRemoveButton');
//	const currentPlacementTypeDisplay = document.getElementById('currentPlacementTypeDisplay');
	const manualRandomPlacementButton = document.getElementById('manualRandomPlacementButton');
	const clearManualPlacementButton = document.getElementById('clearManualPlacementButton');
	const importManualArenaButton = document.getElementById('importManualArenaButton'); // New
	const exportManualArenaButton = document.getElementById('exportManualArenaButton'); // New
	// Simulation control
	const startButton = document.getElementById('startButton');
	const pauseButton = document.getElementById('pauseButton');
	const stepButton = document.getElementById('stepButton');
	const stopButton = document.getElementById('stopButton');
	const resetSimulationButton = document.getElementById('resetSimulationButton');
	const simulationSpeedInput = document.getElementById('simulationSpeedInput');
	const totalSimulationMinutesInput = document.getElementById('totalSimulationMinutesInput');
	const simulationSeedInput = document.getElementById('simulationSeedInput');
	const newSeedButton = document.getElementById('newSeedButton');
    const resetRngButton = document.getElementById('resetRngButton');
    const resyncCellsButton = document.getElementById('resyncCellsButton');

	// General settings
	const arenaGridRadiusInput = document.getElementById('arenaGridRadiusInput');
	const importSettingsButton = document.getElementById('importSettingsButton');
	const exportSettingsButtonMain = document.getElementById('exportSettingsButtonMain');
	const resetSettingsToDefaultsButton = document.getElementById('resetSettingsToDefaultsButton');

	// Exports Settings (Renamed Section)
	const saveImagesCheckbox = document.getElementById('saveImagesCheckbox');
	const saveArenaStatesCheckbox = document.getElementById('saveArenaStatesCheckbox'); // New
	const imageExportWidthInput = document.getElementById('imageExportWidthInput');
	const renderFromHistoryButton = document.getElementById('renderFromHistoryButton');
	const renderFromStepInput = document.getElementById('renderFromStepInput');
	const renderToStepInput = document.getElementById('renderToStepInput');
	const renderRateStepInput = document.getElementById('renderRateStepInput');
	const cancelRenderButton = document.getElementById('cancelRenderButton');
	const cancelImportSessionButton = document.getElementById('cancelImportSessionButton');
	// Attacker params
	const initialAttackersInput = document.getElementById('initialAttackersInput');
	const attackerReplicationMeanInput = document.getElementById('attackerReplicationMeanInput');
	const attackerReplicationRangeInput = document.getElementById('attackerReplicationRangeInput');
	const t6ssFireCooldownMinInput = document.getElementById('t6ssFireCooldownMinInput');
	const t6ssFireCooldownMaxInput = document.getElementById('t6ssFireCooldownMaxInput');
	const attackerPrecisionInput = document.getElementById('attackerPrecisionInput');
	const attackerContactSensingBiasInput = document.getElementById('attackerContactSensingBiasInput');
	const attackerKinExclusionInput = document.getElementById('attackerKinExclusionInput');
	const attackerKinExclusionPenaltyInput = document.getElementById('attackerKinExclusionPenaltyInput');
	const attNonLyticUnitsPerHitInput = document.getElementById('attNonLyticUnitsPerHitInput');
	const attNonLyticDeliveryChanceInput = document.getElementById('attNonLyticDeliveryChanceInput');
	const attLyticUnitsPerHitInput = document.getElementById('attLyticUnitsPerHitInput');
	const attLyticDeliveryChanceInput = document.getElementById('attLyticDeliveryChanceInput');
	const attNonLyticUnitsToDieInput = document.getElementById('attNonLyticUnitsToDieInput');
	const attLyticUnitsToLyseInput = document.getElementById('attLyticUnitsToLyseInput');
	const attBaseLysisDelayInput = document.getElementById('attBaseLysisDelayInput');
	const attackerResistanceVsPreyToxinNLInput = document.getElementById('attackerResistanceVsPreyToxinNLInput');
	const attackerResistanceVsPreyToxinLInput = document.getElementById('attackerResistanceVsPreyToxinLInput');
	const attackerAbsorptRateVsPreyToxinNLInput = document.getElementById('attackerAbsorptRateVsPreyToxinNLInput');
	const attackerAbsorptRateVsPreyToxinLInput = document.getElementById('attackerAbsorptRateVsPreyToxinLInput');
	const attackerThresholdVsPreyToxinNLInput = document.getElementById('attackerThresholdVsPreyToxinNLInput');
	const attackerThresholdVsPreyToxinLInput = document.getElementById('attackerThresholdVsPreyToxinLInput');
	// Attacker movement
	const attackerMoveCooldownMinInput = document.getElementById('attackerMoveCooldownMinInput');
	const attackerMoveCooldownMaxInput = document.getElementById('attackerMoveCooldownMaxInput');
	const attackerMoveProbabilityInput = document.getElementById('attackerMoveProbabilityInput');
	const attackerMoveDirectionalityInput = document.getElementById('attackerMoveDirectionalityInput');
	const attackerMovePreyAiAttractionInput = document.getElementById('attackerMovePreyAiAttractionInput');
	const attackerMovePreyAiAttractionThresholdInput = document.getElementById('attackerMovePreyAiAttractionThresholdInput'); // New
	const attackerLysesPerReplicationInput = document.getElementById('attackerLysesPerReplicationInput');
	const attackerReplicationRewardMeanInput = document.getElementById('attackerReplicationRewardMeanInput');
	const attackerReplicationRewardRangeInput = document.getElementById('attackerReplicationRewardRangeInput');

	// Attacker QS
	const attackerQSProductionRateInput = document.getElementById('attackerQSProductionRateInput');
	const attackerQSDegradationRateInput = document.getElementById('attackerQSDegradationRateInput');
	const attackerQSDiffusionRateInput = document.getElementById('attackerQSDiffusionRateInput');
	const attackerQSMidpointInput = document.getElementById('attackerQSMidpointInput');
	const attackerQSCooperativityInput = document.getElementById('attackerQSCooperativityInput');
	// Prey params
	const initialPreyInput = document.getElementById('initialPreyInput');
	const preyReplicationMeanInput = document.getElementById('preyReplicationMeanInput');
	const preyReplicationRangeInput = document.getElementById('preyReplicationRangeInput');
	const preyNonLyticUnitsToDieAttInput = document.getElementById('preyNonLyticUnitsToDieAttInput');
	const preyLyticUnitsToLyseAttInput = document.getElementById('preyLyticUnitsToLyseAttInput');
	const preyBaseLysisDelayAttInput = document.getElementById('preyBaseLysisDelayAttInput');
	const preyNonLyticResistanceAttInput = document.getElementById('preyNonLyticResistanceAttInput');
	const preyLyticResistanceAttInput = document.getElementById('preyLyticResistanceAttInput');
	const preyNonLyticUnitsToDieDefInput = document.getElementById('preyNonLyticUnitsToDieDefInput');
	const preyLyticUnitsToLyseDefInput = document.getElementById('preyLyticUnitsToLyseDefInput');
	const preyBaseLysisDelayDefInput = document.getElementById('preyBaseLysisDelayDefInput');
	const preyNonLyticResistanceDefInput = document.getElementById('preyNonLyticResistanceDefInput');
	const preyLyticResistanceDefInput = document.getElementById('preyLyticResistanceDefInput');
	const lacZPerPreyInput = document.getElementById('lacZPerPreyInput');
	const preyCapsuleSystemEnabledCheckbox = document.getElementById('preyCapsuleSystemEnabledCheckbox');
	const preyCapsuleMaxProtectionInput = document.getElementById('preyCapsuleMaxProtectionInput');
	const preyCapsuleDerepressionMidpointInput = document.getElementById('preyCapsuleDerepressionMidpointInput');
	const preyCapsuleCooperativityInput = document.getElementById('preyCapsuleCooperativityInput');
	const preyCapsuleCooldownMinInput = document.getElementById('preyCapsuleCooldownMinInput');
	const preyCapsuleCooldownMaxInput = document.getElementById('preyCapsuleCooldownMaxInput');
	const preyCapsuleInheritanceCheckbox = document.getElementById('preyCapsuleInheritanceCheckbox');
	const preyToxinNLProductionRateInput = document.getElementById('preyToxinNLProductionRateInput');
	const preyToxinNLDegradationRateInput = document.getElementById('preyToxinNLDegradationRateInput');
	const preyToxinNLDiffusionRateInput = document.getElementById('preyToxinNLDiffusionRateInput');
	const preyToxinLProductionRateInput = document.getElementById('preyToxinLProductionRateInput');
	const preyToxinLDegradationRateInput = document.getElementById('preyToxinLDegradationRateInput');
	const preyToxinLDiffusionRateInput = document.getElementById('preyToxinLDiffusionRateInput');
	const preyToxinTriggerModeSelect = document.getElementById('preyToxinTriggerModeSelect');
	const preyToxinQSDerepressionMidpointInput = document.getElementById('preyToxinQSDerepressionMidpointInput');
	const preyToxinQSCooperativityInput = document.getElementById('preyToxinQSCooperativityInput');
	const preyToxinReleaseOnLysisCheckbox = document.getElementById('preyToxinReleaseOnLysisCheckbox');
	const preyToxinLysisThresholdMinInput = document.getElementById('preyToxinLysisThresholdMinInput');
	const preyToxinLysisThresholdMaxInput = document.getElementById('preyToxinLysisThresholdMaxInput');
	const preyToxinStartProbabilityInput = document.getElementById('preyToxinStartProbabilityInput');
	const preyToxinInitiationThresholdInput = document.getElementById('preyToxinInitiationThresholdInput');
	// Prey movement
	const preyMoveCooldownMinInput = document.getElementById('preyMoveCooldownMinInput');
	const preyMoveCooldownMaxInput = document.getElementById('preyMoveCooldownMaxInput');
	const preyMoveProbabilityInput = document.getElementById('preyMoveProbabilityInput');
	const preyMoveDirectionalityInput = document.getElementById('preyMoveDirectionalityInput');
	// Defender params
	const initialDefendersInput = document.getElementById('initialDefendersInput');
	const defenderReplicationMeanInput = document.getElementById('defenderReplicationMeanInput');
	const defenderReplicationRangeInput = document.getElementById('defenderReplicationRangeInput');
	const defenderSenseChanceInput = document.getElementById('defenderSenseChanceInput');
	const defenderMaxRetaliationsInput = document.getElementById('defenderMaxRetaliationsInput');
	const defenderRandomFireCooldownMinInput = document.getElementById('defenderRandomFireCooldownMinInput');
	const defenderRandomFireCooldownMaxInput = document.getElementById('defenderRandomFireCooldownMaxInput');
	const defenderRandomFireChanceInput = document.getElementById('defenderRandomFireChanceInput');
	const defNonLyticUnitsPerHitInput = document.getElementById('defNonLyticUnitsPerHitInput');
	const defNonLyticDeliveryChanceInput = document.getElementById('defNonLyticDeliveryChanceInput');
	const defLyticUnitsPerHitInput = document.getElementById('defLyticUnitsPerHitInput');
	const defLyticDeliveryChanceInput = document.getElementById('defLyticDeliveryChanceInput');
	const defNonLyticUnitsToDieInput = document.getElementById('defNonLyticUnitsToDieInput');
	const defLyticUnitsToLyseInput = document.getElementById('defLyticUnitsToLyseInput');
	const defBaseLysisDelayInput = document.getElementById('defBaseLysisDelayInput');
	const defNonLyticResistanceInput = document.getElementById('defNonLyticResistanceInput');
	const defLyticResistanceInput = document.getElementById('defLyticResistanceInput');
	const defenderResistanceVsPreyToxinNLInput = document.getElementById('defenderResistanceVsPreyToxinNLInput');
	const defenderResistanceVsPreyToxinLInput = document.getElementById('defenderResistanceVsPreyToxinLInput');
	const defenderAbsorptRateVsPreyToxinNLInput = document.getElementById('defenderAbsorptRateVsPreyToxinNLInput');
	const defenderAbsorptRateVsPreyToxinLInput = document.getElementById('defenderAbsorptRateVsPreyToxinLInput');
	const defenderThresholdVsPreyToxinNLInput = document.getElementById('defenderThresholdVsPreyToxinNLInput');
	const defenderThresholdVsPreyToxinLInput = document.getElementById('defenderThresholdVsPreyToxinLInput');
	// Defender movement
	const defenderMoveCooldownMinInput = document.getElementById('defenderMoveCooldownMinInput');
	const defenderMoveCooldownMaxInput = document.getElementById('defenderMoveCooldownMaxInput');
	const defenderMoveProbabilityInput = document.getElementById('defenderMoveProbabilityInput');
	const defenderMoveDirectionalityInput = document.getElementById('defenderMoveDirectionalityInput');
	const defenderLysesPerReplicationInput = document.getElementById('defenderLysesPerReplicationInput');
	const defenderReplicationRewardMeanInput = document.getElementById('defenderReplicationRewardMeanInput');
	const defenderReplicationRewardRangeInput = document.getElementById('defenderReplicationRewardRangeInput');
	// CPRG reporter settings
	const initialCPRGSubstrateInput = document.getElementById('initialCPRGSubstrateInput');
	const lacZKcatInput = document.getElementById('lacZKcatInput');
	const lacZKmInput = document.getElementById('lacZKmInput');
	// Stats display
	const timeStepsDisplay = document.getElementById('timeStepsDisplay');
	const attackerCountDisplay = document.getElementById('attackerCountDisplay');
	const livePreyCountDisplay = document.getElementById('livePreyCountDisplay');
	const defenderCountDisplay = document.getElementById('defenderCountDisplay');
	const deadLysingAttackersDisplay = document.getElementById('deadLysingAttackersDisplay');
	const deadLysingPreyDisplay = document.getElementById('deadLysingPreyDisplay');
	const deadLysingDefendersDisplay = document.getElementById('deadLysingDefendersDisplay');
	const totalCellCountDisplay = document.getElementById('totalCellCountDisplay');
	const firingsThisStepDisplay = document.getElementById('firingsThisStepDisplay');
	const attKilledThisStepDisplay = document.getElementById('attKilledThisStepDisplay');
	const preyKilledThisStepDisplay = document.getElementById('preyKilledThisStepDisplay');
	const defKilledThisStepDisplay = document.getElementById('defKilledThisStepDisplay');
	const attLysedThisStepDisplay = document.getElementById('attLysedThisStepDisplay');
	const preyLysedThisStepDisplay = document.getElementById('preyLysedThisStepDisplay');
	const defLysedThisStepDisplay = document.getElementById('defLysedThisStepDisplay');
	const cumulativeFiringsDisplay = document.getElementById('cumulativeFiringsDisplay');
	const cumulativeAttKilledDisplay = document.getElementById('cumulativeAttKilledDisplay');
	const cumulativePreyKilledDisplay = document.getElementById('cumulativePreyKilledDisplay');
	const cumulativeDefKilledDisplay = document.getElementById('cumulativeDefKilledDisplay');
	const cumulativeAttLysedDisplay = document.getElementById('cumulativeAttLysedDisplay');
	const cumulativePreyLysedDisplay = document.getElementById('cumulativePreyLysedDisplay');
	const cumulativeDefLysedDisplay = document.getElementById('cumulativeDefLysedDisplay');
	const totalCPRGConvertedDisplay = document.getElementById('totalCPRGConvertedDisplay');
	const totalSpacesDisplay = document.getElementById('totalSpacesDisplay');
	const percentFullDisplay = document.getElementById('percentFullDisplay');
	// Modals
	const reportModalOverlay = document.getElementById('reportModalOverlay');
	const reportModalTitle = document.getElementById('reportModalTitle');
	const reportModalBody = document.getElementById('reportModalBody');
	const closeReportModalButton = document.getElementById('closeReportModalButton');
	const reportOutcome = document.getElementById('reportOutcome');
	const reportDuration = document.getElementById('reportDuration');
	const reportAttackersRemaining = document.getElementById('reportAttackersRemaining');
	const reportLivePreyRemaining = document.getElementById('reportLivePreyRemaining');
	const reportDefendersRemainingContainer = document.getElementById('reportDefendersRemainingContainer');
	const reportDefendersRemaining = document.getElementById('reportDefendersRemaining');
	const reportDeadLysingAttackers = document.getElementById('reportDeadLysingAttackers');
	const reportDeadLysingPrey = document.getElementById('reportDeadLysingPrey');
	const reportDeadLysingDefendersContainer = document.getElementById('reportDeadLysingDefendersContainer');
	const reportDeadLysingDefenders = document.getElementById('reportDeadLysingDefenders');
	const reportCumulativeFirings = document.getElementById('reportCumulativeFirings');
	const reportCumulativeAttKilled = document.getElementById('reportCumulativeAttKilled');
	const reportCumulativePreyKilled = document.getElementById('reportCumulativePreyKilled');
	const reportCumulativeDefKilledContainer = document.getElementById('reportCumulativeDefKilledContainer');
	const reportCumulativeDefKilled = document.getElementById('reportCumulativeDefKilled');
	const reportCumulativeAttLysed = document.getElementById('reportCumulativeAttLysed');
	const reportCumulativePreyLysed = document.getElementById('reportCumulativePreyLysed');
	const reportCumulativeDefLysedContainer = document.getElementById('reportCumulativeDefLysedContainer');
	const reportCumulativeDefLysed = document.getElementById('reportCumulativeDefLysed');
	const reportTotalCPRGConverted = document.getElementById('reportTotalCPRGConverted');
	const openHelpModalButton = document.getElementById('openHelpModal');
	const helpModalOverlay = document.getElementById('helpModalOverlay');
	const closeHelpModalButton = document.getElementById('closeHelpModalButton');
	const openLiteratureModalButton = document.getElementById('openLiteratureModal'); // New
	const literatureModalOverlay = document.getElementById('literatureModalOverlay'); // New
	const closeLiteratureModalButton = document.getElementById('closeLiteratureModalButton'); // New
	const viewGraphButton = document.getElementById('viewGraphButton');
	const loadStateGroup = document.getElementById('loadStateGroup'); // NEW
	const loadStepNumberInput = document.getElementById('loadStepNumberInput'); // NEW
	const loadArenaStateToManualButton = document.getElementById('loadArenaStateToManualButton'); // NEW
	const graphModalOverlay = document.getElementById('graphModalOverlay');
	const closeGraphModalButton = document.getElementById('closeGraphModalButton');

	let simulationChart = null;
	// Presets Modal
	const openPresetsModalButton = document.getElementById('openPresetsModalButton');
	const presetsModalOverlay = document.getElementById('presetsModalOverlay');
	const closePresetsModalButton = document.getElementById('closePresetsModalButton');
	const presetsModalBody = document.getElementById('presetsModalBody');
	const applyActivePresetButton = document.getElementById('applyActivePresetButton');
	// Preset Group 1: Density
	const densityFillSlider = document.getElementById('densityFillSlider');
	const densityFillDisplay = document.getElementById('densityFillDisplay');
	const densityAttPreyRatioSlider = document.getElementById('densityAttPreyRatioSlider');
	const densityRatioDisplay = document.getElementById('densityRatioDisplay');
	// Preset Group 2: Sensitivity
	const sensitivityFillSlider = document.getElementById('sensitivityFillSlider');
	const sensitivityFillDisplay = document.getElementById('sensitivityFillDisplay');
	const sensitivityAttPreyRatioSlider = document.getElementById('sensitivityAttPreyRatioSlider');
	const sensitivityRatioDisplay = document.getElementById('sensitivityRatioDisplay');
	// Preset Group 3: Contact & Kin Exclusion
	const contactKinContactSensingSlider = document.getElementById('contactKinContactSensingSlider');
	const contactKinContactSensingDisplay = document.getElementById('contactKinContactSensingDisplay');
	const contactKinKinExclusionSlider = document.getElementById('contactKinKinExclusionSlider');
	const contactKinKinExclusionDisplay = document.getElementById('contactKinKinExclusionDisplay');
	const contactKinFillSlider = document.getElementById('contactKinFillSlider');
	const contactKinFillDisplay = document.getElementById('contactKinFillDisplay');
	const contactKinAttPreyRatioSlider = document.getElementById('contactKinAttPreyRatioSlider');
	const contactKinRatioDisplay = document.getElementById('contactKinRatioDisplay');
	// Preset Group 4: Tit-for-Tat
	const titfortatFillSlider = document.getElementById('titfortatFillSlider');
	const titfortatFillDisplay = document.getElementById('titfortatFillDisplay');
	// Preset Group 5: Capsule
	const capsuleProtectionSlider = document.getElementById('capsuleProtectionSlider');
	const capsuleProtectionDisplay = document.getElementById('capsuleProtectionDisplay');
	const capsuleTimeSlider = document.getElementById('capsuleTimeSlider');
	const capsuleTimeDisplay = document.getElementById('capsuleTimeDisplay');
	const capsuleFillSlider = document.getElementById('capsuleFillSlider');
	const capsuleFillDisplay = document.getElementById('capsuleFillDisplay');
	const capsuleAttPreyRatioSlider = document.getElementById('capsuleAttPreyRatioSlider');
	const capsuleRatioDisplay = document.getElementById('capsuleRatioDisplay');
	const capsuleInheritanceCheckbox = document.getElementById('capsuleInheritanceCheckbox');
	// Preset Group 6: Predation
	const predationLysesPerRepSlider = document.getElementById('predationLysesPerRepSlider');
	const predationLysesPerRepDisplay = document.getElementById('predationLysesPerRepDisplay');
	const predationFillSlider = document.getElementById('predationFillSlider');
	const predationFillDisplay = document.getElementById('predationFillDisplay');
	const predationAttPreyRatioSlider = document.getElementById('predationAttPreyRatioSlider');
	const predationRatioDisplay = document.getElementById('predationRatioDisplay');
	// Preset Group 7: Movement
	const movementPreyAiProdSlider = document.getElementById('movementPreyAiProdSlider');
	const movementPreyAiProdDisplay = document.getElementById('movementPreyAiProdDisplay');
	const movementAttMoveProbSlider = document.getElementById('movementAttMoveProbSlider');
	const movementAttMoveProbDisplay = document.getElementById('movementAttMoveProbDisplay');
	const movementAttMoveDirSlider = document.getElementById('movementAttMoveDirSlider');
	const movementAttMoveDirDisplay = document.getElementById('movementAttMoveDirDisplay');
	const movementArenaRadiusSlider = document.getElementById('movementArenaRadiusSlider');
	const movementArenaRadiusDisplay = document.getElementById('movementArenaRadiusDisplay');
	const movementFillSlider = document.getElementById('movementFillSlider');
	const movementFillDisplay = document.getElementById('movementFillDisplay');
	const movementAttPreyRatioSlider = document.getElementById('movementAttPreyRatioSlider');
	const movementRatioDisplay = document.getElementById('movementRatioDisplay');
	// Preset Group 8: Quorum Sensing
	const attackerQSProdSlider = document.getElementById('attackerQSProdSlider');
	const attackerQSProdDisplay = document.getElementById('attackerQSProdDisplay');
	const attackerQSKSlider = document.getElementById('attackerQSKSlider');
	const attackerQSKDisplay = document.getElementById('attackerQSKDisplay');
	const attackerQSNSlider = document.getElementById('attackerQSNSlider');
	const attackerQSNDisplay = document.getElementById('attackerQSNDisplay');
	const preyQSProdSlider = document.getElementById('preyQSProdSlider');
	const preyQSProdDisplay = document.getElementById('preyQSProdDisplay');
	const preyQSKSlider = document.getElementById('preyQSKSlider');
	const preyQSKDisplay = document.getElementById('preyQSKDisplay');
	const preyQSNSlider = document.getElementById('preyQSNSlider');
	const preyQSNDisplay = document.getElementById('preyQSNDisplay');
	const attackerQSArenaFillSlider = document.getElementById('attackerQSArenaFillSlider');
	const attackerQSArenaFillDisplay = document.getElementById('attackerQSArenaFillDisplay');
	const attackerQSAttPreyRatioSlider = document.getElementById('attackerQSAttPreyRatioSlider');
	const attackerQSRatioDisplay = document.getElementById('attackerQSRatioDisplay');
	const preyQSInheritCapsuleCheckbox = document.getElementById('preyQSInheritCapsuleCheckbox');

	// Preset Group 9: Prey Toxin Production
	const preyToxinArenaRadiusSlider = document.getElementById('preyToxinArenaRadiusSlider');
	const preyToxinArenaRadiusDisplay = document.getElementById('preyToxinArenaRadiusDisplay');
	const preyToxinFillSlider = document.getElementById('preyToxinFillSlider');
	const preyToxinFillDisplay = document.getElementById('preyToxinFillDisplay');
	const preyToxinAttPreyRatioSlider = document.getElementById('preyToxinAttPreyRatioSlider');
	const preyToxinRatioDisplay = document.getElementById('preyToxinRatioDisplay');
	const preyToxinStartProbabilitySlider = document.getElementById('preyToxinStartProbabilitySlider');
	const preyToxinStartProbabilityDisplay = document.getElementById('preyToxinStartProbabilityDisplay');
	const preyToxinNLProdSlider = document.getElementById('preyToxinNLProdSlider');
	const preyToxinNLProdDisplay = document.getElementById('preyToxinNLProdDisplay');
	const preyToxinLProdSlider = document.getElementById('preyToxinLProdSlider');
	const preyToxinLProdDisplay = document.getElementById('preyToxinLProdDisplay');

	// Preset Group 10: Battle Royale
	const brArenaRadiusSlider = document.getElementById('brArenaRadiusSlider');
	const brArenaRadiusDisplay = document.getElementById('brArenaRadiusDisplay');
	const brFillSlider = document.getElementById('brFillSlider');
	const brFillDisplay = document.getElementById('brFillDisplay');
	const brAttackerPercentSlider = document.getElementById('brAttackerPercentSlider');
	const brAttackerPercentDisplay = document.getElementById('brAttackerPercentDisplay');
	const brAttackerPercentMaxDisplay = document.getElementById('brAttackerPercentMaxDisplay');
	const brDefenderPercentSlider = document.getElementById('brDefenderPercentSlider');
	const brDefenderPercentDisplay = document.getElementById('brDefenderPercentDisplay');
	const brDefenderPercentMaxDisplay = document.getElementById('brDefenderPercentMaxDisplay');
	const brMixDisplay = document.getElementById('brMixDisplay');
	// Sliders
	const brAttMovementSlider = document.getElementById('brAttMovementSlider');
	const brAttMovementDisplay = document.getElementById('brAttMovementDisplay');
	const brDefSelectivitySlider = document.getElementById('brDefSelectivitySlider');
	const brDefSelectivityDisplay = document.getElementById('brDefSelectivityDisplay');
	// Checkboxes
	const brAttQsCheckbox = document.getElementById('brAttQsCheckbox');
	const brAttKinCheckbox = document.getElementById('brAttKinCheckbox');
	const brAttContactCheckbox = document.getElementById('brAttContactCheckbox');
	const brAttPredationCheckbox = document.getElementById('brAttPredationCheckbox');
	const brPreyMovementCheckbox = document.getElementById('brPreyMovementCheckbox');
	const brPreyAiCheckbox = document.getElementById('brPreyAiCheckbox');
	const brPreyCapsuleCheckbox = document.getElementById('brPreyCapsuleCheckbox');
	const brPreyCapsuleInheritCheckbox = document.getElementById('brPreyCapsuleInheritCheckbox');
	const brPreyToxinCheckbox = document.getElementById('brPreyToxinCheckbox');
	const brPreyToxinStartProbabilitySlider = document.getElementById('brPreyToxinStartProbabilitySlider');
	const brPreyToxinStartProbabilityDisplay = document.getElementById('brPreyToxinStartProbabilityDisplay');
	const brDefMovementCheckbox = document.getElementById('brDefMovementCheckbox');
	const brDefPredationCheckbox = document.getElementById('brDefPredationCheckbox');
	
	const parameterToElementIdMap = {
		"Arena_Radius": "arenaGridRadiusInput",
		"Simulation_Duration_Minutes": "totalSimulationMinutesInput",
		"Simulation_Step_Delay_ms": "simulationSpeedInput",
		"Simulation_Render_Rate_every_N_steps": "renderRateInput",
		"Simulation_History_Record_Rate": "historyRecordRateInput",
	    "Simulation_Seed": "simulationSeedInput",
		"Arena_State_Export_Enabled": "saveArenaStatesCheckbox",
        "Full_State_History_Enabled": "saveFullHistoryCheckbox",
		"Image_Export_Enabled": "saveImagesCheckbox",
		"Image_Export_Size_px": "imageExportWidthInput",
		"Image_Buffer_Size_Limit_MB": "imageBufferSizeLimitInput",
        "History_Buffer_Size_Limit_MB": "historyBufferSizeLimitInput",
	    "Arena_State_Buffer_Size_Limit_MB": "arenaStateBufferSizeLimitInput",
		"Attacker_Initial_Count": "initialAttackersInput",
		"Attacker_Replication_Mean_min": "attackerReplicationMeanInput",
		"Attacker_Replication_Range_min": "attackerReplicationRangeInput",
		"Attacker_T6SS_Fire_Cooldown_Min_min": "t6ssFireCooldownMinInput",
		"Attacker_T6SS_Fire_Cooldown_Max_min": "t6ssFireCooldownMaxInput",
		"Attacker_T6SS_Precision_Percent": "attackerPrecisionInput",
		"Attacker_T6SS_Contact_Sensing_Bias_Percent": "attackerContactSensingBiasInput",
		"Attacker_T6SS_Kin_Exclusion_Percent": "attackerKinExclusionInput",
		"Attacker_T6SS_Kin_Exclusion_Penalty_min": "attackerKinExclusionPenaltyInput",
		"Attacker_T6SS_NL_Units_per_Hit": "attNonLyticUnitsPerHitInput",
		"Attacker_T6SS_NL_Delivery_Chance_Percent": "attNonLyticDeliveryChanceInput",
		"Attacker_T6SS_L_Units_per_Hit": "attLyticUnitsPerHitInput",
		"Attacker_T6SS_L_Delivery_Chance_Percent": "attLyticDeliveryChanceInput",
		"Attacker_Sensitivity_NL_Units_to_Die": "attNonLyticUnitsToDieInput",
		"Attacker_Sensitivity_L_Units_to_Lyse": "attLyticUnitsToLyseInput",
		"Attacker_Sensitivity_Base_Lysis_Delay_min": "attBaseLysisDelayInput",
		"Attacker_Movement_Cooldown_Min_min": "attackerMoveCooldownMinInput",
		"Attacker_Movement_Cooldown_Max_min": "attackerMoveCooldownMaxInput",
		"Attacker_Movement_Probability_Percent": "attackerMoveProbabilityInput",
		"Attacker_Movement_Directionality_Percent": "attackerMoveDirectionalityInput",
		"Attacker_Movement_Prey_AI_Attraction_Percent": "attackerMovePreyAiAttractionInput",
		"Attacker_Movement_Prey_AI_Attraction_Threshold": "attackerMovePreyAiAttractionThresholdInput",
		"Attacker_QS_Production_Rate_per_min": "attackerQSProductionRateInput",
		"Attacker_QS_Degradation_Rate_Percent_per_min": "attackerQSDegradationRateInput",
		"Attacker_QS_Diffusion_Rate": "attackerQSDiffusionRateInput",
		"Attacker_QS_Activation_Midpoint_K": "attackerQSMidpointInput",
		"Attacker_QS_Cooperativity_n": "attackerQSCooperativityInput",
        "Attacker_Replication_Reward_Lyses_per_Reward": "attackerLysesPerReplicationInput",
        "Attacker_Replication_Reward_Mean_min": "attackerReplicationRewardMeanInput",
        "Attacker_Replication_Reward_Range_min": "attackerReplicationRewardRangeInput",
		"Prey_Initial_Count": "initialPreyInput",
		"Prey_Replication_Mean_min": "preyReplicationMeanInput",
		"Prey_Replication_Range_min": "preyReplicationRangeInput",
		"Prey_Sensitivity_vs_Att_NL_Units_to_Die": "preyNonLyticUnitsToDieAttInput",
		"Prey_Sensitivity_vs_Att_L_Units_to_Lyse": "preyLyticUnitsToLyseAttInput",
		"Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min": "preyBaseLysisDelayAttInput",
		"Prey_Resistance_vs_Att_NL_Percent": "preyNonLyticResistanceAttInput",
		"Prey_Resistance_vs_Att_L_Percent": "preyLyticResistanceAttInput",
		"Prey_Sensitivity_vs_Def_NL_Units_to_Die": "preyNonLyticUnitsToDieDefInput",
		"Prey_Sensitivity_vs_Def_L_Units_to_Lyse": "preyLyticUnitsToLyseDefInput",
		"Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min": "preyBaseLysisDelayDefInput",
		"Prey_Resistance_vs_Def_NL_Percent": "preyNonLyticResistanceDefInput",
		"Prey_Resistance_vs_Def_L_Percent": "preyLyticResistanceDefInput",
		"Prey_LacZ_Units_per_Lysis": "lacZPerPreyInput",
		"Prey_Movement_Cooldown_Min_min": "preyMoveCooldownMinInput",
		"Prey_Movement_Cooldown_Max_min": "preyMoveCooldownMaxInput",
		"Prey_Movement_Probability_Percent": "preyMoveProbabilityInput",
		"Prey_Movement_Directionality_Percent": "preyMoveDirectionalityInput",
	    "Prey_QS_Production_Rate_per_min": "preyQSProductionRateInput",
	    "Prey_QS_Degradation_Rate_Percent_per_min": "preyQSDegradationRateInput",
	    "Prey_QS_Diffusion_Rate": "preyQSDiffusionRateInput",
		"Prey_Capsule_System_Enabled": "preyCapsuleSystemEnabledCheckbox",
		"Prey_Capsule_Max_Protection_Percent": "preyCapsuleMaxProtectionInput",
		"Prey_Capsule_Derepression_Midpoint_K": "preyCapsuleDerepressionMidpointInput",
	    "Prey_Capsule_Cooperativity_n": "preyCapsuleCooperativityInput",
		"Prey_Capsule_Cooldown_Min_min": "preyCapsuleCooldownMinInput",
		"Prey_Capsule_Cooldown_Max_min": "preyCapsuleCooldownMaxInput",
		"Prey_Capsule_Inheritance_On_Division": "preyCapsuleInheritanceCheckbox",
		"Defender_Initial_Count": "initialDefendersInput",
		"Defender_Replication_Mean_min": "defenderReplicationMeanInput",
		"Defender_Replication_Range_min": "defenderReplicationRangeInput",
		"Defender_Retaliation_Sense_Chance_Percent": "defenderSenseChanceInput",
		"Defender_Retaliation_Max_Shots": "defenderMaxRetaliationsInput",
		"Defender_Random_Fire_Cooldown_Min_min": "defenderRandomFireCooldownMinInput",
		"Defender_Random_Fire_Cooldown_Max_min": "defenderRandomFireCooldownMaxInput",
		"Defender_Random_Fire_Chance_Percent": "defenderRandomFireChanceInput",
		"Defender_T6SS_NL_Units_per_Hit": "defNonLyticUnitsPerHitInput",
		"Defender_T6SS_NL_Delivery_Chance_Percent": "defNonLyticDeliveryChanceInput",
		"Defender_T6SS_L_Units_per_Hit": "defLyticUnitsPerHitInput",
		"Defender_T6SS_L_Delivery_Chance_Percent": "defLyticDeliveryChanceInput",
		"Defender_Sensitivity_vs_Att_NL_Units_to_Die": "defNonLyticUnitsToDieInput",
		"Defender_Sensitivity_vs_Att_L_Units_to_Lyse": "defLyticUnitsToLyseInput",
		"Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min": "defBaseLysisDelayInput",
		"Defender_Resistance_vs_Att_NL_Percent": "defNonLyticResistanceInput",
		"Defender_Resistance_vs_Att_L_Percent": "defLyticResistanceInput",
		"Defender_Movement_Cooldown_Min_min": "defenderMoveCooldownMinInput",
		"Defender_Movement_Cooldown_Max_min": "defenderMoveCooldownMaxInput",
		"Defender_Movement_Probability_Percent": "defenderMoveProbabilityInput",
		"Defender_Movement_Directionality_Percent": "defenderMoveDirectionalityInput",
        "Defender_Replication_Reward_Lyses_per_Reward": "defenderLysesPerReplicationInput",
        "Defender_Replication_Reward_Mean_min": "defenderReplicationRewardMeanInput",
        "Defender_Replication_Reward_Range_min": "defenderReplicationRewardRangeInput",
		"CPRG_Initial_Substrate_Units": "initialCPRGSubstrateInput",
		"CPRG_LacZ_kcat_Units_per_min_per_LacZ": "lacZKcatInput",
		"CPRG_LacZ_Km_Units": "lacZKmInput",
		"Prey_Toxin_NL_Production_Rate_per_min": "preyToxinNLProductionRateInput",
		"Prey_Toxin_NL_Degradation_Rate_Percent_per_min": "preyToxinNLDegradationRateInput",
		"Prey_Toxin_NL_Diffusion_Rate": "preyToxinNLDiffusionRateInput",
		"Prey_Toxin_L_Production_Rate_per_min": "preyToxinLProductionRateInput",
		"Prey_Toxin_L_Degradation_Rate_Percent_per_min": "preyToxinLDegradationRateInput",
		"Prey_Toxin_L_Diffusion_Rate": "preyToxinLDiffusionRateInput",
		"Prey_Toxin_Trigger_Mode": "preyToxinTriggerModeSelect",
		"Prey_Toxin_QS_Derepression_Midpoint_K": "preyToxinQSDerepressionMidpointInput",
		"Prey_Toxin_QS_Cooperativity_n": "preyToxinQSCooperativityInput",
		"Prey_Toxin_Release_On_Lysis": "preyToxinReleaseOnLysisCheckbox",
		"Prey_Toxin_Lysis_Threshold_Min": "preyToxinLysisThresholdMinInput",
		"Prey_Toxin_Lysis_Threshold_Max": "preyToxinLysisThresholdMaxInput",
		"Prey_Toxin_Start_Probability_Percent": "preyToxinStartProbabilityInput",
		"Prey_Toxin_Initiation_Threshold": "preyToxinInitiationThresholdInput",
		"Attacker_Resistance_vs_Prey_Toxin_NL_Percent": "attackerResistanceVsPreyToxinNLInput",
		"Attacker_Resistance_vs_Prey_Toxin_L_Percent": "attackerResistanceVsPreyToxinLInput",
		"Attacker_Prey_Toxin_NL_Threshold": "attackerThresholdVsPreyToxinNLInput",
		"Attacker_Prey_Toxin_L_Threshold": "attackerThresholdVsPreyToxinLInput",
		"Attacker_Prey_Toxin_NL_Absorption_Rate_Percent": "attackerAbsorptRateVsPreyToxinNLInput",
		"Attacker_Prey_Toxin_L_Absorption_Rate_Percent": "attackerAbsorptRateVsPreyToxinLInput",
		"Defender_Resistance_vs_Prey_Toxin_NL_Percent": "defenderResistanceVsPreyToxinNLInput",
		"Defender_Resistance_vs_Prey_Toxin_L_Percent": "defenderResistanceVsPreyToxinLInput",
		"Defender_Prey_Toxin_NL_Threshold": "defenderThresholdVsPreyToxinNLInput",
		"Defender_Prey_Toxin_L_Threshold": "defenderThresholdVsPreyToxinLInput",
		"Defender_Prey_Toxin_NL_Absorption_Rate_Percent": "defenderAbsorptRateVsPreyToxinNLInput",
		"Defender_Prey_Toxin_L_Absorption_Rate_Percent": "defenderAbsorptRateVsPreyToxinLInput"
	};

	// This is the single source of truth for all simulation parameters.
	// It is applied on page load to set the default state.
	// All constants are in config.js
	const SIMULATION_DEFAULTS = AppConfig.defaults;

	// This table lists *only* the parameters that *differ* from the baseline.
	// All constants are in config.js
	const PRESET_OVERRIDES = AppConfig.baselineOverrides;
	
	// This schema is CRUCIAL for saving and loading space-efficiently.
	// --- Mappings to convert repetitive strings to integers for space efficiency ---
	const TYPE_TO_INT = { 'attacker': 0, 'prey': 1, 'defender': 2, 'barrier': 3 };
	const INT_TO_TYPE = ['attacker', 'prey', 'defender', 'barrier'];

	// ---  The schema is updated to store the numerical part of the ID ---
	const CELL_SCHEMA = [
		'q', 'r', 'type', 'id_num', // 'id' is now 'id_num'
		'movementCooldown', 'replicationCooldown',
		'accumulatedNonLyticToxins', 'accumulatedLyticToxins',
		'accumulatedPreyToxinNL', 'accumulatedPreyToxinL',
		'isDead', 'isLysing', 'lysisTimer', 'isEffectivelyGone',
		// Attacker-specific
		't6ssFireCooldownTimer',
		// Defender-specific
		'sensedAttackFromKey', 'isRetaliating', 'retaliationTargetKey',
		'retaliationsRemainingThisBurst', 'currentMaxRetaliationsForBurst',
		't6ssRandomFireCooldownTimer',
		// Prey-specific
		'capsuleLayers', 'capsuleCooldown', 'isFormingCapsule',
		'kills', 'lyses',
		'claimedReplicationRewards',
		'internalPreyToxinNL', 'internalPreyToxinL', 'isPreyToxinProducer',
		'preyToxinLysisThreshold',
		'continuousToxinProduced'
	];

	let rng; // This will hold our PRNG instance

	// --- Optimized Struct-of-Arrays Wrappers ---
	class CellMap extends Map {
		constructor(radius) {
			super();
			this.radius = radius || 0;
			this.width = (this.radius * 2) + 1;
			this.maxCells = this.width * this.width;
			this.grid = new Array(this.maxCells);
			this.barrierMask = new Uint8Array(this.maxCells);
			this.insertionList = [];
			this._size = 0;
			this.sortedActiveCells = [];
			this._pendingSortedInserts = [];
			this._sortedDirty = false;
			this.barrierCount = 0;
			this.allInBounds = true;
		}
		get size() { return this._size; }
		getIndex(q, r) { if (q < -this.radius || q > this.radius || r < -this.radius || r > this.radius) return -1; return (q + this.radius) * this.width + (r + this.radius); }
		clear() {
			super.clear();
			this.grid = new Array(this.maxCells);
			this.barrierMask.fill(0);
			this.insertionList = [];
			this._size = 0;
			this.sortedActiveCells = [];
			this._pendingSortedInserts = [];
			this._sortedDirty = false;
			this.barrierCount = 0;
			this.allInBounds = true;
		}
		_fastIdx(key) {
			const comma = key.indexOf(',');
			return this.getIndex(+(key.slice(0, comma)), +(key.slice(comma + 1)));
		}
		has(key) {
			const idx = this._fastIdx(key);
			return idx >= 0 && idx < this.maxCells && this.grid[idx] !== undefined;
		}
		get(key) {
			const idx = this._fastIdx(key);
			return (idx >= 0 && idx < this.maxCells) ? this.grid[idx] : undefined;
		}
		getByCoords(q, r) {
			const idx = this.getIndex(q, r);
			if (idx >= 0 && idx < this.maxCells) return this.grid[idx];
			return undefined;
		}
		set(key, cell) {
			const idx = this.getIndex(cell.q, cell.r);
			if (idx < 0 || idx >= this.maxCells) return this;
			if (!isWithinHexBounds(cell.q, cell.r, this.radius)) this.allInBounds = false;

			const prev = this.grid[idx];
			if (prev === cell) {
				if (cell._ownerMap !== this) {
					cell._ownerMap = this;
					cell._inSortedList = true;
					if (!cell._inPendingSort) {
						cell._inPendingSort = true;
						this._pendingSortedInserts.push(cell);
					}
				}
				return this;
			}

			if (prev !== undefined) {
				if (prev.type === 'barrier') {
					this.barrierCount--;
					this.barrierMask[idx] = 0;
				}
				const slot = prev._insertIdx;
				if (slot >= 0 && prev._ownerMap === this) {
					this.insertionList[slot] = cell;
					cell._insertIdx = slot;
					prev._insertIdx = -1;
				} else {
					cell._insertIdx = this.insertionList.length;
					this.insertionList.push(cell);
				}
				if (prev._inSortedList && prev._ownerMap === this) {
					prev._inSortedList = false;
					prev._ownerMap = null;
					this._sortedDirty = true;
				}
			} else {
				this._size++;
				cell._insertIdx = this.insertionList.length;
				this.insertionList.push(cell);
			}

			this.grid[idx] = cell;
			if (cell && cell.type === 'barrier') {
				this.barrierCount++;
				this.barrierMask[idx] = 1;
			}

			if (!cell._inSortedList || cell._ownerMap !== this) {
				cell._ownerMap = this;
				cell._inSortedList = true;
				if (!cell._inPendingSort) {
					cell._inPendingSort = true;
					this._pendingSortedInserts.push(cell);
				}
			}
			return this;
		}
		move(fromKey, toQ, toR, toKey, cell) {
			const newIdx = this.getIndex(toQ, toR);
			if (newIdx < 0 || newIdx >= this.maxCells) return false;
			if (!isWithinHexBounds(toQ, toR, this.radius)) this.allInBounds = false;
			const oldIdx = this.getIndex(cell.q, cell.r);
			if (oldIdx >= 0 && oldIdx < this.maxCells) {
				this.grid[oldIdx] = undefined;
			}
			cell.q = toQ;
			cell.r = toR;
			cell.key = toKey;
			this.grid[newIdx] = cell;
			if (cell._insertIdx >= 0) {
				this.insertionList[cell._insertIdx] = null;
			}
			cell._insertIdx = this.insertionList.length;
			this.insertionList.push(cell);
			return true;
		}
		deleteDeferredSort(key, cell) {
			let idx = -1;
			if (cell) {
				idx = this.getIndex(cell.q, cell.r);
			} else {
				idx = this._fastIdx(key);
				cell = (idx >= 0 && idx < this.maxCells) ? this.grid[idx] : undefined;
			}
			if (cell) {
				if (cell._inSortedList) {
					cell._inSortedList = false;
					this._sortedDirty = true;
				}
				cell._ownerMap = null;
				if (cell._insertIdx >= 0 && this.insertionList[cell._insertIdx] === cell) {
					this.insertionList[cell._insertIdx] = null;
					cell._insertIdx = -1;
				}
			}
			if (idx >= 0 && idx < this.maxCells && this.grid[idx] !== undefined) {
				if (this.grid[idx].type === 'barrier') {
					this.barrierCount--;
					this.barrierMask[idx] = 0;
				}
				this.grid[idx] = undefined;
				this._size--;
				return true;
			}
			return false;
		}
		delete(key) {
			const idx = this._fastIdx(key);
			if (idx < 0 || idx >= this.maxCells) return false;
			const cell = this.grid[idx];
			if (cell === undefined) return false;
			if (cell.type === 'barrier') {
				this.barrierCount--;
				this.barrierMask[idx] = 0;
			}
			this.grid[idx] = undefined;
			this._size--;
			if (cell._insertIdx >= 0 && this.insertionList[cell._insertIdx] === cell) {
				this.insertionList[cell._insertIdx] = null;
				cell._insertIdx = -1;
			}
			if (cell._inSortedList) {
				cell._inSortedList = false;
				this._sortedDirty = true;
			}
			cell._ownerMap = null;
			return true;
		}
		flushSortedActiveCells() {
			const hasPending = this._pendingSortedInserts.length > 0;
			if (!this._sortedDirty && !hasPending) return this.sortedActiveCells;

			let base = this.sortedActiveCells;
			if (this._sortedDirty) {
				let w = 0;
				const bLen = base.length;
				for (let i = 0; i < bLen; i++) {
					const c = base[i];
					if (c._inSortedList && c._ownerMap === this) {
						base[w++] = c;
					}
				}
				base.length = w;
				this._sortedDirty = false;
			}

			if (hasPending) {
				const rawPending = this._pendingSortedInserts;
				let pCount = 0;
				for (let i = 0; i < rawPending.length; i++) {
					const c = rawPending[i];
					c._inPendingSort = false;
					if (c._inSortedList && c._ownerMap === this) {
						rawPending[pCount++] = c;
					}
				}
				rawPending.length = pCount;
				if (pCount > 0) {
					if (pCount > 1) {
						rawPending.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
					}
					const bLen = base.length;
					if (bLen === 0) {
						this.sortedActiveCells = rawPending.slice();
					} else {
						const merged = new Array(bLen + pCount);
						let bi = 0, pi = 0, mi = 0;
						while (bi < bLen && pi < pCount) {
							if (base[bi].id < rawPending[pi].id) {
								merged[mi++] = base[bi++];
							} else {
								merged[mi++] = rawPending[pi++];
							}
						}
						while (bi < bLen) merged[mi++] = base[bi++];
						while (pi < pCount) merged[mi++] = rawPending[pi++];
						this.sortedActiveCells = merged;
					}
				}
				rawPending.length = 0;
			}
			return this.sortedActiveCells;
		}
		compactInsertionList() {
			const arr = this.insertionList;
			const len = arr.length;
			let w = 0;
			for (let i = 0; i < len; i++) {
				const c = arr[i];
				if (c !== null) {
					c._insertIdx = w;
					arr[w++] = c;
				}
			}
			arr.length = w;
		}
		forEach(callback, thisArg) {
			const arr = this.insertionList;
			for (let i = 0; i < arr.length; i++) {
				const c = arr[i];
				if (c !== null) {
					callback.call(thisArg, c, c.key, this);
				}
			}
		}
		*values() {
			const arr = this.insertionList;
			for (let i = 0; i < arr.length; i++) {
				const c = arr[i];
				if (c !== null) yield c;
			}
		}
		*entries() {
			const arr = this.insertionList;
			for (let i = 0; i < arr.length; i++) {
				const c = arr[i];
				if (c !== null) yield [c.key, c];
			}
		}
		[Symbol.iterator]() { return this.entries(); }
		compact() {
			if (this.insertionList.length > (this._size * 2 + 64)) {
				this.compactInsertionList();
			}
		}
	}

	class FloatGrid {
		constructor(radius) {
			this.radius = radius || 0;
			this.width = (this.radius * 2) + 1;
			this.maxCells = this.width * this.width;
			this.grid = new Float64Array(this.maxCells);
			this.nextGrid = new Float64Array(this.maxCells);
			this.hasNonZero = false;
			this.minQ = 1; this.maxQ = 0;
			this.minR = 1; this.maxR = 0;
			this.prevMinQ = 1; this.prevMaxQ = 0;
			this.prevMinR = 1; this.prevMaxR = 0;
		}
		getIndex(q, r) { if (q < -this.radius || q > this.radius || r < -this.radius || r > this.radius) return -1; return (q + this.radius) * this.width + (r + this.radius); }
		clear() {
			this.grid.fill(0);
			this.nextGrid.fill(0);
			this.hasNonZero = false;
			this.minQ = 1; this.maxQ = 0;
			this.minR = 1; this.maxR = 0;
			this.prevMinQ = 1; this.prevMaxQ = 0;
			this.prevMinR = 1; this.prevMaxR = 0;
		}
		_expandBounds(q, r) {
			if (!this.hasNonZero) {
				this.hasNonZero = true;
				this.minQ = this.maxQ = q;
				this.minR = this.maxR = r;
			} else {
				if (q < this.minQ) this.minQ = q;
				if (q > this.maxQ) this.maxQ = q;
				if (r < this.minR) this.minR = r;
				if (r > this.maxR) this.maxR = r;
			}
		}
		_fastIndex(key) {
			const comma = key.indexOf(',');
			const q = +(key.slice(0, comma));
			const r = +(key.slice(comma + 1));
			return this.getIndex(q, r);
		}
		has(key) {
			const idx = this._fastIndex(key);
			return idx >= 0 && idx < this.maxCells;
		}
		getByCoords(q, r) {
			const idx = this.getIndex(q, r);
			return (idx >= 0 && idx < this.maxCells) ? this.grid[idx] : 0;
		}
		setByCoords(q, r, value) {
			const idx = this.getIndex(q, r);
			if (idx >= 0 && idx < this.maxCells) {
				this.grid[idx] = value;
				if (value > 0) this._expandBounds(q, r);
			}
			return this;
		}
		get(key) {
			const idx = this._fastIndex(key);
			return (idx >= 0 && idx < this.maxCells) ? this.grid[idx] : 0;
		}
		set(key, value) {
			const comma = key.indexOf(',');
			const q = +(key.slice(0, comma));
			const r = +(key.slice(comma + 1));
			const idx = this.getIndex(q, r);
			if (idx >= 0 && idx < this.maxCells) {
				this.grid[idx] = value;
				if (value > 0) this._expandBounds(q, r);
			}
			return this;
		}
		forEach(callback) {
			if (!this.hasNonZero || this.minQ > this.maxQ) return;
			const rad = this.radius;
			const w = this.width;
			const kCache = (coordKeyCache && coordKeyCache.length === this.maxCells) ? coordKeyCache : null;
			for (let q = this.minQ; q <= this.maxQ; q++) {
				const rMin = Math.max(this.minR, -rad, -q - rad);
				const rMax = Math.min(this.maxR, rad, -q + rad);
				const rowBase = (q + rad) * w + rad;
				for (let r = rMin; r <= rMax; r++) {
					const idx = rowBase + r;
					const val = this.grid[idx];
					if (val > 0) callback(val, kCache ? kCache[idx] : `${q},${r}`, this);
				}
			}
		}
		entries() {
			if (!this.hasNonZero || this.minQ > this.maxQ) return [];
			const entriesArr = [];
			const rad = this.radius;
			const w = this.width;
			const kCache = (coordKeyCache && coordKeyCache.length === this.maxCells) ? coordKeyCache : null;
			for (let q = this.minQ; q <= this.maxQ; q++) {
				const rMin = Math.max(this.minR, -rad, -q - rad);
				const rMax = Math.min(this.maxR, rad, -q + rad);
				const rowBase = (q + rad) * w + rad;
				for (let r = rMin; r <= rMax; r++) {
					const idx = rowBase + r;
					const val = this.grid[idx];
					if (val > 0) entriesArr.push([kCache ? kCache[idx] : `${q},${r}`, val]);
				}
			}
			return entriesArr;
		}
		[Symbol.iterator]() { return this.entries()[Symbol.iterator](); }
	}

	// --- Simulation State ---
	let simState = {
		cells: new CellMap(0),
		nextCellId: 0,
		isInitialized: false,
		isRunning: false,
		isStepping: false,
		manualSetupActive: false,
		selectedManualCellType: 'prey',
		simulationStepCount: 0,
		timeoutId: null,
	    historyEnabled: true,
		saveArenaStatesEnabled: true,
		saveImagesEnabled: false,
		imageExportResolution: { width: 1000, height: 1000 },
		capturedImagesDataURLs: [],
		capturedArenaStatesTSV: [],
		capturedArenaStatesTSVTotalSize: 0,
		directoryHandle: null, // New property to store the directory handle
		isDrawingWithDrag: false,       // True when mouse is down and dragging to draw
		lastPlacedHexKeyDuringDrag: null, // Stores the 'q,r' key of the last hex a cell was placed in during a drag
		activePresetConfig: { ...AppConfig.presetDefaults }, // will be populated from defaults in config.js
		config: {}, // will be populated from defaults in config.js
		offsetX: 0,
		offsetY: 0,
		activeFiringsThisStep: new Map(),
		attackerAiGrid: new FloatGrid(0),
		preyAiGrid: new FloatGrid(0),
		preyToxinNLGrid: new FloatGrid(0),
		preyToxinLGrid: new FloatGrid(0),
		lastHoveredHexKey: null, // To store the 'q,r' key of the last valid hex hovered
		firingsThisStep: 0,
		killedThisStep: { attacker: 0, prey: 0, defender: 0 },
		lysedThisStep: { attacker: 0, prey: 0, defender: 0 },
		cumulativeFirings: 0,
		cumulativeKills: { attacker: 0, prey: 0, defender: 0 },
		cumulativeLyses: { attacker: 0, prey: 0, defender: 0 },
		totalCPRGConverted: 0,
		remainingCPRGSubstrate: 0,
		totalActiveLacZReleased: 0,
		totalArenaSpaces: 0,
		historicalData: [],
		finalStateRecorded: false,
        areCellsInSync: true, // Tracks if cells match the current seed state
        rngDrawCount: 0,      // Tracks how many times the RNG has been used since last seed
		history: [],
		isScrubbing: false, // To know when the user is using the time-travel slider
		isRenderingFromHistory: false,
		renderCancelled: false,
		isImportingSession: false,
		importSessionCancelled: false,
        capturedImagesTotalSize: 0,
        isWaitingForBatchDownload: false,
		optimizedHistoryFrames: new Map(),
        capturedHistoryTotalSize: 0,
		lastMouseX: null,
		lastMouseY: null,
	    runTimestamp: null,
	    realTimeStartTime: null,
	    realTimeElapsedMs: 0,
        lastUiUpdateTime: 0,
	    lastRngCounts: [],
		isHistoryPlaying: false,

	};

	let neighborCache = new Map();
	let neighborCacheIdx = null;
	let validHexIndices = null;
	let coordKeyCache = null;
	let pixelCoordinatesCache = new Map();
	let mainEmptyGridCanvas = null;
	let exportEmptyGridCanvas = null;
	let exportEmptyGridCanvasKey = "";
	let cachedCaptureOffscreenCanvas = null;
	let cachedCaptureFinalCanvas = null;
	const HEX_COS = new Float64Array(6);
	const HEX_SIN = new Float64Array(6);
	for (let i = 0; i < 6; i++) {
		const angle = Math.PI / 180 * (60 * i - 30);
		HEX_COS[i] = Math.cos(angle);
		HEX_SIN[i] = Math.sin(angle);
	}
	const BR_TOXIN_START_PROB_VALUES = [0.001, 0.003, 0.01, 0.03, 0.1, 0.3];

	class SimulationDB {
		constructor() {
			this.sessionId = Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
			this.dbName = "BacFighT6_DB_" + this.sessionId;
			this.dbVersion = 1;
			this.db = null;

			window.addEventListener("beforeunload", () => {
				if (this.db) {
					this.db.close();
				}
				if (indexedDB && indexedDB.deleteDatabase) {
					indexedDB.deleteDatabase(this.dbName);
				}
			});
		}

		async cleanupOldDatabases() {
			try {
				if (indexedDB.databases) {
					const dbs = await indexedDB.databases();
					for (const dbInfo of dbs) {
						if (dbInfo.name && dbInfo.name.startsWith("BacFighT6_DB_") && dbInfo.name !== this.dbName) {
							indexedDB.deleteDatabase(dbInfo.name);
						}
					}
				} else {
					// Fallback legacy cleanup
					if (indexedDB.deleteDatabase) {
						indexedDB.deleteDatabase("BacFighT6_DB");
					}
				}
			} catch (e) {
				console.warn("Could not cleanup old databases", e);
			}
		}

		init() {
			this.cleanupOldDatabases();
			return new Promise((resolve, reject) => {
				const request = indexedDB.open(this.dbName, this.dbVersion);
				request.onupgradeneeded = (event) => {
					const db = event.target.result;
					if (!db.objectStoreNames.contains("history")) {
						db.createObjectStore("history", { keyPath: "step" });
					}
					if (!db.objectStoreNames.contains("images")) {
						db.createObjectStore("images", { keyPath: "step" });
					}
					if (!db.objectStoreNames.contains("arena_states")) {
						db.createObjectStore("arena_states", { keyPath: "step" });
					}
				};
				request.onsuccess = (event) => {
					this.db = event.target.result;
					resolve(this.db);
				};
				request.onerror = (event) => {
					console.error("IndexedDB initialization error:", event.target.error);
					reject(event.target.error);
				};
			});
		}

		clearAll() {
			return new Promise((resolve, reject) => {
				if (!this.db) { resolve(); return; }
				const transaction = this.db.transaction(["history", "images", "arena_states"], "readwrite");
				transaction.objectStore("history").clear();
				transaction.objectStore("images").clear();
				transaction.objectStore("arena_states").clear();
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		// History methods
		putHistory(step, data) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("history", "readwrite");
				transaction.objectStore("history").put({ step, data });
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		getHistory(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("history", "readonly");
				const request = transaction.objectStore("history").get(step);
				request.onsuccess = () => resolve(request.result ? request.result.data : null);
				request.onerror = (e) => reject(e.target.error);
			});
		}

		getAllHistory() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("history", "readonly");
				const request = transaction.objectStore("history").getAll();
				request.onsuccess = () => resolve(request.result.map(item => item.data));
				request.onerror = (e) => reject(e.target.error);
			});
		}

		clearHistory() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("history", "readwrite");
				transaction.objectStore("history").clear();
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		deleteHistoryGreaterThan(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("history", "readwrite");
				const store = transaction.objectStore("history");
				const range = IDBKeyRange.lowerBound(step, true);
				const request = store.openCursor(range);
				request.onsuccess = (event) => {
					const cursor = event.target.result;
					if (cursor) {
						store.delete(cursor.key);
						cursor.continue();
					} else { resolve(); }
				};
				request.onerror = (e) => reject(e.target.error);
			});
		}

		// Images methods
		putImage(step, dataURL) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readwrite");
				transaction.objectStore("images").put({ step, dataURL });
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		getImage(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readonly");
				const request = transaction.objectStore("images").get(step);
				request.onsuccess = () => resolve(request.result ? request.result.dataURL : null);
				request.onerror = (e) => reject(e.target.error);
			});
		}

		getAllImages() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readonly");
				const request = transaction.objectStore("images").getAll();
				request.onsuccess = () => resolve(request.result.map(item => ({ step: item.step, dataURL: item.dataURL })));
				request.onerror = (e) => reject(e.target.error);
			});
		}

		getImagesBySteps(steps) {
			return new Promise((resolve, reject) => {
				if (steps.length === 0) return resolve(new Map());
				const transaction = this.db.transaction("images", "readonly");
				const store = transaction.objectStore("images");
				const results = new Map();
				let completed = 0;
				let hasError = false;

				for (const step of steps) {
					const request = store.get(step);
					request.onsuccess = () => {
						if (hasError) return;
						if (request.result) results.set(step, request.result.dataURL);
						if (++completed === steps.length) resolve(results);
					};
					request.onerror = (e) => {
						if (!hasError) {
							hasError = true;
							reject(e.target.error);
						}
					};
				}
			});
		}

		deleteImage(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readwrite");
				transaction.objectStore("images").delete(step);
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		deleteImagesGreaterThan(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readwrite");
				const store = transaction.objectStore("images");
				const range = IDBKeyRange.lowerBound(step, true);
				const request = store.openCursor(range);
				request.onsuccess = (event) => {
					const cursor = event.target.result;
					if (cursor) {
						store.delete(cursor.key);
						cursor.continue();
					} else { resolve(); }
				};
				request.onerror = (e) => reject(e.target.error);
			});
		}

		clearImages() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("images", "readwrite");
				transaction.objectStore("images").clear();
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		// Arena states methods
		putArenaState(step, tsvData) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readwrite");
				transaction.objectStore("arena_states").put({ step, tsvData });
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		getArenaState(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readonly");
				const request = transaction.objectStore("arena_states").get(step);
				request.onsuccess = () => resolve(request.result ? request.result.tsvData : null);
				request.onerror = (e) => reject(e.target.error);
			});
		}

		getAllArenaStates() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readonly");
				const request = transaction.objectStore("arena_states").getAll();
				request.onsuccess = () => resolve(request.result.map(item => ({ step: item.step, tsvData: item.tsvData })));
				request.onerror = (e) => reject(e.target.error);
			});
		}

		getArenaStatesBySteps(steps) {
			return new Promise((resolve, reject) => {
				if (steps.length === 0) return resolve(new Map());
				const transaction = this.db.transaction("arena_states", "readonly");
				const store = transaction.objectStore("arena_states");
				const results = new Map();
				let completed = 0;
				let hasError = false;

				for (const step of steps) {
					const request = store.get(step);
					request.onsuccess = () => {
						if (hasError) return;
						if (request.result) results.set(step, request.result.tsvData);
						if (++completed === steps.length) resolve(results);
					};
					request.onerror = (e) => {
						if (!hasError) {
							hasError = true;
							reject(e.target.error);
						}
					};
				}
			});
		}

		deleteArenaState(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readwrite");
				transaction.objectStore("arena_states").delete(step);
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}

		deleteArenaStatesGreaterThan(step) {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readwrite");
				const store = transaction.objectStore("arena_states");
				const range = IDBKeyRange.lowerBound(step, true);
				const request = store.openCursor(range);
				request.onsuccess = (event) => {
					const cursor = event.target.result;
					if (cursor) {
						store.delete(cursor.key);
						cursor.continue();
					} else { resolve(); }
				};
				request.onerror = (e) => reject(e.target.error);
			});
		}

		clearArenaStates() {
			return new Promise((resolve, reject) => {
				const transaction = this.db.transaction("arena_states", "readwrite");
				transaction.objectStore("arena_states").clear();
				transaction.oncomplete = () => resolve();
				transaction.onerror = (e) => reject(e.target.error);
			});
		}
	}

	let dbPromise = null;
	function getDB() {
		if (!dbPromise) {
			const simDB = new SimulationDB();
			dbPromise = simDB.init().then(() => simDB);
		}
		return dbPromise;
	}

	function updateSaveProgress(percentage, textStatus = null) {
		const container = document.getElementById('saveProgressContainer');
		const bar = document.getElementById('saveProgressBar');
		const statusDiv = document.getElementById('saveStatusMessage');
		
		if (container && bar) {
			if (percentage === null) {
				container.classList.add('hidden');
			} else {
				container.classList.remove('hidden');
				bar.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
			}
		}
		if (statusDiv && textStatus !== null) {
			statusDiv.textContent = textStatus;
		}
	}

	async function offloadHistoryToDB() {
		const db = await getDB();
		const transaction = db.db.transaction("history", "readwrite");
		const store = transaction.objectStore("history");
		
		for (const [step, frame] of simState.optimizedHistoryFrames.entries()) {
			if (!frame.isOffloaded) {
				store.put({ step: step, data: frame });
				frame.isOffloaded = true;
				frame.cells = [];
				frame.attackerAiGrid = [];
				frame.preyAiGrid = [];
				frame.preyToxinNLGrid = [];
				frame.preyToxinLGrid = [];
			}
		}
		
		return new Promise((resolve, reject) => {
			transaction.oncomplete = () => {
				simState.capturedHistoryTotalSize = 0;
				console.log("History buffer offloaded to IndexedDB successfully.");
				resolve();
			};
			transaction.onerror = (e) => reject(e.target.error);
		});
	}

	async function offloadImagesToDB() {
		const db = await getDB();
		const transaction = db.db.transaction("images", "readwrite");
		const store = transaction.objectStore("images");
		
		for (const img of simState.capturedImagesDataURLs) {
			if (!img.isOffloaded) {
				store.put({ step: img.step, dataURL: img.dataURL });
				img.isOffloaded = true;
				img.dataURL = null; // free memory
			}
		}
		
		return new Promise((resolve, reject) => {
			transaction.oncomplete = () => {
				simState.capturedImagesTotalSize = 0;
				console.log("Images buffer offloaded to IndexedDB successfully.");
				resolve();
			};
			transaction.onerror = (e) => reject(e.target.error);
		});
	}

	async function offloadArenaStatesToDB() {
		const db = await getDB();
		const transaction = db.db.transaction("arena_states", "readwrite");
		const store = transaction.objectStore("arena_states");
		
		for (const state of simState.capturedArenaStatesTSV) {
			if (!state.isOffloaded) {
				store.put({ step: state.step, tsvData: state.tsvData });
				state.isOffloaded = true;
				state.tsvData = null; // free memory
			}
		}
		
		return new Promise((resolve, reject) => {
			transaction.oncomplete = () => {
				simState.capturedArenaStatesTSVTotalSize = 0;
				console.log("Arena states buffer offloaded to IndexedDB successfully.");
				resolve();
			};
			transaction.onerror = (e) => reject(e.target.error);
		});
	}

	async function truncateFutureHistory(stepIndex) {
		// Truncate memory Maps/Arrays
		for (const key of simState.optimizedHistoryFrames.keys()) {
			if (key > stepIndex) {
				simState.optimizedHistoryFrames.delete(key);
			}
		}
		simState.capturedArenaStatesTSV = simState.capturedArenaStatesTSV.filter(s => s.step <= stepIndex);
		simState.capturedImagesDataURLs = simState.capturedImagesDataURLs.filter(img => img.step <= stepIndex);
		simState.historicalData = simState.historicalData.filter(d => d.time <= stepIndex);

		// Truncate database stores
		const db = await getDB();
		await db.deleteHistoryGreaterThan(stepIndex);
		await db.deleteArenaStatesGreaterThan(stepIndex);
		await db.deleteImagesGreaterThan(stepIndex);
	}

	async function getHistoryFrame(stepIndex) {
		const ramFrame = simState.optimizedHistoryFrames.get(stepIndex);
		if (ramFrame && !ramFrame.isOffloaded) {
			return ramFrame;
		}
		const db = await getDB();
		return await db.getHistory(stepIndex);
	}

	async function getHistoryFramesBatch(db, steps) {
		return new Promise((resolve, reject) => {
			const transaction = db.db.transaction("history", "readonly");
			const store = transaction.objectStore("history");
			const results = new Map();
			let completed = 0;
			let hasError = false;

			if (steps.length === 0) {
				resolve(results);
				return;
			}

			for (const step of steps) {
				const request = store.get(step);
				request.onsuccess = () => {
					if (hasError) return;
					if (request.result) {
						results.set(step, request.result.data);
					}
					completed++;
					if (completed === steps.length) {
						resolve(results);
					}
				};
				request.onerror = (e) => {
					if (hasError) return;
					hasError = true;
					reject(e.target.error);
				};
			}
		});
	}

	async function getArenaStateFrame(stepNumber) {
		const ramState = simState.capturedArenaStatesTSV.find(s => s.step === stepNumber);
		if (ramState && !ramState.isOffloaded) {
			return ramState.tsvData;
		}
		const db = await getDB();
		return await db.getArenaState(stepNumber);
	}

	function ensureDataStructuresSize() {
		const rad = simState.config.hexGridActualRadius;
		if (simState.cells.radius !== rad) {
			const newCellMap = new CellMap(rad);
			simState.cells.forEach(cell => {
				if (isWithinHexBounds(cell.q, cell.r, rad)) {
					newCellMap.set(cell.key, cell);
				}
			});
			simState.cells = newCellMap;
			simState.attackerAiGrid = new FloatGrid(rad);
			simState.preyAiGrid = new FloatGrid(rad);
			simState.preyToxinNLGrid = new FloatGrid(rad);
			simState.preyToxinLGrid = new FloatGrid(rad);
			rebuildNeighborCache(rad);
		}
	}

	function rebuildNeighborCache(radius) {
		neighborCache.clear();
		const width = (radius * 2) + 1;
		const maxCells = width * width;
		neighborCacheIdx = new Int32Array(maxCells * 6);
		neighborCacheIdx.fill(-1);
		validHexIndices = new Int32Array(1 + 3 * radius * (radius + 1));
		coordKeyCache = new Array(maxCells);
		let validCursor = 0;

		for (let q = -radius; q <= radius; q++) {
			const rMin = Math.max(-radius, -q - radius);
			const rMax = Math.min(radius, -q + radius);
			for (let r = rMin; r <= rMax; r++) {
				const idx = (q + radius) * width + (r + radius);
				validHexIndices[validCursor++] = idx;
				coordKeyCache[idx] = `${q},${r}`;

				for (let i = 0; i < 6; i++) {
					const dir = AXIAL_DIRECTIONS[i];
					const nq = q + dir.q;
					const nr = r + dir.r;
					if (isWithinHexBounds(nq, nr, radius)) {
						neighborCacheIdx[idx * 6 + i] = (nq + radius) * width + (nr + radius);
					}
				}
			}
		}
	}

	function rebuildPixelCoordinatesCache(radius, visualHexRadius, offsetX, offsetY) {
		pixelCoordinatesCache.clear();
		for (let q = -radius; q <= radius; q++) {
			const rMin = Math.max(-radius, -q - radius);
			const rMax = Math.min(radius, -q + radius);
			for (let r = rMin; r <= rMax; r++) {
				const key = `${q},${r}`;
				const x = offsetX + visualHexRadius * (Math.sqrt(3) * q + Math.sqrt(3) / 2 * r);
				const y = offsetY + visualHexRadius * (3 / 2 * r);
				pixelCoordinatesCache.set(key, { x, y });
			}
		}
	}

	function rebuildEmptyGridCanvas() {
		if (!mainEmptyGridCanvas) {
			mainEmptyGridCanvas = document.createElement('canvas');
		}
		mainEmptyGridCanvas.width = canvas.width;
		mainEmptyGridCanvas.height = canvas.height;
		const oCtx = mainEmptyGridCanvas.getContext('2d');
		oCtx.clearRect(0, 0, canvas.width, canvas.height);

		const logicalGridRadius = simState.config.hexGridActualRadius;
		const visualHexRadius = simState.config.hexRadius;

		for (let q = -logicalGridRadius; q <= logicalGridRadius; q++) {
			const rMin = Math.max(-logicalGridRadius, -q - logicalGridRadius);
			const rMax = Math.min(logicalGridRadius, -q + logicalGridRadius);
			for (let r = rMin; r <= rMax; r++) {
				const key = `${q},${r}`;
				const coords = pixelCoordinatesCache.get(key);
				if (coords) {
					drawHexagonOutline(oCtx, coords.x, coords.y, visualHexRadius);
				}
			}
		}
	}

	function updateMainCanvasSizing() {
		const mainCanvasSizing = setupCanvasAndHexSize(
			canvasContainer.clientWidth, 
			canvasContainer.clientHeight, 
			simState.config.hexGridActualRadius
		);
		canvas.width = mainCanvasSizing.actualCanvasWidth;
		canvas.height = mainCanvasSizing.actualCanvasHeight;
		simState.config.hexRadius = mainCanvasSizing.visualHexRadius;
		simState.offsetX = mainCanvasSizing.calculatedOffsetX;
		simState.offsetY = mainCanvasSizing.calculatedOffsetY;

		rebuildNeighborCache(simState.config.hexGridActualRadius);
		rebuildPixelCoordinatesCache(
			simState.config.hexGridActualRadius, 
			simState.config.hexRadius, 
			simState.offsetX, 
			simState.offsetY
		);
		rebuildEmptyGridCanvas();
	}

	// --- Utility Functions ---

	function applySettingsObject(settingsObject) {
		for (let [paramName, value] of Object.entries(settingsObject)) {
			// Convert legacy parameters
			if (paramName === "Prey_Toxin_QS_Regulated") {
				paramName = "Prey_Toxin_Trigger_Mode";
				value = (value === true || value === 'true' || value === '1') ? 'qs' : 'standard';
			} else if (paramName === "Prey_Toxin_Activation_Mode") {
				paramName = "Prey_Toxin_Trigger_Mode";
				if (value === 'constitutive' || value === 'stochastic') {
					value = 'standard';
				} else if (value === 'toxin') {
					value = 'attacker';
				}
			}

			const elementId = parameterToElementIdMap[paramName];
			if (elementId) {
				// Use "true" to dispatch a change event, just in case
				updateInputElement(elementId, value, true);
			} else {
				// We don't warn for Simulation_Seed, it's handled separately
				if (paramName !== "Simulation_Seed") {
					console.warn(`Preset Warning: Parameter "${paramName}" not found in map.`);
				}
			}
		}
	}

	function applyPresetByName(presetName) {
		// 1. Validate the preset name exists in the config
		// We check if it exists in overrides OR logic. 
		// Note: The UI uses keys like 'battleroyale', 'density', etc.
		const group = presetName.toLowerCase();
		
		if (!PRESET_OVERRIDES[group] && !AppConfig.presetLogic[group]) {
			console.warn(`Preset '${group}' not found.`);
			return;
		}

		console.log(`Applying preset defaults for: ${group}`);

		// 2. Update the internal active config state to match the requested group
		simState.activePresetConfig.group = group;

		// 3. Apply Baseline Overrides (Static settings from config.js)
		const baselineOverrides = PRESET_OVERRIDES[group] || {};
		applySettingsObject(baselineOverrides);

		// 4. Execute Dynamic Logic
		// We use AppConfig.presetDefaults as the source of truth for the preset's 
		// "default" slider positions (e.g., brFillPercent: 30).
		const presetLogicHandler = AppConfig.presetLogic[group]?.handler;

		if (presetLogicHandler) {
			// We pass the global preset defaults. The handler picks the specific fields it needs.
			const dynamicSettings = presetLogicHandler(AppConfig.presetDefaults);
			if (dynamicSettings) {
				applySettingsObject(dynamicSettings);
			}
		}

		// 5. Update UI to reflect that a preset is active (Optional, but good for UX)
		// This highlights the correct group in the modal if the user opens it later.
		const groupElementId = `presetGroup${group.charAt(0).toUpperCase() + group.slice(1)}`;
		setActivePresetGroup(groupElementId);
	}

	function generateShareableLink() {
		const baseUrl = window.location.href.split('?')[0];
		const params = new URLSearchParams();

		// 1. Capture the Seed (Always included for reproducibility)
		const currentSeed = document.getElementById('simulationSeedInput').value;
		params.append('Simulation_Seed', currentSeed);

		const ALWAYS_INCLUDE_LINK_PARAMS = new Set([
			'Attacker_Initial_Count',
			'Prey_Initial_Count',
			'Defender_Initial_Count'
		]);

		// 2. Capture All Other Settings (Emit if different from Default or required for exact count replay)
		for (const [paramName, elementId] of Object.entries(parameterToElementIdMap)) {
			// Skip Seed (handled above)
			if (paramName === 'Simulation_Seed') continue;

			const element = document.getElementById(elementId);
			if (!element) continue;

			let currentValue;
			
			// Handle Checkboxes vs Numbers/Strings
			if (element.type === 'checkbox') {
				currentValue = element.checked;
			} else {
				const val = parseFloat(element.value);
				currentValue = isNaN(val) ? element.value : val;
			}

			// Retrieve Default Value
			const defaultValue = SIMULATION_DEFAULTS[paramName];

			// Add to URL if value differs from default or is required to preserve exact counts under presets/radius changes
			if (defaultValue !== undefined && (currentValue !== defaultValue || ALWAYS_INCLUDE_LINK_PARAMS.has(paramName))) {
				params.append(paramName, currentValue);
			}
		}
		if (simState && simState.config &&
			simState.config.dataTableRecordRate !== null &&
			simState.config.dataTableRecordRate !== undefined &&
			simState.config.dataTableRecordRate !== simState.config.historyRecordRate) {
			params.append('Data_Table_Record_Rate', simState.config.dataTableRecordRate);
		}

		// 3. Generate the Full URL
		const fullUrl = `${baseUrl}?${params.toString()}`;

		// 4. Copy to Clipboard AND Show to User
		navigator.clipboard.writeText(fullUrl).then(() => {
			showLinkModal(fullUrl, true); // true = success copy
		}).catch(err => {
			console.error('Clipboard write failed', err);
			showLinkModal(fullUrl, false); // false = manual copy needed
		});
	}

	// Helper function to reuse the Info Alert Modal for displaying links
	function showLinkModal(url, clipboardSuccess) {
		const overlay = document.getElementById('infoAlertModalOverlay');
		const title = document.getElementById('infoAlertModalTitle');
		const body = document.getElementById('infoAlertModalBody');
		const okBtn = document.getElementById('okInfoAlertButton');
		
		// Customize Title
		title.textContent = clipboardSuccess ? "Link Copied & Generated!" : "Link Generated";

		// Customize Body with an Input Field for the URL
		body.innerHTML = `
			<p class="mb-2 text-sm text-gray-600">
				${clipboardSuccess 
					? "The configuration link has been copied to your clipboard." 
					: "Could not auto-copy. Please copy the link below:"}
			</p>
			<div class="relative">
				<input type="text" readonly value="${url}" 
					class="w-full p-2 border border-gray-300 rounded bg-gray-50 text-xs font-mono text-blue-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
					onclick="this.select();">
			</div>
			<p class="mt-2 text-xs text-gray-500">
				Includes Seed + only changed settings. Cell positions are random unless an Arena file is used.
			</p>
		`;

		const closeModal = () => {
			overlay.classList.add('hidden');
		};

		// 1. Clone the button to remove any old event listeners from previous alerts
		//    This prevents "stacking" actions or zombie listeners.
		const newOkBtn = okBtn.cloneNode(true);
		okBtn.parentNode.replaceChild(newOkBtn, okBtn);

		// 2. Add the new click listener to close the modal
		newOkBtn.addEventListener('click', closeModal, { once: true });
		
		// 3. Also allow closing by clicking the background overlay
		//    (We assume the previous overlay listener is either gone or harmless, 
		//     but adding a specific one for this instance is good practice)
		overlay.addEventListener('click', (e) => {
			if (e.target === overlay) {
				closeModal();
			}
		}, { once: true });

		// Show Modal
		overlay.classList.remove('hidden');
	}

	function generateTimestamp() {
		const now = new Date();
		const year = String(now.getFullYear()).slice(-2);
		const month = String(now.getMonth() + 1).padStart(2, '0');
		const day = String(now.getDate()).padStart(2, '0');
		const hours = String(now.getHours()).padStart(2, '0');
		const minutes = String(now.getMinutes()).padStart(2, '0');
		const seconds = String(now.getSeconds()).padStart(2, '0');
		return `${year}${month}${day}${hours}${minutes}${seconds}`;
	}
	
	const _ARC4_INV_2_53 = Math.pow(2, -53);
	const _ARC4_INV_2_54 = Math.pow(2, -54);
	const _ARC4_INV_2_55 = Math.pow(2, -55);
	const _ARC4_INV_2_56 = Math.pow(2, -56);
	const _ARC4_POW_2_52 = Math.pow(2, 52);
	const _ARC4_POW_2_53 = Math.pow(2, 53);
	const _ARC4_POW_2_56 = Math.pow(2, 56);

	function initializeSeededRNG(seed) {
		if (typeof Math.seedrandom === 'undefined') {
			console.error("Math.seedrandom function not found. Cannot create a seeded PRNG.");
			rng = Math.random;
			return;
		}

		// Extract exact RC4 state using seedrandom so draw sequence is 100% bit-for-bit identical.
		// Append NUL only for periodic strings of length 2..256 to eliminate cyclic RC4 key collisions
		// ("11" == "1", "4242" == "42") while keeping all non-periodic seeds bit-identical.
		let seedKey = seed;
		if (typeof seed === 'string' && seed.length > 1 && seed.length <= 256 && (seed + seed).indexOf(seed, 1) < seed.length) {
			seedKey = seed + '\0';
		}
		const st = new Math.seedrandom(seedKey, { state: true }).state();
		const S = new Uint8Array(256);
		for (let k = 0; k < 256; k++) S[k] = st.S[k];
		let i = st.i;
		let j = st.j;

		function fastRng() {
			let t, s;
			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b0 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b1 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b2 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b3 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b4 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b5 = S[(t + s) & 255];

			i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
			const b6 = S[(t + s) & 255];

			simState.rngDrawCount++;

			const nBase = (((((b0 * 256 + b1) * 256 + b2) * 256 + b3) * 256 + b4) * 256 + b5) * 256;
			if (b0 >= 128) return ((nBase * 0.125) + (b6 >>> 3)) * _ARC4_INV_2_53;
			if (b0 >= 64)  return ((nBase * 0.25)  + (b6 >>> 2)) * _ARC4_INV_2_54;
			if (b0 >= 32)  return ((nBase * 0.5)   + (b6 >>> 1)) * _ARC4_INV_2_55;
			if (b0 >= 16)  return (nBase + b6) * _ARC4_INV_2_56;

			let n = nBase;
			let denom = _ARC4_POW_2_56;
			let r = b6;
			while (n < _ARC4_POW_2_52) {
				i = (i + 1) & 255; t = S[i]; j = (j + t) & 255; s = S[j]; S[i] = s; S[j] = t;
				const b = S[(t + s) & 255];
				n = (n + r) * 256;
				denom *= 256;
				r = b;
			}
			while (_ARC4_POW_2_53 <= n) {
				n /= 2;
				denom /= 2;
				r >>>= 1;
			}
			return (n + r) / denom;
		}

		rng = function firstRngDraw() {
			updateSyncAndRngButtons();
			rng = fastRng;
			return fastRng();
		};

		// Reset the draw count and update the UI
		simState.rngDrawCount = 0;
		updateSyncAndRngButtons();
		if (!globalThis.__HEADLESS_CLI__ || globalThis.__cliVerboseFlag) {
			console.warn(`--- RNG RESET with seed: "${seed}" ---`);
		}
	}

	// generate a random 6-digit seed
	function generateNewSeed() {
		return Math.floor(100000 + Math.random() * 900000);
	}

	// get a random number based on the given seed
	function getRandomIntInRange(min, max) {
		min = Math.ceil(min);
		max = Math.floor(max);
		return Math.floor(rng() * (max - min + 1)) + min;
	}

	function synchronizeRNG(targetCount) {
		// This function assumes the RNG has already been re-seeded and its draw count is 0.
		console.log(`Synchronizing RNG. Target draws: ${targetCount}. Current draws: ${simState.rngDrawCount}`);
		const numbersToBurn = targetCount - simState.rngDrawCount;
		if (numbersToBurn > 0) {
			 console.log(`Fast-forwarding by burning ${numbersToBurn} random numbers...`);
			 for (let i = 0; i < numbersToBurn; i++) {
				 rng();
			 }
			 console.log(`RNG synchronized. Final draw count: ${simState.rngDrawCount}`);
		}
	}


	function checkForRngSpike() {
		// This check can only run if we have data from the previous two steps
		if (simState.lastRngCounts.length < 2) {
			return;
		}

		const count_N_minus_2 = simState.lastRngCounts[0];
		const count_N_minus_1 = simState.lastRngCounts[1];
		const current_count_N = simState.rngDrawCount;

		const previous_delta = count_N_minus_1 - count_N_minus_2;
		const current_delta = current_count_N - count_N_minus_1;

		// Trigger if the current jump is 50% larger than the previous one,
		// and only for significant jumps (e.g., > 100) to avoid flagging small initial fluctuations.
		if (current_delta > (previous_delta * 1.5) && current_delta > 100) {
			console.warn(
				`--- UNEXPECTED RNG SPIKE DETECTED at Step: ${simState.simulationStepCount} ---
				Previous Step's Change (+${previous_delta})
				Current Step's Change  (+${current_delta})`
			);
		}
	}

	function seededShuffle(array, seededRng) {
		let currentIndex = array.length;
		let randomIndex;

		// While there remain elements to shuffle.
		while (currentIndex !== 0) {
			// Pick a remaining element.
			randomIndex = Math.floor(seededRng() * currentIndex);
			currentIndex--;

			// And swap it with the current element.
			const temp = array[currentIndex];
			array[currentIndex] = array[randomIndex];
			array[randomIndex] = temp;
		}
		return array;
	}

	async function fetchFileContent(fileURL, fileTypeDesc, responseType = 'text') {
		try {
			const response = await fetch(fileURL);
			if (!response.ok) {
				let errorDetail = response.statusText || `HTTP error ${response.status}`;
				try {
					const errorBody = await response.text();
					if (errorBody) errorDetail += `: ${errorBody.substring(0, 100)}`;
				} catch (e) { /* ignore */ }
				throw new Error(errorDetail);
			}
			
			let content;
			if (responseType === 'arrayBuffer') {
				content = await response.arrayBuffer();
			} else {
				content = await response.text();
			}

			if (!content || (responseType === 'text' && content.trim() === "") || (responseType === 'arrayBuffer' && content.byteLength === 0)) {
				throw new Error(`File from ${fileURL} is empty or invalid.`);
			}
			console.log(`${fileTypeDesc} file content fetched successfully from ${fileURL}`);
			return content;
		} catch (error) {
			console.error(`Error fetching ${fileTypeDesc} file from ${fileURL}:`, error);
			simulationErrorDisplay.textContent = `Error fetching ${fileTypeDesc} file (${fileURL}): ${error.message}. Check URL, network, and CORS policy.`;
			simulationErrorDisplay.classList.remove('hidden');
			return null;
		}
	}

	function parseQrCellString(cellsStr) {
		const operations = [];
		let failedCount = 0;

		if (!cellsStr || cellsStr.trim() === '') {
			return { operations, failedCount };
		}

		// Split the string before each 'q' to separate concatenated cell definitions.
		// The filter(s => s) removes any empty strings that might result from the split.
		const potentialCellParts = cellsStr.split(/(?=q)/).filter(s => s);

		// This regex now validates a SINGLE, complete cell definition from start (^) to end ($).
		// It only allows the valid type characters [APDEB].
		const singleCellRegex = /^q(-?\d+)r(-?\d+)([APDEB])$/;

		for (const part of potentialCellParts) {
			const match = part.match(singleCellRegex);

			if (match) {
				// The part is valid, e.g., "q10r0P"
				try {
					const q = parseInt(match[1], 10);
					const r = parseInt(match[2], 10);
					const typeChar = match[3];
					let cellType = null;
					let action = 'place';

					if (typeChar === 'A') cellType = 'attacker';
					else if (typeChar === 'P') cellType = 'prey';
					else if (typeChar === 'D') cellType = 'defender';
					else if (typeChar === 'B') cellType = 'barrier';
					else if (typeChar === 'E') {
						action = 'remove';
						cellType = null;
					}

					// This check is mostly for safety; the regex should ensure q and r are numbers.
					if (!isNaN(q) && !isNaN(r)) {
						operations.push({ q, r, type: cellType, action: action });
					} else {
						failedCount++;
					}
				} catch (e) {
					console.error("Error processing valid cell part:", part, e);
					failedCount++;
				}
			} else {
				// The part is malformed, e.g., "q0r0C". It did not match the strict regex.
				console.warn(`URL 'cellsData': Malformed part ignored: "${part}"`);
				failedCount++;
			}
		}
		return { operations, failedCount };
	}

	function calculateTheoreticalMaxAI() {
		const p = simState.config.prey.qs.productionRate;
		const d = simState.config.prey.qs.degradationRate; // This is a decimal, e.g., 0.02 for 2%

		// If there is no production, the max is zero.
		if (p === 0) return 0;
		
		// If there is production but no degradation, the concentration
		// would grow infinitely. We return Infinity to represent this.
		if (d === 0) return Infinity;

		return p / d;
	}
	
	const ZERO_RESISTANCE_CONFIG = { nonLyticResistanceChance: 0, lyticResistanceChance: 0 };

	// --- Cell Class ---
	class Cell {
		constructor(q, r, type, id, isForRehydration = false, idNumOpt = undefined) {
			this.q = q;
			this.r = r;
			const tInt = TYPE_TO_INT[type];
			this.typeInt = tInt !== undefined ? tInt : -1;
			this.type = tInt !== undefined ? INT_TO_TYPE[tInt] : type;
			this.id = id;
			if (idNumOpt !== undefined) {
				this.idNum = idNumOpt;
			} else {
				const lastDash = typeof id === 'string' ? id.lastIndexOf('-') : -1;
				this.idNum = lastDash !== -1 ? parseInt(id.slice(lastDash + 1), 10) : 0;
			}
			const cellsMap = typeof simState !== 'undefined' ? simState.cells : null;
			const idx = cellsMap && cellsMap.radius ? cellsMap.getIndex(q, r) : -1;
			this.key = (idx >= 0 && coordKeyCache && idx < coordKeyCache.length && coordKeyCache[idx]) ? coordKeyCache[idx] : `${q},${r}`;
			this._inSortedList = false;
			this._inPendingSort = false;
			this._ownerMap = null;
			this._insertIdx = -1;

			// This is crucial for the optimized save/load functions.
			// Universal properties
			this.kills = 0;
			this.lyses = 0;
			this.claimedReplicationRewards = 0;
			this.isDead = false;
			this.isLysing = false;
			this.isEffectivelyGone = false;
			this.lysisTimer = 0;
			this.replicationCooldown = Infinity; // Default to non-replicating
			this.movementCooldown = Infinity;  // Default to non-motile
			this.accumulatedNonLyticToxins = 0;
			this.accumulatedLyticToxins = 0;
			this.accumulatedPreyToxinNL = 0;
			this.accumulatedPreyToxinL = 0;

			// Attacker-specific properties (defaults for others)
			this.t6ssFireCooldownTimer = 0;

			// Defender-specific properties (defaults for others)
			this.sensedAttackFromKey = null;
			this.isRetaliating = false;
			this.retaliationTargetKey = null;
			this.retaliationsRemainingThisBurst = 0;
			this.currentMaxRetaliationsForBurst = 0;
			this.t6ssRandomFireCooldownTimer = 0;

			// Prey-specific properties (defaults for others)
			this.capsuleLayers = 0;
			this.capsuleCooldown = 0;
			this.isFormingCapsule = false;
			this.internalPreyToxinNL = 0;
			this.internalPreyToxinL = 0;
			this.isPreyToxinProducer = false;
			this.preyToxinLysisThreshold = null;
			this.continuousToxinProduced = 0;

			if (type === 'barrier') {
				// Barrier-specific overrides. This part is simple and has no RNG.
				this.replicationCooldown = Infinity;
				// No other overrides are needed because the defaults are correct for a barrier.
			
			} else {
				// This 'else' block handles ALL biological cells ('attacker', 'prey', 'defender').
				
				// 3. This is the fix: Only run RNG-dependent code for NEW cells.
				if (!isForRehydration) {
					// Initialize random cooldowns for movement and replication
					this.movementCooldown = this.getRandomMoveTime();
					this.replicationCooldown = this.getRandomReplicationTime();
					
					// Stagger the initial start times randomly
					this.movementCooldown = getRandomIntInRange(0, this.movementCooldown);
					this.replicationCooldown = getRandomIntInRange(0, this.replicationCooldown);

					// Set initial random T6SS cooldowns for attackers
					if (type === 'attacker') {
						this.resetT6SSFireCooldown(true);
					}
					if (type === 'defender') {
						this.resetRandomFireCooldown(true);
					}
					// Initialize random lysis threshold for prey cells
					if (type === 'prey' && this.isPreyToxinProducer && typeof simState !== 'undefined' && simState.config && simState.config.prey && simState.config.prey.releaseOnLysis) {
						if (this.preyToxinLysisThreshold === null) {
							const minThresh = simState.config.prey.lysisThresholdMin !== undefined ? simState.config.prey.lysisThresholdMin : 200;
							const maxThresh = simState.config.prey.lysisThresholdMax !== undefined ? simState.config.prey.lysisThresholdMax : 1000;
							this.preyToxinLysisThreshold = getRandomIntInRange(minThresh, maxThresh);
						}
					}
				}
			}
		}

		getRandomReplicationTime() {
			if (this.type === 'barrier') return Infinity;

			let rateConfig;
			if (this.type === 'attacker') rateConfig = simState.config.attacker.replication;
			else if (this.type === 'prey') rateConfig = simState.config.prey.replication;
			else if (this.type === 'defender') rateConfig = simState.config.defender.replication;

			if (rateConfig && rateConfig.mean < 0) {
				return Infinity; // Special value means no replication
			}

			if (!rateConfig || typeof rateConfig.mean !== 'number' || typeof rateConfig.range !== 'number') {
				console.warn(`Invalid replication config for ${this.type}. Using default 20.`);
				return 20; 
			}
			return getRandomIntInRange(
				Math.max(1, rateConfig.mean - rateConfig.range),
				rateConfig.mean + rateConfig.range
			);
		}
		
		checkAndApplyReplicationReward() {
			if (this.type !== 'attacker' && this.type !== 'defender') return;

			const rewardConfig = simState.config[this.type].replicationReward;
			// Use 0 to disable the feature, as requested.
			if (!rewardConfig || rewardConfig.lysesPerReward === 0) {
				return;
			}

			// Check if the number of rewards earned is greater than rewards claimed.
			const rewardsEarned = Math.floor(this.lyses / rewardConfig.lysesPerReward);
			if (rewardsEarned > this.claimedReplicationRewards) {
				
				const mean = rewardConfig.mean;
				const range = rewardConfig.range;
				
				// Claim the reward *before* applying it.
				this.claimedReplicationRewards++;
				
				// If mean is -1, the reward is immediate replication.
				if (mean === -1) {
					this.replicationCooldown = 0;
					return;
				}

				const rewardValue = getRandomIntInRange(
					Math.max(1, mean - range),
					mean + range
				);

				// Apply the reward based on the cell's current replication state.
				if (this.replicationCooldown === Infinity) {
					// If the cell isn't in a replication cycle, this reward starts a new one.
					this.replicationCooldown = rewardValue;
				} else {
					// If the cell is already counting down, this reward accelerates it.
					this.replicationCooldown -= rewardValue;
				}

				// Ensure the cooldown doesn't become a negative number.
				if (this.replicationCooldown < 0) {
					this.replicationCooldown = 0;
				}
			}
		}
		
		getRandomMoveTime() {
			if (this.type === 'barrier') return Infinity;

			let moveConfig;
			if (this.type === 'attacker') moveConfig = simState.config.attacker.movement;
			else if (this.type === 'prey') moveConfig = simState.config.prey.movement;
			else if (this.type === 'defender') moveConfig = simState.config.defender.movement;

			if (!moveConfig || typeof moveConfig.cooldownMin !== 'number' || typeof moveConfig.cooldownMax !== 'number') {
				console.warn(`Invalid movement config for ${this.type}. Using default Infinity.`);
				return Infinity; 
			}
			return getRandomIntInRange(
				moveConfig.cooldownMin,
				moveConfig.cooldownMax
			);
		}

		resetT6SSFireCooldown(isInitial = false) {
			if (this.type !== 'attacker') return;
			const minCD = simState.config.attacker.t6ss.fireCooldownMin;
			const maxCD = simState.config.attacker.t6ss.fireCooldownMax;
			let effectiveMax = getRandomIntInRange(minCD, maxCD);
			if (isInitial) {
				 this.t6ssFireCooldownTimer = getRandomIntInRange(0, effectiveMax); 
			} else {
				this.t6ssFireCooldownTimer = effectiveMax;
			}
		}

		resetRandomFireCooldown(isInitial = false) {
			if (this.type !== 'defender') return;
			const minCD = simState.config.defender.randomFiring.cooldownMin;
			const maxCD = simState.config.defender.randomFiring.cooldownMax;
			let effectiveMax = getRandomIntInRange(minCD, maxCD);
			 if (isInitial) {
				this.t6ssRandomFireCooldownTimer = getRandomIntInRange(0, effectiveMax); 
			} else {
				this.t6ssRandomFireCooldownTimer = effectiveMax;
			}
		}

		releasePreyToxins() {
			if (this.type === 'prey') {
				if (this.internalPreyToxinNL > 0) {
					const currentNL = simState.preyToxinNLGrid.getByCoords(this.q, this.r) || 0;
					simState.preyToxinNLGrid.setByCoords(this.q, this.r, currentNL + this.internalPreyToxinNL);
					this.internalPreyToxinNL = 0;
				}
				if (this.internalPreyToxinL > 0) {
					const currentL = simState.preyToxinLGrid.getByCoords(this.q, this.r) || 0;
					simState.preyToxinLGrid.setByCoords(this.q, this.r, currentL + this.internalPreyToxinL);
					this.internalPreyToxinL = 0;
				}
			}
		}

		decrementCooldowns() {
			if (this.type === 'barrier') return; // Barriers have no cooldowns

			if (this.movementCooldown > 0) this.movementCooldown--;

			if (this.replicationCooldown > 0) this.replicationCooldown--;

			if (this.type === 'attacker' && this.t6ssFireCooldownTimer > 0) {
				this.t6ssFireCooldownTimer--;
			}
			if (this.type === 'defender' && this.t6ssRandomFireCooldownTimer > 0) {
				this.t6ssRandomFireCooldownTimer--;
			}

			if (this.type === 'prey' && this.isFormingCapsule) {
				if (this.capsuleCooldown > 0) {
					this.capsuleCooldown--;
				}
				if (this.capsuleCooldown === 0) {
					if (this.capsuleLayers < 5) {
						this.capsuleLayers++;
					}
					// Reset flag. The main loop will set a new cooldown on the next tick if AI is still high.
					this.isFormingCapsule = false;
				}
			}

			if (this.isLysing && !this.isEffectivelyGone && this.lysisTimer > 0) {
				this.lysisTimer--;
				if (this.lysisTimer <= 0) {
					this.isEffectivelyGone = true;
					simState.lysedThisStep[this.type]++;
					if (this.type === 'prey') {
						simState.totalActiveLacZReleased += simState.config.prey.lacZPerPrey;
						this.releasePreyToxins();
					}
				}
			}
		}

		canReplicate() {
			if (this.type === 'barrier') return false;
		    
		    if (this.replicationCooldown === Infinity) return false;
			if (this.isDead || this.isLysing || this.isEffectivelyGone) return false;
			if (this.type === 'prey' && this.isPreyToxinProducer) return false; // Stop dividing if producing toxin (both lysis and continuous release modes)
			return this.replicationCooldown <= 0;
		}
		
		resetReplicationCooldown() {
			this.replicationCooldown = this.getRandomReplicationTime();
		}

		canMove() {
			if (this.type === 'barrier') return false;
			if (this.isDead || this.isLysing || this.isEffectivelyGone) return false;
			return this.movementCooldown === 0;
		}

		resetMovementCooldown() {
			this.movementCooldown = this.getRandomMoveTime();
		}

		attemptDefenderRandomFire() {
			if (this.t6ssRandomFireCooldownTimer > 0) return null;
			if (rng() < simState.config.defender.randomFiring.chance) {
				this.resetRandomFireCooldown(); 
				const randomDirectionIndex = Math.floor(rng() * AXIAL_DIRECTIONS.length);
				const fireDirection = AXIAL_DIRECTIONS[randomDirectionIndex];
				const targetQ = this.q + fireDirection.q;
				const targetR = this.r + fireDirection.r;
				return { q: targetQ, r: targetR, directionIndex: randomDirectionIndex };
			}
			return null;
		}

		attemptRetaliationFire() {
			if (!this.isRetaliating || this.retaliationsRemainingThisBurst <= 0 || !this.retaliationTargetKey) {
				return null;
			}
			if (this.retaliationTargetKey === null || typeof this.retaliationTargetKey !== 'string') {
				this.isRetaliating = false; this.retaliationTargetKey = null; this.retaliationsRemainingThisBurst = 0; return null;
			}
			this.retaliationsRemainingThisBurst--;
			const targetKey = this.retaliationTargetKey;
			const comma = targetKey.indexOf(',');
			const q = +(targetKey.slice(0, comma));
			const r = +(targetKey.slice(comma + 1));
			if (this.retaliationsRemainingThisBurst === 0) {
				this.isRetaliating = false; this.retaliationTargetKey = null;
			}
			return { q, r };
		}

		receiveHit(attackerCell) {
			// --- Capsule Resistance Check ---
			if (!attackerCell || this.type === 'barrier' || this.isEffectivelyGone) return;
			const attackerType = attackerCell.type;
			
			if (this.type === 'prey' && this.capsuleLayers > 0 && simState.config.prey.capsule.isEnabled) {
				// Get the user-defined max protection (e.g., 80 for 80%) and convert to a probability (0.80)
				const maxProtectionChance = simState.config.prey.capsule.maxProtection / 100.0;
				// Calculate protection per layer based on the max
				const protectionPerLayer = maxProtectionChance / 5.0;
				// Calculate total chance for the current number of layers
				const harmlessChance = this.capsuleLayers * protectionPerLayer;

				if (rng() < harmlessChance) {
					return; // Attack is harmless, do nothing.
				}
			}
			
			if (this.type === 'barrier') return; // Barriers are unaffected by hits
			if (this.isEffectivelyGone) return; 
			let sensitivityConfig, resistanceConfig, effectorConfig;

			if (this.type === 'prey') {
				if (attackerType === 'attacker') {
					sensitivityConfig = simState.config.prey.sensitivityToAttacker;
					resistanceConfig = simState.config.prey.sensitivityToAttacker; 
					effectorConfig = simState.config.attacker.t6ss;
				} else if (attackerType === 'defender') {
					sensitivityConfig = simState.config.prey.sensitivityToDefender;
					resistanceConfig = simState.config.prey.sensitivityToDefender;
					effectorConfig = simState.config.defender.t6ss;
				} else return; 
			} else if (this.type === 'attacker' && attackerType === 'defender') {
				sensitivityConfig = simState.config.attacker.sensitivity;
				resistanceConfig = ZERO_RESISTANCE_CONFIG;
				effectorConfig = simState.config.defender.t6ss;
			} else if (this.type === 'defender' && attackerType === 'attacker') {
				if (attackerCell) this.sensedAttackFromKey = attackerCell.key;
				sensitivityConfig = simState.config.defender.sensitivity;
				resistanceConfig = simState.config.defender.sensitivity; 
				effectorConfig = simState.config.attacker.t6ss;
			} else if (this.type === 'defender' && attackerType === 'defender') {
				if (attackerCell) this.sensedAttackFromKey = attackerCell.key;
				return;
			} else return;

			if (effectorConfig.nonLyticUnitsPerHit > 0 && rng() < effectorConfig.nonLyticDeliveryChance) {
				if (rng() >= (resistanceConfig.nonLyticResistanceChance || 0) && !this.isDead) {
					this.accumulatedNonLyticToxins += effectorConfig.nonLyticUnitsPerHit;
				}
			}
			if (effectorConfig.lyticUnitsPerHit > 0 && rng() < effectorConfig.lyticDeliveryChance) {
				if (rng() >= (resistanceConfig.lyticResistanceChance || 0)) {
					this.accumulatedLyticToxins += effectorConfig.lyticUnitsPerHit;
				}
			}
			this.updateStateBasedOnToxins(sensitivityConfig, attackerCell);
		}
		
		updateStateBasedOnToxins(sensitivityConfig, attackerCell) {
			if (this.type === 'barrier') return; // Barriers don't have toxin states

			const oldIsDead = this.isDead;
			const oldIsLysing = this.isLysing;

			if (!this.isDead && sensitivityConfig.nonLyticUnitsToDie > 0 &&
				this.accumulatedNonLyticToxins >= sensitivityConfig.nonLyticUnitsToDie) {
				this.isDead = true;
			}

			if (!this.isLysing && !this.isEffectivelyGone &&
				sensitivityConfig.lyticUnitsToLyse > 0 &&
				this.accumulatedLyticToxins >= sensitivityConfig.lyticUnitsToLyse) {
				this.isDead = true; 
				this.isLysing = true;
				const effectiveLyticUnits = Math.max(1, this.accumulatedLyticToxins); 
				this.lysisTimer = Math.ceil(sensitivityConfig.baseLysisDelay / effectiveLyticUnits);
				if (this.lysisTimer <= 0) { 
					this.isEffectivelyGone = true;
					if (!oldIsLysing) { 
						simState.lysedThisStep[this.type]++;
						 if (this.type === 'prey') {
							simState.totalActiveLacZReleased += simState.config.prey.lacZPerPrey;
							this.releasePreyToxins();
						}
					}
				}
			}

			// --- NEW REWARD LOGIC ---
			// If the cell's state just changed to 'dead', credit the attacker.
			if (this.isDead && !oldIsDead) {
				simState.killedThisStep[this.type]++;
				if (attackerCell && (attackerCell.type === 'attacker' || attackerCell.type === 'defender')) {
					attackerCell.kills = (attackerCell.kills || 0) + 1;
				}
			}
			// If the cell's state just changed to 'lysing', credit the attacker.
			if (this.isLysing && !oldIsLysing) {
				if (attackerCell && (attackerCell.type === 'attacker' || attackerCell.type === 'defender')) {
					attackerCell.lyses = (attackerCell.lyses || 0) + 1;
					// Check for and apply the replication reward
					attackerCell.checkAndApplyReplicationReward();
				}
			}
		}
	}

	function isWithinHexBounds(q, r, gridRadius) {
		return Math.abs(q) <= gridRadius && Math.abs(r) <= gridRadius && Math.abs(q + r) <= gridRadius;
	}

	function calculateTotalArenaSpaces(radius) {
		return 1 + 3 * radius * (radius + 1);
	}

function calculateAndSetCellCountsByPercentage(fillPercent, attPercent, defPercent) {
	const arenaRadius = parseInt(arenaGridRadiusInput.value) || simState.config.hexGridActualRadius;
	const totalSpaces = 1 + 3 * arenaRadius * (arenaRadius + 1);
	const totalCellsToPlace = Math.round(totalSpaces * (fillPercent / 100));

	const preyPercent = 100 - attPercent - defPercent;

	let attCount = Math.round(totalCellsToPlace * (attPercent / 100));
	let defCount = Math.round(totalCellsToPlace * (defPercent / 100));
	let preyCount = Math.round(totalCellsToPlace * (preyPercent / 100));

	// Adjust rounding errors to match total
	const currentTotal = attCount + preyCount + defCount;
	if (currentTotal !== totalCellsToPlace) {
		preyCount += (totalCellsToPlace - currentTotal);
	}

	updateInputElement('initialAttackersInput', Math.max(0, attCount));
	updateInputElement('initialPreyInput', Math.max(0, preyCount));
	updateInputElement('initialDefendersInput', Math.max(0, defCount));
}

	function updatePercentFullDisplay() {
		const requestedAttackers = parseInt(simState.config.attacker.initialCount) || 0;
		const requestedPrey = parseInt(simState.config.prey.initialCount) || 0;
		const requestedDefenders = parseInt(simState.config.defender.initialCount) || 0;
		const totalRequested = requestedAttackers + requestedPrey + requestedDefenders;
		if (simState.totalArenaSpaces > 0) {
			const percent = Math.min(100, (totalRequested / simState.totalArenaSpaces) * 100);
			percentFullDisplay.textContent = percent.toFixed(1) + '%';
		} else {
			percentFullDisplay.textContent = 'N/A';
		}
	}


	function updateConfigFromUI(isFullConfigRead = false) {
		
		const config = simState.config; // Get a reference
		config.attacker = config.attacker || {};
		config.attacker.replication = config.attacker.replication || {};
		config.attacker.replicationReward = config.attacker.replicationReward || {};
		config.attacker.movement = config.attacker.movement || {};
		config.attacker.qs = config.attacker.qs || {};
		config.attacker.t6ss = config.attacker.t6ss || {};
		config.attacker.sensitivity = config.attacker.sensitivity || {};
		
		config.prey = config.prey || {};
		config.prey.replication = config.prey.replication || {};
		config.prey.movement = config.prey.movement || {};
		config.prey.qs = config.prey.qs || {};
		config.prey.capsule = config.prey.capsule || {};
		config.prey.sensitivityToAttacker = config.prey.sensitivityToAttacker || {};
		config.prey.sensitivityToDefender = config.prey.sensitivityToDefender || {};

		config.defender = config.defender || {};
		config.defender.replication = config.defender.replication || {};
		config.defender.replicationReward = config.defender.replicationReward || {};
		config.defender.movement = config.defender.movement || {};
		config.defender.retaliation = config.defender.retaliation || {};
		config.defender.randomFiring = config.defender.randomFiring || {};
		config.defender.t6ss = config.defender.t6ss || {};
		config.defender.sensitivity = config.defender.sensitivity || {};

		config.cprg = config.cprg || {};
		config.simulationControl = config.simulationControl || {};		
		
		if (isFullConfigRead) { 
			 simState.config.hexGridActualRadius = parseInt(arenaGridRadiusInput.value);
			 simState.totalArenaSpaces = calculateTotalArenaSpaces(simState.config.hexGridActualRadius);
			 totalSpacesDisplay.textContent = simState.totalArenaSpaces;
		}

		simState.saveImagesEnabled = saveImagesCheckbox.checked;
		simState.saveArenaStatesEnabled = saveArenaStatesCheckbox.checked; // New
	    simState.config.historyEnabled = document.getElementById('saveFullHistoryCheckbox').checked; // NEW

		const imageExportSize = parseInt(imageExportWidthInput.value) || 1000;
		simState.imageExportResolution = { width: imageExportSize, height: imageExportSize };

		simState.config.arenaStateBuffer = { sizeLimitMB: parseInt(document.getElementById('arenaStateBufferSizeLimitInput').value) || 0 };
        simState.config.exports = { sizeThresholdForZip: parseInt(document.getElementById('imageBufferSizeLimitInput').value) || 0 };
        simState.config.history = { sizeLimitMB: parseInt(document.getElementById('historyBufferSizeLimitInput').value) || 0 };


		simState.config.attacker.initialCount = parseInt(initialAttackersInput.value);
		simState.config.attacker.replication = { mean: parseInt(attackerReplicationMeanInput.value), range: parseInt(attackerReplicationRangeInput.value) };
		simState.config.attacker.replicationReward = {
			lysesPerReward: parseInt(attackerLysesPerReplicationInput.value),
			mean: parseInt(attackerReplicationRewardMeanInput.value),
			range: parseInt(attackerReplicationRewardRangeInput.value)
		};
		simState.config.attacker.movement = {
			cooldownMin: parseInt(attackerMoveCooldownMinInput.value),
			cooldownMax: parseInt(attackerMoveCooldownMaxInput.value),
			probability: parseFloat(attackerMoveProbabilityInput.value) / 100,
			directionality: parseFloat(attackerMoveDirectionalityInput.value) / 100, // Convert from %
			preyAiAttractionThreshold: parseFloat(attackerMovePreyAiAttractionThresholdInput.value), // Read raw value
			preyAiAttraction: parseFloat(attackerMovePreyAiAttractionInput.value) / 100

		};
		simState.config.attacker.qs.productionRate = parseFloat(attackerQSProductionRateInput.value);
		simState.config.attacker.qs.degradationRate = parseFloat(attackerQSDegradationRateInput.value) / 100; // Convert from %
		simState.config.attacker.qs.diffusionRate = parseFloat(attackerQSDiffusionRateInput.value);
		simState.config.attacker.qs.midpoint = parseFloat(attackerQSMidpointInput.value);
		simState.config.attacker.qs.cooperativity = parseFloat(attackerQSCooperativityInput.value);
		simState.config.attacker.t6ss.fireCooldownMin = parseInt(t6ssFireCooldownMinInput.value);
		simState.config.attacker.t6ss.fireCooldownMax = parseInt(t6ssFireCooldownMaxInput.value);
		simState.config.attacker.t6ss.precision = parseFloat(attackerPrecisionInput.value) / 100;
		simState.config.attacker.t6ss.contactSensingBias = parseFloat(attackerContactSensingBiasInput.value) / 100;
		simState.config.attacker.t6ss.kinExclusion = parseFloat(attackerKinExclusionInput.value) / 100;
		simState.config.attacker.t6ss.kinExclusionPenalty = parseInt(attackerKinExclusionPenaltyInput.value); 
		simState.config.attacker.t6ss.nonLyticUnitsPerHit = parseInt(attNonLyticUnitsPerHitInput.value);
		simState.config.attacker.t6ss.nonLyticDeliveryChance = parseFloat(attNonLyticDeliveryChanceInput.value) / 100;
		simState.config.attacker.t6ss.lyticUnitsPerHit = parseInt(attLyticUnitsPerHitInput.value);
		simState.config.attacker.t6ss.lyticDeliveryChance = parseFloat(attLyticDeliveryChanceInput.value) / 100;
		simState.config.attacker.sensitivity.nonLyticUnitsToDie = parseInt(attNonLyticUnitsToDieInput.value);
		simState.config.attacker.sensitivity.lyticUnitsToLyse = parseInt(attLyticUnitsToLyseInput.value);
		simState.config.attacker.sensitivity.baseLysisDelay = parseInt(attBaseLysisDelayInput.value);
		simState.config.attacker.sensitivity.preyToxinNLResistanceChance = (parseFloat(attackerResistanceVsPreyToxinNLInput.value) || 0) / 100;
		simState.config.attacker.sensitivity.preyToxinLResistanceChance = (parseFloat(attackerResistanceVsPreyToxinLInput.value) || 0) / 100;
		simState.config.attacker.sensitivity.preyToxinNLAbsorptionRate = (parseFloat(attackerAbsorptRateVsPreyToxinNLInput.value) || 0) / 100;
		simState.config.attacker.sensitivity.preyToxinLAbsorptionRate = (parseFloat(attackerAbsorptRateVsPreyToxinLInput.value) || 0) / 100;
		simState.config.attacker.sensitivity.preyToxinNLThreshold = parseInt(attackerThresholdVsPreyToxinNLInput.value) || 1;
		simState.config.attacker.sensitivity.preyToxinLThreshold = parseInt(attackerThresholdVsPreyToxinLInput.value) || 1;

		simState.config.prey.initialCount = parseInt(initialPreyInput.value);
		simState.config.prey.replication = { mean: parseInt(preyReplicationMeanInput.value), range: parseInt(preyReplicationRangeInput.value) };
		simState.config.prey.movement = {
			cooldownMin: parseInt(preyMoveCooldownMinInput.value),
			cooldownMax: parseInt(preyMoveCooldownMaxInput.value),
			probability: parseFloat(preyMoveProbabilityInput.value) / 100,
			directionality: parseFloat(preyMoveDirectionalityInput.value) / 100
		};
		simState.config.prey.qs.productionRate = parseFloat(document.getElementById('preyQSProductionRateInput').value);
		simState.config.prey.qs.degradationRate = parseFloat(document.getElementById('preyQSDegradationRateInput').value) / 100;
		simState.config.prey.qs.diffusionRate = parseFloat(document.getElementById('preyQSDiffusionRateInput').value);
		simState.config.prey.toxinNL = {
			productionRate: parseFloat(preyToxinNLProductionRateInput.value) || 0,
			degradationRate: (parseFloat(preyToxinNLDegradationRateInput.value) || 0) / 100,
			diffusionRate: parseFloat(preyToxinNLDiffusionRateInput.value) || 0
		};
		simState.config.prey.toxinL = {
			productionRate: parseFloat(preyToxinLProductionRateInput.value) || 0,
			degradationRate: (parseFloat(preyToxinLDegradationRateInput.value) || 0) / 100,
			diffusionRate: parseFloat(preyToxinLDiffusionRateInput.value) || 0
		};
		// Backward compatibility fallback object
		simState.config.prey.toxin = {
			productionRate: simState.config.prey.toxinNL.productionRate,
			degradationRate: simState.config.prey.toxinNL.degradationRate,
			diffusionRate: simState.config.prey.toxinNL.diffusionRate,
			nlToxicity: 1.0,
			lToxicity: 1.0
		};
		const triggerMode = preyToxinTriggerModeSelect ? preyToxinTriggerModeSelect.value : 'standard';
		simState.config.prey.triggerMode = triggerMode;
		simState.config.prey.toxinQS = {
			isRegulated: (triggerMode === 'qs'),
			midpoint: parseFloat(preyToxinQSDerepressionMidpointInput.value),
			cooperativity: parseFloat(preyToxinQSCooperativityInput.value)
		};
		simState.config.prey.toxinAttackerTriggered = (triggerMode === 'attacker');
		simState.config.prey.releaseOnLysis = preyToxinReleaseOnLysisCheckbox.checked;
		simState.config.prey.lysisThresholdMin = parseInt(preyToxinLysisThresholdMinInput.value) || 200;
		simState.config.prey.lysisThresholdMax = parseInt(preyToxinLysisThresholdMaxInput.value) || 1000;
		simState.config.prey.startProbability = parseFloat(preyToxinStartProbabilityInput.value) / 100;
		simState.config.prey.toxinInitiationThreshold = parseInt(preyToxinInitiationThresholdInput.value) || 2;
		simState.config.prey.capsule = {
			isEnabled: preyCapsuleSystemEnabledCheckbox.checked,
			maxProtection: parseInt(preyCapsuleMaxProtectionInput.value),
			midpoint: parseFloat(preyCapsuleDerepressionMidpointInput.value),
            cooperativity: parseFloat(preyCapsuleCooperativityInput.value),
			cooldownMin: parseInt(preyCapsuleCooldownMinInput.value),
			cooldownMax: parseInt(preyCapsuleCooldownMaxInput.value),
			inheritOnDivision: preyCapsuleInheritanceCheckbox ? Boolean(preyCapsuleInheritanceCheckbox.checked) : false
		};
		simState.config.prey.sensitivityToAttacker.nonLyticUnitsToDie = parseInt(preyNonLyticUnitsToDieAttInput.value);
		simState.config.prey.sensitivityToAttacker.lyticUnitsToLyse = parseInt(preyLyticUnitsToLyseAttInput.value);
		simState.config.prey.sensitivityToAttacker.baseLysisDelay = parseInt(preyBaseLysisDelayAttInput.value);
		simState.config.prey.sensitivityToAttacker.nonLyticResistanceChance = parseFloat(preyNonLyticResistanceAttInput.value) / 100;
		simState.config.prey.sensitivityToAttacker.lyticResistanceChance = parseFloat(preyLyticResistanceAttInput.value) / 100;
		simState.config.prey.sensitivityToDefender.nonLyticUnitsToDie = parseInt(preyNonLyticUnitsToDieDefInput.value);
		simState.config.prey.sensitivityToDefender.lyticUnitsToLyse = parseInt(preyLyticUnitsToLyseDefInput.value);
		simState.config.prey.sensitivityToDefender.baseLysisDelay = parseInt(preyBaseLysisDelayDefInput.value);
		simState.config.prey.sensitivityToDefender.nonLyticResistanceChance = parseFloat(preyNonLyticResistanceDefInput.value) / 100;
		simState.config.prey.sensitivityToDefender.lyticResistanceChance = parseFloat(preyLyticResistanceDefInput.value) / 100;
		simState.config.prey.lacZPerPrey = parseInt(lacZPerPreyInput.value);

		simState.config.defender.initialCount = parseInt(initialDefendersInput.value);
		simState.config.defender.replication = { mean: parseInt(defenderReplicationMeanInput.value), range: parseInt(defenderReplicationRangeInput.value) };
		simState.config.defender.replicationReward = {
			lysesPerReward: parseInt(defenderLysesPerReplicationInput.value),
			mean: parseInt(defenderReplicationRewardMeanInput.value),
			range: parseInt(defenderReplicationRewardRangeInput.value)
		};

		simState.config.defender.movement = {
			cooldownMin: parseInt(defenderMoveCooldownMinInput.value),
			cooldownMax: parseInt(defenderMoveCooldownMaxInput.value),
			probability: parseFloat(defenderMoveProbabilityInput.value) / 100,
			directionality: parseFloat(defenderMoveDirectionalityInput.value) / 100
		};
		simState.config.defender.retaliation.senseChance = parseFloat(defenderSenseChanceInput.value) / 100;
		simState.config.defender.retaliation.maxRetaliations = parseInt(defenderMaxRetaliationsInput.value);
		simState.config.defender.randomFiring.cooldownMin = parseInt(defenderRandomFireCooldownMinInput.value);
		simState.config.defender.randomFiring.cooldownMax = parseInt(defenderRandomFireCooldownMaxInput.value);
		simState.config.defender.randomFiring.chance = parseFloat(defenderRandomFireChanceInput.value) / 100;
		simState.config.defender.t6ss.nonLyticUnitsPerHit = parseInt(defNonLyticUnitsPerHitInput.value);
		simState.config.defender.t6ss.nonLyticDeliveryChance = parseFloat(defNonLyticDeliveryChanceInput.value) / 100;
		simState.config.defender.t6ss.lyticUnitsPerHit = parseInt(defLyticUnitsPerHitInput.value);
		simState.config.defender.t6ss.lyticDeliveryChance = parseFloat(defLyticDeliveryChanceInput.value) / 100;
		simState.config.defender.sensitivity.nonLyticUnitsToDie = parseInt(defNonLyticUnitsToDieInput.value);
		simState.config.defender.sensitivity.lyticUnitsToLyse = parseInt(defLyticUnitsToLyseInput.value);
		simState.config.defender.sensitivity.baseLysisDelay = parseInt(defBaseLysisDelayInput.value);
		simState.config.defender.sensitivity.nonLyticResistanceChance = parseFloat(defNonLyticResistanceInput.value) / 100;
		simState.config.defender.sensitivity.lyticResistanceChance = parseFloat(defLyticResistanceInput.value) / 100;
		simState.config.defender.sensitivity.preyToxinNLResistanceChance = (parseFloat(defenderResistanceVsPreyToxinNLInput.value) || 0) / 100;
		simState.config.defender.sensitivity.preyToxinLResistanceChance = (parseFloat(defenderResistanceVsPreyToxinLInput.value) || 0) / 100;
		simState.config.defender.sensitivity.preyToxinNLAbsorptionRate = (parseFloat(defenderAbsorptRateVsPreyToxinNLInput.value) || 0) / 100;
		simState.config.defender.sensitivity.preyToxinLAbsorptionRate = (parseFloat(defenderAbsorptRateVsPreyToxinLInput.value) || 0) / 100;
		simState.config.defender.sensitivity.preyToxinNLThreshold = parseInt(defenderThresholdVsPreyToxinNLInput.value) || 1;
		simState.config.defender.sensitivity.preyToxinLThreshold = parseInt(defenderThresholdVsPreyToxinLInput.value) || 1;

		simState.config.cprg.initialSubstrate = parseInt(initialCPRGSubstrateInput.value) || 1; 
		if (simState.simulationStepCount === 0) {
			simState.remainingCPRGSubstrate = simState.config.cprg.initialSubstrate;
		}
		simState.config.cprg.k_cat = parseFloat(lacZKcatInput.value) || 0;
		simState.config.cprg.Km = parseFloat(lacZKmInput.value) || 1; 
		simState.config.simulationControl.simulationSpeedMs = parseInt(simulationSpeedInput.value);
		simState.config.simulationControl.totalSimulationMinutes = parseInt(totalSimulationMinutesInput.value);
	    simState.config.simulationControl.renderRate = parseInt(document.getElementById('renderRateInput').value) || 1;
		
		const historyRecordRateInput = document.getElementById('historyRecordRateInput');
		simState.config.historyRecordRate = historyRecordRateInput ? (parseInt(historyRecordRateInput.value, 10) || 1) : 1;
		const urlParamsForRates = (typeof window !== 'undefined' && window.location && window.location.search)
			? new URLSearchParams(window.location.search)
			: null;
		const urlTsvRateRaw = urlParamsForRates ? urlParamsForRates.get('Data_Table_Record_Rate') : null;
		const cliTsvRate = globalThis.__cliTsvRateFlag;
		let parsedTsvRate = null;
		if (cliTsvRate !== undefined && cliTsvRate !== null && !Number.isNaN(parseInt(cliTsvRate, 10)) && parseInt(cliTsvRate, 10) >= 1) {
			parsedTsvRate = parseInt(cliTsvRate, 10);
		} else if (urlTsvRateRaw !== null) {
			const v = parseInt(urlTsvRateRaw, 10);
			if (!Number.isNaN(v) && v >= 1) parsedTsvRate = v;
		} else if (globalThis.__settingsDataTableRecordRate !== undefined && globalThis.__settingsDataTableRecordRate !== null) {
			const v = parseInt(globalThis.__settingsDataTableRecordRate, 10);
			if (!Number.isNaN(v) && v >= 1) parsedTsvRate = v;
		}
		simState.config.dataTableRecordRate = parsedTsvRate;

		updatePercentFullDisplay(); 

		// If simulation has not started, sync existing cells' producer state with the updated config
		if (simState.simulationStepCount === 0 && simState.cells) {
			simState.cells.forEach(cell => {
				if (cell.type === 'prey') {
					cell.isPreyToxinProducer = false;
					cell.internalPreyToxinNL = 0;
					cell.internalPreyToxinL = 0;
					cell.continuousToxinProduced = 0;
					cell.preyToxinLysisThreshold = null;
				}
			});
		}
	}

	function setupCanvasAndHexSize(targetCanvasWidth, targetCanvasHeight, logicalGridRadius) {
		const minHexRadius = 2;
		let paddingFactor = 1.05; 

		let radiusBasedOnWidth = targetCanvasWidth / (Math.sqrt(3) * (2 * logicalGridRadius + 1) * paddingFactor);
		let radiusBasedOnHeight = targetCanvasHeight / (1.5 * (2 * logicalGridRadius + 1) * paddingFactor);
		const visualHexRadius = Math.max(minHexRadius, Math.floor(Math.min(radiusBasedOnWidth, radiusBasedOnHeight)));

		const actualCanvasWidth = Math.sqrt(3) * visualHexRadius * (2 * logicalGridRadius + 1) + visualHexRadius * 0.5; 
		const actualCanvasHeight = 1.5 * visualHexRadius * (2 * logicalGridRadius + 1) + visualHexRadius * 0.5;

		const offsetX = actualCanvasWidth / 2;
		const offsetY = actualCanvasHeight / 2;

		return {
			visualHexRadius: visualHexRadius,
			calculatedOffsetX: offsetX,
			calculatedOffsetY: offsetY,
			actualCanvasWidth: actualCanvasWidth, 
			actualCanvasHeight: actualCanvasHeight
		};
	}


	function pixelToAxial(pixelX, pixelY, visualHexRadius, offsetX, offsetY) {
		if (visualHexRadius === 0) return { q: 0, r: 0 };

		const canvasX = pixelX - offsetX;
		const canvasY = pixelY - offsetY;

		const q_frac = (Math.sqrt(3)/3 * canvasX - 1/3 * canvasY) / visualHexRadius;
		const r_frac = (2/3 * canvasY) / visualHexRadius;
		const s_frac = -q_frac - r_frac; 

		let q = Math.round(q_frac);
		let r = Math.round(r_frac);
		let s = Math.round(s_frac);

		const q_diff = Math.abs(q - q_frac);
		const r_diff = Math.abs(r - r_frac);
		const s_diff = Math.abs(s - s_frac);

		if (q_diff > r_diff && q_diff > s_diff) {
			q = -r - s;
		} else if (r_diff > s_diff) {
			r = -q - s;
		} 
		return { q, r };
	}

	async function resetSimulationState() {
		// 1. Stop any running simulation
		if (simState.isRunning || simState.isStepping) {
			simState.isRunning = false;
			simState.isStepping = false;
			clearTimeout(simState.timeoutId);
		}
		if (simState.isHistoryPlaying) {
			stopHistory();
		}

		// 2. Re-initialize the RNG with the seed currently in the input field
		const currentSeed = simulationSeedInput.value;
	    console.log(`Calling initializeSeededRNG. Seed value from UI is: "${currentSeed}"`);
		initializeSeededRNG(currentSeed);

		// Clear IndexedDB stores
		const db = await getDB();
		await db.clearAll();

		// 3. Clear all simulation data
		const currentRadius = simState.config ? simState.config.hexGridActualRadius : 100;
		simState.cells = new CellMap(currentRadius);
		simState.nextCellId = 0;
		simState.simulationStepCount = 0;
		simState.activeFiringsThisStep.clear();
		simState.firingsThisStep = 0;
		simState.attackerAiGrid = new FloatGrid(currentRadius);
		simState.preyAiGrid = new FloatGrid(currentRadius);
		simState.preyToxinNLGrid = new FloatGrid(currentRadius);
		simState.preyToxinLGrid = new FloatGrid(currentRadius);
		simState.killedThisStep = { attacker: 0, prey: 0, defender: 0 };
		simState.lysedThisStep = { attacker: 0, prey: 0, defender: 0 };
		simState.cumulativeFirings = 0;
		simState.cumulativeKills = { attacker: 0, prey: 0, defender: 0 };
		simState.cumulativeLyses = { attacker: 0, prey: 0, defender: 0 };
		simState.totalCPRGConverted = 0;
		simState.remainingCPRGSubstrate = simState.config.cprg.initialSubstrate;
		simState.totalActiveLacZReleased = 0;
		simState.historicalData = [];
		simState.lastRngCounts = [];
		simState.capturedImagesDataURLs = [];
		simState.capturedArenaStatesTSV = [];
		simState.capturedArenaStatesTSVTotalSize = 0;
		simState.directoryHandle = null;
		simState.finalStateRecorded = false;
		simState.history = [];
		simState.optimizedHistoryFrames = new Map();
        simState.capturedHistoryTotalSize = 0;
		simState.isScrubbing = false;
		simState.isInitialized = false;
	    simState.runTimestamp = null;
	    simState.realTimeStartTime = null;
	    simState.realTimeElapsedMs = 0;
        simState.lastUiUpdateTime = 0;
		simState.lastHoveredHexKey = null;
		exportEmptyGridCanvas = null;
		exportEmptyGridCanvasKey = "";

		// 4. Update the UI
		canvas.style.backgroundColor = DEFAULT_CANVAS_BG_COLOR;
		drawGrid();
		updateStats();
		updateButtonStatesAndUI();
		updateTimeTravelSlider();
	}

	async function initializeBlankSlate() {
		const newSeed = generateNewSeed();
		simulationSeedInput.value = newSeed;
		await resetSimulationState();
	}

	function populateCellsRandomly() {
	    console.log(`populateCellsRandomly called at step ${simState.simulationStepCount}`);

		let numAttackersToPlace = simState.config.attacker.initialCount || 0;
		let numPreyToPlace = simState.config.prey.initialCount || 0;
		let numDefendersToPlace = simState.config.defender.initialCount || 0;

		const totalRequested = numAttackersToPlace + numPreyToPlace + numDefendersToPlace;
		const availableSpaces = simState.totalArenaSpaces;

		if (totalRequested > availableSpaces && totalRequested > 0) {
			const reqAtt = numAttackersToPlace;
			const reqPrey = numPreyToPlace;
			const reqDef = numDefendersToPlace;
			const attackerRatio = numAttackersToPlace / totalRequested;
			const preyRatio = numPreyToPlace / totalRequested;
			
			numAttackersToPlace = Math.round(availableSpaces * attackerRatio);
			numPreyToPlace = Math.round(availableSpaces * preyRatio);
			numDefendersToPlace = availableSpaces - numAttackersToPlace - numPreyToPlace;
			if (numDefendersToPlace < 0) numDefendersToPlace = 0;
			console.warn(`[Warning] Requested initial cells (${totalRequested}: ${reqAtt}/${reqPrey}/${reqDef}) exceed arena capacity (${availableSpaces}). Proportionally rescaled to ${numAttackersToPlace}/${numPreyToPlace}/${numDefendersToPlace}.`);
		} else if (totalRequested === 0) {
			 numAttackersToPlace = 0;
			 numPreyToPlace = 0;
			 numDefendersToPlace = 0;
		}


		const currentGridRadius = simState.config.hexGridActualRadius;
		const typesAndCounts = [
			{ type: 'attacker', count: numAttackersToPlace },
			{ type: 'prey', count: numPreyToPlace },
			{ type: 'defender', count: numDefendersToPlace }
		];

		seededShuffle(typesAndCounts, rng);

		for (const item of typesAndCounts) {
			let placed = 0;
			for (let i = 0; i < item.count; i++) {
				let attempts = 0;
				const maxAttempts = Math.max(100, simState.totalArenaSpaces * 2); 
				while (attempts < maxAttempts) {
					const q = getRandomIntInRange(-currentGridRadius, currentGridRadius);
					const r = getRandomIntInRange(-currentGridRadius, currentGridRadius);
					const key = `${q},${r}`;
					if (isWithinHexBounds(q, r, currentGridRadius) && !simState.cells.has(key)) {
						const cell = new Cell(q, r, item.type, `${item.type}-${simState.nextCellId++}`);
						simState.cells.set(key, cell);
						placed++;
						break;
					}
					attempts++;
				}
			}
		}
    initializeSeededRNG(simulationSeedInput.value);
    reinitializeAllCellStates();

	}

	function getNeighborInfos(q, r, currentCellMap) {
		// If it's a CellMap, use the ultra-fast direct coordinate lookup
		if (typeof currentCellMap.getByCoords === 'function') {
			const result = new Array(6);
			for (let i = 0; i < 6; i++) {
				const dir = AXIAL_DIRECTIONS[i];
				const nq = q + dir.q;
				const nr = r + dir.r;
				result[i] = {
					q: nq, r: nr,
					cell: currentCellMap.getByCoords(nq, nr),
					direction: dir, directionIndex: i
				};
			}
			return result;
		} 
		
		// Fallback: If it's a native Map (e.g. currentCellsSnapshotForActions), 
		// reuse the pre-allocated strings from neighborCache to avoid memory churn.
		const cacheKey = `${q},${r}`;
		const cachedNeighbors = neighborCache.get(cacheKey);
		if (cachedNeighbors) {
			const result = new Array(6);
			for (let i = 0; i < 6; i++) {
				const n = cachedNeighbors[i];
				result[i] = {
					q: n.q, r: n.r,
					cell: currentCellMap.get(n.key),
					direction: n.direction, directionIndex: n.directionIndex
				};
			}
			return result;
		}
		
		// Ultimate fallback if cache misses
		const result = new Array(6);
		for (let i = 0; i < 6; i++) {
			const dir = AXIAL_DIRECTIONS[i];
			const nq = q + dir.q;
			const nr = r + dir.r;
			result[i] = {
				q: nq, r: nr,
				cell: currentCellMap.get(`${nq},${nr}`),
				direction: dir, directionIndex: i
			};
		}
		return result;
	}


	function getEmptyValidNeighbors(q, r, currentCellMap) {
		const emptyValidNeighbors = [];
		const currentGridRadius = simState.config.hexGridActualRadius;
		
		// currentCellMap passed here is always newCellsWorkingCopy which is a CellMap
		for (let i = 0; i < 6; i++) {
			const dir = AXIAL_DIRECTIONS[i];
			const nq = q + dir.q;
			const nr = r + dir.r;
			if (isWithinHexBounds(nq, nr, currentGridRadius)) {
				const cell = typeof currentCellMap.getByCoords === 'function' ? 
							 currentCellMap.getByCoords(nq, nr) : 
							 currentCellMap.get(`${nq},${nr}`);
							 
				if (!cell || cell.isEffectivelyGone) {
					emptyValidNeighbors.push({ q: nq, r: nr });
				}
			}
		}
		return emptyValidNeighbors;
	}

	function getDirectionIndex(deltaQ, deltaR) {
		for (let i = 0; i < AXIAL_DIRECTIONS.length; i++) {
			if (AXIAL_DIRECTIONS[i].q === deltaQ && AXIAL_DIRECTIONS[i].r === deltaR) return i;
		}
		return -1; 
	}

	function axialToPixel(q, r, visualHexRadius, offsetX, offsetY) {
		const x = offsetX + visualHexRadius * (Math.sqrt(3) * q + Math.sqrt(3) / 2 * r);
		const y = offsetY + visualHexRadius * (3 / 2 * r);
		return { x, y };
	}

	function drawHexagonOutline(targetCtx, x, y, visualHexRadius, strokeColor = EMPTY_COLOR_STROKE) {
		if (visualHexRadius < 1) return;
		targetCtx.beginPath();
		targetCtx.moveTo(x + visualHexRadius * HEX_COS[0], y + visualHexRadius * HEX_SIN[0]);
		for (let i = 1; i < 6; i++) {
			targetCtx.lineTo(x + visualHexRadius * HEX_COS[i], y + visualHexRadius * HEX_SIN[i]);
		}
		targetCtx.closePath();
		targetCtx.strokeStyle = strokeColor;
		targetCtx.lineWidth = Math.max(0.5, visualHexRadius * 0.05); 
		targetCtx.stroke();
	}

	function drawHexagon(targetCtx, x, y, cell, visualHexRadius, fillColor, firingsMap, strokeColor = EMPTY_COLOR_STROKE) {
		if (visualHexRadius < 1) return;

		if (cell.isEffectivelyGone && !(firingsMap ? firingsMap.has(cell.id) : simState.activeFiringsThisStep.has(cell.id))) return;

		if (!cell.isEffectivelyGone) {
			// 1. Fill the main hexagon with its base color (e.g., blue for prey)
			targetCtx.beginPath();
			targetCtx.moveTo(x + visualHexRadius * HEX_COS[0], y + visualHexRadius * HEX_SIN[0]);
			for (let i = 1; i < 6; i++) {
				targetCtx.lineTo(x + visualHexRadius * HEX_COS[i], y + visualHexRadius * HEX_SIN[i]);
			}
			targetCtx.closePath();
			targetCtx.fillStyle = fillColor;
			targetCtx.fill();

            // 2. Draw the inner capsule OUTLINE if applicable (skip heavy armor ring when maxProtection is 0%)
            const maxCapProt = simState.config.prey.capsule.maxProtection;
            if (cell.type === 'prey' && cell.capsuleLayers > 0 && maxCapProt > 0) {
			    const originalLineWidth = Math.max(0.5, visualHexRadius * 0.05);
                const capsuleLineWidth = originalLineWidth * (1 + cell.capsuleLayers * 0.5);
                const capsuleRadius = visualHexRadius - (originalLineWidth * 1.5) - (capsuleLineWidth / 2);

                // Interpolate between two colors
                const startColor = { r: 225, g: 190, b: 231 }; // shades of purple
                const endColor = { r: 142, g: 36, b: 170 };
				
                const progress = (cell.capsuleLayers - 1) / 4;
                const r = Math.round(startColor.r + (endColor.r - startColor.r) * progress);
                const g = Math.round(startColor.g + (endColor.g - startColor.g) * progress);
                const b = Math.round(startColor.b + (endColor.b - startColor.b) * progress);
                const protAlpha = Math.max(0.25, Math.min(1, maxCapProt / 100));

                targetCtx.beginPath();
                targetCtx.moveTo(x + capsuleRadius * HEX_COS[0], y + capsuleRadius * HEX_SIN[0]);
                for (let i = 1; i < 6; i++) {
                    targetCtx.lineTo(x + capsuleRadius * HEX_COS[i], y + capsuleRadius * HEX_SIN[i]);
                }
                targetCtx.closePath();

                targetCtx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${protAlpha})`;
                targetCtx.lineWidth = capsuleLineWidth;
                targetCtx.stroke();
            }

			// 3. Draw the dot for dead/lysing cells on top of everything
			if (cell.isDead || cell.isLysing) {
				targetCtx.beginPath();
				let dotColor = 'grey';
				if (cell.type === 'attacker') dotColor = ATTACKER_COLOR;
				else if (cell.type === 'prey') dotColor = PREY_COLOR;
				else if (cell.type === 'defender') dotColor = DEFENDER_COLOR;
				targetCtx.arc(x, y, visualHexRadius / 2.5, 0, 2 * Math.PI, false);
				targetCtx.fillStyle = dotColor;
				if (cell.type !== 'barrier') {
					targetCtx.fill();
				}
			} else if (cell.type === 'prey') {
				if (simState.config.prey.releaseOnLysis) {
					const totalInternalToxin = (cell.internalPreyToxinNL || 0) + (cell.internalPreyToxinL || 0);
					if (totalInternalToxin > 0) {
						const thresh = cell.preyToxinLysisThreshold || 1000;
						const progress = Math.min(1.0, totalInternalToxin / thresh);
						const r = Math.round(187 + (21 - 187) * progress);
						const g = Math.round(247 + (128 - 247) * progress);
						const b = Math.round(208 + (61 - 208) * progress);

						targetCtx.beginPath();
						targetCtx.arc(x, y, visualHexRadius / 2.5, 0, 2 * Math.PI, false);
						targetCtx.fillStyle = `rgb(${r}, ${g}, ${b})`;
						targetCtx.fill();
					}
				} else if (cell.isPreyToxinProducer) {
					targetCtx.beginPath();
					targetCtx.arc(x, y, visualHexRadius / 2.5, 0, 2 * Math.PI, false);
					targetCtx.fillStyle = '#22c55e'; // Mid-green
					targetCtx.fill();
				}
			}
		}

		// 4. Draw firing sectors on top
		const firingEvent = firingsMap.get(cell.id);

		if (firingEvent && typeof firingEvent === 'object' && firingEvent !== null && typeof firingEvent.directionIndex === 'number') {
			const directionIndex = firingEvent.directionIndex;
			const isPreciseShot = firingEvent.isPrecise;

			if (directionIndex !== -1) {
				const firingFaceVertexStartIndices = [0, 5, 4, 3, 2, 1];
				const v1_idx = firingFaceVertexStartIndices[directionIndex];
				const v2_idx = (v1_idx + 1) % 6;

				targetCtx.beginPath();
				targetCtx.moveTo(x, y);
				targetCtx.lineTo(x + visualHexRadius * HEX_COS[v1_idx], y + visualHexRadius * HEX_SIN[v1_idx]);
				targetCtx.lineTo(x + visualHexRadius * HEX_COS[v2_idx], y + visualHexRadius * HEX_SIN[v2_idx]);
				targetCtx.closePath();
				targetCtx.fillStyle = isPreciseShot ? FIRING_SECTOR_COLOR : MISS_FIRING_SECTOR_COLOR;
				targetCtx.fill();
			}
		}

		// 5. Finally, draw the main outer border for all cells
		if (!cell.isEffectivelyGone) {
			targetCtx.beginPath();
			targetCtx.moveTo(x + visualHexRadius * HEX_COS[0], y + visualHexRadius * HEX_SIN[0]);
			for (let i = 1; i < 6; i++) {
				targetCtx.lineTo(x + visualHexRadius * HEX_COS[i], y + visualHexRadius * HEX_SIN[i]);
			}
			targetCtx.closePath();
			targetCtx.lineWidth = Math.max(0.5, visualHexRadius * 0.05);
			targetCtx.strokeStyle = strokeColor;
			targetCtx.stroke();
		}
	}


function drawFilledHexagon(targetCtx, x, y, visualHexRadius, fillColor) {
    if (visualHexRadius < 1) return;
    targetCtx.beginPath();
    targetCtx.moveTo(x + visualHexRadius * HEX_COS[0], y + visualHexRadius * HEX_SIN[0]);
    for (let i = 1; i < 6; i++) {
        targetCtx.lineTo(x + visualHexRadius * HEX_COS[i], y + visualHexRadius * HEX_SIN[i]);
    }
    targetCtx.closePath();
    targetCtx.fillStyle = fillColor;
    targetCtx.fill();
}

function drawArenaOnContext(targetCtx, canvasWidth, canvasHeight, currentCells, currentFirings, preyAiGrid, preyToxinNLGrid, preyToxinLGrid, logicalGridRadius, visualHexRadius, offsetX, offsetY, cprgBgColor) {
    const isMainCanvas = (
        targetCtx === ctx &&
        logicalGridRadius === simState.config.hexGridActualRadius &&
        visualHexRadius === simState.config.hexRadius &&
        offsetX === simState.offsetX &&
        offsetY === simState.offsetY
    );

    targetCtx.fillStyle = cprgBgColor;
    targetCtx.fillRect(0, 0, canvasWidth, canvasHeight);

    if (isMainCanvas && mainEmptyGridCanvas) {
        targetCtx.drawImage(mainEmptyGridCanvas, 0, 0);
    } else {
        // Draw empty grid outlines for offscreen/export canvas (using cache if possible)
        const exportKey = `${logicalGridRadius}_${visualHexRadius}_${offsetX}_${offsetY}_${canvasWidth}_${canvasHeight}`;
        if (exportEmptyGridCanvas && exportEmptyGridCanvasKey === exportKey) {
            targetCtx.drawImage(exportEmptyGridCanvas, 0, 0);
        } else {
            exportEmptyGridCanvas = document.createElement('canvas');
            exportEmptyGridCanvas.width = canvasWidth;
            exportEmptyGridCanvas.height = canvasHeight;
            const exportEmptyCtx = exportEmptyGridCanvas.getContext('2d');
            
            for (let q = -logicalGridRadius; q <= logicalGridRadius; q++) {
                const rMin = Math.max(-logicalGridRadius, -q - logicalGridRadius);
                const rMax = Math.min(logicalGridRadius, -q + logicalGridRadius);
                for (let r = rMin; r <= rMax; r++) {
                    const pt = axialToPixel(q, r, visualHexRadius, offsetX, offsetY);
                    drawHexagonOutline(exportEmptyCtx, pt.x, pt.y, visualHexRadius);
                }
            }
            exportEmptyGridCanvasKey = exportKey;
            targetCtx.drawImage(exportEmptyGridCanvas, 0, 0);
        }
    }

    const maxAI = calculateTheoreticalMaxAI();
    const attackerAttractionThreshold = simState.config.attacker.movement.preyAiAttractionThreshold;
    const hasAIConfiguration = maxAI > 0 || attackerAttractionThreshold > 0;
    const hasGetByCoordsCells = (typeof currentCells.getByCoords === 'function');

    if (hasAIConfiguration && preyAiGrid) {
        if (typeof preyAiGrid.getByCoords === 'function') {
            if (preyAiGrid.hasNonZero && preyAiGrid.minQ <= preyAiGrid.maxQ) {
                const qStart = Math.max(-logicalGridRadius, preyAiGrid.minQ);
                const qEnd = Math.min(logicalGridRadius, preyAiGrid.maxQ);
                const canUseCoordCache = isMainCanvas && coordKeyCache && coordKeyCache.length === preyAiGrid.maxCells;
                for (let q = qStart; q <= qEnd; q++) {
                    const rStart = Math.max(-logicalGridRadius, -q - logicalGridRadius, preyAiGrid.minR);
                    const rEnd = Math.min(logicalGridRadius, -q + logicalGridRadius, preyAiGrid.maxR);
                    for (let r = rStart; r <= rEnd; r++) {
                        const aiConcentration = preyAiGrid.getByCoords(q, r);
                        if (aiConcentration > 0) {
                            const cellAtKey = hasGetByCoordsCells ? currentCells.getByCoords(q, r) : currentCells.get(`${q},${r}`);
                            if (!cellAtKey || cellAtKey.isEffectivelyGone) {
                                let coords = null;
                                if (isMainCanvas) {
                                    const cacheKey = canUseCoordCache ? coordKeyCache[preyAiGrid.getIndex(q, r)] : `${q},${r}`;
                                    coords = pixelCoordinatesCache.get(cacheKey);
                                }
                                const { x, y } = coords || axialToPixel(q, r, visualHexRadius, offsetX, offsetY);
                                let alpha = 0.0;
                                if (maxAI > 0 && aiConcentration > maxAI / 20) {
                                    alpha = 0.2;
                                } else if (attackerAttractionThreshold > 0 && aiConcentration > attackerAttractionThreshold) {
                                    alpha = 0.1;
                                }

                                if (alpha > 0) {
                                    drawFilledHexagon(targetCtx, x, y, visualHexRadius, `rgba(37, 99, 235, ${alpha})`);
                                }
                            }
                        }
                    }
                }
            }
        } else {
            preyAiGrid.forEach((aiConcentration, key) => {
                if (aiConcentration > 0) {
                    const cellAtKey = currentCells.get(key);
                    if (!cellAtKey || cellAtKey.isEffectivelyGone) {
                        const [q_str, r_str] = key.split(',');
                        const q = parseInt(q_str, 10);
                        const r = parseInt(r_str, 10);
                        if (isWithinHexBounds(q, r, logicalGridRadius)) {
                            const coords = isMainCanvas ? pixelCoordinatesCache.get(key) : null;
                            const { x, y } = coords || axialToPixel(q, r, visualHexRadius, offsetX, offsetY);
                            let alpha = 0.0;
                            if (maxAI > 0 && aiConcentration > maxAI / 20) {
                                alpha = 0.2;
                            } else if (attackerAttractionThreshold > 0 && aiConcentration > attackerAttractionThreshold) {
                                alpha = 0.1;
                            }

                            if (alpha > 0) {
                                drawFilledHexagon(targetCtx, x, y, visualHexRadius, `rgba(37, 99, 235, ${alpha})`);
                            }
                        }
                    }
                }
            });
        }
    }

    // Draw Prey Toxin overlays (combined from NL and L grids)
    if (preyToxinNLGrid || preyToxinLGrid) {
        const pNL = simState.config.prey.toxinNL.productionRate || 0;
        const dNL = simState.config.prey.toxinNL.degradationRate; // decimal
        const maxNL = (pNL > 0 && dNL > 0) ? (pNL / dNL) : 0;

        const pL = simState.config.prey.toxinL.productionRate || 0;
        const dL = simState.config.prey.toxinL.degradationRate; // decimal
        const maxL = (pL > 0 && dL > 0) ? (pL / dL) : 0;

        const threshNL = (maxNL === Infinity || maxNL <= 0) ? 10 : (maxNL / 20);
        const threshL = (maxL === Infinity || maxL <= 0) ? 10 : (maxL / 20);

        const nlIsFloat = !preyToxinNLGrid || typeof preyToxinNLGrid.getByCoords === 'function';
        const lIsFloat = !preyToxinLGrid || typeof preyToxinLGrid.getByCoords === 'function';

        if (nlIsFloat && lIsFloat) {
            const nlActive = Boolean(preyToxinNLGrid && preyToxinNLGrid.hasNonZero && preyToxinNLGrid.minQ <= preyToxinNLGrid.maxQ);
            const lActive = Boolean(preyToxinLGrid && preyToxinLGrid.hasNonZero && preyToxinLGrid.minQ <= preyToxinLGrid.maxQ);
            if (nlActive || lActive) {
                let qMin = logicalGridRadius, qMax = -logicalGridRadius;
                let rMinBound = logicalGridRadius, rMaxBound = -logicalGridRadius;
                if (nlActive) {
                    if (preyToxinNLGrid.minQ < qMin) qMin = preyToxinNLGrid.minQ;
                    if (preyToxinNLGrid.maxQ > qMax) qMax = preyToxinNLGrid.maxQ;
                    if (preyToxinNLGrid.minR < rMinBound) rMinBound = preyToxinNLGrid.minR;
                    if (preyToxinNLGrid.maxR > rMaxBound) rMaxBound = preyToxinNLGrid.maxR;
                }
                if (lActive) {
                    if (preyToxinLGrid.minQ < qMin) qMin = preyToxinLGrid.minQ;
                    if (preyToxinLGrid.maxQ > qMax) qMax = preyToxinLGrid.maxQ;
                    if (preyToxinLGrid.minR < rMinBound) rMinBound = preyToxinLGrid.minR;
                    if (preyToxinLGrid.maxR > rMaxBound) rMaxBound = preyToxinLGrid.maxR;
                }
                qMin = Math.max(-logicalGridRadius, qMin);
                qMax = Math.min(logicalGridRadius, qMax);
                const refGrid = nlActive ? preyToxinNLGrid : preyToxinLGrid;
                const canUseCoordCache = isMainCanvas && coordKeyCache && coordKeyCache.length === refGrid.maxCells;

                for (let q = qMin; q <= qMax; q++) {
                    const rStart = Math.max(-logicalGridRadius, -q - logicalGridRadius, rMinBound);
                    const rEnd = Math.min(logicalGridRadius, -q + logicalGridRadius, rMaxBound);
                    for (let r = rStart; r <= rEnd; r++) {
                        const nlVal = nlActive ? preyToxinNLGrid.getByCoords(q, r) : 0;
                        const lVal = lActive ? preyToxinLGrid.getByCoords(q, r) : 0;
                        if (nlVal >= 1 || lVal >= 1) {
                            const cellAtKey = hasGetByCoordsCells ? currentCells.getByCoords(q, r) : currentCells.get(`${q},${r}`);
                            if (!cellAtKey || cellAtKey.isEffectivelyGone) {
                                const alpha = (nlVal >= threshNL || lVal >= threshL) ? 0.40 : 0.18;
                                let coords = null;
                                if (isMainCanvas) {
                                    const cacheKey = canUseCoordCache ? coordKeyCache[refGrid.getIndex(q, r)] : `${q},${r}`;
                                    coords = pixelCoordinatesCache.get(cacheKey);
                                }
                                const { x, y } = coords || axialToPixel(q, r, visualHexRadius, offsetX, offsetY);
                                drawFilledHexagon(targetCtx, x, y, visualHexRadius, `rgba(34, 197, 94, ${alpha})`);
                            }
                        }
                    }
                }
            }
        } else {
            const uniqueToxinKeys = new Set();
            if (preyToxinNLGrid) preyToxinNLGrid.forEach((val, key) => { if (val >= 1) uniqueToxinKeys.add(key); });
            if (preyToxinLGrid) preyToxinLGrid.forEach((val, key) => { if (val >= 1) uniqueToxinKeys.add(key); });

            uniqueToxinKeys.forEach(key => {
                const cellAtKey = currentCells.get(key);
                if (!cellAtKey || cellAtKey.isEffectivelyGone) {
                    const [q_str, r_str] = key.split(',');
                    const q = parseInt(q_str, 10);
                    const r = parseInt(r_str, 10);
                    if (isWithinHexBounds(q, r, logicalGridRadius)) {
                        const nlVal = preyToxinNLGrid ? (preyToxinNLGrid.get(key) || 0) : 0;
                        const lVal = preyToxinLGrid ? (preyToxinLGrid.get(key) || 0) : 0;
                        const maxVal = Math.max(nlVal, lVal);

                        let alpha = 0.0;
                        if (maxVal >= 1) {
                            alpha = (nlVal >= threshNL || lVal >= threshL) ? 0.40 : 0.18;
                        }

                        if (alpha > 0) {
                            const coords = isMainCanvas ? pixelCoordinatesCache.get(key) : null;
                            const { x, y } = coords || axialToPixel(q, r, visualHexRadius, offsetX, offsetY);
                            drawFilledHexagon(targetCtx, x, y, visualHexRadius, `rgba(34, 197, 94, ${alpha})`);
                        }
                    }
                }
            });
        }
    }

    // This part for drawing the cells on top remains the same
    currentCells.forEach((cell) => {
        if (isWithinHexBounds(cell.q, cell.r, logicalGridRadius)) {
            const coords = isMainCanvas ? pixelCoordinatesCache.get(cell.key) : null;
            const { x, y } = coords || axialToPixel(cell.q, cell.r, visualHexRadius, offsetX, offsetY);
            let color = EMPTY_COLOR_STROKE;
            if (cell.isEffectivelyGone) return;

            if (cell.isLysing) color = LYSING_CELL_COLOR;
            else if (cell.isDead) color = DEAD_CELL_COLOR;
            else {
                if (cell.type === 'attacker') color = ATTACKER_COLOR;
                else if (cell.type === 'prey') color = PREY_COLOR;
                else if (cell.type === 'defender') color = DEFENDER_COLOR;
                else if (cell.type === 'barrier') color = BARRIER_COLOR;
            }
            if (color !== EMPTY_COLOR_STROKE) {
                drawHexagon(targetCtx, x, y, cell, visualHexRadius, color, currentFirings);
            }
        }
    });
}


	function drawGrid() {
		const cprgBgColor = canvas.style.backgroundColor || DEFAULT_CANVAS_BG_COLOR;
		drawArenaOnContext(ctx, canvas.width, canvas.height, simState.cells, simState.activeFiringsThisStep, simState.preyAiGrid, simState.preyToxinNLGrid, simState.preyToxinLGrid, simState.config.hexGridActualRadius, simState.config.hexRadius, simState.offsetX, simState.offsetY, cprgBgColor);
	}


	function updateStats() {
		let liveAttackerCount = 0, livePreyCount = 0, liveDefenderCount = 0;
		let deadLysingAttackerCount = 0, deadLysingPreyCount = 0, deadLysingDefenderCount = 0;

		// Barriers are not counted in these dynamic stats
		const currentGridRadius = simState.config.hexGridActualRadius;
		const skipBoundsCheck = (simState.cells.allInBounds === true && simState.cells.radius === currentGridRadius);
		simState.cells.forEach(cell => {
			if (cell.type === 'barrier' || cell.isEffectivelyGone) return; // Skip barriers and lysed cells
			if (!skipBoundsCheck && !isWithinHexBounds(cell.q, cell.r, currentGridRadius)) return; 

			if (cell.isDead || cell.isLysing) {
				if (cell.type === 'attacker') deadLysingAttackerCount++;
				else if (cell.type === 'prey') deadLysingPreyCount++;
				else if (cell.type === 'defender') deadLysingDefenderCount++;
			} else {
				if (cell.type === 'attacker') liveAttackerCount++;
				else if (cell.type === 'prey') livePreyCount++; // Corrected from liveAttackerCount
				else if (cell.type === 'defender') liveDefenderCount++;
			}
		});

		timeStepsDisplay.textContent = simState.simulationStepCount;
		attackerCountDisplay.textContent = liveAttackerCount;
		livePreyCountDisplay.textContent = livePreyCount;
		defenderCountDisplay.textContent = liveDefenderCount;
		deadLysingAttackersDisplay.textContent = deadLysingAttackerCount;
		deadLysingPreyDisplay.textContent = deadLysingPreyCount;
		deadLysingDefendersDisplay.textContent = deadLysingDefenderCount;
		totalCellCountDisplay.textContent = liveAttackerCount + livePreyCount + liveDefenderCount + deadLysingAttackerCount + deadLysingPreyCount + deadLysingDefenderCount;

		firingsThisStepDisplay.textContent = simState.firingsThisStep;
		attKilledThisStepDisplay.textContent = simState.killedThisStep.attacker;
		preyKilledThisStepDisplay.textContent = simState.killedThisStep.prey;
		defKilledThisStepDisplay.textContent = simState.killedThisStep.defender;
		attLysedThisStepDisplay.textContent = simState.lysedThisStep.attacker;
		preyLysedThisStepDisplay.textContent = simState.lysedThisStep.prey;
		defLysedThisStepDisplay.textContent = simState.lysedThisStep.defender;

		if (simState.simulationStepCount === 0 && !simState.isRunning && !simState.isStepping) {
			cumulativeFiringsDisplay.textContent = 0;
			cumulativeAttKilledDisplay.textContent = 0;
			cumulativePreyKilledDisplay.textContent = 0;
			cumulativeDefKilledDisplay.textContent = 0;
			cumulativeAttLysedDisplay.textContent = 0;
			cumulativePreyLysedDisplay.textContent = 0;
			cumulativeDefLysedDisplay.textContent = 0;
			totalCPRGConvertedDisplay.textContent = 0;
			canvas.style.backgroundColor = DEFAULT_CANVAS_BG_COLOR;
		} else {
			cumulativeFiringsDisplay.textContent = simState.cumulativeFirings;
			cumulativeAttKilledDisplay.textContent = simState.cumulativeKills.attacker;
			cumulativePreyKilledDisplay.textContent = simState.cumulativeKills.prey;
			cumulativeDefKilledDisplay.textContent = simState.cumulativeKills.defender;
			cumulativeAttLysedDisplay.textContent = simState.cumulativeLyses.attacker;
			cumulativePreyLysedDisplay.textContent = simState.cumulativeLyses.prey;
			cumulativeDefLysedDisplay.textContent = simState.cumulativeLyses.defender;
			totalCPRGConvertedDisplay.textContent = simState.totalCPRGConverted.toLocaleString(undefined, {maximumFractionDigits: 0});

			if (simState.config.cprg.initialSubstrate > 0) {
				const cprgRatio = Math.min(1, simState.totalCPRGConverted / simState.config.cprg.initialSubstrate);
				const baseR = 255, baseG = 255, baseB = 255; // #ffffff
				const targetR = 255, targetG = 0, targetB = 255; // Magenta
				const r_val = Math.round(baseR + (targetR - baseR) * cprgRatio);
				const g_val = Math.round(baseG + (targetG - baseG) * cprgRatio);
				const b_val = Math.round(baseB + (targetB - baseB) * cprgRatio);
				canvas.style.backgroundColor = `rgb(${r_val}, ${g_val}, ${b_val})`;
			} else {
				 canvas.style.backgroundColor = DEFAULT_CANVAS_BG_COLOR;
			}
		}
	}

    // NEW function to re-initialize cell properties
    function reinitializeAllCellStates() {
        if (simState.cells.size === 0) return;

        console.log("Re-initializing random states for all placed cells...");
        simState.cells.forEach(cell => {
            if (cell.type === 'barrier') return;

            // Re-calculate initial cooldowns, just like in the constructor
            cell.movementCooldown = cell.getRandomMoveTime();
            cell.replicationCooldown = cell.getRandomReplicationTime();
            cell.movementCooldown = getRandomIntInRange(0, cell.movementCooldown);
            cell.replicationCooldown = getRandomIntInRange(0, cell.replicationCooldown);

            if (cell.type === 'attacker') {
                cell.resetT6SSFireCooldown(true); // isInitial = true for random start time
            }
            if (cell.type === 'defender') {
                cell.resetRandomFireCooldown(true); // isInitial = true
            }
            if (cell.type === 'prey') {
                cell.isPreyToxinProducer = false;
                cell.internalPreyToxinNL = 0;
                cell.internalPreyToxinL = 0;
                cell.continuousToxinProduced = 0;
                cell.accumulatedNonLyticToxins = 0;
                cell.accumulatedLyticToxins = 0;
                cell.preyToxinLysisThreshold = null;
            }
        });

        simState.areCellsInSync = true;
        updateSyncAndRngButtons();
        // No redraw is needed here as the visual appearance of the cells doesn't change
    }

	// --- UI Update Functions ---

    function updateSyncAndRngButtons() {
        // Update RNG Reset Button (←)
        if (resetRngButton) {
            const isFresh = simState.rngDrawCount === 0;
            resetRngButton.disabled = isFresh;
            resetRngButton.title = isFresh ? "RNG is fresh." : "RNG is used. Click to reset the sequence to the beginning for the current seed.";
        }

        // Update Cell Sync Button (🔃)
        if (resyncCellsButton) {
            const isInSync = simState.areCellsInSync;
            resyncCellsButton.disabled = isInSync;
        }
    }
    

	function updateButtonStatesAndUI() {
		const isRun = simState.isRunning;
		const isRendering = simState.isRenderingFromHistory;
		const isImporting = simState.isImportingSession;
		const isHistPlay = simState.isHistoryPlaying;
		const controlsDisabled = isRun || isRendering || isImporting || isHistPlay;

		// --- Setup Arena Panel ---
		// The panel is always visible, but its contents are disabled while running.
		document.querySelectorAll('#selectAttackerButton, #selectPreyButton, #selectDefenderButton, #selectBarrierButton, #selectRemoveButton').forEach(btn => btn.disabled = controlsDisabled);
		if (manualRandomPlacementButton) manualRandomPlacementButton.disabled = controlsDisabled;
		if (clearManualPlacementButton) clearManualPlacementButton.disabled = controlsDisabled;
		if (importManualArenaButton) importManualArenaButton.disabled = controlsDisabled;
		if (exportManualArenaButton) exportManualArenaButton.disabled = controlsDisabled;

		// --- NEW: Visual indicator for active placement tool ---
		const placementButtons = {
			attacker: { el: selectAttackerButton, ring: 'ring-red-500' },
			prey:     { el: selectPreyButton,     ring: 'ring-blue-500' },
			defender: { el: selectDefenderButton, ring: 'ring-yellow-600' },
			barrier:  { el: selectBarrierButton,  ring: 'ring-yellow-800' },
			remove:   { el: selectRemoveButton,   ring: 'ring-gray-500' }
		};

		// Loop through all placement buttons to set their active/inactive style
		for (const type in placementButtons) {
			const buttonInfo = placementButtons[type];
			if (buttonInfo.el) {
				// First, remove all possible active/inactive styles to reset the button
				buttonInfo.el.classList.remove('ring-2', 'ring-offset-2', 'opacity-50', ...Object.values(placementButtons).map(b => b.ring));
				
				// If this button corresponds to the currently selected tool...
				if (simState.selectedManualCellType === type) {
					// ...add the colored outline and ensure full opacity.
					buttonInfo.el.classList.add('ring-2', 'ring-offset-2', buttonInfo.ring);
				} else if (!controlsDisabled) { 
					// Otherwise, if controls are not disabled, make it semi-transparent.
					buttonInfo.el.classList.add('opacity-50');
				}
			}
		}

		// --- Main Simulation Controls ---
		startButton.disabled = isRun || isHistPlay;
		pauseButton.disabled = !isRun;
		stepButton.disabled = isRun || isHistPlay;
		// The stop button should be disabled only if the simulation is paused at the very beginning.
		stopButton.disabled = (!isRun && simState.simulationStepCount === 0) || isHistPlay;
		if (resetSimulationButton) resetSimulationButton.disabled = isRun || simState.isStepping || isHistPlay;

		const loadSessionBtn = document.getElementById('loadSessionButton');
		if (loadSessionBtn) {
			loadSessionBtn.disabled = controlsDisabled;
		}

		const resumeButton = document.getElementById('resumeFromStateButton');
		const resumeSyncButton = document.getElementById('resumeFromStateSyncButton');
		if (resumeButton) {
			// The resume button should only be clickable if we are in "scrubbing" mode.
			// After branching history by placing a cell, you are no longer scrubbing,
			// so the button should be disabled, and "Start" becomes the main action.
			resumeButton.disabled = !simState.isScrubbing || isHistPlay;
		}
		if (resumeSyncButton) {
			resumeSyncButton.disabled = !simState.isScrubbing || isHistPlay;
		}

		const exportStepButton = document.getElementById('exportCurrentStepStateButton');
		if (exportStepButton) {
			// We can export if we are in manual setup, if the sim is initialized, or if there is history
			const hasStateToExport = simState.manualSetupActive || simState.isInitialized || simState.optimizedHistoryFrames.size > 0;
			
			// Disable if there's no state, or if a step is actively processing
			exportStepButton.disabled = !hasStateToExport || simState.isStepping; 
		}

		// --- General & Cell-Specific Settings ---
		// Disable all parameter inputs while the simulation is running.
		arenaGridRadiusInput.disabled = controlsDisabled;
		totalSimulationMinutesInput.disabled = controlsDisabled;
		simulationSpeedInput.disabled = controlsDisabled;
		const renderRateInput = document.getElementById('renderRateInput');
		if (renderRateInput) {
			renderRateInput.disabled = controlsDisabled;
		}
		initialCPRGSubstrateInput.disabled = controlsDisabled;
		lacZKcatInput.disabled = controlsDisabled;
		lacZKmInput.disabled = controlsDisabled;
		saveImagesCheckbox.disabled = controlsDisabled;
		saveArenaStatesCheckbox.disabled = controlsDisabled;
		document.getElementById('saveFullHistoryCheckbox').disabled = controlsDisabled;
		imageExportWidthInput.disabled = controlsDisabled;
		if (renderFromStepInput && renderToStepInput) {
			renderFromStepInput.disabled = controlsDisabled || simState.optimizedHistoryFrames.size === 0;
			renderToStepInput.disabled = controlsDisabled || simState.optimizedHistoryFrames.size === 0;
			if (renderRateStepInput) renderRateStepInput.disabled = controlsDisabled || simState.optimizedHistoryFrames.size === 0;
		}
		if (cancelRenderButton) {
			cancelRenderButton.classList.toggle('hidden', !simState.isRenderingFromHistory);
		}
		if (cancelImportSessionButton) {
			cancelImportSessionButton.classList.toggle('hidden', !simState.isImportingSession);
		}
		updateRenderRangeInputs();

		if (renderFromHistoryButton) {
			renderFromHistoryButton.disabled = controlsDisabled || simState.optimizedHistoryFrames.size === 0;
		}
		document.querySelectorAll('#attackerParamsSection input, #attackerParamsSection select, #preyParamsSection input, #preyParamsSection select, #defenderParamsSection input, #defenderParamsSection select, #cellTypeSelectionButtons button').forEach(el => {
			el.disabled = controlsDisabled;
		});

		// Hide/Show defender-specific report lines based on cell presence
		let hasDefendersInArena = false;
		if (simState.cells.insertionList) {
			const arr = simState.cells.insertionList;
			for (let i = 0; i < arr.length; i++) {
				const c = arr[i];
				if (c !== null && c.type === 'defender') {
					hasDefendersInArena = true;
					break;
				}
			}
		} else {
			for (const cell of simState.cells.values()) {
				if (cell.type === 'defender') {
					hasDefendersInArena = true;
					break;
				}
			}
		}
		if (reportDefendersRemainingContainer) reportDefendersRemainingContainer.classList.toggle('hidden', !hasDefendersInArena);
		if (reportDeadLysingDefendersContainer) reportDeadLysingDefendersContainer.classList.toggle('hidden', !hasDefendersInArena);
		if (reportCumulativeDefKilledContainer) reportCumulativeDefKilledContainer.classList.toggle('hidden', !hasDefendersInArena);
		if (reportCumulativeDefLysedContainer) reportCumulativeDefLysedContainer.classList.toggle('hidden', !hasDefendersInArena);
		
        updateSyncAndRngButtons();

	}

	function showConfirmationModal(message, title = 'Confirmation', confirmText = 'Confirm') {
		return new Promise((resolve, reject) => {
			const overlay = document.getElementById('confirmationModalOverlay');
			const modalTitle = document.getElementById('confirmationModalTitle');
			const modalBody = document.getElementById('confirmationModalBody');
			const confirmBtn = document.getElementById('confirmActionButton');
			const cancelBtn = document.getElementById('cancelActionButton');

			modalTitle.textContent = title;
			modalBody.textContent = message;
			confirmBtn.textContent = confirmText;

			const closeAndReject = () => {
				overlay.classList.add('hidden');
				reject(new Error('User cancelled action.'));
			};

			const closeAndResolve = () => {
				overlay.classList.add('hidden');
				resolve();
			};

			confirmBtn.addEventListener('click', closeAndResolve, { once: true });
			cancelBtn.addEventListener('click', closeAndReject, { once: true });
			// Also allow closing by clicking the overlay
			overlay.addEventListener('click', (e) => {
				if (e.target === overlay) {
					closeAndReject();
				}
			}, { once: true });


			overlay.classList.remove('hidden');
	        confirmBtn.focus();
		});
	}

	function showInfoAlert(message, title = 'Information') {
		 return new Promise(resolve => {
			const overlay = document.getElementById('infoAlertModalOverlay');
			const modalTitle = document.getElementById('infoAlertModalTitle');
			const modalBody = document.getElementById('infoAlertModalBody');
			const okBtn = document.getElementById('okInfoAlertButton');

			modalTitle.textContent = title;
			modalBody.textContent = message;

			const closeAndResolve = () => {
				overlay.classList.add('hidden');
				resolve();
			};

			okBtn.addEventListener('click', closeAndResolve, { once: true });
			overlay.addEventListener('click', (e) => {
				if (e.target === overlay) {
					closeAndResolve();
				}
			}, { once: true });


			overlay.classList.remove('hidden');
	        okBtn.focus();
		});
	}


function updateTimeTravelSlider() {
    const slider = document.getElementById('timeTravelSlider');
    const display = document.getElementById('timeTravelDisplay');
    const playHistoryButton = document.getElementById('playHistoryButton');
    const stopHistoryButton = document.getElementById('stopHistoryButton');
    if (!slider || !display) return;

    const hasHistory = simState.config.historyEnabled && simState.optimizedHistoryFrames.size > 0;
    const isPlaying = simState.isHistoryPlaying;

    if (hasHistory) {
        slider.disabled = isPlaying;
        
        if (playHistoryButton) playHistoryButton.disabled = isPlaying;
        if (stopHistoryButton) stopHistoryButton.disabled = !isPlaying;

        // Get the min and max step numbers from the Map keys
        const allKeys = [...simState.optimizedHistoryFrames.keys()];
        const minStep = allKeys.length > 0 ? allKeys.reduce((a, b) => a < b ? a : b) : 0;
        const maxStep = allKeys.length > 0 ? allKeys.reduce((a, b) => a > b ? a : b) : 0;
        slider.min = minStep;
        slider.max = maxStep;
        
        if (!simState.isScrubbing && !isPlaying) {
            slider.value = maxStep;
            display.textContent = `Current Step: ${simState.simulationStepCount}`;
        }

        historyStepBackButton.disabled = isPlaying || (parseInt(slider.value, 10) <= parseInt(slider.min, 10));
        historyStepForwardButton.disabled = isPlaying || (parseInt(slider.value, 10) >= parseInt(slider.max, 10));

    } else {
        slider.disabled = true;
        historyStepBackButton.disabled = true;
        historyStepForwardButton.disabled = true;
        if (playHistoryButton) playHistoryButton.disabled = true;
        if (stopHistoryButton) stopHistoryButton.disabled = true;
        slider.value = 0;
        slider.min = 0;
        slider.max = 0;
        display.textContent = 'History Disabled';
    }
}

async function handleTimeTravelScrub(event) {
    if (!simState.config.historyEnabled) return;

    const slider = event.target;
    const resumeButton = document.getElementById('resumeFromStateButton');
    const resumeSyncButton = document.getElementById('resumeFromStateSyncButton');
    const display = document.getElementById('timeTravelDisplay');
    let stepIndex = parseInt(slider.value);

    // Get the frame from RAM or IndexedDB
    let optimizedState = await getHistoryFrame(stepIndex);
    if (!optimizedState) {
        // Find closest available step key
        const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
        if (allKeys.length > 0) {
            let closestKey = allKeys[0];
            let minDiff = Math.abs(closestKey - stepIndex);
            for (const key of allKeys) {
                const diff = Math.abs(key - stepIndex);
                if (diff < minDiff) {
                    minDiff = diff;
                    closestKey = key;
                }
            }
            stepIndex = closestKey;
            slider.value = stepIndex;
            optimizedState = await getHistoryFrame(stepIndex);
        }
    }
    
    if (optimizedState) {
        const rehydratedState = rehydrateOptimizedStep(optimizedState);
        updateUiFromState(rehydratedState);
        display.textContent = `Viewing Step: ${rehydratedState.simulationStepCount}`;
        
        if (simState.lastHoveredHexKey) {
            try {
                const [q_str, r_str] = simState.lastHoveredHexKey.split(',');
                const q = parseInt(q_str, 10);
                const r = parseInt(r_str, 10);
                // Pass the raw optimizedState directly to the inspector update function
                updateHoverInfoPanel(q, r, optimizedState);
            } catch (e) {
                console.error("Error auto-updating hover panel during scrub:", e);
                simState.lastHoveredHexKey = null; // Reset on error
            }
        }
    }
   
    const allKeys = [...simState.optimizedHistoryFrames.keys()];
    const maxStep = allKeys.length > 0 ? allKeys.reduce((a, b) => a > b ? a : b) : 0;
    const isAtEnd = (stepIndex >= maxStep);

    simState.isScrubbing = !isAtEnd;
    if (resumeButton) resumeButton.disabled = simState.isRunning || isAtEnd;
    if (resumeSyncButton) resumeSyncButton.disabled = simState.isRunning || isAtEnd;
    historyStepBackButton.disabled = (parseInt(slider.value, 10) <= parseInt(slider.min, 10));
    const historyStepForwardButton = document.getElementById('historyStepForwardButton');
    if (historyStepForwardButton) {
        historyStepForwardButton.disabled = (parseInt(slider.value, 10) >= parseInt(slider.max, 10));
    }
}


let historyPlayTimeoutId = null;

function playHistory() {
    updateConfigFromUI(false);
    if (simState.isHistoryPlaying || !simState.config.historyEnabled || simState.optimizedHistoryFrames.size === 0) return;

    simState.isHistoryPlaying = true;
    updateButtonStatesAndUI();
    updateTimeTravelSlider();

    const slider = document.getElementById('timeTravelSlider');
    if (slider) {
        const currentValue = parseInt(slider.value, 10);
        const allKeys = [...simState.optimizedHistoryFrames.keys()];
        const maxStep = allKeys.length > 0 ? allKeys.reduce((a, b) => a > b ? a : b) : 0;
        if (currentValue >= maxStep) {
            slider.value = allKeys.length > 0 ? allKeys.reduce((a, b) => a < b ? a : b) : 0;
            slider.dispatchEvent(new Event('input', { bubbles: true }));
        }
    }

    advanceHistoryStep();
}

function stopHistory() {
    if (!simState.isHistoryPlaying) return;

    simState.isHistoryPlaying = false;
    if (historyPlayTimeoutId) {
        clearTimeout(historyPlayTimeoutId);
        historyPlayTimeoutId = null;
    }

    updateButtonStatesAndUI();
    updateTimeTravelSlider();
}

function advanceHistoryStep() {
    if (!simState.isHistoryPlaying) return;

    const slider = document.getElementById('timeTravelSlider');
    if (!slider) {
        stopHistory();
        return;
    }

    const currentValue = parseInt(slider.value, 10);
    const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
    if (allKeys.length === 0) {
        stopHistory();
        return;
    }
    
    const maxKey = allKeys[allKeys.length - 1];
    
    if (currentValue < maxKey) {
        // The render frequency (N steps) is from simulation settings
        const renderRate = simState.config.simulationControl.renderRate || 1;
        const targetValue = currentValue + renderRate;

        // Find the next step key that is >= targetValue, clamp to maxKey if none found
        let nextKey = allKeys.find(k => k >= targetValue);
        if (nextKey === undefined) {
            nextKey = maxKey;
        }

        slider.value = nextKey;
        slider.dispatchEvent(new Event('input', { bubbles: true }));
        
        if (nextKey >= maxKey) {
            stopHistory();
        } else {
            // Schedule the next step based on the step delay setting (Simulation_Step_Delay_ms)
            const delay = simState.config.simulationControl.simulationSpeedMs || 50;
            historyPlayTimeoutId = setTimeout(advanceHistoryStep, delay);
        }
    } else {
        stopHistory();
    }
}


function updateUiFromState(stateObject) {
    // Update main stats panel from the historical state
    document.getElementById('timeStepsDisplay').textContent = stateObject.simulationStepCount;
    // ... (the rest of the textContent updates for cumulative and per-step stats are correct) ...
    document.getElementById('cumulativeFiringsDisplay').textContent = stateObject.cumulativeFirings.toLocaleString();
    document.getElementById('cumulativeAttKilledDisplay').textContent = stateObject.cumulativeKills.attacker.toLocaleString();
    document.getElementById('cumulativePreyKilledDisplay').textContent = stateObject.cumulativeKills.prey.toLocaleString();
    document.getElementById('cumulativeDefKilledDisplay').textContent = stateObject.cumulativeKills.defender.toLocaleString();
    document.getElementById('cumulativeAttLysedDisplay').textContent = stateObject.cumulativeLyses.attacker.toLocaleString();
    document.getElementById('cumulativePreyLysedDisplay').textContent = stateObject.cumulativeLyses.prey.toLocaleString();
    document.getElementById('cumulativeDefLysedDisplay').textContent = stateObject.cumulativeLyses.defender.toLocaleString();
    document.getElementById('totalCPRGConvertedDisplay').textContent = stateObject.totalCPRGConverted.toLocaleString(undefined, { maximumFractionDigits: 0 });

    if (stateObject.firingsThisStep !== undefined) {
        document.getElementById('firingsThisStepDisplay').textContent = stateObject.firingsThisStep.toLocaleString();
        document.getElementById('attKilledThisStepDisplay').textContent = stateObject.killedThisStep.attacker.toLocaleString();
        document.getElementById('preyKilledThisStepDisplay').textContent = stateObject.killedThisStep.prey.toLocaleString();
        document.getElementById('defKilledThisStepDisplay').textContent = stateObject.killedThisStep.defender.toLocaleString();
        document.getElementById('attLysedThisStepDisplay').textContent = stateObject.lysedThisStep.attacker.toLocaleString();
        document.getElementById('preyLysedThisStepDisplay').textContent = stateObject.lysedThisStep.prey.toLocaleString();
        document.getElementById('defLysedThisStepDisplay').textContent = stateObject.lysedThisStep.defender.toLocaleString();
    }

    // --- SIMPLIFICATION ---
    // The historical data is now a clean Map of Cell objects, no rehydration needed.
    const historicalCells = stateObject.cells;
    const historicalFirings = stateObject.activeFiringsThisStep;
    const historicalPreyAiGrid = stateObject.preyAiGrid;
    const historicalPreyToxinNLGrid = stateObject.preyToxinNLGrid || stateObject.preyToxinGrid || new Map();
    const historicalPreyToxinLGrid = stateObject.preyToxinLGrid || new Map();


    let liveAttackerCount = 0, livePreyCount = 0, liveDefenderCount = 0;
    let deadLysingAttackerCount = 0, deadLysingPreyCount = 0, deadLysingDefenderCount = 0;

    historicalCells.forEach(c => {
        if (c.isEffectivelyGone || c.type === 'barrier') return;
        if (c.isDead || c.isLysing) {
            if (c.type === 'attacker') deadLysingAttackerCount++;
            else if (c.type === 'prey') deadLysingPreyCount++;
            else if (c.type === 'defender') deadLysingDefenderCount++;
        } else {
            if (c.type === 'attacker') liveAttackerCount++;
            else if (c.type === 'prey') livePreyCount++;
            else if (c.type === 'defender') liveDefenderCount++;
        }
    });
    
    document.getElementById('attackerCountDisplay').textContent = liveAttackerCount;
    document.getElementById('livePreyCountDisplay').textContent = livePreyCount;
    document.getElementById('defenderCountDisplay').textContent = liveDefenderCount;
    document.getElementById('deadLysingAttackersDisplay').textContent = deadLysingAttackerCount;
    document.getElementById('deadLysingPreyDisplay').textContent = deadLysingPreyCount;
    document.getElementById('deadLysingDefendersDisplay').textContent = deadLysingDefenderCount;
    document.getElementById('totalCellCountDisplay').textContent = liveAttackerCount + livePreyCount + liveDefenderCount + deadLysingAttackerCount + deadLysingPreyCount + deadLysingDefenderCount;

    const cprgRatio = simState.config.cprg.initialSubstrate > 0 ? Math.min(1, stateObject.totalCPRGConverted / simState.config.cprg.initialSubstrate) : 0;
    const r_val = Math.round(255 + (255 - 255) * cprgRatio);
    const g_val = Math.round(255 + (0 - 255) * cprgRatio);
    const b_val = Math.round(255 + (255 - 255) * cprgRatio);
    const bgColor = `rgb(${r_val}, ${g_val}, ${b_val})`;
    
    drawArenaOnContext(ctx, canvas.width, canvas.height, historicalCells, historicalFirings, historicalPreyAiGrid, historicalPreyToxinNLGrid, historicalPreyToxinLGrid, simState.config.hexGridActualRadius, simState.config.hexRadius, simState.offsetX, simState.offsetY, bgColor);
}

function restoreSimStateFromHistoryObject(stateToRestore) {
    simState.simulationStepCount = stateToRestore.simulationStepCount;
    simState.nextCellId = stateToRestore.nextCellId;
	simState.cells = new CellMap(simState.config.hexGridActualRadius);
	for (const [key, cell] of stateToRestore.cells) {
		simState.cells.set(key, cell);
	}
    simState.activeFiringsThisStep = new Map(stateToRestore.activeFiringsThisStep);
    simState.attackerAiGrid = stateToRestore.attackerAiGrid;
    simState.preyAiGrid = stateToRestore.preyAiGrid;
    simState.preyToxinNLGrid = stateToRestore.preyToxinNLGrid || stateToRestore.preyToxinGrid;
    simState.preyToxinLGrid = stateToRestore.preyToxinLGrid;
    simState.cumulativeFirings = stateToRestore.cumulativeFirings;
    simState.cumulativeKills = { ...stateToRestore.cumulativeKills };
    simState.cumulativeLyses = { ...stateToRestore.cumulativeLyses };
    simState.totalCPRGConverted = stateToRestore.totalCPRGConverted;
    simState.remainingCPRGSubstrate = stateToRestore.remainingCPRGSubstrate;
    simState.totalActiveLacZReleased = stateToRestore.totalActiveLacZReleased;
}

async function restoreStateForResume(synchronizeRNGStream = false) {
    if (!simState.config.historyEnabled || !simState.isScrubbing) return;

    const slider = document.getElementById('timeTravelSlider');
    const stepIndex = parseInt(slider.value);
    
    // Fetch the full state from RAM or IndexedDB
    const stateToRestore = await getHistoryFrame(stepIndex);

    if (!stateToRestore) {
        console.error("Could not find state to restore at index", stepIndex);
        return;
    }
    console.log(`Branching simulation from step ${stateToRestore.simulationStepCount}`);

    const rehydratedState = rehydrateOptimizedStep(stateToRestore);

    // 1. Restore the simulation's object states (cells, stats, etc.)
    restoreSimStateFromHistoryObject(rehydratedState);

    // 2. Handle RNG Sequence
    // Always reset the RNG sequence to its beginning for the current seed.
    initializeSeededRNG(simulationSeedInput.value);

    if (synchronizeRNGStream) {
        const targetRngCount = rehydratedState.rngDrawCountAtStep || 0;
        synchronizeRNG(targetRngCount);
    }
    
    // 3. Truncate the future history of the old timeline
    await truncateFutureHistory(stepIndex);

    // 4. Update UI and start the new simulation branch
    simState.isScrubbing = false;
    document.getElementById('resumeFromStateButton').disabled = true;
    document.getElementById('resumeFromStateSyncButton').disabled = true;
    updateStats();
    startButton.click();
}


	function switchCellParamsTab(selectedType) {
		['attacker', 'prey', 'defender'].forEach(type => {
			document.getElementById(`${type}ParamsSection`).classList.add('hidden');
			document.getElementById(`select${type.charAt(0).toUpperCase() + type.slice(1)}ParamsButton`).classList.remove('active');
		});
		document.getElementById(`${selectedType}ParamsSection`).classList.remove('hidden');
		document.getElementById(`select${selectedType.charAt(0).toUpperCase() + selectedType.slice(1)}ParamsButton`).classList.add('active');
		updateButtonStatesAndUI(); 
	}

	selectAttackerParamsButton.addEventListener('click', () => switchCellParamsTab('attacker'));
	selectPreyParamsButton.addEventListener('click', () => switchCellParamsTab('prey'));
	selectDefenderParamsButton.addEventListener('click', () => switchCellParamsTab('defender'));


	selectAttackerButton.addEventListener('click', () => { if (simState.manualSetupActive) { simState.selectedManualCellType = 'attacker'; updateButtonStatesAndUI(); }});
	selectPreyButton.addEventListener('click', () => { if (simState.manualSetupActive) { simState.selectedManualCellType = 'prey'; updateButtonStatesAndUI(); }});
	selectDefenderButton.addEventListener('click', () => { if (simState.manualSetupActive) { simState.selectedManualCellType = 'defender'; updateButtonStatesAndUI(); }});
	selectBarrierButton.addEventListener('click', () => { if (simState.manualSetupActive) { simState.selectedManualCellType = 'barrier'; updateButtonStatesAndUI(); }});
	selectRemoveButton.addEventListener('click', () => { if (simState.manualSetupActive) { simState.selectedManualCellType = 'remove'; updateButtonStatesAndUI(); }});

	manualRandomPlacementButton.addEventListener('click', async () => {
		if (simState.isRunning) return;

		if (simState.isScrubbing) {
			const slider = document.getElementById('timeTravelSlider');
			const stepIndex = parseInt(slider.value, 10);
			
			// Truncate future history
			await truncateFutureHistory(stepIndex);

			// Exit scrubbing mode
			simState.isScrubbing = false;
			updateTimeTravelSlider();
		}

		updateConfigFromUI(false); 
		simState.cells.clear(); simState.nextCellId = 0; 
		ensureDataStructuresSize();
		populateCellsRandomly(); 
		simState.isInitialized = false; 
		drawGrid(); updateStats(); updateButtonStatesAndUI();
	});

	clearManualPlacementButton.addEventListener('click', async () => {
		if (simState.isRunning) return;

		try {
			await showConfirmationModal("Are you sure you want to clear all placed cells from the arena?", "Clear Arena?", "Clear All");

			if (simState.isScrubbing) {
				const slider = document.getElementById('timeTravelSlider');
				const stepIndex = parseInt(slider.value, 10);
				
				// Truncate future history
				await truncateFutureHistory(stepIndex);

				// Exit scrubbing mode
				simState.isScrubbing = false;
				updateTimeTravelSlider();
			}
 
			
			// This code only runs if the user confirms.
			simState.cells.clear(); 
			simState.nextCellId = 0;
			drawGrid(); 
			updateStats(); 
			updateButtonStatesAndUI();

		} catch (e) {
			// User clicked "Cancel", do nothing.
			console.log("Clear arena cancelled by user.");
		}
	});

	function performManualActionAtCoordinates(q, r, selectedTool) {
		const key = `${q},${r}`;
		let actionWasPerformed = false; // To track if redraw is needed

		if (isWithinHexBounds(q, r, simState.config.hexGridActualRadius)) {
			if (selectedTool === 'remove') {
				if (simState.cells.has(key)) { // Only try to delete if a cell exists
					simState.cells.delete(key);
					actionWasPerformed = true;
				}
			} else { // This handles 'attacker', 'prey', 'defender', 'barrier' placement
				// Overwrite any existing cell at the location with the new type
				// If you prefer to only place on empty cells, you'd add: if (!simState.cells.has(key)) { ... }
				simState.cells.delete(key); // Ensure new cell type replaces whatever was there
				const cell = new Cell(q, r, selectedTool, `${selectedTool}-${simState.nextCellId++}`);
				simState.cells.set(key, cell);
				actionWasPerformed = true;
			}

			if (actionWasPerformed) {
				drawGrid();
				updateStats();
				updateButtonStatesAndUI(); // Crucial for enabling/disabling buttons like "Clear All" or "Finalize"
				return key; // Return the key if action was performed and in bounds
			}
		}
		
	    if (actionWasPerformed) {
			drawGrid();
			updateStats();
			updateButtonStatesAndUI(); // This now updates all buttons
			return key;
		}

		return null; // No action performed or out of bounds
	}

	// MOUSE DOWN: Start the drawing/removing action
	canvas.addEventListener('mousedown', async (event) => {
		if (simState.isRunning) return; // Only allow editing if the simulation is NOT running

		if (simState.isScrubbing) {
			const slider = document.getElementById('timeTravelSlider');
			const stepIndex = parseInt(slider.value, 10);
			const stateToEdit = await getHistoryFrame(stepIndex);

			if (stateToEdit) {
				// Restore the live state to this historical point
				const rehydratedState = rehydrateOptimizedStep(stateToEdit);
				restoreSimStateFromHistoryObject(rehydratedState);

				// Erase all future history
				await truncateFutureHistory(stepIndex);

				// Exit scrubbing mode, as we are now editing a new timeline
				simState.isScrubbing = false;

				// Update the UI to reflect the truncated history
				updateTimeTravelSlider();
				updateStats();
	            updateButtonStatesAndUI();
			}
		}

		simState.isMouseDragActive = true; // Set the flag indicating the mouse button is down for an action
		const rect = canvas.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;
		const { q, r } = pixelToAxial(x, y, simState.config.hexRadius, simState.offsetX, simState.offsetY);
		
		// Perform the action (place or remove) at the initial click position
		const processedKey = performManualActionAtCoordinates(q, r, simState.selectedManualCellType);
		if (processedKey) {
			simState.lastProcessedHexKeyDuringDrag = processedKey;
		} else if (isWithinHexBounds(q, r, simState.config.hexGridActualRadius)){
			// If in bounds but no action (e.g. removing empty cell), still note the hex to prevent re-processing on mere wiggle
			simState.lastProcessedHexKeyDuringDrag = `${q},${r}`;
		}
		
		event.preventDefault(); // Important to prevent default browser actions like text selection or image dragging
	});

	// MOUSE MOVE: Continue drawing/removing if the mouse button is held down
	canvas.addEventListener('mousemove', (event) => {
		if (!simState.isMouseDragActive || simState.isRunning) {
			return; // Only act if mouse is down AND simulation is NOT running
		}

		const rect = canvas.getBoundingClientRect();
		const x = event.clientX - rect.left;
		const y = event.clientY - rect.top;
		const { q, r } = pixelToAxial(x, y, simState.config.hexRadius, simState.offsetX, simState.offsetY);
		const currentHexKey = `${q},${r}`;

		// Only perform an action if the mouse has moved to a new hex grid cell
		// and is within the defined arena bounds.
		if (isWithinHexBounds(q, r, simState.config.hexGridActualRadius)) {
			if (currentHexKey !== simState.lastProcessedHexKeyDuringDrag) {
				performManualActionAtCoordinates(q, r, simState.selectedManualCellType);
				// Always update the last processed key to the current hex the mouse is over,
				// to prevent re-processing this hex in the same drag stroke if no actual
				// change occurred (e.g., trying to remove an already empty cell).
				simState.lastProcessedHexKeyDuringDrag = currentHexKey;
			}
		} else {
			// Optional: If mouse is dragged out of bounds, you could clear lastProcessedHexKeyDuringDrag
			// or set it to a value that ensures an action on re-entry if desired.
			// For now, it simply won't process out-of-bounds hexes.
			simState.lastProcessedHexKeyDuringDrag = null; // Reset if out of bounds to allow action on re-entry
		}
	});

	// MOUSE UP: Stop the drawing/removing action
	// Listen on the window to catch mouseup even if it happens outside the canvas
	window.addEventListener('mouseup', () => {
		if (simState.isMouseDragActive) {
			simState.isMouseDragActive = false;
			simState.lastProcessedHexKeyDuringDrag = null; // Clear for the next separate action
		}
	});

	// MOUSE LEAVE CANVAS: Also stop drawing/removing if the mouse leaves the canvas boundary
	canvas.addEventListener('mouseleave', () => {
		if (simState.isMouseDragActive) {
			simState.isMouseDragActive = false;
			simState.lastProcessedHexKeyDuringDrag = null; // Clear
		}
	});

startButton.addEventListener('click', () => {
    if (simState.isRunning) return;

    if (!simState.runTimestamp) {
        simState.runTimestamp = generateTimestamp();
    }

    updateConfigFromUI(false);
    simState.isInitialized = true;
    simState.isScrubbing = false;
    simState.isRunning = true;
    simState.isStepping = false;
    simState.realTimeStartTime = performance.now();

    reportModalOverlay.classList.add('hidden');
    graphModalOverlay.classList.add('hidden');
    if (presetsModalOverlay) presetsModalOverlay.classList.add('hidden');

    updateButtonStatesAndUI();
    runSimulationStep();
});

	pauseButton.addEventListener('click', async () => {
		if (!simState.isInitialized || !simState.isRunning) return;
		simState.isRunning = false; simState.isStepping = false;
        if (simState.realTimeStartTime) {
            simState.realTimeElapsedMs += performance.now() - simState.realTimeStartTime;
            simState.realTimeStartTime = null;
        }
		simState.isScrubbing = true;
		clearTimeout(simState.timeoutId); 
		updateButtonStatesAndUI();
		
		// Offload remaining RAM buffers to database on pause
		if (simState.config.historyEnabled) {
			await offloadHistoryToDB();
		}
		if (simState.saveImagesEnabled) {
			await offloadImagesToDB();
		}
		if (simState.saveArenaStatesEnabled) {
			await offloadArenaStatesToDB();
		}
	});


	stepButton.addEventListener('click', () => {
		// Guard clause: Do nothing if simulation is already running or a step is processing.
		if (simState.isRunning || simState.isStepping) return;

		// Set the state for a single step
		simState.isStepping = true;
		simState.isRunning = false; 

		// Update the UI immediately to disable buttons during the step
		updateButtonStatesAndUI();

		// Run one single simulation cycle
		runSimulationStep();
	});

stopButton.addEventListener('click', () => {
    if (!simState.isRunning && !simState.isStepping && simState.simulationStepCount === 0) return;

    simState.isRunning = false;
    simState.isStepping = false;
    clearTimeout(simState.timeoutId);

    showEndOfSimulationReport("Simulation Stopped by User");
    updateButtonStatesAndUI();
});

	arenaGridRadiusInput.addEventListener('input', async () => {
		// Only allow resizing when the simulation is paused.
		if (simState.isRunning) return;

		// This new logic redraws the arena without clearing cells.
		// 1. Read the new radius value from the UI.
		updateConfigFromUI(true);
		ensureDataStructuresSize();

		// 2. Recalculate the canvas and hexagon dimensions based on the new radius and rebuild caches.
		updateMainCanvasSizing();

		// 3. Update the statistics display for the new size.
		simState.totalArenaSpaces = calculateTotalArenaSpaces(simState.config.hexGridActualRadius);
		if (totalSpacesDisplay) totalSpacesDisplay.textContent = simState.totalArenaSpaces;
		updatePercentFullDisplay();

		if (simState.isScrubbing) {
			// If we are viewing history, we must redraw that specific historical state.
			// The updateUiFromState function already knows how to do this correctly.
			const slider = document.getElementById('timeTravelSlider');
			const stepIndex = parseInt(slider.value, 10);
			const historicalState = await getHistoryFrame(stepIndex);
			if (historicalState) {
				const rehydrated = rehydrateOptimizedStep(historicalState);
				updateUiFromState(rehydrated);
			}
		} else {
			// Otherwise, just redraw the current live state as normal.
			drawGrid();
		}
	});

	initialAttackersInput.addEventListener('input', () => { if (!simState.isRunning && !simState.manualSetupActive) updateConfigFromUI(false); });
	initialPreyInput.addEventListener('input', () => { if (!simState.isRunning && !simState.manualSetupActive) updateConfigFromUI(false); });
	initialDefendersInput.addEventListener('input', () => { if (!simState.isRunning && !simState.manualSetupActive) updateConfigFromUI(false); });

	document.querySelectorAll('#preyParamsSection input, #preyParamsSection select').forEach(element => {
		element.addEventListener('change', () => {
			if (!simState.isRunning && !simState.manualSetupActive) {
				updateConfigFromUI(false);
				drawGrid();
			}
		});
		element.addEventListener('input', () => {
			if (!simState.isRunning && !simState.manualSetupActive) {
				updateConfigFromUI(false);
				drawGrid();
			}
		});
	});

	function updateInputElement(elementId, value, dispatchChangeEvent = false) {
		const element = document.getElementById(elementId);
		if (element) {
			if (element.type === 'checkbox') {
				element.checked = (String(value).toLowerCase() === 'true');
			} else {
				element.value = value;
			}
			element.dispatchEvent(new Event('input', { bubbles: true })); 
			if (dispatchChangeEvent) element.dispatchEvent(new Event('change', { bubbles: true }));
		} else console.warn(`Element ${elementId} not found for preset update or settings import.`);
	}

	const ratioMap = AppConfig.ui.RATIO_MAP;
	const ratioValues = AppConfig.ui.RATIO_VALUES;
	const brAttMovementMap = AppConfig.ui.BR_ATT_MOVEMENT_MAP;
	const brDefSelectivityMap = AppConfig.ui.BR_DEF_SELECTIVITY_MAP;

	function updateSliderDisplay(sliderElement, displayElement, mapArray, valueOverride = null) {
		const value = valueOverride !== null ? parseInt(valueOverride) : parseInt(sliderElement.value);
		 if (mapArray && displayElement) displayElement.textContent = mapArray[value];
		 else if (displayElement) displayElement.textContent = `${sliderElement.value}%`; 
	}

	function updateBattleRoyaleSliders() {
		let attPercent = parseInt(brAttackerPercentSlider.value);
		let defPercent = parseInt(brDefenderPercentSlider.value);

		// Adjust Attacker slider based on Defender value
		const maxAtt = 100 - defPercent;
		brAttackerPercentSlider.max = maxAtt;
		brAttackerPercentMaxDisplay.textContent = `${maxAtt}%`;
		if (attPercent > maxAtt) {
			attPercent = maxAtt;
			brAttackerPercentSlider.value = maxAtt;
			simState.activePresetConfig.brAttackerPercent = maxAtt;
		}
		
		// Adjust Defender slider based on Attacker value
		const maxDef = 100 - attPercent;
		brDefenderPercentSlider.max = maxDef;
		brDefenderPercentMaxDisplay.textContent = `${maxDef}%`;
		if (defPercent > maxDef) {
			defPercent = maxDef;
			brDefenderPercentSlider.value = maxDef;
			simState.activePresetConfig.brDefenderPercent = maxDef;
		}

		const preyPercent = 100 - attPercent - defPercent;

		// Update displays
		brAttackerPercentDisplay.textContent = `${attPercent}%`;
		brDefenderPercentDisplay.textContent = `${defPercent}%`;
		brMixDisplay.textContent = `${attPercent}% Att, ${defPercent}% Def, ${preyPercent}% Prey`;
	}

	function setActivePresetGroup(groupElementId) {
		document.querySelectorAll('.preset-group').forEach(group => group.classList.remove('active-group'));
		const activeGroup = document.getElementById(groupElementId);
		if (activeGroup) activeGroup.classList.add('active-group');
	}

	function setActiveSubtypeButton(buttonElement) {
		const group = buttonElement.closest('.preset-group');
		if (group) group.querySelectorAll('.preset-select-button').forEach(btn => btn.classList.remove('active-preset-subtype'));
		buttonElement.classList.add('active-preset-subtype');
	}

	presetsModalBody.addEventListener('click', (event) => {
		const button = event.target.closest('.preset-select-button');
		if (!button) return;
		const presetGroup = button.dataset.presetGroup;
		simState.activePresetConfig.group = presetGroup; 
		setActivePresetGroup(`presetGroup${presetGroup.charAt(0).toUpperCase() + presetGroup.slice(1)}`);
		if (button.dataset.action === 'selectSensitivityType') {
			simState.activePresetConfig.sensitivityType = button.dataset.type;
			setActiveSubtypeButton(button);
		} else if (button.dataset.action === 'selectTitForTatLevel') {
			simState.activePresetConfig.titfortatLevel = button.dataset.level;
			setActiveSubtypeButton(button);
		} else if (button.dataset.action === 'selectPredationType') {
			simState.activePresetConfig.predationEffectorType = button.dataset.type;
			setActiveSubtypeButton(button);
		} else if (button.dataset.action === 'selectMovementPredation') {
			simState.activePresetConfig.movementPredation = button.dataset.type;
			setActiveSubtypeButton(button);
		} else if (button.dataset.action === 'selectPreyToxinLysis') {
			simState.activePresetConfig.preyToxinLysis = button.dataset.type;
			setActiveSubtypeButton(button);
		} else if (button.dataset.action === 'selectPreyToxinTriggerMode') {
			simState.activePresetConfig.preyToxinTriggerMode = button.dataset.type;
			setActiveSubtypeButton(button);
		}
	});

	// This new listener makes the entire preset group box clickable for selection
	presetsModalBody.addEventListener('click', (event) => {
		// Find the clicked preset group, if any
		const groupDiv = event.target.closest('.preset-group');
		
		if (groupDiv) {
			// Get the group name from the new data-group attribute
			const groupName = groupDiv.dataset.group;
			
			if (groupName) {
				// Set this as the active group
				simState.activePresetConfig.group = groupName;
				
				// Update the visual highlight
				// The setActivePresetGroup function takes the full ID, e.g., "presetGroupDensity"
				setActivePresetGroup(groupDiv.id);
			}
		}
	});

	document.querySelectorAll('.preset-config-slider').forEach(slider => {
		slider.addEventListener('input', () => {
			const group = slider.dataset.group;
			simState.activePresetConfig.group = group; 
			setActivePresetGroup(`presetGroup${group.charAt(0).toUpperCase() + group.slice(1)}`);
			if (group === 'density') {
				if (slider.id === 'densityFillSlider') { simState.activePresetConfig.densityFillPercent = parseInt(slider.value); updateSliderDisplay(slider, densityFillDisplay, null); }
				else if (slider.id === 'densityAttPreyRatioSlider') { simState.activePresetConfig.densityAttPreyRatioIndex = parseInt(slider.value); updateSliderDisplay(slider, densityRatioDisplay, ratioMap); }
			} else if (group === 'sensitivity') {
				if (slider.id === 'sensitivityFillSlider') { simState.activePresetConfig.sensitivityFillPercent = parseInt(slider.value); updateSliderDisplay(slider, sensitivityFillDisplay, null); }
				else if (slider.id === 'sensitivityAttPreyRatioSlider') { simState.activePresetConfig.sensitivityAttPreyRatioIndex = parseInt(slider.value); updateSliderDisplay(slider, sensitivityRatioDisplay, ratioMap); }
			} else if (group === 'contactkin') { 
				if (slider.id === 'contactKinContactSensingSlider') { simState.activePresetConfig.contactKinContactSensingBias = parseInt(slider.value); updateSliderDisplay(slider, contactKinContactSensingDisplay, null); }
				else if (slider.id === 'contactKinKinExclusionSlider') { simState.activePresetConfig.contactKinKinExclusion = parseInt(slider.value); updateSliderDisplay(slider, contactKinKinExclusionDisplay, null); }
				else if (slider.id === 'contactKinFillSlider') { simState.activePresetConfig.contactKinFillPercent = parseInt(slider.value); updateSliderDisplay(slider, contactKinFillDisplay, null); }
				else if (slider.id === 'contactKinAttPreyRatioSlider') { simState.activePresetConfig.contactKinAttPreyRatioIndex = parseInt(slider.value); updateSliderDisplay(slider, contactKinRatioDisplay, ratioMap); }
			} else if (group === 'titfortat') {
				if (slider.id === 'titfortatFillSlider') { simState.activePresetConfig.titfortatFillPercent = parseInt(slider.value); updateSliderDisplay(slider, titfortatFillDisplay, null); }
			} else if (group === 'capsule') {
				if (slider.id === 'capsuleProtectionSlider') { simState.activePresetConfig.capsuleProtectionPercent = parseInt(slider.value); updateSliderDisplay(slider, capsuleProtectionDisplay, null); }
				else if (slider.id === 'capsuleTimeSlider') { simState.activePresetConfig.capsuleLayerTime = parseInt(slider.value); capsuleTimeDisplay.textContent = `${slider.value} min`; }
				else if (slider.id === 'capsuleFillSlider') { simState.activePresetConfig.capsuleFillPercent = parseInt(slider.value); updateSliderDisplay(slider, capsuleFillDisplay, null); }
				else if (slider.id === 'capsuleAttPreyRatioSlider') { simState.activePresetConfig.capsuleAttPreyRatioIndex = parseInt(slider.value); updateSliderDisplay(slider, capsuleRatioDisplay, ratioMap); }
				else if (slider.id === 'capsuleInheritanceCheckbox') { simState.activePresetConfig.capsuleInheritance = slider.checked; }
			} else if (group === 'predation') {
				if (slider.id === 'predationLysesPerRepSlider') { simState.activePresetConfig.predationLysesPerRep = parseInt(slider.value); predationLysesPerRepDisplay.textContent = slider.value; }
				else if (slider.id === 'predationFillSlider') { simState.activePresetConfig.predationFillPercent = parseInt(slider.value); updateSliderDisplay(slider, predationFillDisplay, null); }
				else if (slider.id === 'predationAttPreyRatioSlider') { simState.activePresetConfig.predationAttPreyRatioIndex = parseInt(slider.value); updateSliderDisplay(slider, predationRatioDisplay, ratioMap); }
			} else if (group === 'movement') {
				const value = parseInt(slider.value);
				if (slider.id === 'movementPreyAiProdSlider') {
					simState.activePresetConfig.movementPreyAiProd = value;
					movementPreyAiProdDisplay.textContent = value;
				} else if (slider.id === 'movementAttMoveProbSlider') {
					simState.activePresetConfig.movementAttMoveProb = value;
					movementAttMoveProbDisplay.textContent = `${value}%`;
				} else if (slider.id === 'movementAttMoveDirSlider') {
					simState.activePresetConfig.movementAttMoveDir = value;
					movementAttMoveDirDisplay.textContent = `${value}%`;
				} else if (slider.id === 'movementArenaRadiusSlider') {
					simState.activePresetConfig.movementArenaRadius = value;
					movementArenaRadiusDisplay.textContent = value;
				} else if (slider.id === 'movementFillSlider') { 
					simState.activePresetConfig.movementFillPercent = value; 
					updateSliderDisplay(slider, movementFillDisplay, null); 
				} else if (slider.id === 'movementAttPreyRatioSlider') { 
					simState.activePresetConfig.movementAttPreyRatioIndex = value; 
					updateSliderDisplay(slider, movementRatioDisplay, ratioMap); 
				}
			}
			
			else if (group === 'qs') {
				const value = parseFloat(slider.value); // Use parseFloat for step="0.5"
				
				// Attacker sliders
				if (slider.id === 'attackerQSProdSlider') {
					simState.activePresetConfig.attackerQSProd = value;
					attackerQSProdDisplay.textContent = value;
				} else if (slider.id === 'attackerQSKSlider') {
					simState.activePresetConfig.attackerQSK = value;
					attackerQSKDisplay.textContent = value;
				} else if (slider.id === 'attackerQSNSlider') {
					simState.activePresetConfig.attackerQSN = value;
					attackerQSNDisplay.textContent = value;
				} 
				// Prey sliders
				else if (slider.id === 'preyQSProdSlider') {
					simState.activePresetConfig.preyQSProd = value;
					preyQSProdDisplay.textContent = value;
				} else if (slider.id === 'preyQSKSlider') {
					simState.activePresetConfig.preyQSK = value;
					preyQSKDisplay.textContent = value;
				} else if (slider.id === 'preyQSNSlider') {
					simState.activePresetConfig.preyQSN = value;
					preyQSNDisplay.textContent = value;
				}
				// Shared sliders
				else if (slider.id === 'attackerQSArenaFillSlider') {
					simState.activePresetConfig.attackerQSFillPercent = value;
					updateSliderDisplay(slider, attackerQSArenaFillDisplay, null);
				} else if (slider.id === 'attackerQSAttPreyRatioSlider') {
					simState.activePresetConfig.attackerQSAttPreyRatioIndex = value;
					updateSliderDisplay(slider, attackerQSRatioDisplay, ratioMap);
				} else if (slider.id === 'preyQSInheritCapsuleCheckbox') {
					simState.activePresetConfig.preyQSInheritCapsule = slider.checked;
				}
			}
			
			else if (group === 'preytoxin') {
				const value = parseFloat(slider.value);
				if (slider.id === 'preyToxinArenaRadiusSlider') {
					simState.activePresetConfig.preyToxinArenaRadius = parseInt(value);
					preyToxinArenaRadiusDisplay.textContent = value;
				} else if (slider.id === 'preyToxinFillSlider') {
					simState.activePresetConfig.preyToxinFillPercent = parseInt(value);
					updateSliderDisplay(slider, preyToxinFillDisplay, null);
				} else if (slider.id === 'preyToxinAttPreyRatioSlider') {
					simState.activePresetConfig.preyToxinAttPreyRatioIndex = parseInt(value);
					updateSliderDisplay(slider, preyToxinRatioDisplay, ratioMap);
				} else if (slider.id === 'preyToxinStartProbabilitySlider') {
					simState.activePresetConfig.preyToxinStartProb = value;
					preyToxinStartProbabilityDisplay.textContent = `${value}%`;
				} else if (slider.id === 'preyToxinNLProdSlider') {
					simState.activePresetConfig.preyToxinNLProd = parseInt(value);
					preyToxinNLProdDisplay.textContent = value;
				} else if (slider.id === 'preyToxinLProdSlider') {
					simState.activePresetConfig.preyToxinLProd = parseInt(value);
					preyToxinLProdDisplay.textContent = value;
				}
			}
			
			else if (group === 'battleroyale') {
				const value = slider.value;
				const checked = slider.checked;

				if (slider.id === 'brArenaRadiusSlider') {
					simState.activePresetConfig.brArenaRadius = parseInt(value);
					brArenaRadiusDisplay.textContent = value;
				} else if (slider.id === 'brFillSlider') {
					simState.activePresetConfig.brFillPercent = parseInt(value);
					brFillDisplay.textContent = `${value}%`;
				} else if (slider.id === 'brAttackerPercentSlider') {
					simState.activePresetConfig.brAttackerPercent = parseInt(value);
					updateBattleRoyaleSliders();
				} else if (slider.id === 'brDefenderPercentSlider') {
					simState.activePresetConfig.brDefenderPercent = parseInt(value);
					updateBattleRoyaleSliders();
				}
				// Strategy Sliders
				else if (slider.id === 'brAttMovementSlider') {
					const valInt = parseInt(value);
					simState.activePresetConfig.brAttMovement = valInt;
					brAttMovementDisplay.textContent = brAttMovementMap[valInt];
				} else if (slider.id === 'brDefSelectivitySlider') {
					const valInt = parseInt(value);
					simState.activePresetConfig.brDefSelectivity = valInt;
					brDefSelectivityDisplay.textContent = brDefSelectivityMap[valInt];
				} else if (slider.id === 'brPreyToxinStartProbabilitySlider') {
					const valFloat = BR_TOXIN_START_PROB_VALUES[parseInt(value)];
					simState.activePresetConfig.brPreyToxinStartProb = valFloat;
					brPreyToxinStartProbabilityDisplay.textContent = `${valFloat}%`;
				}
				// Checkboxes
				else if (slider.id === 'brAttQsCheckbox') { simState.activePresetConfig.brAttQs = checked; }
				else if (slider.id === 'brAttKinCheckbox') { simState.activePresetConfig.brAttKin = checked; }
				else if (slider.id === 'brAttContactCheckbox') { simState.activePresetConfig.brAttContact = checked; }
				else if (slider.id === 'brAttPredationCheckbox') { simState.activePresetConfig.brAttPredation = checked; }
				else if (slider.id === 'brPreyMovementCheckbox') { simState.activePresetConfig.brPreyMovement = checked; }
				else if (slider.id === 'brPreyAiCheckbox') { simState.activePresetConfig.brPreyAi = checked; }
				else if (slider.id === 'brPreyCapsuleCheckbox') {
					simState.activePresetConfig.brPreyCapsule = checked;
					if (brPreyCapsuleInheritCheckbox) brPreyCapsuleInheritCheckbox.disabled = !checked;
				}
				else if (slider.id === 'brPreyCapsuleInheritCheckbox') { simState.activePresetConfig.brPreyCapsuleInherit = checked; }
				else if (slider.id === 'brPreyToxinCheckbox') {
					simState.activePresetConfig.brPreyToxin = checked;
					if (brPreyToxinStartProbabilitySlider) {
						brPreyToxinStartProbabilitySlider.disabled = !checked;
						brPreyToxinStartProbabilitySlider.classList.toggle('opacity-50', !checked);
					}
				}
				else if (slider.id === 'brDefMovementCheckbox') { simState.activePresetConfig.brDefMovement = checked; }
				else if (slider.id === 'brDefPredationCheckbox') { simState.activePresetConfig.brDefPredation = checked; }
			}
		});
	});

	openPresetsModalButton.addEventListener('click', () => {
		updateSliderDisplay(densityFillSlider, densityFillDisplay, null, simState.activePresetConfig.densityFillPercent);
		updateSliderDisplay(densityAttPreyRatioSlider, densityRatioDisplay, ratioMap, simState.activePresetConfig.densityAttPreyRatioIndex);
		updateSliderDisplay(sensitivityFillSlider, sensitivityFillDisplay, null, simState.activePresetConfig.sensitivityFillPercent);
		updateSliderDisplay(sensitivityAttPreyRatioSlider, sensitivityRatioDisplay, ratioMap, simState.activePresetConfig.sensitivityAttPreyRatioIndex);
		document.querySelectorAll('#presetGroupSensitivity .preset-select-button').forEach(btn => btn.classList.toggle('active-preset-subtype', btn.dataset.type === simState.activePresetConfig.sensitivityType));
		updateSliderDisplay(contactKinContactSensingSlider, contactKinContactSensingDisplay, null, simState.activePresetConfig.contactKinContactSensingBias);
		updateSliderDisplay(contactKinKinExclusionSlider, contactKinKinExclusionDisplay, null, simState.activePresetConfig.contactKinKinExclusion);
		updateSliderDisplay(contactKinFillSlider, contactKinFillDisplay, null, simState.activePresetConfig.contactKinFillPercent);
		updateSliderDisplay(contactKinAttPreyRatioSlider, contactKinRatioDisplay, ratioMap, simState.activePresetConfig.contactKinAttPreyRatioIndex);

		updateSliderDisplay(titfortatFillSlider, titfortatFillDisplay, null, simState.activePresetConfig.titfortatFillPercent);
		document.querySelectorAll('#presetGroupTitfortat .preset-select-button').forEach(btn => btn.classList.toggle('active-preset-subtype', btn.dataset.level === simState.activePresetConfig.titfortatLevel));
		
		// Preset 5: Capsule
		updateSliderDisplay(capsuleProtectionSlider, capsuleProtectionDisplay, null, simState.activePresetConfig.capsuleProtectionPercent);
		capsuleTimeSlider.value = simState.activePresetConfig.capsuleLayerTime;
		capsuleTimeDisplay.textContent = `${simState.activePresetConfig.capsuleLayerTime} min`;
		updateSliderDisplay(capsuleFillSlider, capsuleFillDisplay, null, simState.activePresetConfig.capsuleFillPercent);
		updateSliderDisplay(capsuleAttPreyRatioSlider, capsuleRatioDisplay, ratioMap, simState.activePresetConfig.capsuleAttPreyRatioIndex);
		if (capsuleInheritanceCheckbox) capsuleInheritanceCheckbox.checked = Boolean(simState.activePresetConfig.capsuleInheritance);
		// Preset 6: Predation
		document.querySelectorAll('#presetGroupPredation .preset-select-button').forEach(btn => btn.classList.toggle('active-preset-subtype', btn.dataset.type === simState.activePresetConfig.predationEffectorType));
		predationLysesPerRepSlider.value = simState.activePresetConfig.predationLysesPerRep;
		predationLysesPerRepDisplay.textContent = simState.activePresetConfig.predationLysesPerRep;
		updateSliderDisplay(predationFillSlider, predationFillDisplay, null, simState.activePresetConfig.predationFillPercent);
		updateSliderDisplay(predationAttPreyRatioSlider, predationRatioDisplay, ratioMap, simState.activePresetConfig.predationAttPreyRatioIndex);
		// Preset 7: Movement
		document.querySelectorAll('#presetGroupMovement .preset-select-button').forEach(btn => btn.classList.toggle('active-preset-subtype', btn.dataset.type === simState.activePresetConfig.movementPredation));
		movementPreyAiProdSlider.value = simState.activePresetConfig.movementPreyAiProd;
		movementPreyAiProdDisplay.textContent = simState.activePresetConfig.movementPreyAiProd;
		movementAttMoveProbSlider.value = simState.activePresetConfig.movementAttMoveProb;
		movementAttMoveProbDisplay.textContent = `${simState.activePresetConfig.movementAttMoveProb}%`;
		movementAttMoveDirSlider.value = simState.activePresetConfig.movementAttMoveDir;
		movementAttMoveDirDisplay.textContent = `${simState.activePresetConfig.movementAttMoveDir}%`;
		movementArenaRadiusSlider.value = simState.activePresetConfig.movementArenaRadius;
		movementArenaRadiusDisplay.textContent = simState.activePresetConfig.movementArenaRadius;
		updateSliderDisplay(movementFillSlider, movementFillDisplay, null, simState.activePresetConfig.movementFillPercent);
		updateSliderDisplay(movementAttPreyRatioSlider, movementRatioDisplay, ratioMap, simState.activePresetConfig.movementAttPreyRatioIndex);
		// Preset 8: Quorum Sensing
		attackerQSProdSlider.value = simState.activePresetConfig.attackerQSProd;
		attackerQSProdDisplay.textContent = simState.activePresetConfig.attackerQSProd;
		attackerQSKSlider.value = simState.activePresetConfig.attackerQSK;
		attackerQSKDisplay.textContent = simState.activePresetConfig.attackerQSK;
		attackerQSNSlider.value = simState.activePresetConfig.attackerQSN;
		attackerQSNDisplay.textContent = simState.activePresetConfig.attackerQSN;
		
		preyQSProdSlider.value = simState.activePresetConfig.preyQSProd;
		preyQSProdDisplay.textContent = simState.activePresetConfig.preyQSProd;
		preyQSKSlider.value = simState.activePresetConfig.preyQSK;
		preyQSKDisplay.textContent = simState.activePresetConfig.preyQSK;
		preyQSNSlider.value = simState.activePresetConfig.preyQSN;
		preyQSNDisplay.textContent = simState.activePresetConfig.preyQSN;

		updateSliderDisplay(attackerQSArenaFillSlider, attackerQSArenaFillDisplay, null, simState.activePresetConfig.attackerQSFillPercent);
		updateSliderDisplay(attackerQSAttPreyRatioSlider, attackerQSRatioDisplay, ratioMap, simState.activePresetConfig.attackerQSAttPreyRatioIndex);
		if (preyQSInheritCapsuleCheckbox) preyQSInheritCapsuleCheckbox.checked = Boolean(simState.activePresetConfig.preyQSInheritCapsule);
		
		// Preset 9: Prey Toxin Production
		preyToxinArenaRadiusSlider.value = simState.activePresetConfig.preyToxinArenaRadius;
		preyToxinArenaRadiusDisplay.textContent = simState.activePresetConfig.preyToxinArenaRadius;
		updateSliderDisplay(preyToxinFillSlider, preyToxinFillDisplay, null, simState.activePresetConfig.preyToxinFillPercent);
		updateSliderDisplay(preyToxinAttPreyRatioSlider, preyToxinRatioDisplay, ratioMap, simState.activePresetConfig.preyToxinAttPreyRatioIndex);
		
		preyToxinStartProbabilitySlider.value = simState.activePresetConfig.preyToxinStartProb;
		preyToxinStartProbabilityDisplay.textContent = `${simState.activePresetConfig.preyToxinStartProb}%`;
		preyToxinNLProdSlider.value = simState.activePresetConfig.preyToxinNLProd;
		preyToxinNLProdDisplay.textContent = simState.activePresetConfig.preyToxinNLProd;
		preyToxinLProdSlider.value = simState.activePresetConfig.preyToxinLProd;
		preyToxinLProdDisplay.textContent = simState.activePresetConfig.preyToxinLProd;

		document.querySelectorAll('#presetGroupPreytoxin [data-action="selectPreyToxinLysis"]').forEach(btn => {
			btn.classList.toggle('active-preset-subtype', btn.dataset.type === simState.activePresetConfig.preyToxinLysis);
		});
		document.querySelectorAll('#presetGroupPreytoxin [data-action="selectPreyToxinTriggerMode"]').forEach(btn => {
			btn.classList.toggle('active-preset-subtype', btn.dataset.type === simState.activePresetConfig.preyToxinTriggerMode);
		});

		// Preset 10: Battle Royale
		brArenaRadiusSlider.value = simState.activePresetConfig.brArenaRadius;
		brArenaRadiusDisplay.textContent = simState.activePresetConfig.brArenaRadius;
		brFillSlider.value = simState.activePresetConfig.brFillPercent;
		brFillDisplay.textContent = `${simState.activePresetConfig.brFillPercent}%`;
		brAttackerPercentSlider.value = simState.activePresetConfig.brAttackerPercent;
		brDefenderPercentSlider.value = simState.activePresetConfig.brDefenderPercent;
		updateBattleRoyaleSliders(); // This sets all slider values, maxes, and text displays
		
		// Strategy Sliders
		const attMoveVal = simState.activePresetConfig.brAttMovement;
		brAttMovementSlider.value = attMoveVal;
		brAttMovementDisplay.textContent = brAttMovementMap[attMoveVal];
		
		const defSelVal = simState.activePresetConfig.brDefSelectivity;
		brDefSelectivitySlider.value = defSelVal;
		brDefSelectivityDisplay.textContent = brDefSelectivityMap[defSelVal];

		// Checkboxes
		brAttQsCheckbox.checked = simState.activePresetConfig.brAttQs;
		brAttKinCheckbox.checked = simState.activePresetConfig.brAttKin;
		brAttContactCheckbox.checked = simState.activePresetConfig.brAttContact;
		brAttPredationCheckbox.checked = simState.activePresetConfig.brAttPredation;
		brPreyMovementCheckbox.checked = simState.activePresetConfig.brPreyMovement;
		brPreyAiCheckbox.checked = simState.activePresetConfig.brPreyAi;
		brPreyCapsuleCheckbox.checked = simState.activePresetConfig.brPreyCapsule;
		if (brPreyCapsuleInheritCheckbox) {
			brPreyCapsuleInheritCheckbox.checked = Boolean(simState.activePresetConfig.brPreyCapsuleInherit);
			brPreyCapsuleInheritCheckbox.disabled = !simState.activePresetConfig.brPreyCapsule;
		}
		brPreyToxinCheckbox.checked = simState.activePresetConfig.brPreyToxin;
		if (brPreyToxinStartProbabilitySlider) {
			brPreyToxinStartProbabilitySlider.disabled = !simState.activePresetConfig.brPreyToxin;
			brPreyToxinStartProbabilitySlider.classList.toggle('opacity-50', !simState.activePresetConfig.brPreyToxin);
		}
		
		const brToxinStartProbVal = simState.activePresetConfig.brPreyToxinStartProb !== undefined ? simState.activePresetConfig.brPreyToxinStartProb : 0.01;
		const brToxinStartProbIndex = BR_TOXIN_START_PROB_VALUES.indexOf(brToxinStartProbVal);
		brPreyToxinStartProbabilitySlider.value = brToxinStartProbIndex !== -1 ? brToxinStartProbIndex : 2;
		brPreyToxinStartProbabilityDisplay.textContent = `${brToxinStartProbVal}%`;

		brDefMovementCheckbox.checked = simState.activePresetConfig.brDefMovement;
		brDefPredationCheckbox.checked = simState.activePresetConfig.brDefPredation;
		
		document.querySelectorAll('#presetGroupBattleroyale .preset-select-button').forEach(btn => {
			const action = btn.dataset.action;
			const type = btn.dataset.type;
			let isActive = false;
			if (action === 'brAttMovement') isActive = simState.activePresetConfig.brAttMovement === type;
			else if (action === 'brAttQs') isActive = simState.activePresetConfig.brAttQs === type;
			else if (action === 'brAttKin') isActive = simState.activePresetConfig.brAttKin === type;
			else if (action === 'brAttContact') isActive = simState.activePresetConfig.brAttContact === type;
			else if (action === 'brAttPredation') isActive = simState.activePresetConfig.brAttPredation === type;
			else if (action === 'brPreyMovement') isActive = simState.activePresetConfig.brPreyMovement === type;
			else if (action === 'brPreyAi') isActive = simState.activePresetConfig.brPreyAi === type;
			else if (action === 'brPreyCapsule') isActive = simState.activePresetConfig.brPreyCapsule === type;
			else if (action === 'brPreyToxin') isActive = simState.activePresetConfig.brPreyToxin === type;
			else if (action === 'brDefMovement') isActive = simState.activePresetConfig.brDefMovement === type;
			else if (action === 'brDefSelectivity') isActive = simState.activePresetConfig.brDefSelectivity === type;
			else if (action === 'brDefPredation') isActive = simState.activePresetConfig.brDefPredation === type;
			btn.classList.toggle('active-preset-subtype', isActive);
		});
		
		setActivePresetGroup(`presetGroup${simState.activePresetConfig.group.charAt(0).toUpperCase() + simState.activePresetConfig.group.slice(1)}`);
		presetsModalOverlay.classList.remove('hidden');
	});

	closePresetsModalButton.addEventListener('click', () => presetsModalOverlay.classList.add('hidden'));
	presetsModalOverlay.addEventListener('click', (event) => { if (event.target === presetsModalOverlay) presetsModalOverlay.classList.add('hidden'); });


	applyActivePresetButton.addEventListener('click', async () => {
		const group = simState.activePresetConfig.group;
		const config = simState.activePresetConfig; // User's UI choices

		// 0. Reset all parameters to master defaults so previous preset choices cannot leak (CFG-07)
		applySettingsObject(SIMULATION_DEFAULTS);

		// 1. Get the baseline overrides from config and apply them
		const baselineOverrides = PRESET_OVERRIDES[group] || {};
		applySettingsObject(baselineOverrides);

		// 2. Get the specific logic handler for this preset from config
		const presetLogicHandler = AppConfig.presetLogic[group]?.handler;

		let dynamicSettings = {};
		if (presetLogicHandler) {
			// 3. Call the handler. It will perform all complex logic
			// (like calculateAndSetCellCounts) and return an
			// object of the dynamic settings to apply.
			dynamicSettings = presetLogicHandler(config);
		}

		// 4. Apply the dynamic settings returned by the handler
		if (dynamicSettings) {
			applySettingsObject(dynamicSettings);
		}

		// 5. Finalize the application
		await finalizePresetApplication();
	});


	function calculateAndSetCellCounts(fillPercent, attToPreyRatioValue, includeDefenders = false, defenderRatioPart = 1) {
		const arenaRadius = parseInt(arenaGridRadiusInput.value) || simState.config.hexGridActualRadius; 
		const totalSpaces = 1 + 3 * arenaRadius * (arenaRadius + 1);
		const totalCellsToPlace = Math.round(totalSpaces * (fillPercent / 100));
		let attCount, preyCount, defCount = 0;

		if (includeDefenders) {
			const totalParts = attToPreyRatioValue + 1 + defenderRatioPart; 
			if (totalParts === 0) { attCount = 0; preyCount = 0; defCount = 0; }
			else {
				preyCount = Math.round(totalCellsToPlace * (1 / totalParts));
				attCount = Math.round(totalCellsToPlace * (attToPreyRatioValue / totalParts));
				defCount = Math.round(totalCellsToPlace * (defenderRatioPart / totalParts));
			}
			const currentTotal = attCount + preyCount + defCount;
			if (currentTotal !== totalCellsToPlace && totalCellsToPlace > 0) {
				 preyCount += (totalCellsToPlace - currentTotal);
				 if(preyCount < 0) { 
					 if(attCount + defCount < totalCellsToPlace && attCount > Math.abs(preyCount)) attCount += preyCount;
					 else if (defCount > Math.abs(preyCount)) defCount += preyCount;
					 preyCount = 0;
				}
			}
		} else { 
			if (attToPreyRatioValue + 1 === 0) { preyCount = 0; attCount = 0;} 
			else {
				preyCount = Math.round(totalCellsToPlace / (attToPreyRatioValue + 1));
				attCount = totalCellsToPlace - preyCount;
			}
		}
		updateInputElement('initialAttackersInput', Math.max(0, attCount));
		updateInputElement('initialPreyInput', Math.max(0, preyCount));
		updateInputElement('initialDefendersInput', Math.max(0, defCount));
	}

	async function finalizePresetApplication() {
		updateConfigFromUI(true); 
		await resetSimulationState(); 

		const hasAttackers = simState.config.attacker.initialCount > 0;
		const hasPrey = simState.config.prey.initialCount > 0;
		const hasDefenders = simState.config.defender.initialCount > 0;
		if (hasAttackers || hasPrey || hasDefenders) {
			ensureDataStructuresSize();
			populateCellsRandomly(); 
			simState.isInitialized = true;
		} else {
			simState.isInitialized = false; 
		}
		drawGrid(); updateStats(); updateButtonStatesAndUI();
		presetsModalOverlay.classList.add('hidden');
	}


	// New: Function to capture current arena state as TSV string
	function captureCurrentArenaStateTSV(currentCellsMap) {
		let tsvContent = "q\tr\ttype\n";
		currentCellsMap.forEach(cell => {
			if (!cell.isEffectivelyGone) { // Only include active cells
				tsvContent += `${cell.q}\t${cell.r}\t${cell.type}\n`;
			}
		});
		return tsvContent;
	}

function captureFullState() {
    // 1. Create the final, optimized object that will be stored.
    const serializedCells = [];
    for (const c of simState.cells.values()) {
        serializedCells.push([
            c.q, c.r, TYPE_TO_INT[c.type], c.idNum !== undefined ? c.idNum : 0,
            c.movementCooldown, c.replicationCooldown,
            c.accumulatedNonLyticToxins, c.accumulatedLyticToxins,
            c.accumulatedPreyToxinNL, c.accumulatedPreyToxinL,
            c.isDead, c.isLysing, c.lysisTimer, c.isEffectivelyGone,
            c.t6ssFireCooldownTimer,
            c.sensedAttackFromKey, c.isRetaliating, c.retaliationTargetKey,
            c.retaliationsRemainingThisBurst, c.currentMaxRetaliationsForBurst,
            c.t6ssRandomFireCooldownTimer,
            c.capsuleLayers, c.capsuleCooldown, c.isFormingCapsule,
            c.kills, c.lyses,
            c.claimedReplicationRewards,
            c.internalPreyToxinNL, c.internalPreyToxinL, c.isPreyToxinProducer,
            c.preyToxinLysisThreshold,
            c.continuousToxinProduced
        ]);
    }

    const attackerAiGrid = simState.attackerAiGrid.entries();
    const preyAiGrid = simState.preyAiGrid.entries();
    const preyToxinNLGrid = simState.preyToxinNLGrid.entries();
    const preyToxinLGrid = simState.preyToxinLGrid.entries();
    const activeFirings = Array.from(simState.activeFiringsThisStep.entries());

    const optimizedStep = {
        simulationStepCount: simState.simulationStepCount,
        rngDrawCountAtStep: simState.rngDrawCount,
        nextCellId: simState.nextCellId,
        cumulativeFirings: simState.cumulativeFirings,
        cumulativeKills: { ...simState.cumulativeKills },
        cumulativeLyses: { ...simState.cumulativeLyses },
        totalCPRGConverted: simState.totalCPRGConverted,
        remainingCPRGSubstrate: simState.remainingCPRGSubstrate,
        totalActiveLacZReleased: simState.totalActiveLacZReleased,
        firingsThisStep: simState.firingsThisStep,
        killedThisStep: { ...simState.killedThisStep },
        lysedThisStep: { ...simState.lysedThisStep },
        activeFiringsThisStep: activeFirings,
        attackerAiGrid: attackerAiGrid,
        preyAiGrid: preyAiGrid,
        preyToxinNLGrid: preyToxinNLGrid,
        preyToxinLGrid: preyToxinLGrid,
        cells: serializedCells,
        isOffloaded: false
    };

    // 2. Estimate memory size in O(1) to avoid expensive full JSON serialization just for flush thresholds.
    const gridEntryCount = attackerAiGrid.length + preyAiGrid.length + preyToxinNLGrid.length + preyToxinLGrid.length;
    const stepSizeInBytes = 512 + (serializedCells.length * 120) + (gridEntryCount * 22) + (activeFirings.length * 48);
    simState.capturedHistoryTotalSize += stepSizeInBytes;

    // 3. Store the optimized object in RAM Map.
	simState.optimizedHistoryFrames.set(simState.simulationStepCount, optimizedStep);
}


function createFloatGridFrom(data, radius) {
    const grid = new FloatGrid(radius);
    if (!data) return grid;
    if (Array.isArray(data)) {
        data.forEach(([k, v]) => grid.set(k, v));
    } else if (typeof data.forEach === 'function') {
        data.forEach((v, k) => grid.set(k, v));
    } else if (typeof data === 'object') {
        Object.entries(data).forEach(([k, v]) => grid.set(k, v));
    }
    return grid;
}

function rehydrateOptimizedStep(inputObject) {
    // This function is now robust and handles both full JSON imports and internal history frames.
    const sourceForState = inputObject.state || inputObject;
    const sourceForMetadata = inputObject.metadata || inputObject;

    if (!sourceForState.cells) {
        throw new Error("Cannot rehydrate state: 'cells' array not found in the provided object source.");
    }

    const rehydratedCells = new Map();
    const cellSchema = inputObject.cell_schema || CELL_SCHEMA; // Use schema from file if it exists

    for (const cellData of sourceForState.cells) {
        let plainCell = {};

        // Check if cellData is an optimized array (from .bft6 history) or a full object (from .json)
        if (Array.isArray(cellData)) {
            // It's an optimized array, build the object from the schema
            cellSchema.forEach((key, index) => {
                plainCell[key] = cellData[index];
            });
        } else {
            // It's already a full object from JSON
            plainCell = cellData;
        }

        if (plainCell.type === undefined) {
            console.warn("Skipping cell with undefined type during rehydration:", plainCell);
            continue;
        }

        // Convert integer type back to string if needed
        const cellTypeStr = typeof plainCell.type === 'number' ? INT_TO_TYPE[plainCell.type] : plainCell.type;
        const cellIdNum = plainCell.id_num !== undefined ? plainCell.id_num : (plainCell.id || 'err').split('-').pop();

        const cellInstance = new Cell(plainCell.q, plainCell.r, cellTypeStr, `${cellTypeStr}-${cellIdNum}`, true);
        Object.assign(cellInstance, plainCell);
        cellInstance.type = cellTypeStr; // Ensure type is the string version

        rehydratedCells.set(`${cellInstance.q},${cellInstance.r}`, cellInstance);
		
    }

    let rad = 0;
    if (simState && simState.config && simState.config.hexGridActualRadius !== undefined) {
        rad = simState.config.hexGridActualRadius;
    } else if (sourceForMetadata.config && sourceForMetadata.config.hexGridActualRadius !== undefined) {
        rad = sourceForMetadata.config.hexGridActualRadius;
    } else if (simState && simState.config && simState.config.grid && simState.config.grid.radius !== undefined) {
        rad = simState.config.grid.radius;
    } else if (sourceForMetadata.config && sourceForMetadata.config.grid && sourceForMetadata.config.grid.radius !== undefined) {
        rad = sourceForMetadata.config.grid.radius;
    }

    // Return a consistent object structure that other functions can rely on
	return {
		simulationStepCount: sourceForMetadata.simulationStepCount,
		rngDrawCountAtStep: sourceForMetadata.rngDrawCountAtStep,
		nextCellId: sourceForState.nextCellId,
		cumulativeFirings: sourceForState.cumulativeFirings,
		cumulativeKills: sourceForState.cumulativeKills,
		cumulativeLyses: sourceForState.cumulativeLyses,
		totalCPRGConverted: sourceForState.totalCPRGConverted,
		remainingCPRGSubstrate: sourceForState.remainingCPRGSubstrate,
		totalActiveLacZReleased: sourceForState.totalActiveLacZReleased,
        firingsThisStep: sourceForState.firingsThisStep || 0,
        killedThisStep: sourceForState.killedThisStep ? { ...sourceForState.killedThisStep } : { attacker: 0, prey: 0, defender: 0 },
        lysedThisStep: sourceForState.lysedThisStep ? { ...sourceForState.lysedThisStep } : { attacker: 0, prey: 0, defender: 0 },
		cells: rehydratedCells,

		// --- This simplified logic now correctly handles all maps and arrays, creating FloatGrids ---
		attackerAiGrid: createFloatGridFrom(sourceForState.attackerAiGrid, rad),
		preyAiGrid: createFloatGridFrom(sourceForState.preyAiGrid, rad),
		preyToxinNLGrid: createFloatGridFrom(sourceForState.preyToxinNLGrid || sourceForState.preyToxinGrid, rad),
		preyToxinLGrid: createFloatGridFrom(sourceForState.preyToxinLGrid, rad),
		activeFiringsThisStep: new Map(sourceForState.activeFiringsThisStep || [])
	};
}

let _sharedNextAiGrid = null;

function updateAiGrid(currentAiGrid, qsConfig, allCellsMap, gridRadius, isToxin = false) {
    if (!Number.isFinite(qsConfig.diffusionRate) || qsConfig.diffusionRate < 0 || qsConfig.diffusionRate > (1 / 6)) {
        throw new Error(`Invalid Diffusion_Rate=${qsConfig.diffusionRate}: must be within [0, 0.166] (<= 1/6 on a 6-neighbor hex grid to maintain positivity).`);
    }
    if ((qsConfig.diffusionRate <= 0 && qsConfig.degradationRate <= 0) || !currentAiGrid.hasNonZero || currentAiGrid.minQ > currentAiGrid.maxQ) {
        return currentAiGrid; // Skip calculations if there's nothing to diffuse/degrade
    }

    const currArr = currentAiGrid.grid;
    const nextArr = currentAiGrid.nextGrid;
    const w = currentAiGrid.width;
    const R = gridRadius;

    // Clear only rows touched during the previous step on nextArr
    const pMinQ = currentAiGrid.prevMinQ;
    const pMaxQ = currentAiGrid.prevMaxQ;
    if (pMinQ <= pMaxQ) {
        const pMinR = currentAiGrid.prevMinR;
        const pMaxR = currentAiGrid.prevMaxR;
        for (let q = pMinQ; q <= pMaxQ; q++) {
            const rLo = Math.max(pMinR, -R, -q - R);
            const rHi = Math.min(pMaxR, R, -q + R);
            if (rLo <= rHi) {
                const rowBase = (q + R) * w + R;
                nextArr.fill(0, rowBase + rLo, rowBase + rHi + 1);
            }
        }
    }

    const diffRate = qsConfig.diffusionRate;
    const oneMinusDeg = 1 - qsConfig.degradationRate;
    const minWrite = isToxin ? 0.01 : 4.9e-6;
    const nCache = neighborCacheIdx;
    const bMask = allCellsMap && allCellsMap.barrierMask;
    const hasBarriers = Boolean(bMask && allCellsMap.barrierCount > 0);

    // Dilate active bounding box by 1 hex (clamped to [-R..R])
    const qStart = Math.max(-R, currentAiGrid.minQ - 1);
    const qEnd = Math.min(R, currentAiGrid.maxQ + 1);
    const rBoundMin = Math.max(-R, currentAiGrid.minR - 1);
    const rBoundMax = Math.min(R, currentAiGrid.maxR + 1);

    let anyWritten = false;
    let newMinQ = R + 1, newMaxQ = -R - 1;
    let newMinR = R + 1, newMaxR = -R - 1;

    const o0 = w;
    const o1 = w - 1;
    const o2 = -1;
    const o3 = -w;
    const o4 = -w + 1;
    const o5 = 1;

    if (!hasBarriers && nCache) {
        for (let q = qStart; q <= qEnd; q++) {
            const rHexMin = Math.max(-R, -q - R);
            const rHexMax = Math.min(R, -q + R);
            const rLo = Math.max(rBoundMin, rHexMin);
            const rHi = Math.min(rBoundMax, rHexMax);
            if (rLo > rHi) continue;

            const rowBase = (q + R) * w + R;

            if (q === -R || q === R) {
                for (let r = rLo; r <= rHi; r++) {
                    const i = rowBase + r;
                    const C_key_old = currArr[i];
                    const base = i * 6;
                    if (C_key_old === 0) {
                        let anyNb = false;
                        for (let dir = 0; dir < 6; dir++) {
                            const nIndex = nCache[base + dir];
                            if (nIndex !== -1 && currArr[nIndex] !== 0) { anyNb = true; break; }
                        }
                        if (!anyNb) continue;
                    }
                    let net = 0;
                    for (let dir = 0; dir < 6; dir++) {
                        const nIndex = nCache[base + dir];
                        if (nIndex !== -1) net += diffRate * (currArr[nIndex] - C_key_old);
                    }
                    const newC = (C_key_old + net) * oneMinusDeg;
                    if (newC >= minWrite) {
                        const finalC = Math.round(newC * 1e5) / 1e5;
                        if (finalC > 0) {
                            nextArr[i] = finalC;
                            anyWritten = true;
                            if (q < newMinQ) newMinQ = q;
                            if (q > newMaxQ) newMaxQ = q;
                            if (r < newMinR) newMinR = r;
                            if (r > newMaxR) newMaxR = r;
                        }
                    }
                }
            } else {
                // Left boundary hex of row (if included)
                if (rLo === rHexMin) {
                    const i = rowBase + rHexMin;
                    const C_key_old = currArr[i];
                    const base = i * 6;
                    let skip = false;
                    if (C_key_old === 0) {
                        let anyNb = false;
                        for (let dir = 0; dir < 6; dir++) {
                            const nIndex = nCache[base + dir];
                            if (nIndex !== -1 && currArr[nIndex] !== 0) { anyNb = true; break; }
                        }
                        if (!anyNb) skip = true;
                    }
                    if (!skip) {
                        let net = 0;
                        for (let dir = 0; dir < 6; dir++) {
                            const nIndex = nCache[base + dir];
                            if (nIndex !== -1) net += diffRate * (currArr[nIndex] - C_key_old);
                        }
                        const newC = (C_key_old + net) * oneMinusDeg;
                        if (newC >= minWrite) {
                            const finalC = Math.round(newC * 1e5) / 1e5;
                            if (finalC > 0) {
                                nextArr[i] = finalC;
                                anyWritten = true;
                                if (q < newMinQ) newMinQ = q;
                                if (q > newMaxQ) newMaxQ = q;
                                if (rHexMin < newMinR) newMinR = rHexMin;
                                if (rHexMin > newMaxR) newMaxR = rHexMin;
                            }
                        }
                    }
                }

                // Interior hexes: all 6 neighbors guaranteed in bounds at constant offsets
                const intLo = Math.max(rLo, rHexMin + 1);
                const intHi = Math.min(rHi, rHexMax - 1);
                for (let r = intLo; r <= intHi; r++) {
                    const i = rowBase + r;
                    const c = currArr[i];
                    const v0 = currArr[i + o0], v1 = currArr[i + o1], v2 = currArr[i + o2],
                          v3 = currArr[i + o3], v4 = currArr[i + o4], v5 = currArr[i + o5];
                    if (c === 0 && v0 === 0 && v1 === 0 && v2 === 0 && v3 === 0 && v4 === 0 && v5 === 0) continue;

                    let net = 0;
                    net += diffRate * (v0 - c);
                    net += diffRate * (v1 - c);
                    net += diffRate * (v2 - c);
                    net += diffRate * (v3 - c);
                    net += diffRate * (v4 - c);
                    net += diffRate * (v5 - c);
                    const newC = (c + net) * oneMinusDeg;
                    if (newC >= minWrite) {
                        const finalC = Math.round(newC * 1e5) / 1e5;
                        if (finalC > 0) {
                            nextArr[i] = finalC;
                            anyWritten = true;
                            if (q < newMinQ) newMinQ = q;
                            if (q > newMaxQ) newMaxQ = q;
                            if (r < newMinR) newMinR = r;
                            if (r > newMaxR) newMaxR = r;
                        }
                    }
                }

                // Right boundary hex of row (if included and distinct from left)
                if (rHi === rHexMax && rHexMax > rHexMin) {
                    const i = rowBase + rHexMax;
                    const C_key_old = currArr[i];
                    const base = i * 6;
                    let skip = false;
                    if (C_key_old === 0) {
                        let anyNb = false;
                        for (let dir = 0; dir < 6; dir++) {
                            const nIndex = nCache[base + dir];
                            if (nIndex !== -1 && currArr[nIndex] !== 0) { anyNb = true; break; }
                        }
                        if (!anyNb) skip = true;
                    }
                    if (!skip) {
                        let net = 0;
                        for (let dir = 0; dir < 6; dir++) {
                            const nIndex = nCache[base + dir];
                            if (nIndex !== -1) net += diffRate * (currArr[nIndex] - C_key_old);
                        }
                        const newC = (C_key_old + net) * oneMinusDeg;
                        if (newC >= minWrite) {
                            const finalC = Math.round(newC * 1e5) / 1e5;
                            if (finalC > 0) {
                                nextArr[i] = finalC;
                                anyWritten = true;
                                if (q < newMinQ) newMinQ = q;
                                if (q > newMaxQ) newMaxQ = q;
                                if (rHexMax < newMinR) newMinR = rHexMax;
                                if (rHexMax > newMaxR) newMaxR = rHexMax;
                            }
                        }
                    }
                }
            }
        }
    } else if (nCache) {
        // Barrier-aware path (or fallback using barrierMask Uint8Array)
        const cellsArr = (!bMask && allCellsMap && typeof allCellsMap.getByCoords === 'function') ? allCellsMap.grid : null;
        for (let q = qStart; q <= qEnd; q++) {
            const rHexMin = Math.max(-R, -q - R);
            const rHexMax = Math.min(R, -q + R);
            const rLo = Math.max(rBoundMin, rHexMin);
            const rHi = Math.min(rBoundMax, rHexMax);
            if (rLo > rHi) continue;
            const rowBase = (q + R) * w + R;

            for (let r = rLo; r <= rHi; r++) {
                const i = rowBase + r;
                if (bMask ? bMask[i] !== 0 : (cellsArr && cellsArr[i] && cellsArr[i].type === 'barrier')) continue;

                const C_key_old = currArr[i];
                const base = i * 6;

                if (C_key_old === 0) {
                    let anyNb = false;
                    for (let dir = 0; dir < 6; dir++) {
                        const nIndex = nCache[base + dir];
                        if (nIndex !== -1 && currArr[nIndex] !== 0) {
                            const isBar = bMask ? bMask[nIndex] !== 0 : (cellsArr && cellsArr[nIndex] && cellsArr[nIndex].type === 'barrier');
                            if (!isBar) { anyNb = true; break; }
                        }
                    }
                    if (!anyNb) continue;
                }

                let net = 0;
                for (let dir = 0; dir < 6; dir++) {
                    const nIndex = nCache[base + dir];
                    if (nIndex !== -1) {
                        const isBar = bMask ? bMask[nIndex] !== 0 : (cellsArr && cellsArr[nIndex] && cellsArr[nIndex].type === 'barrier');
                        if (!isBar) net += diffRate * (currArr[nIndex] - C_key_old);
                    }
                }

                const newC = (C_key_old + net) * oneMinusDeg;
                if (newC >= minWrite) {
                    const finalC = Math.round(newC * 1e5) / 1e5;
                    if (finalC > 0) {
                        nextArr[i] = finalC;
                        anyWritten = true;
                        if (q < newMinQ) newMinQ = q;
                        if (q > newMaxQ) newMaxQ = q;
                        if (r < newMinR) newMinR = r;
                        if (r > newMaxR) newMaxR = r;
                    }
                }
            }
        }
    }

    // Rotate dirty bounds, swap dedicated double buffers in O(1)
    currentAiGrid.prevMinQ = currentAiGrid.minQ;
    currentAiGrid.prevMaxQ = currentAiGrid.maxQ;
    currentAiGrid.prevMinR = currentAiGrid.minR;
    currentAiGrid.prevMaxR = currentAiGrid.maxR;

    currentAiGrid.grid = nextArr;
    currentAiGrid.nextGrid = currArr;
    currentAiGrid.hasNonZero = anyWritten;

    if (anyWritten) {
        currentAiGrid.minQ = newMinQ;
        currentAiGrid.maxQ = newMaxQ;
        currentAiGrid.minR = newMinR;
        currentAiGrid.maxR = newMaxR;
    } else {
        currentAiGrid.minQ = 1; currentAiGrid.maxQ = 0;
        currentAiGrid.minR = 1; currentAiGrid.maxR = 0;
    }
    return currentAiGrid;
}

function rehydrateCells(plainCellMap) {
    const rehydratedMap = new Map();
    for (const [key, plainCell] of plainCellMap.entries()) {
        // Create a new Cell instance with the fundamental properties
        const cellInstance = new Cell(plainCell.q, plainCell.r, plainCell.type, plainCell.id);
        // Copy all other saved properties (like cooldowns, isDead, toxins, etc.) onto the new instance
        Object.assign(cellInstance, plainCell);
        rehydratedMap.set(key, cellInstance);
    }
    return rehydratedMap;
}
	
// Reusable flat scratch buffers for zero-allocation phase execution
const _candDirsScratch = new Int32Array(6);
const _candIdxsScratch = new Int32Array(6);
const _repEmptyDirsScratch = new Int32Array(6);
const _moveEmptyDirsScratch = new Int32Array(6);
const _moveEmptyIdxsScratch = new Int32Array(6);
const _moveBestDirsScratch = new Int32Array(6);
const _allNbCellsScratch = new Array(6);

function stepCountActiveCellsIntoHistorical(cellsMap, currentGridRadius) {
	let currentLiveAttackerCount = 0, currentLivePreyCount = 0, currentLiveDefenderCount = 0;
	let currentDeadLysingAttackerCount = 0, currentDeadLysingPreyCount = 0, currentDeadLysingDefenderCount = 0;
	const arr = cellsMap.insertionList;
	const len = arr.length;
	const allIn = cellsMap.allInBounds;
	for (let i = 0; i < len; i++) {
		const c = arr[i];
		if (c === null || c.isEffectivelyGone) continue;
		if (!allIn && !isWithinHexBounds(c.q, c.r, currentGridRadius)) continue;
		const t = c.typeInt;
		if (c.isDead || c.isLysing) {
			if (t === 0) currentDeadLysingAttackerCount++;
			else if (t === 1) currentDeadLysingPreyCount++;
			else if (t === 2) currentDeadLysingDefenderCount++;
		} else {
			if (t === 0) currentLiveAttackerCount++;
			else if (t === 1) currentLivePreyCount++;
			else if (t === 2) currentLiveDefenderCount++;
		}
	}
	simState.historicalData.push({
		time: simState.simulationStepCount,
		liveAttackers: currentLiveAttackerCount, livePrey: currentLivePreyCount, liveDefenders: currentLiveDefenderCount,
		deadLysingAttackers: currentDeadLysingAttackerCount, deadLysingPrey: currentDeadLysingPreyCount, deadLysingDefenders: currentDeadLysingDefenderCount,
		firings: simState.cumulativeFirings,
		killedAttackers: simState.cumulativeKills.attacker, killedPrey: simState.cumulativeKills.prey, killedDefenders: simState.cumulativeKills.defender,
		lysedAttackers: simState.cumulativeLyses.attacker, lysedPrey: simState.cumulativeLyses.prey, lysedDefenders: simState.cumulativeLyses.defender,
		cprgConverted: simState.totalCPRGConverted
	});
}

function stepCooldownsAndPreyToxin(newCellsWorkingCopy) {
	const arr = newCellsWorkingCopy.insertionList;
	const initLen = arr.length;
	const preyToxinNLGrid = simState.preyToxinNLGrid;
	const preyToxinLGrid = simState.preyToxinLGrid;
	const hasAnyPreyToxinOnGrid = preyToxinNLGrid.hasNonZero || preyToxinLGrid.hasNonZero;
	const hasNL = preyToxinNLGrid.hasNonZero;
	const hasL = preyToxinLGrid.hasNonZero;
	const attSens = simState.config.attacker.sensitivity;
	const defSens = simState.config.defender.sensitivity;
	const attNLRes = attSens.preyToxinNLResistanceChance || 0;
	const attLRes = attSens.preyToxinLResistanceChance || 0;
	const defNLRes = defSens.preyToxinNLResistanceChance || 0;
	const defLRes = defSens.preyToxinLResistanceChance || 0;

	let writeIdx = 0;
	let anyPreyToxinProducer = false;

	for (let i = 0; i < initLen; i++) {
		const cell = arr[i];
		if (cell === null) continue;
		if (cell.isEffectivelyGone) {
			newCellsWorkingCopy.deleteDeferredSort(cell.key, cell);
			continue;
		}
		cell._insertIdx = writeIdx;
		arr[writeIdx++] = cell;

		cell.decrementCooldowns();
		if (cell.isPreyToxinProducer) anyPreyToxinProducer = true;

		if (hasAnyPreyToxinOnGrid && cell.typeInt !== 1 && cell.typeInt !== 3 && !cell.isLysing) {
			const localPreyNL = hasNL ? (preyToxinNLGrid.getByCoords(cell.q, cell.r) || 0) : 0;
			const localPreyL = hasL ? (preyToxinLGrid.getByCoords(cell.q, cell.r) || 0) : 0;
			if (localPreyNL > 0 || localPreyL > 0) {
				let nlResistance = 0, lResistance = 0, sensitivityConfig = null;
				if (cell.typeInt === 0) {
					nlResistance = attNLRes; lResistance = attLRes; sensitivityConfig = attSens;
				} else if (cell.typeInt === 2) {
					nlResistance = defNLRes; lResistance = defLRes; sensitivityConfig = defSens;
				}
				if (sensitivityConfig) {
					if (localPreyNL > 0 && rng() >= nlResistance && !cell.isDead) {
						const absorptionRate = sensitivityConfig.preyToxinNLAbsorptionRate !== undefined ? sensitivityConfig.preyToxinNLAbsorptionRate : 0.1;
						const absorbedNL = Math.floor(localPreyNL * absorptionRate);
						if (absorbedNL >= 1) {
							cell.accumulatedPreyToxinNL += absorbedNL;
							const newNLVal = localPreyNL - absorbedNL;
							preyToxinNLGrid.setByCoords(cell.q, cell.r, newNLVal < 0.01 ? 0 : Math.round(newNLVal * 1e5) / 1e5);
							if (cell.accumulatedPreyToxinNL >= (sensitivityConfig.preyToxinNLThreshold || 1)) {
								if (!cell.isDead) {
									cell.isDead = true;
									simState.killedThisStep[cell.type]++;
								}
							}
						}
					}
					if (localPreyL > 0 && rng() >= lResistance) {
						if (!cell.isLysing && !cell.isEffectivelyGone) {
							const absorptionRate = sensitivityConfig.preyToxinLAbsorptionRate !== undefined ? sensitivityConfig.preyToxinLAbsorptionRate : 0.1;
							const absorbedL = Math.floor(localPreyL * absorptionRate);
							if (absorbedL >= 1) {
								cell.accumulatedPreyToxinL += absorbedL;
								const newLVal = localPreyL - absorbedL;
								preyToxinLGrid.setByCoords(cell.q, cell.r, newLVal < 0.01 ? 0 : Math.round(newLVal * 1e5) / 1e5);
								if (cell.accumulatedPreyToxinL >= (sensitivityConfig.preyToxinLThreshold || 1)) {
									const oldIsDead = cell.isDead;
									cell.isDead = true;
									if (!oldIsDead) {
										simState.killedThisStep[cell.type]++;
									}
									cell.isLysing = true;
									const effectiveL = Math.max(1, cell.accumulatedPreyToxinL);
									cell.lysisTimer = Math.ceil(sensitivityConfig.baseLysisDelay / effectiveL);
									if (cell.lysisTimer <= 0) {
										cell.isEffectivelyGone = true;
										simState.lysedThisStep[cell.type]++;
									}
								}
							}
						}
					}
				}
			}
		}
	}
	arr.length = writeIdx;
	return anyPreyToxinProducer;
}

function stepAttackerFiring(cellsToProcess, attStart, attEnd, newCellsWorkingCopy, currentGridRadius, needActiveFirings) {
	const gridCells = newCellsWorkingCopy.grid;
	const gridWidth = newCellsWorkingCopy.width;
	const gridRad = newCellsWorkingCopy.radius;
	const nCache = neighborCacheIdx;
	const allIn = newCellsWorkingCopy.allInBounds;

	const attQsConfig = simState.config.attacker.qs;
	const attQsK = attQsConfig.midpoint;
	const attQsN = attQsConfig.cooperativity;
	const attQsKPowN = (attQsK > 0) ? Math.pow(attQsK, attQsN) : 0;
	const attAiGrid = simState.attackerAiGrid;
	const attAiHasNonZero = attAiGrid.hasNonZero;
	const attT6ssConfig = simState.config.attacker.t6ss;
	const kinExclusionProb = attT6ssConfig.kinExclusion;
	const kinExclusionPenalty = attT6ssConfig.kinExclusionPenalty;
	const contactSensingBias = attT6ssConfig.contactSensingBias;
	const attPrecision = attT6ssConfig.precision;
	const activeFirings = simState.activeFiringsThisStep;

	let memoAi = -1;
	let memoP = 0.0;

	for (let ci = attStart; ci < attEnd; ci++) {
		const attacker = cellsToProcess[ci];
		if (attacker.isDead || attacker.isLysing || (!allIn && !isWithinHexBounds(attacker.q, attacker.r, currentGridRadius))) continue;

		let p_active_calculated;
		if (attQsK < 0) {
			p_active_calculated = 1.0;
		} else {
			const aiConcentration = attAiHasNonZero ? (attAiGrid.getByCoords(attacker.q, attacker.r) || 0) : 0;
			if (attQsK === 0) {
				p_active_calculated = (aiConcentration > 0) ? 1.0 : 0.0;
			} else if (aiConcentration === memoAi) {
				p_active_calculated = memoP;
			} else {
				const AI_pow_n = (aiConcentration === 0 && attQsN > 0) ? 0 : Math.pow(aiConcentration, attQsN);
				if ((attQsKPowN + AI_pow_n) === 0) {
					p_active_calculated = 0.0;
				} else {
					p_active_calculated = AI_pow_n / (attQsKPowN + AI_pow_n);
				}
				if (Number.isNaN(p_active_calculated)) {
					console.warn(`QS p_active became NaN. AI: ${aiConcentration}, K: ${attQsK}, n: ${attQsN}. Defaulting to 0 (inactive).`);
					p_active_calculated = 0.0;
				}
				memoAi = aiConcentration;
				memoP = p_active_calculated;
			}
		}

		if (rng() < p_active_calculated) {
			if (attacker.t6ssFireCooldownTimer === 0) {
				let finalDirIndex = -1;
				let finalTargetCell = null;
				let hasFinalTarget = false;
				let shotCancelledByPenalty = false;

				const performKinExclusion = rng() < kinExclusionProb;
				const useContactStrategy = rng() < contactSensingBias;
				const filterSmartKin = performKinExclusion && (kinExclusionPenalty === -1);

				if (nCache) {
					const attIdx = (attacker.q + gridRad) * gridWidth + (attacker.r + gridRad);
					const base = attIdx * 6;
					if (!useContactStrategy && !filterSmartKin) {
						finalDirIndex = Math.floor(rng() * 6);
						const nIdx = nCache[base + finalDirIndex];
						finalTargetCell = nIdx !== -1 ? gridCells[nIdx] : undefined;
						hasFinalTarget = true;
					} else if (useContactStrategy) {
						let candCount = 0;
						for (let d = 0; d < 6; d++) {
							const nIdx = nCache[base + d];
							if (nIdx !== -1) {
								const nCell = gridCells[nIdx];
								if (nCell && !nCell.isEffectivelyGone && (!filterSmartKin || nCell.typeInt !== 0)) {
									_candDirsScratch[candCount] = d;
									_candIdxsScratch[candCount] = nIdx;
									candCount++;
								}
							}
						}
						if (candCount > 0) {
							const pick = Math.floor(rng() * candCount);
							finalDirIndex = _candDirsScratch[pick];
							finalTargetCell = gridCells[_candIdxsScratch[pick]];
							hasFinalTarget = true;
						}
					} else {
						// !useContactStrategy && filterSmartKin
						let candCount = 0;
						for (let d = 0; d < 6; d++) {
							const nIdx = nCache[base + d];
							const nCell = nIdx !== -1 ? gridCells[nIdx] : undefined;
							if (!nCell || nCell.typeInt !== 0) {
								_candDirsScratch[candCount] = d;
								_candIdxsScratch[candCount] = nIdx;
								candCount++;
							}
						}
						if (candCount > 0) {
							const pick = Math.floor(rng() * candCount);
							finalDirIndex = _candDirsScratch[pick];
							const nIdx = _candIdxsScratch[pick];
							finalTargetCell = nIdx !== -1 ? gridCells[nIdx] : undefined;
							hasFinalTarget = true;
						}
					}
				} else {
					let candCount = 0;
					for (let d = 0; d < 6; d++) {
						const dir = AXIAL_DIRECTIONS[d];
						const nCell = newCellsWorkingCopy.getByCoords(attacker.q + dir.q, attacker.r + dir.r);
						if (useContactStrategy) {
							if (nCell && !nCell.isEffectivelyGone && (!filterSmartKin || nCell.typeInt !== 0)) {
								_candDirsScratch[candCount] = d;
								_allNbCellsScratch[candCount] = nCell;
								candCount++;
							}
						} else if (!filterSmartKin || !nCell || nCell.typeInt !== 0) {
							_candDirsScratch[candCount] = d;
							_allNbCellsScratch[candCount] = nCell;
							candCount++;
						}
					}
					if (candCount > 0) {
						const pick = Math.floor(rng() * candCount);
						finalDirIndex = _candDirsScratch[pick];
						finalTargetCell = _allNbCellsScratch[pick];
						hasFinalTarget = true;
					}
				}

				if (hasFinalTarget && performKinExclusion && kinExclusionPenalty >= 0) {
					if (finalTargetCell && finalTargetCell.typeInt === 0) {
						shotCancelledByPenalty = true;
						if (kinExclusionPenalty > 0) {
							attacker.resetT6SSFireCooldown();
							attacker.t6ssFireCooldownTimer += kinExclusionPenalty;
						}
					}
				}

				if (hasFinalTarget && !shotCancelledByPenalty) {
					attacker.resetT6SSFireCooldown();
					simState.firingsThisStep++;
					const isPreciseHit = rng() < attPrecision;

					if (needActiveFirings) {
						activeFirings.set(attacker.id, {
							directionIndex: finalDirIndex,
							isPrecise: isPreciseHit
						});
					}

					if (isPreciseHit && finalTargetCell && !finalTargetCell.isEffectivelyGone) {
						const tTypeInt = finalTargetCell.typeInt;
						if (tTypeInt === 1 || tTypeInt === 2 || tTypeInt === 3) {
							finalTargetCell.receiveHit(attacker);
						}
					}
				} else if (shotCancelledByPenalty) {
					if (kinExclusionPenalty === 0) {
						attacker.resetT6SSFireCooldown();
					}
				} else {
					attacker.resetT6SSFireCooldown();
				}
			}
		}
	}
}

function stepDefenderPhase(cellsToProcess, defStart, defEnd, newCellsWorkingCopy, currentGridRadius, needActiveFirings) {
	if (defStart >= defEnd) return;
	const defSenseChance = simState.config.defender.retaliation.senseChance;
	const defMaxRetaliations = simState.config.defender.retaliation.maxRetaliations;
	const allIn = newCellsWorkingCopy.allInBounds;
	const activeFirings = simState.activeFiringsThisStep;

	// Defender Sensing & Retaliation Setup
	for (let ci = defStart; ci < defEnd; ci++) {
		const defender = cellsToProcess[ci];
		if (defender.isDead || defender.isLysing) continue;
		if (defender.sensedAttackFromKey && !defender.isRetaliating) {
			if (rng() < defSenseChance) {
				defender.isRetaliating = true; defender.retaliationTargetKey = defender.sensedAttackFromKey;
				defender.currentMaxRetaliationsForBurst = getRandomIntInRange(1, defMaxRetaliations);
				defender.retaliationsRemainingThisBurst = defender.currentMaxRetaliationsForBurst;
			}
			defender.sensedAttackFromKey = null;
		}
	}

	// Defender Firing (Retaliation and Random)
	for (let ci = defStart; ci < defEnd; ci++) {
		const defender = cellsToProcess[ci];
		if (defender.isDead || defender.isLysing || (!allIn && !isWithinHexBounds(defender.q, defender.r, currentGridRadius))) continue;
		if (defender.isRetaliating && defender.retaliationsRemainingThisBurst > 0) {
			const targetCoords = defender.attemptRetaliationFire();
			if (targetCoords) {
				simState.firingsThisStep++;
				if (needActiveFirings) {
					const deltaQ_retaliation = targetCoords.q - defender.q;
					const deltaR_retaliation = targetCoords.r - defender.r;
					const retaliationDirectionIndex = getDirectionIndex(deltaQ_retaliation, deltaR_retaliation);
					if (retaliationDirectionIndex !== -1) {
						activeFirings.set(defender.id, {
							directionIndex: retaliationDirectionIndex,
							isPrecise: true
						});
					}
				}
				if (isWithinHexBounds(targetCoords.q, targetCoords.r, currentGridRadius)) {
					const targetCell = newCellsWorkingCopy.getByCoords(targetCoords.q, targetCoords.r);
					if (targetCell && !targetCell.isEffectivelyGone) {
						const tInt = targetCell.typeInt;
						if (tInt === 0 || tInt === 1 || tInt === 3) {
							targetCell.receiveHit(defender);
						} else if (tInt === 2 && targetCell.id !== defender.id) {
							targetCell.receiveHit(defender);
						}
					}
				}
			}
		}
		if (!defender.isRetaliating || defender.retaliationsRemainingThisBurst === 0) {
			const randomFireTarget = defender.attemptDefenderRandomFire();
			if (randomFireTarget) {
				simState.firingsThisStep++;
				if (needActiveFirings) {
					activeFirings.set(defender.id, {
						directionIndex: randomFireTarget.directionIndex,
						isPrecise: true
					});
				}
				if (isWithinHexBounds(randomFireTarget.q, randomFireTarget.r, currentGridRadius)) {
					const targetCell = newCellsWorkingCopy.getByCoords(randomFireTarget.q, randomFireTarget.r);
					if (targetCell && !targetCell.isEffectivelyGone) {
						const tInt = targetCell.typeInt;
						if (tInt === 1 || tInt === 0 || tInt === 3) {
							targetCell.receiveHit(defender);
						} else if (tInt === 2 && targetCell.id !== defender.id) {
							targetCell.receiveHit(defender);
						}
					}
				}
			}
		}
	}
}

function stepReplication(cellsToProcess, newCellsWorkingCopy, currentGridRadius) {
	const numProcess = cellsToProcess.length;
	const gridCells = newCellsWorkingCopy.grid;
	const gridWidth = newCellsWorkingCopy.width;
	const gridRad = newCellsWorkingCopy.radius;
	const nCache = neighborCacheIdx;
	const allIn = newCellsWorkingCopy.allInBounds;
	const pendingReplications = [];

	for (let ci = 0; ci < numProcess; ci++) {
		const cell = cellsToProcess[ci];
		if (cell.typeInt === 3 || cell.isEffectivelyGone || (!allIn && !isWithinHexBounds(cell.q, cell.r, currentGridRadius))) continue;

		if (cell.canReplicate()) {
			let emptyCount = 0;
			if (nCache) {
				const cellIdx = (cell.q + gridRad) * gridWidth + (cell.r + gridRad);
				const base = cellIdx * 6;
				for (let d = 0; d < 6; d++) {
					const nIdx = nCache[base + d];
					if (nIdx !== -1) {
						const neighborCell = gridCells[nIdx];
						if (!neighborCell || neighborCell.isEffectivelyGone) {
							_repEmptyDirsScratch[emptyCount++] = d;
						}
					}
				}
			} else {
				for (let d = 0; d < 6; d++) {
					const dir = AXIAL_DIRECTIONS[d];
					const nq = cell.q + dir.q;
					const nr = cell.r + dir.r;
					if (isWithinHexBounds(nq, nr, currentGridRadius)) {
						const neighborCell = newCellsWorkingCopy.getByCoords(nq, nr);
						if (!neighborCell || neighborCell.isEffectivelyGone) {
							_repEmptyDirsScratch[emptyCount++] = d;
						}
					}
				}
			}

			if (emptyCount > 0) {
				const dir = AXIAL_DIRECTIONS[_repEmptyDirsScratch[Math.floor(rng() * emptyCount)]];
				pendingReplications.push({
					parentCell: cell,
					parentType: cell.type,
					spotQ: cell.q + dir.q,
					spotR: cell.r + dir.r
				});
			} else {
				cell.resetReplicationCooldown();
			}
		}
	}

	if (pendingReplications.length > 0) {
		seededShuffle(pendingReplications, rng);

		const isAttackerTriggeredToxin = simState.config.prey.toxinAttackerTriggered;
		const isPreyReleaseOnLysis = simState.config.prey.releaseOnLysis;
		const minPreyToxinThresh = simState.config.prey.lysisThresholdMin || 200;
		const maxPreyToxinThresh = simState.config.prey.lysisThresholdMax || 1000;
		const inheritPreyCapsule = simState.config.prey.capsule.isEnabled && simState.config.prey.capsule.inheritOnDivision;

		for (let ri = 0; ri < pendingReplications.length; ri++) {
			const rep = pendingReplications[ri];
			const parentCell = rep.parentCell;
			if (isWithinHexBounds(rep.spotQ, rep.spotR, currentGridRadius) && !newCellsWorkingCopy.getByCoords(rep.spotQ, rep.spotR)) {
				const dIdNum = simState.nextCellId++;
				const daughter = new Cell(rep.spotQ, rep.spotR, rep.parentType, `${rep.parentType}-${dIdNum}`, false, dIdNum);
				if (parentCell) {
					parentCell.resetReplicationCooldown();
					if (parentCell.typeInt === 1) {
						daughter.isPreyToxinProducer = isAttackerTriggeredToxin ? false : parentCell.isPreyToxinProducer;
						if (daughter.isPreyToxinProducer && isPreyReleaseOnLysis && daughter.preyToxinLysisThreshold === null) {
							daughter.preyToxinLysisThreshold = getRandomIntInRange(minPreyToxinThresh, maxPreyToxinThresh);
						}
						const halfNL = Math.floor((parentCell.internalPreyToxinNL || 0) / 2);
						const halfL = Math.floor((parentCell.internalPreyToxinL || 0) / 2);
						parentCell.internalPreyToxinNL = halfNL;
						parentCell.internalPreyToxinL = halfL;
						daughter.internalPreyToxinNL = halfNL;
						daughter.internalPreyToxinL = halfL;
						if (inheritPreyCapsule && parentCell.capsuleLayers > 0) {
							const inheritedLayers = Math.floor(parentCell.capsuleLayers / 2);
							daughter.capsuleLayers = inheritedLayers;
							parentCell.capsuleLayers -= inheritedLayers;
						}
					}
				}
				newCellsWorkingCopy.set(daughter.key, daughter);
			} else {
				if (parentCell && parentCell.replicationCooldown === 0) parentCell.resetReplicationCooldown();
			}
		}
	}
}

function stepMovement(cellsToProcess, newCellsWorkingCopy, currentGridRadius) {
	const numProcess = cellsToProcess.length;
	const gridCells = newCellsWorkingCopy.grid;
	const gridWidth = newCellsWorkingCopy.width;
	const gridRad = newCellsWorkingCopy.radius;
	const nCache = neighborCacheIdx;
	const kCache = coordKeyCache;
	const allIn = newCellsWorkingCopy.allInBounds;
	const preyAiGridRef = simState.preyAiGrid;
	const preyAiArr = preyAiGridRef.grid;
	const hasPreyAiNonZero = preyAiGridRef.hasNonZero;
	const attMoveCfg = simState.config.attacker.movement;
	const preyMoveCfg = simState.config.prey.movement;
	const defMoveCfg = simState.config.defender.movement;
	const pendingMovements = [];

	for (let ci = 0; ci < numProcess; ci++) {
		const cell = cellsToProcess[ci];
		if (cell.typeInt === 3 || cell.isEffectivelyGone || (!allIn && !isWithinHexBounds(cell.q, cell.r, currentGridRadius))) continue;

		if (cell.canMove()) {
			const moveConfig = (cell.typeInt === 0) ? attMoveCfg : (cell.typeInt === 1) ? preyMoveCfg : defMoveCfg;

			if (rng() < moveConfig.probability) {
				let targetQ = 0, targetR = 0, hasTargetSpot = false;
				const isDirectional = rng() < moveConfig.directionality;

				if (isDirectional) {
					let emptyCount = 0;
					if (nCache) {
						const cellIdx = (cell.q + gridRad) * gridWidth + (cell.r + gridRad);
						const base = cellIdx * 6;
						for (let d = 0; d < 6; d++) {
							const nIdx = nCache[base + d];
							if (nIdx !== -1) {
								const nCell = gridCells[nIdx];
								if (!nCell || nCell.isEffectivelyGone) {
									_moveEmptyDirsScratch[emptyCount] = d;
									_moveEmptyIdxsScratch[emptyCount] = nIdx;
									emptyCount++;
								}
							}
						}
					} else {
						for (let d = 0; d < 6; d++) {
							const dir = AXIAL_DIRECTIONS[d];
							const nq = cell.q + dir.q;
							const nr = cell.r + dir.r;
							if (isWithinHexBounds(nq, nr, currentGridRadius)) {
								const nCell = newCellsWorkingCopy.getByCoords(nq, nr);
								if (!nCell || nCell.isEffectivelyGone) {
									_moveEmptyDirsScratch[emptyCount] = d;
									_moveEmptyIdxsScratch[emptyCount] = (nq + gridRad) * gridWidth + (nr + gridRad);
									emptyCount++;
								}
							}
						}
					}

					if (emptyCount > 0) {
						if (cell.typeInt === 0 && moveConfig.preyAiAttraction > 0 && rng() < moveConfig.preyAiAttraction) {
							let bestCount = 0;
							let maxPreyAIAboveThreshold = -1;
							const attractionThreshold = moveConfig.preyAiAttractionThreshold;

							if (hasPreyAiNonZero) {
								for (let ei = 0; ei < emptyCount; ei++) {
									const d = _moveEmptyDirsScratch[ei];
									const preyAI = preyAiArr[_moveEmptyIdxsScratch[ei]] || 0;
									if (preyAI >= attractionThreshold) {
										if (preyAI > maxPreyAIAboveThreshold) {
											maxPreyAIAboveThreshold = preyAI;
											_moveBestDirsScratch[0] = d;
											bestCount = 1;
										} else if (preyAI === maxPreyAIAboveThreshold) {
											_moveBestDirsScratch[bestCount++] = d;
										}
									}
								}
							} else if (0 >= attractionThreshold) {
								for (let ei = 0; ei < emptyCount; ei++) {
									const d = _moveEmptyDirsScratch[ei];
									if (0 > maxPreyAIAboveThreshold) {
										maxPreyAIAboveThreshold = 0;
										_moveBestDirsScratch[0] = d;
										bestCount = 1;
									} else if (0 === maxPreyAIAboveThreshold) {
										_moveBestDirsScratch[bestCount++] = d;
									}
								}
							}

							const chosenDir = bestCount > 0 ?
								AXIAL_DIRECTIONS[_moveBestDirsScratch[Math.floor(rng() * bestCount)]] :
								AXIAL_DIRECTIONS[_moveEmptyDirsScratch[Math.floor(rng() * emptyCount)]];
							targetQ = cell.q + chosenDir.q;
							targetR = cell.r + chosenDir.r;
							hasTargetSpot = true;
						} else {
							const chosenDir = AXIAL_DIRECTIONS[_moveEmptyDirsScratch[Math.floor(rng() * emptyCount)]];
							targetQ = cell.q + chosenDir.q;
							targetR = cell.r + chosenDir.r;
							hasTargetSpot = true;
						}
					}
				} else {
					// Non-directional move: pick 1 random direction directly
					const randDirIdx = Math.floor(rng() * 6);
					const chosenDir = AXIAL_DIRECTIONS[randDirIdx];
					const nq = cell.q + chosenDir.q;
					const nr = cell.r + chosenDir.r;
					let randNbCell;
					if (nCache) {
						const nIdx = nCache[((cell.q + gridRad) * gridWidth + (cell.r + gridRad)) * 6 + randDirIdx];
						randNbCell = nIdx !== -1 ? gridCells[nIdx] : undefined;
					} else {
						randNbCell = newCellsWorkingCopy.getByCoords(nq, nr);
					}
					if (!randNbCell || randNbCell.isEffectivelyGone) {
						targetQ = nq;
						targetR = nr;
						hasTargetSpot = true;
					}
				}

				if (hasTargetSpot && isWithinHexBounds(targetQ, targetR, currentGridRadius)) {
					pendingMovements.push({
						toQ: targetQ,
						toR: targetR,
						cell: cell
					});
				}
				cell.resetMovementCooldown();
			} else {
				cell.resetMovementCooldown();
			}
		}
	}

	if (pendingMovements.length > 0) {
		seededShuffle(pendingMovements, rng);
		for (let mi = 0; mi < pendingMovements.length; mi++) {
			const move = pendingMovements[mi];
			const toIdx = newCellsWorkingCopy.getIndex(move.toQ, move.toR);
			if (toIdx >= 0 && gridCells[toIdx] === undefined) {
				const toKey = (kCache && toIdx < kCache.length && kCache[toIdx]) ? kCache[toIdx] : `${move.toQ},${move.toR}`;
				newCellsWorkingCopy.move(null, move.toQ, move.toR, toKey, move.cell);
			}
		}
	}
}

function stepCapsuleAndProduction(newCellsWorkingCopy, anyPreyToxinProducer) {
	const arr = newCellsWorkingCopy.insertionList;
	const arrLen = arr.length;

	if (simState.config.prey.capsule.isEnabled) {
		const capsuleConfig = simState.config.prey.capsule;
		const capK = capsuleConfig.midpoint;
		const capN = capsuleConfig.cooperativity;
		const capKPowN = (capK > 0) ? Math.pow(capK, capN) : 0;
		const capPreyAiGrid = simState.preyAiGrid;
		const capPreyAiHasNonZero = capPreyAiGrid.hasNonZero;
		const capMin = capsuleConfig.cooldownMin;
		const capMax = capsuleConfig.cooldownMax;
		let memoCapAi = -1, memoCapP = 0.0;

		for (let i = 0; i < arrLen; i++) {
			const cell = arr[i];
			if (cell === null || cell.typeInt !== 1 || cell.isDead || cell.isLysing || cell.capsuleLayers >= 5 || cell.isFormingCapsule) continue;

			let p_synthesis = 0.0;
			if (capK < 0) {
				p_synthesis = 1.0;
			} else {
				const preyAiConcentration = capPreyAiHasNonZero ? (capPreyAiGrid.getByCoords(cell.q, cell.r) || 0) : 0;
				if (capK === 0) {
					p_synthesis = (preyAiConcentration > 0) ? 1.0 : 0.0;
				} else if (preyAiConcentration === memoCapAi) {
					p_synthesis = memoCapP;
				} else {
					const AI_pow_n = (preyAiConcentration === 0 && capN > 0) ? 0 : Math.pow(preyAiConcentration, capN);
					if ((capKPowN + AI_pow_n) > 0) {
						p_synthesis = AI_pow_n / (capKPowN + AI_pow_n);
					}
					if (Number.isNaN(p_synthesis)) p_synthesis = 0.0;
					memoCapAi = preyAiConcentration;
					memoCapP = p_synthesis;
				}
			}

			if (rng() < p_synthesis) {
				cell.isFormingCapsule = true;
				cell.capsuleCooldown = getRandomIntInRange(capMin, capMax);
			}
		}
	}

	simState.cells = newCellsWorkingCopy;

	// 1. AI & Toxin Production (for Attacker and Prey)
	const prodAttRate = simState.config.attacker.qs.productionRate;
	const prodPreyRate = simState.config.prey.qs.productionRate;
	const preyStartProb = simState.config.prey.startProbability || 0.0;
	const preyToxinNLProd = simState.config.prey.toxinNL.productionRate || 0;
	const preyToxinLProd = simState.config.prey.toxinL.productionRate || 0;

	if (prodAttRate > 0 || prodPreyRate > 0 || preyStartProb > 0 || anyPreyToxinProducer) {
		const triggerMode = simState.config.prey.triggerMode;
		const releaseOnLysis = simState.config.prey.releaseOnLysis;
		const toxinQsConfig = simState.config.prey.toxinQS;
		const toxK = toxinQsConfig.midpoint;
		const toxN = toxinQsConfig.cooperativity;
		const toxKPowN = (toxK > 0) ? Math.pow(toxK, toxN) : 0;
		const toxPreyAiGrid = simState.preyAiGrid;
		const toxPreyAiHasNonZero = toxPreyAiGrid.hasNonZero;
		const attAiProdGrid = simState.attackerAiGrid;
		const preyToxinNLGrid = simState.preyToxinNLGrid;
		const preyToxinLGrid = simState.preyToxinLGrid;
		const initThreshold = simState.config.prey.toxinInitiationThreshold !== undefined ? simState.config.prey.toxinInitiationThreshold : 2;
		const minThresh = simState.config.prey.lysisThresholdMin || 200;
		const maxThresh = simState.config.prey.lysisThresholdMax || 1000;
		let memoToxAi = -1, memoToxP = 0.0;

		for (let i = 0; i < arrLen; i++) {
			const cell = arr[i];
			if (cell === null || cell.isDead || cell.isLysing) continue;

			// Attacker AI Production
			if (cell.typeInt === 0) {
				if (prodAttRate > 0) {
					const idx = attAiProdGrid.getIndex(cell.q, cell.r);
					if (idx >= 0) {
						const nv = (attAiProdGrid.grid[idx] || 0) + prodAttRate;
						attAiProdGrid.grid[idx] = nv;
						if (nv > 0) attAiProdGrid._expandBounds(cell.q, cell.r);
					}
				}
			} else if (cell.typeInt === 1) {
				if (prodPreyRate > 0) {
					const idx = toxPreyAiGrid.getIndex(cell.q, cell.r);
					if (idx >= 0) {
						const nv = (toxPreyAiGrid.grid[idx] || 0) + prodPreyRate;
						toxPreyAiGrid.grid[idx] = nv;
						if (nv > 0) toxPreyAiGrid._expandBounds(cell.q, cell.r);
					}
				}
				if ((preyToxinNLProd > 0 || preyToxinLProd > 0) && (preyStartProb > 0 || cell.isPreyToxinProducer)) {
					if (releaseOnLysis) {
						if (!cell.isPreyToxinProducer) {
							let startProduction = false;
							if (triggerMode === 'qs') {
								let p_synthesis = 0.0;
								if (toxK < 0) {
									p_synthesis = 1.0;
								} else {
									const preyAiConcentration = toxPreyAiHasNonZero ? (toxPreyAiGrid.getByCoords(cell.q, cell.r) || 0) : 0;
									if (toxK === 0) {
										p_synthesis = (preyAiConcentration > 0) ? 1.0 : 0.0;
									} else if (preyAiConcentration === memoToxAi) {
										p_synthesis = memoToxP;
									} else {
										const AI_pow_n = (preyAiConcentration === 0 && toxN > 0) ? 0 : Math.pow(preyAiConcentration, toxN);
										if ((toxKPowN + AI_pow_n) > 0) p_synthesis = AI_pow_n / (toxKPowN + AI_pow_n);
										if (Number.isNaN(p_synthesis)) p_synthesis = 0.0;
										memoToxAi = preyAiConcentration;
										memoToxP = p_synthesis;
									}
								}
								const probability = p_synthesis * preyStartProb;
								if (probability > 0 && rng() < probability) startProduction = true;
							} else if (triggerMode === 'attacker') {
								if ((cell.accumulatedNonLyticToxins || 0) >= initThreshold && preyStartProb > 0 && rng() < preyStartProb) {
									startProduction = true;
								}
							} else if (preyStartProb > 0 && rng() < preyStartProb) {
								startProduction = true;
							}

							if (startProduction) {
								cell.isPreyToxinProducer = true;
								if (cell.preyToxinLysisThreshold === null) {
									cell.preyToxinLysisThreshold = getRandomIntInRange(minThresh, maxThresh);
								}
							}
						}

						if (cell.isPreyToxinProducer) {
							cell.internalPreyToxinNL += preyToxinNLProd;
							cell.internalPreyToxinL += preyToxinLProd;
							const totalInternal = cell.internalPreyToxinNL + cell.internalPreyToxinL;
							const thresh = cell.preyToxinLysisThreshold || 1000;
							if (totalInternal >= thresh) {
								cell.isDead = true;
								cell.isLysing = true;
								cell.lysisTimer = 10;
								simState.killedThisStep.prey++;
							}
						}
					} else {
						if (!cell.isPreyToxinProducer) {
							let startProduction = false;
							if (triggerMode === 'qs') {
								let p_synthesis = 0.0;
								if (toxK < 0) {
									p_synthesis = 1.0;
								} else {
									const preyAiConcentration = toxPreyAiHasNonZero ? (toxPreyAiGrid.getByCoords(cell.q, cell.r) || 0) : 0;
									if (toxK === 0) {
										p_synthesis = (preyAiConcentration > 0) ? 1.0 : 0.0;
									} else if (preyAiConcentration === memoToxAi) {
										p_synthesis = memoToxP;
									} else {
										const AI_pow_n = (preyAiConcentration === 0 && toxN > 0) ? 0 : Math.pow(preyAiConcentration, toxN);
										if ((toxKPowN + AI_pow_n) > 0) p_synthesis = AI_pow_n / (toxKPowN + AI_pow_n);
										if (Number.isNaN(p_synthesis)) p_synthesis = 0.0;
										memoToxAi = preyAiConcentration;
										memoToxP = p_synthesis;
									}
								}
								const probability = p_synthesis * preyStartProb;
								if (probability > 0 && rng() < probability) startProduction = true;
							} else if (triggerMode === 'attacker') {
								if ((cell.accumulatedNonLyticToxins || 0) >= initThreshold && preyStartProb > 0 && rng() < preyStartProb) {
									startProduction = true;
								}
							} else if (preyStartProb > 0 && rng() < preyStartProb) {
								startProduction = true;
							}

							if (startProduction) {
								cell.isPreyToxinProducer = true;
								cell.continuousToxinProduced = 0;
								cell.preyToxinLysisThreshold = getRandomIntInRange(minThresh, maxThresh);
							}
						}

						if (cell.isPreyToxinProducer) {
							if (preyToxinNLProd !== 0) {
								const idxNL = preyToxinNLGrid.getIndex(cell.q, cell.r);
								if (idxNL >= 0) {
									const nv = (preyToxinNLGrid.grid[idxNL] || 0) + preyToxinNLProd;
									preyToxinNLGrid.grid[idxNL] = nv;
									if (nv > 0) preyToxinNLGrid._expandBounds(cell.q, cell.r);
								}
							}
							if (preyToxinLProd !== 0) {
								const idxL = preyToxinLGrid.getIndex(cell.q, cell.r);
								if (idxL >= 0) {
									const nv = (preyToxinLGrid.grid[idxL] || 0) + preyToxinLProd;
									preyToxinLGrid.grid[idxL] = nv;
									if (nv > 0) preyToxinLGrid._expandBounds(cell.q, cell.r);
								}
							}

							cell.continuousToxinProduced = (cell.continuousToxinProduced || 0) + (preyToxinNLProd + preyToxinLProd);
							const thresh = cell.preyToxinLysisThreshold || 1000;
							if (cell.continuousToxinProduced >= thresh) {
								cell.isPreyToxinProducer = false;
								cell.preyToxinLysisThreshold = null;
								cell.continuousToxinProduced = 0;
							}
						}
					}
				}
			}
		}
	}
}

function runSimulationStepCore() {
	try {
		const isHeadlessCli = (typeof globalThis !== 'undefined' && globalThis.__HEADLESS_CLI__ === true);
		const now = isHeadlessCli ? 1 : performance.now();
		const shouldUpdateUI = !isHeadlessCli && (!simState.lastUiUpdateTime || now - simState.lastUiUpdateTime >= 100);

		if (!isHeadlessCli) {
			checkForRngSpike();
		}
		simState.lastRngCounts.push(simState.rngDrawCount);
		if (simState.lastRngCounts.length > 2) {
			simState.lastRngCounts.shift();
		}

		if (simState.saveArenaStatesEnabled && simState.config.history.interval > 0 &&
			(simState.simulationStepCount % simState.config.history.interval === 0 || simState.simulationStepCount === simState.config.duration)) {
			recordArenaStateForExport();
		}

		if (simState.cells.compact) {
			simState.cells.compact();
		}

		const isRecordStep = (simState.simulationStepCount % (simState.config.historyRecordRate || 1) === 0);
		const effectiveTsvRate = simState.config.dataTableRecordRate || simState.config.historyRecordRate || 1;
		const isDataTableStep = (simState.simulationStepCount % effectiveTsvRate === 0);
		const stepAlreadyRecorded = simState.historicalData.length > 0 &&
			simState.historicalData[simState.historicalData.length - 1].time === simState.simulationStepCount;

		if (simState.config.historyEnabled) {
			if (!stepAlreadyRecorded && isRecordStep) {
				captureFullState();
			}
			if (shouldUpdateUI) {
				updateTimeTravelSlider();
			}
		}
		if (!simState.isInitialized || (!simState.isRunning && !simState.isStepping)) {
			if (simState.isStepping) { simState.isStepping = false; updateButtonStatesAndUI(); }
			return 0;
		}

		if (simState.config.simulationControl.totalSimulationMinutes > 0 &&
			simState.simulationStepCount >= simState.config.simulationControl.totalSimulationMinutes) {
			simState.isRunning = false;
			simState.isStepping = false;
			clearTimeout(simState.timeoutId);
			if (!simState.finalStateRecorded) {
				if (simState.config.historyEnabled) {
					captureFullState();
					updateTimeTravelSlider();
				}
				stepCountActiveCellsIntoHistorical(simState.cells, simState.config.hexGridActualRadius);
				if (simState.saveImagesEnabled) { captureArenaImage(); }
				if (simState.saveArenaStatesEnabled) {
					const tsvString = captureCurrentArenaStateTSV(simState.cells);
					simState.capturedArenaStatesTSV.push({ step: simState.simulationStepCount, tsvData: tsvString, isOffloaded: false });
					simState.capturedArenaStatesTSVTotalSize += tsvString.length;
				}
				if (!isHeadlessCli) {
					drawGrid();
					updateStats();
				}
				simState.finalStateRecorded = true;
			}
			if (!isHeadlessCli) {
				showEndOfSimulationReport("Time Limit Reached");
				updateButtonStatesAndUI();
			}
			return 0;
		}
		if (simState.simulationStepCount < simState.config.simulationControl.totalSimulationMinutes) {
			simState.finalStateRecorded = false;
		}

		const currentGridRadius = simState.config.hexGridActualRadius;

		if (!stepAlreadyRecorded && isDataTableStep) {
			stepCountActiveCellsIntoHistorical(simState.cells, currentGridRadius);
		}
		if (!stepAlreadyRecorded && isRecordStep) {
			if (simState.saveImagesEnabled) {
				captureArenaImage();
			}
			if (simState.saveArenaStatesEnabled) {
				const tsvString = captureCurrentArenaStateTSV(simState.cells);
				simState.capturedArenaStatesTSV.push({ step: simState.simulationStepCount, tsvData: tsvString, isOffloaded: false });
				simState.capturedArenaStatesTSVTotalSize += tsvString.length;
			}
		}

		const renderRate = simState.config.simulationControl.renderRate;
		const isThisFrameRendered = !isHeadlessCli && (simState.simulationStepCount % renderRate === 0);

		if (isThisFrameRendered) {
			drawGrid();
		}

		if (shouldUpdateUI || isThisFrameRendered) {
			updateStats();
			if (shouldUpdateUI) {
				simState.lastUiUpdateTime = now;
			}
			if (simState.lastHoveredHexKey) {
				try {
					const [q_str, r_str] = simState.lastHoveredHexKey.split(',');
					const q = parseInt(q_str, 10);
					const r = parseInt(r_str, 10);
					updateHoverInfoPanel(q, r, simState);
				} catch (e) {
					console.error("Error auto-updating hover panel:", e);
					simState.lastHoveredHexKey = null;
				}
			}
		}

		// --- Clear Per-Step Trackers ---
		simState.activeFiringsThisStep.clear();
		simState.firingsThisStep = 0;
		simState.killedThisStep = { attacker: 0, prey: 0, defender: 0 };
		simState.lysedThisStep = { attacker: 0, prey: 0, defender: 0 };

		const nextStep = simState.simulationStepCount + 1;
		const totalMins = simState.config.simulationControl.totalSimulationMinutes;
		const isNextFinal = (totalMins > 0 && nextStep >= totalMins);
		const isNextRecorded = (nextStep % (simState.config.historyRecordRate || 1) === 0);
		const isNextRendered = !isHeadlessCli && (nextStep % (renderRate || 1) === 0);
		const needActiveFirings = simState.isStepping || isNextRendered ||
			(isNextFinal && (simState.config.historyEnabled || simState.saveImagesEnabled || !isHeadlessCli)) ||
			(isNextRecorded && (simState.config.historyEnabled || simState.saveImagesEnabled));

		const newCellsWorkingCopy = simState.cells;
		const anyPreyToxinProducer = stepCooldownsAndPreyToxin(newCellsWorkingCopy);

		// Flush pending sorted inserts/removals cleanly & partition active cells by type ('attacker' < 'barrier' < 'defender' < 'prey')
		const sortedCells = newCellsWorkingCopy.flushSortedActiveCells();
		const sLen = sortedCells.length;
		const cellsToProcess = [];
		let attStart = 0, attEnd = 0;
		let defStart = 0, defEnd = 0;
		let inAtt = false, seenAttEnd = false;
		let inDef = false, seenDefEnd = false;

		for (let i = 0; i < sLen; i++) {
			const c = sortedCells[i];
			if (c.isEffectivelyGone) continue;
			const outIdx = cellsToProcess.length;
			cellsToProcess.push(c);
			const tInt = c.typeInt;
			if (tInt === 0) {
				if (!inAtt) { inAtt = true; attStart = outIdx; }
				attEnd = outIdx + 1;
			} else {
				if (inAtt && !seenAttEnd) seenAttEnd = true;
				if (tInt === 2) {
					if (!inDef) { inDef = true; defStart = outIdx; }
					defEnd = outIdx + 1;
				} else if (inDef && !seenDefEnd) {
					seenDefEnd = true;
				}
			}
		}
		if (!inAtt) { attStart = 0; attEnd = 0; }
		if (!inDef) { defStart = 0; defEnd = 0; }

		stepAttackerFiring(cellsToProcess, attStart, attEnd, newCellsWorkingCopy, currentGridRadius, needActiveFirings);
		stepDefenderPhase(cellsToProcess, defStart, defEnd, newCellsWorkingCopy, currentGridRadius, needActiveFirings);
		stepReplication(cellsToProcess, newCellsWorkingCopy, currentGridRadius);
		stepMovement(cellsToProcess, newCellsWorkingCopy, currentGridRadius);
		stepCapsuleAndProduction(newCellsWorkingCopy, anyPreyToxinProducer);

		// Keep sortedActiveCells synced for winner check / external inspection
		newCellsWorkingCopy.flushSortedActiveCells();

		// 2. AI & Toxin Diffusion & Degradation
		simState.attackerAiGrid = updateAiGrid(simState.attackerAiGrid, simState.config.attacker.qs, newCellsWorkingCopy, currentGridRadius);
		simState.preyAiGrid = updateAiGrid(simState.preyAiGrid, simState.config.prey.qs, newCellsWorkingCopy, currentGridRadius);
		simState.preyToxinNLGrid = updateAiGrid(simState.preyToxinNLGrid, simState.config.prey.toxinNL, newCellsWorkingCopy, currentGridRadius, true);
		simState.preyToxinLGrid = updateAiGrid(simState.preyToxinLGrid, simState.config.prey.toxinL, newCellsWorkingCopy, currentGridRadius, true);

		// Update Cumulative Stats
		simState.cumulativeFirings += simState.firingsThisStep;
		simState.cumulativeKills.attacker += simState.killedThisStep.attacker;
		simState.cumulativeKills.prey += simState.killedThisStep.prey;
		simState.cumulativeKills.defender += simState.killedThisStep.defender;
		simState.cumulativeLyses.attacker += simState.lysedThisStep.attacker;
		simState.cumulativeLyses.prey += simState.lysedThisStep.prey;
		simState.cumulativeLyses.defender += simState.lysedThisStep.defender;

		// Update CPRG
		if (simState.config.prey.lacZPerPrey > 0 && simState.totalActiveLacZReleased > 0 && simState.remainingCPRGSubstrate > 0) {
			const Vmax_current = simState.config.cprg.k_cat * simState.totalActiveLacZReleased;
			let convertedThisStep = 0;
			if (simState.config.cprg.Km + simState.remainingCPRGSubstrate > 0) {
				convertedThisStep = (Vmax_current * simState.remainingCPRGSubstrate) / (simState.config.cprg.Km + simState.remainingCPRGSubstrate);
			}
			convertedThisStep = Math.min(convertedThisStep, simState.remainingCPRGSubstrate);
			simState.totalCPRGConverted += convertedThisStep;
			simState.remainingCPRGSubstrate -= convertedThisStep;
		}

		// --- Advance Time for Next Iteration ---
		simState.simulationStepCount++;

		let offloadMask = 0;
		const historyLimitBytes = (simState.config.history.sizeLimitMB || 0) * 1024 * 1024;
		if (simState.config.historyEnabled && historyLimitBytes > 0 && simState.capturedHistoryTotalSize >= historyLimitBytes) {
			offloadMask |= 1;
		}
		if (!isHeadlessCli) {
			const imageLimitBytes = (simState.config.exports.sizeThresholdForZip || 0) * 1024 * 1024;
			if (simState.saveImagesEnabled && imageLimitBytes > 0 && simState.capturedImagesTotalSize >= imageLimitBytes) {
				offloadMask |= 2;
			}
			const arenaStateLimitBytes = (simState.config.arenaStateBuffer.sizeLimitMB || 0) * 1024 * 1024;
			if (simState.saveArenaStatesEnabled && arenaStateLimitBytes > 0 && simState.capturedArenaStatesTSVTotalSize >= arenaStateLimitBytes) {
				offloadMask |= 4;
			}
		}

		if (!isHeadlessCli) {
			if (simState.isStepping) {
				simState.isStepping = false;
				updateButtonStatesAndUI();
			}
		}

		return offloadMask;
	} catch (e) {
		console.error("Critical error in runSimulationStep:", e);
		simState.isRunning = false; simState.isStepping = false; clearTimeout(simState.timeoutId);
		updateButtonStatesAndUI();
		simulationErrorDisplay.textContent = `SIMULATION ERROR: ${e.message}. Check console.`;
		simulationErrorDisplay.classList.remove('hidden');
		showEndOfSimulationReport(`Error: ${e.message}`);
		return 0;
	}
}

async function runSimulationStep() {
	if (simState.timeoutId) {
		clearTimeout(simState.timeoutId);
		simState.timeoutId = null;
	}
	const batchStart = performance.now();
	while (true) {
		const renderRate = simState.config.simulationControl.renderRate || 1;
		const prevStepRendered = (simState.simulationStepCount % renderRate === 0);
		const offloadMask = runSimulationStepCore();
		if (offloadMask & 1) await offloadHistoryToDB();
		if (offloadMask & 2) await offloadImagesToDB();
		if (offloadMask & 4) await offloadArenaStatesToDB();

		if (!simState.isRunning) {
			break;
		}
		if (prevStepRendered) {
			simState.timeoutId = setTimeout(runSimulationStep, simState.config.simulationControl.simulationSpeedMs);
			break;
		}
		if (offloadMask !== 0 || (performance.now() - batchStart) >= 12) {
			simState.timeoutId = setTimeout(runSimulationStep, 0);
			break;
		}
	}
}

	function updateImportSessionProgress(percentage, textStatus = null) {
		const container = document.getElementById('importSessionProgressContainer');
		const bar = document.getElementById('importSessionProgressBar');
		const statusDiv = document.getElementById('importSessionStatusMessage');
		
		if (container && bar) {
			if (percentage === null) {
				container.classList.add('hidden');
			} else {
				container.classList.remove('hidden');
				bar.style.width = `${percentage}%`;
			}
		}
		if (statusDiv) {
			if (textStatus === null) {
				statusDiv.classList.add('hidden');
				statusDiv.textContent = '';
			} else {
				statusDiv.classList.remove('hidden');
				statusDiv.textContent = textStatus;
			}
		}
	}

	function updateRenderHistoryProgress(percentage, textStatus = null) {
		const container = document.getElementById('renderHistoryProgressContainer');
		const bar = document.getElementById('renderHistoryProgressBar');
		const statusDiv = document.getElementById('renderHistoryStatusMessage');
		
		if (container && bar) {
			if (percentage === null) {
				container.classList.add('hidden');
			} else {
				container.classList.remove('hidden');
				bar.style.width = `${percentage}%`;
			}
		}
		if (statusDiv) {
			if (textStatus === null) {
				statusDiv.classList.add('hidden');
				statusDiv.textContent = '';
			} else {
				statusDiv.classList.remove('hidden');
				statusDiv.textContent = textStatus;
			}
		}
	}

	function updateRenderRangeInputs(forceReset = false) {
		const fromInput = document.getElementById('renderFromStepInput');
		const toInput = document.getElementById('renderToStepInput');
		if (!fromInput || !toInput) return;

		if (simState.optimizedHistoryFrames.size === 0) {
			fromInput.value = 1;
			toInput.value = 1;
			fromInput.min = 1;
			toInput.min = 1;
			fromInput.max = 1;
			toInput.max = 1;
			return;
		}

		const steps = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
		const minStep = steps[0];
		const maxStep = steps[steps.length - 1];

		const oldMin = parseInt(fromInput.min, 10) || 1;
		const oldMax = parseInt(fromInput.max, 10) || 1;

		fromInput.min = minStep;
		fromInput.max = maxStep;
		toInput.min = minStep;
		toInput.max = maxStep;

		const currentFrom = parseInt(fromInput.value, 10);
		const currentTo = parseInt(toInput.value, 10);

		if (forceReset || isNaN(currentFrom) || currentFrom < minStep || currentFrom > maxStep || currentFrom === oldMin) {
			fromInput.value = minStep;
		}
		if (forceReset || isNaN(currentTo) || currentTo < minStep || currentTo > maxStep || currentTo === oldMax) {
			toInput.value = maxStep;
		}
	}

	function captureArenaImageForState(stateObject, step, returnOnly = false) {
		const exportWidth = simState.imageExportResolution.width;
		const exportHeight = simState.imageExportResolution.height;
		const sizing = setupCanvasAndHexSize(exportWidth, exportHeight, simState.config.hexGridActualRadius);

		if (!cachedCaptureOffscreenCanvas) {
			cachedCaptureOffscreenCanvas = document.createElement('canvas');
		}
		if (cachedCaptureOffscreenCanvas.width !== sizing.actualCanvasWidth || cachedCaptureOffscreenCanvas.height !== sizing.actualCanvasHeight) {
			cachedCaptureOffscreenCanvas.width = sizing.actualCanvasWidth;
			cachedCaptureOffscreenCanvas.height = sizing.actualCanvasHeight;
		}
		const offscreenCanvas = cachedCaptureOffscreenCanvas;
		const offscreenCtx = offscreenCanvas.getContext('2d');

		let cprgBgColor = DEFAULT_CANVAS_BG_COLOR;
		if (simState.config.cprg.initialSubstrate > 0 && stateObject.totalCPRGConverted !== undefined) {
			const cprgRatio = Math.min(1, stateObject.totalCPRGConverted / simState.config.cprg.initialSubstrate);
			const r_val = Math.round(255 + (255 - 255) * cprgRatio);
			const g_val = Math.round(255 + (0 - 255) * cprgRatio);
			const b_val = Math.round(255 + (255 - 255) * cprgRatio);
			cprgBgColor = `rgb(${r_val}, ${g_val}, ${b_val})`;
		}
		drawArenaOnContext(offscreenCtx,
			sizing.actualCanvasWidth, 
			sizing.actualCanvasHeight, 
			stateObject.cells,
			stateObject.activeFiringsThisStep,
			stateObject.preyAiGrid,
			stateObject.preyToxinNLGrid,
			stateObject.preyToxinLGrid,
			simState.config.hexGridActualRadius,
			sizing.visualHexRadius,
			sizing.calculatedOffsetX,
			sizing.calculatedOffsetY,
			cprgBgColor
		);
		
		if (!cachedCaptureFinalCanvas) {
			cachedCaptureFinalCanvas = document.createElement('canvas');
		}
		if (cachedCaptureFinalCanvas.width !== exportWidth || cachedCaptureFinalCanvas.height !== exportHeight) {
			cachedCaptureFinalCanvas.width = exportWidth;
			cachedCaptureFinalCanvas.height = exportHeight;
		}
		const finalCanvas = cachedCaptureFinalCanvas;
		const finalCtx = finalCanvas.getContext('2d');
		finalCtx.fillStyle = cprgBgColor; 
		finalCtx.fillRect(0, 0, exportWidth, exportHeight);
		
		const scale = Math.min(exportWidth / sizing.actualCanvasWidth, exportHeight / sizing.actualCanvasHeight);
		const drawWidth = sizing.actualCanvasWidth * scale;
		const drawHeight = sizing.actualCanvasHeight * scale;
		const drawX = (exportWidth - drawWidth) / 2;
		const drawY = (exportHeight - drawHeight) / 2;

		finalCtx.drawImage(offscreenCanvas, 0, 0, sizing.actualCanvasWidth, sizing.actualCanvasHeight, drawX, drawY, drawWidth, drawHeight);

		const dataURL = finalCanvas.toDataURL('image/png');
		
		if (returnOnly) {
			return dataURL;
		}

		simState.capturedImagesDataURLs.push({ step: step, dataURL, isOffloaded: false });
		simState.capturedImagesTotalSize += dataURL.length;
	}

	async function renderImagesFromHistory() {
		if (simState.optimizedHistoryFrames.size === 0) {
			await showInfoAlert("No history available to render images from.", "No History");
			return;
		}

		// Read inputs and validate range
		let fromStep = 1;
		let toStep = 1;
		if (renderFromStepInput && renderToStepInput) {
			fromStep = parseInt(renderFromStepInput.value, 10);
			toStep = parseInt(renderToStepInput.value, 10);
		}

		const steps = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
		const minStep = steps[0];
		const maxStep = steps[steps.length - 1];

		if (isNaN(fromStep) || fromStep < minStep) fromStep = minStep;
		if (isNaN(toStep) || toStep > maxStep) toStep = maxStep;

		if (fromStep > toStep) {
			await showInfoAlert("From step cannot be greater than To step.", "Invalid Range");
			return;
		}

		let renderRate = 1;
		if (renderRateStepInput) {
			renderRate = parseInt(renderRateStepInput.value, 10);
			if (isNaN(renderRate) || renderRate < 1) renderRate = 1;
		}

		let filteredSteps = steps.filter(s => s >= fromStep && s <= toStep);
		
		if (renderRate > 1 && filteredSteps.length > 0) {
			const resultSteps = [];
			const lastStep = filteredSteps[filteredSteps.length - 1];
			
			for (let i = 0; i < filteredSteps.length; i += renderRate) {
				resultSteps.push(filteredSteps[i]);
			}
			
			if (resultSteps.length > 0 && resultSteps[resultSteps.length - 1] !== lastStep) {
				resultSteps.push(lastStep);
			}
			filteredSteps = resultSteps;
		}

		const totalSteps = filteredSteps.length;
		if (totalSteps === 0) {
			await showInfoAlert("No history frames found in the specified range.", "Invalid Range");
			return;
		}

		// Try to get directory handle first to avoid losing user gesture
		let handle = null;
		if ('showDirectoryPicker' in window) {
			handle = await getDirectoryHandle();
			if (!handle) {
				console.log("No directory handle selected, falling back to normal browser downloads.");
			}
		}

		simState.isRenderingFromHistory = true;
		simState.renderCancelled = false;

		if (cancelRenderButton) {
			cancelRenderButton.disabled = false;
			cancelRenderButton.textContent = "Stop & Save Rendered";
		}

		updateButtonStatesAndUI();
		updateConfigFromUI(true); // Read latest UI settings (size, limits)

		try {
			updateRenderHistoryProgress(0, `Starting render of ${totalSteps} steps...`);

			let currentZip = new JSZip();
			let currentZipSize = 0;
			let zipIndex = 1;
			let firstStepInZip = null;
			let lastStepInZip = null;
			const chunkLimitBytes = (simState.config.exports.sizeThresholdForZip || 100) * 1024 * 1024;
			let actuallySavedSomething = false;

			for (let i = 0; i < totalSteps; i++) {
				if (simState.renderCancelled) {
					console.log("Rendering cancelled by user.");
					break;
				}

				const stepIndex = filteredSteps[i];
				
				// Get history frame
				const optimizedState = await getHistoryFrame(stepIndex);
				if (!optimizedState) continue;

				// Rehydrate
				const rehydratedState = rehydrateOptimizedStep(optimizedState);

				// Capture image from rehydrated state (bypassing RAM array and DB)
				const dataURL = captureArenaImageForState(rehydratedState, stepIndex, true);
				
				if (firstStepInZip === null) firstStepInZip = stepIndex;
				lastStepInZip = stepIndex;

				const base64Data = dataURL.substring(dataURL.indexOf(',') + 1);
				currentZip.file(`image_${String(stepIndex).padStart(5, '0')}.png`, base64Data, { base64: true });
				currentZipSize += dataURL.length;
				actuallySavedSomething = true;

				const percent = Math.round(((i + 1) / totalSteps) * 100);

				if (currentZipSize >= chunkLimitBytes || i === totalSteps - 1) {
					updateRenderHistoryProgress(percent, `Saving ZIP part ${zipIndex}...`);
					const content = await currentZip.generateAsync({ type: "blob", compression: "STORE" });
					const fileName = `${simState.runTimestamp || generateTimestamp()}_images_steps_${String(firstStepInZip).padStart(5, '0')}_to_${String(lastStepInZip).padStart(5, '0')}_part${zipIndex}.zip`;
					
					await saveFile(content, fileName, { preApprovedHandle: handle });
					
					currentZip = new JSZip();
					currentZipSize = 0;
					firstStepInZip = null;
					zipIndex++;
				}

				// Update progress and yield
				updateRenderHistoryProgress(percent, `Rendering step ${stepIndex} (${i + 1}/${totalSteps})...`);
				await new Promise(resolve => requestAnimationFrame(resolve));
			}

			// If cancelled mid-chunk, save the remaining frames
			if (simState.renderCancelled && currentZipSize > 0) {
				updateRenderHistoryProgress(100, `Saving final ZIP part ${zipIndex}...`);
				const content = await currentZip.generateAsync({ type: "blob", compression: "STORE" });
				const fileName = `${simState.runTimestamp || generateTimestamp()}_images_steps_${String(firstStepInZip).padStart(5, '0')}_to_${String(lastStepInZip).padStart(5, '0')}_part${zipIndex}.zip`;
				await saveFile(content, fileName, { preApprovedHandle: handle });
			}

			updateRenderHistoryProgress(null, null);
			if (actuallySavedSomething) {
				if (simState.renderCancelled) {
					await showInfoAlert("Rendering stopped. Rendered images saved successfully!", "Stopped");
				} else {
					await showInfoAlert("Images rendered and saved successfully!", "Success");
				}
			} else {
				await showInfoAlert("No images were rendered to save.", "Info");
			}

		} catch (error) {
			console.error("Error rendering from history:", error);
			updateRenderHistoryProgress(null, null);
			await showInfoAlert(`Rendering failed: ${error.message}`, "Error");
		} finally {
			simState.isRenderingFromHistory = false;
			updateButtonStatesAndUI();
		}
	}


	function captureArenaImage() {
		const exportWidth = simState.imageExportResolution.width;
		const exportHeight = simState.imageExportResolution.height;
		const sizing = setupCanvasAndHexSize(exportWidth, exportHeight, simState.config.hexGridActualRadius);

		if (!cachedCaptureOffscreenCanvas) {
			cachedCaptureOffscreenCanvas = document.createElement('canvas');
		}
		if (cachedCaptureOffscreenCanvas.width !== sizing.actualCanvasWidth || cachedCaptureOffscreenCanvas.height !== sizing.actualCanvasHeight) {
			cachedCaptureOffscreenCanvas.width = sizing.actualCanvasWidth;
			cachedCaptureOffscreenCanvas.height = sizing.actualCanvasHeight;
		}
		const offscreenCanvas = cachedCaptureOffscreenCanvas;
		const offscreenCtx = offscreenCanvas.getContext('2d');

		const cprgBgColor = canvas.style.backgroundColor || DEFAULT_CANVAS_BG_COLOR;

		drawArenaOnContext(offscreenCtx,
			sizing.actualCanvasWidth, 
			sizing.actualCanvasHeight, 
			simState.cells,
			simState.activeFiringsThisStep,
			simState.preyAiGrid,
			simState.preyToxinNLGrid,
			simState.preyToxinLGrid,
			simState.config.hexGridActualRadius,
			sizing.visualHexRadius,
			sizing.calculatedOffsetX,
			sizing.calculatedOffsetY,
			cprgBgColor
		);
		
		if (!cachedCaptureFinalCanvas) {
			cachedCaptureFinalCanvas = document.createElement('canvas');
		}
		if (cachedCaptureFinalCanvas.width !== exportWidth || cachedCaptureFinalCanvas.height !== exportHeight) {
			cachedCaptureFinalCanvas.width = exportWidth;
			cachedCaptureFinalCanvas.height = exportHeight;
		}
		const finalCanvas = cachedCaptureFinalCanvas;
		const finalCtx = finalCanvas.getContext('2d');
		finalCtx.fillStyle = cprgBgColor; 
		finalCtx.fillRect(0, 0, exportWidth, exportHeight);
		
		const scale = Math.min(exportWidth / sizing.actualCanvasWidth, exportHeight / sizing.actualCanvasHeight);
		const drawWidth = sizing.actualCanvasWidth * scale;
		const drawHeight = sizing.actualCanvasHeight * scale;
		const drawX = (exportWidth - drawWidth) / 2;
		const drawY = (exportHeight - drawHeight) / 2;

		finalCtx.drawImage(offscreenCanvas, 0, 0, sizing.actualCanvasWidth, sizing.actualCanvasHeight, drawX, drawY, drawWidth, drawHeight);

		const dataURL = finalCanvas.toDataURL('image/png');
		simState.capturedImagesDataURLs.push({ step: simState.simulationStepCount, dataURL, isOffloaded: false });
		simState.capturedImagesTotalSize += dataURL.length;
	}


	async function showEndOfSimulationReport(outcomeReason) {
        if (simState.realTimeStartTime) {
            simState.realTimeElapsedMs += performance.now() - simState.realTimeStartTime;
            simState.realTimeStartTime = null;
        }
		// Automatically offload all remaining RAM data to IndexedDB at the end of the simulation
		if (simState.config.historyEnabled) {
			await offloadHistoryToDB();
		}
		if (simState.saveImagesEnabled) {
			await offloadImagesToDB();
		}
		if (simState.saveArenaStatesEnabled) {
			await offloadArenaStatesToDB();
		}

		// Show the modal
		reportModalOverlay.classList.remove('hidden');
		
		// Clear any previous status messages
		const statusDiv = document.getElementById('saveStatusMessage');
		statusDiv.textContent = ''; 

		// Populate the report with the final numbers
		reportOutcome.textContent = outcomeReason;
		reportDuration.textContent = simState.simulationStepCount;
		let finalLiveAttackers = 0, finalLivePrey = 0, finalLiveDefenders = 0;
		let finalDeadLysingAttackers = 0, finalDeadLysingPrey = 0, finalDeadLysingDefenders = 0;
		const reportGridRadius = simState.config.hexGridActualRadius;
		const skipReportBoundsCheck = (simState.cells.allInBounds === true && simState.cells.radius === reportGridRadius);
		simState.cells.forEach(cell => {
			if (cell.isEffectivelyGone || (!skipReportBoundsCheck && !isWithinHexBounds(cell.q, cell.r, reportGridRadius))) return;
			if (cell.isDead || cell.isLysing) {
				if (cell.type === 'attacker') finalDeadLysingAttackers++;
				else if (cell.type === 'prey') finalDeadLysingPrey++;
				else if (cell.type === 'defender') finalDeadLysingDefenders++;
			} else {
				if (cell.type === 'attacker') finalLiveAttackers++;
				else if (cell.type === 'prey') finalLivePrey++;
				else if (cell.type === 'defender') finalLiveDefenders++;
			}
		});
		reportAttackersRemaining.textContent = finalLiveAttackers;
		reportLivePreyRemaining.textContent = finalLivePrey;
		reportDefendersRemaining.textContent = finalLiveDefenders;
		reportDeadLysingAttackers.textContent = finalDeadLysingAttackers;
		reportDeadLysingPrey.textContent = finalDeadLysingPrey;
		reportDeadLysingDefenders.textContent = finalDeadLysingDefenders;
		reportCumulativeFirings.textContent = simState.cumulativeFirings.toLocaleString();
		reportCumulativeAttKilled.textContent = simState.cumulativeKills.attacker.toLocaleString();
		reportCumulativePreyKilled.textContent = simState.cumulativeKills.prey.toLocaleString();
		reportCumulativeDefKilled.textContent = simState.cumulativeKills.defender.toLocaleString();
		reportCumulativeAttLysed.textContent = simState.cumulativeLyses.attacker.toLocaleString();
		reportCumulativePreyLysed.textContent = simState.cumulativeLyses.prey.toLocaleString();
		reportCumulativeDefLysed.textContent = simState.cumulativeLyses.defender.toLocaleString();
		reportTotalCPRGConverted.textContent = simState.totalCPRGConverted.toLocaleString(undefined, {
			maximumFractionDigits: 0
		});

        const reportCalcTimeElem = document.getElementById('reportCalculationTime');
        if (reportCalcTimeElem) {
            const ms = simState.realTimeElapsedMs;
            if (ms < 1000) {
                reportCalcTimeElem.textContent = `${ms.toFixed(0)} ms`;
            } else if (ms < 60000) {
                reportCalcTimeElem.textContent = `${(ms / 1000).toFixed(2)} s`;
            } else if (ms < 3600000) {
                const minutes = Math.floor(ms / 60000);
                const seconds = ((ms % 60000) / 1000).toFixed(0);
                reportCalcTimeElem.textContent = `${minutes} m ${seconds} s`;
            } else {
                const hours = Math.floor(ms / 3600000);
                const minutes = Math.floor((ms % 3600000) / 60000);
                const seconds = ((ms % 60000) / 1000).toFixed(0);
                reportCalcTimeElem.textContent = `${hours} h ${minutes} m ${seconds} s`;
            }
        }

		// Control visibility of the "Load Arena State" button
		if (simState.saveArenaStatesEnabled && simState.capturedArenaStatesTSV && simState.capturedArenaStatesTSV.length > 0) {
			loadStateGroup.classList.remove('hidden');
			loadArenaStateToManualButton.disabled = false;
			const minStep = simState.capturedArenaStatesTSV[0].step;
			const maxStep = simState.capturedArenaStatesTSV[simState.capturedArenaStatesTSV.length - 1].step;
			loadStepNumberInput.min = minStep;
			loadStepNumberInput.max = maxStep;
			loadStepNumberInput.value = minStep;
		} else {
			loadStateGroup.classList.add('hidden');
			loadArenaStateToManualButton.disabled = true;
		}

		// Stop the simulation backend processes
		simState.isRunning = false;
		simState.isStepping = false;
		clearTimeout(simState.timeoutId);
		updateButtonStatesAndUI();
		
		// Ensure the close button is enabled
		closeReportModalButton.disabled = false;
	}

	closeReportModalButton.addEventListener('click', () => reportModalOverlay.classList.add('hidden'));

	openHelpModalButton.addEventListener('click', () => {
		helpModalOverlay.classList.remove('hidden');
	});

	closeHelpModalButton.addEventListener('click', () => helpModalOverlay.classList.add('hidden'));
	viewGraphButton.addEventListener('click', () => { displayGraph(); graphModalOverlay.classList.remove('hidden'); });
	closeGraphModalButton.addEventListener('click', () => graphModalOverlay.classList.add('hidden'));

	openLiteratureModalButton.addEventListener('click', () => {
	    literatureModalOverlay.classList.remove('hidden');
	});
	closeLiteratureModalButton.addEventListener('click', () => {
    	literatureModalOverlay.classList.add('hidden');
	});

	loadArenaStateToManualButton.addEventListener('click', handleLoadArenaStateToManual);

	function displayGraph() {
		const chartCanvasCtx = document.getElementById('simulationChartCanvas').getContext('2d');
		if (simulationChart) simulationChart.destroy(); 
		
		let dataToGraph = simState.historicalData;
		const MAX_POINTS = 5000;
		if (dataToGraph.length > MAX_POINTS) {
			const step = Math.ceil(dataToGraph.length / MAX_POINTS);
			dataToGraph = dataToGraph.filter((_, index) => index % step === 0 || index === dataToGraph.length - 1);
		}

		const labels = dataToGraph.map(data => data.time);
		const datasets = [
			{ label: 'Live Attackers', data: dataToGraph.map(data => data.liveAttackers), borderColor: ATTACKER_COLOR.replace('0.9', '1'), backgroundColor: ATTACKER_COLOR.replace('0.9', '0.2'), tension: 0.1, yAxisID: 'yCellCounts' },
			{ label: 'Live Prey', data: dataToGraph.map(data => data.livePrey), borderColor: PREY_COLOR.replace('0.9', '1'), backgroundColor: PREY_COLOR.replace('0.9', '0.2'), tension: 0.1, yAxisID: 'yCellCounts' },
			{ label: 'Live Defenders', data: dataToGraph.map(data => data.liveDefenders), borderColor: DEFENDER_COLOR.replace('0.9', '1'), backgroundColor: DEFENDER_COLOR.replace('0.9', '0.2'), tension: 0.1, yAxisID: 'yCellCounts' },
			{ label: 'Dead/Lysing Attackers', data: dataToGraph.map(data => data.deadLysingAttackers), borderColor: 'rgba(120, 20, 20, 1)', backgroundColor: 'rgba(120, 20, 20, 0.2)', tension: 0.1, yAxisID: 'yCellCounts', hidden: true },
			{ label: 'Dead/Lysing Prey', data: dataToGraph.map(data => data.deadLysingPrey), borderColor: 'rgba(20, 20, 120, 1)', backgroundColor: 'rgba(20, 20, 120, 0.2)', tension: 0.1, yAxisID: 'yCellCounts', hidden: true },
			{ label: 'Dead/Lysing Defenders', data: dataToGraph.map(data => data.deadLysingDefenders || 0), borderColor: 'rgba(200, 90, 10, 1)', backgroundColor: 'rgba(200, 90, 10, 0.2)', tension: 0.1, yAxisID: 'yCellCounts', hidden: true },
			{ label: 'CPRG Converted', data: dataToGraph.map(data => data.cprgConverted), borderColor: 'rgba(219, 39, 119, 1)', backgroundColor: 'rgba(219, 39, 119, 0.2)', tension: 0.1, yAxisID: 'yCPRG' }
		];
		simulationChart = new Chart(chartCanvasCtx, {
			type: 'line', data: { labels: labels, datasets: datasets },
			options: { responsive: true, maintainAspectRatio: false,
				scales: { x: { title: { display: true, text: 'Time (minutes)' } },
					yCellCounts: { type: 'linear', display: true, position: 'left', title: { display: true, text: 'Cell Counts' }, beginAtZero: true },
					yCPRG: { type: 'linear', display: true, position: 'right', title: { display: true, text: 'CPRG Converted' }, grid: { drawOnChartArea: false }, beginAtZero: true }
				}, interaction: { mode: 'index', intersect: false, },
				plugins: { tooltip: { callbacks: { label: function(context) { let label = context.dataset.label || ''; if (label) label += ': '; if (context.parsed.y !== null) label += context.parsed.y.toLocaleString(); return label; } } } }
			}
		});
	}


	async function downloadDataAsTSV() {
		if (simState.historicalData.length === 0) {
			await showInfoAlert("No data to download.", "No Data");
			return;
		}

		const lines = [];
		const headers = ['Time', 'LiveAttackers', 'LivePrey', 'LiveDefenders', 'DeadLysingAttackers', 'DeadLysingPrey', 'DeadLysingDefenders', 'CumulativeFirings', 'CumulativeAttKilled', 'CumulativePreyKilled', 'CumulativeDefKilled', 'CumulativeAttLysed', 'CumulativePreyLysed', 'CumulativeDefLysed', 'CPRGConverted'];
		lines.push(headers.join("\t")); 

		for (const row of simState.historicalData) {
			const values = [ row.time, row.liveAttackers, row.livePrey, row.liveDefenders, row.deadLysingAttackers, row.deadLysingPrey, row.deadLysingDefenders, row.firings, row.killedAttackers, row.killedPrey, row.killedDefenders, row.lysedAttackers, row.lysedPrey, row.lysedDefenders, row.cprgConverted ];
			lines.push(values.map(val => (val !== undefined && val !== null) ? val : '').join("\t")); 
		}

		const tsvContent = lines.join("\n") + "\n";

		const blob = new Blob([tsvContent], { type: 'text/tab-separated-values;charset=utf-8;' }); 

		// ONLY call the saveFile helper.
		// The 'false' parameter correctly tells it NOT to use the directory handle,
		// which forces the "Save As..." prompt, exactly as you wanted for this button.
		const fileName = `${simState.runTimestamp || generateTimestamp()}_data_table.tsv`;
		await saveFile(blob, fileName, { useDirectoryHandle: true });
	}


	function generateSettingsTSV() {
		let settingsContent = "Parameter\tValue\n";
	    const config = simState.config; 

		settingsContent += `Arena_Radius\t${simState.config.hexGridActualRadius}\n`;
		settingsContent += `Simulation_Duration_Minutes\t${simState.config.simulationControl.totalSimulationMinutes}\n`;
		settingsContent += `Simulation_Step_Delay_ms\t${simState.config.simulationControl.simulationSpeedMs}\n`;
		settingsContent += `Simulation_Render_Rate_every_N_steps\t${simState.config.simulationControl.renderRate}\n`; 
		settingsContent += `Simulation_History_Record_Rate\t${simState.config.historyRecordRate}\n`;
		if (simState.config.dataTableRecordRate !== null &&
			simState.config.dataTableRecordRate !== undefined &&
			simState.config.dataTableRecordRate !== simState.config.historyRecordRate) {
			settingsContent += `Data_Table_Record_Rate\t${simState.config.dataTableRecordRate}\n`;
		}
		settingsContent += `Simulation_Seed\t${simulationSeedInput.value}\n`; 

		settingsContent += `Arena_State_Export_Enabled\t${simState.saveArenaStatesEnabled}\n`;
        settingsContent += `Full_State_History_Enabled\t${simState.config.historyEnabled}\n`;
		settingsContent += `Image_Export_Enabled\t${simState.saveImagesEnabled}\n`;
		settingsContent += `Image_Export_Size_px\t${simState.imageExportResolution.width}\n`;
        settingsContent += `Image_Buffer_Size_Limit_MB\t${simState.config.exports.sizeThresholdForZip}\n`;
        settingsContent += `History_Buffer_Size_Limit_MB\t${simState.config.history.sizeLimitMB}\n`;
	    settingsContent += `Arena_State_Buffer_Size_Limit_MB\t${simState.config.arenaStateBuffer.sizeLimitMB}\n`;


		// Attacker Settings
		settingsContent += `Attacker_Initial_Count\t${simState.config.attacker.initialCount}\n`;
		settingsContent += `Attacker_Replication_Mean_min\t${simState.config.attacker.replication.mean}\n`;
		settingsContent += `Attacker_Replication_Range_min\t${simState.config.attacker.replication.range}\n`;
		settingsContent += `Attacker_T6SS_Fire_Cooldown_Min_min\t${simState.config.attacker.t6ss.fireCooldownMin}\n`;
		settingsContent += `Attacker_T6SS_Fire_Cooldown_Max_min\t${simState.config.attacker.t6ss.fireCooldownMax}\n`;
		settingsContent += `Attacker_T6SS_Precision_Percent\t${simState.config.attacker.t6ss.precision * 100}\n`;
		settingsContent += `Attacker_T6SS_Contact_Sensing_Bias_Percent\t${simState.config.attacker.t6ss.contactSensingBias * 100}\n`;
		settingsContent += `Attacker_T6SS_Kin_Exclusion_Percent\t${simState.config.attacker.t6ss.kinExclusion * 100}\n`;
		settingsContent += `Attacker_T6SS_Kin_Exclusion_Penalty_min\t${simState.config.attacker.t6ss.kinExclusionPenalty}\n`;
		settingsContent += `Attacker_T6SS_NL_Units_per_Hit\t${simState.config.attacker.t6ss.nonLyticUnitsPerHit}\n`;
		settingsContent += `Attacker_T6SS_NL_Delivery_Chance_Percent\t${simState.config.attacker.t6ss.nonLyticDeliveryChance * 100}\n`;
		settingsContent += `Attacker_T6SS_L_Units_per_Hit\t${simState.config.attacker.t6ss.lyticUnitsPerHit}\n`;
		settingsContent += `Attacker_T6SS_L_Delivery_Chance_Percent\t${simState.config.attacker.t6ss.lyticDeliveryChance * 100}\n`;
		settingsContent += `Attacker_Sensitivity_NL_Units_to_Die\t${simState.config.attacker.sensitivity.nonLyticUnitsToDie}\n`;
		settingsContent += `Attacker_Sensitivity_L_Units_to_Lyse\t${simState.config.attacker.sensitivity.lyticUnitsToLyse}\n`;
		settingsContent += `Attacker_Sensitivity_Base_Lysis_Delay_min\t${simState.config.attacker.sensitivity.baseLysisDelay}\n`;
		settingsContent += `Attacker_Movement_Cooldown_Min_min\t${simState.config.attacker.movement.cooldownMin}\n`;
		settingsContent += `Attacker_Movement_Cooldown_Max_min\t${simState.config.attacker.movement.cooldownMax}\n`;
		settingsContent += `Attacker_Movement_Probability_Percent\t${simState.config.attacker.movement.probability * 100}\n`;
		settingsContent += `Attacker_Movement_Directionality_Percent\t${simState.config.attacker.movement.directionality * 100}\n`;
		settingsContent += `Attacker_Movement_Prey_AI_Attraction_Percent\t${simState.config.attacker.movement.preyAiAttraction * 100}\n`;
		settingsContent += `Attacker_Movement_Prey_AI_Attraction_Threshold\t${simState.config.attacker.movement.preyAiAttractionThreshold}\n`; // New
		// Attacker QS Settings
		settingsContent += `Attacker_QS_Production_Rate_per_min\t${simState.config.attacker.qs.productionRate}\n`;
		settingsContent += `Attacker_QS_Degradation_Rate_Percent_per_min\t${simState.config.attacker.qs.degradationRate * 100}\n`;
		settingsContent += `Attacker_QS_Diffusion_Rate\t${simState.config.attacker.qs.diffusionRate}\n`;
		settingsContent += `Attacker_QS_Activation_Midpoint_K\t${simState.config.attacker.qs.midpoint}\n`;
		settingsContent += `Attacker_QS_Cooperativity_n\t${simState.config.attacker.qs.cooperativity}\n`;
		settingsContent += `Attacker_Replication_Reward_Lyses_per_Reward\t${simState.config.attacker.replicationReward.lysesPerReward}\n`;
		settingsContent += `Attacker_Replication_Reward_Mean_min\t${simState.config.attacker.replicationReward.mean}\n`;
		settingsContent += `Attacker_Replication_Reward_Range_min\t${simState.config.attacker.replicationReward.range}\n`;
		settingsContent += `Attacker_Resistance_vs_Prey_Toxin_NL_Percent\t${simState.config.attacker.sensitivity.preyToxinNLResistanceChance * 100}\n`;
		settingsContent += `Attacker_Resistance_vs_Prey_Toxin_L_Percent\t${simState.config.attacker.sensitivity.preyToxinLResistanceChance * 100}\n`;
		settingsContent += `Attacker_Prey_Toxin_NL_Threshold\t${simState.config.attacker.sensitivity.preyToxinNLThreshold}\n`;
		settingsContent += `Attacker_Prey_Toxin_L_Threshold\t${simState.config.attacker.sensitivity.preyToxinLThreshold}\n`;
		settingsContent += `Attacker_Prey_Toxin_NL_Absorption_Rate_Percent\t${simState.config.attacker.sensitivity.preyToxinNLAbsorptionRate * 100}\n`;
		settingsContent += `Attacker_Prey_Toxin_L_Absorption_Rate_Percent\t${simState.config.attacker.sensitivity.preyToxinLAbsorptionRate * 100}\n`;

		// Prey Settings
		settingsContent += `Prey_Initial_Count\t${simState.config.prey.initialCount}\n`;
		settingsContent += `Prey_Replication_Mean_min\t${simState.config.prey.replication.mean}\n`;
		settingsContent += `Prey_Replication_Range_min\t${simState.config.prey.replication.range}\n`;
		settingsContent += `Prey_Sensitivity_vs_Att_NL_Units_to_Die\t${simState.config.prey.sensitivityToAttacker.nonLyticUnitsToDie}\n`;
		settingsContent += `Prey_Sensitivity_vs_Att_L_Units_to_Lyse\t${simState.config.prey.sensitivityToAttacker.lyticUnitsToLyse}\n`;
		settingsContent += `Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min\t${simState.config.prey.sensitivityToAttacker.baseLysisDelay}\n`;
		settingsContent += `Prey_Resistance_vs_Att_NL_Percent\t${simState.config.prey.sensitivityToAttacker.nonLyticResistanceChance * 100}\n`;
		settingsContent += `Prey_Resistance_vs_Att_L_Percent\t${simState.config.prey.sensitivityToAttacker.lyticResistanceChance * 100}\n`;
		settingsContent += `Prey_Sensitivity_vs_Def_NL_Units_to_Die\t${simState.config.prey.sensitivityToDefender.nonLyticUnitsToDie}\n`;
		settingsContent += `Prey_Sensitivity_vs_Def_L_Units_to_Lyse\t${simState.config.prey.sensitivityToDefender.lyticUnitsToLyse}\n`;
		settingsContent += `Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min\t${simState.config.prey.sensitivityToDefender.baseLysisDelay}\n`;
		settingsContent += `Prey_Resistance_vs_Def_NL_Percent\t${simState.config.prey.sensitivityToDefender.nonLyticResistanceChance * 100}\n`;
		settingsContent += `Prey_Resistance_vs_Def_L_Percent\t${simState.config.prey.sensitivityToDefender.lyticResistanceChance * 100}\n`;
		settingsContent += `Prey_LacZ_Units_per_Lysis\t${simState.config.prey.lacZPerPrey}\n`;
		settingsContent += `Prey_Movement_Cooldown_Min_min\t${simState.config.prey.movement.cooldownMin}\n`;
		settingsContent += `Prey_Movement_Cooldown_Max_min\t${simState.config.prey.movement.cooldownMax}\n`;
		settingsContent += `Prey_Movement_Probability_Percent\t${simState.config.prey.movement.probability * 100}\n`;
		settingsContent += `Prey_Movement_Directionality_Percent\t${simState.config.prey.movement.directionality * 100}\n`;
		settingsContent += `Prey_QS_Production_Rate_per_min\t${simState.config.prey.qs.productionRate}\n`; // <-- ADD THIS BLOCK
		settingsContent += `Prey_QS_Degradation_Rate_Percent_per_min\t${simState.config.prey.qs.degradationRate * 100}\n`;
		settingsContent += `Prey_QS_Diffusion_Rate\t${simState.config.prey.qs.diffusionRate}\n`;
		settingsContent += `Prey_Capsule_System_Enabled\t${simState.config.prey.capsule.isEnabled}\n`;
		settingsContent += `Prey_Capsule_Max_Protection_Percent\t${simState.config.prey.capsule.maxProtection}\n`;
		settingsContent += `Prey_Capsule_Derepression_Midpoint_K\t${simState.config.prey.capsule.midpoint}\n`;
		settingsContent += `Prey_Capsule_Cooperativity_n\t${simState.config.prey.capsule.cooperativity}\n`;
		settingsContent += `Prey_Capsule_Cooldown_Min_min\t${simState.config.prey.capsule.cooldownMin}\n`;
		settingsContent += `Prey_Capsule_Cooldown_Max_min\t${simState.config.prey.capsule.cooldownMax}\n`;
		if (simState.config.prey.capsule.inheritOnDivision) {
			settingsContent += `Prey_Capsule_Inheritance_On_Division\ttrue\n`;
		}
		settingsContent += `Prey_Toxin_Trigger_Mode\t${simState.config.prey.triggerMode}\n`;
		settingsContent += `Prey_Toxin_QS_Derepression_Midpoint_K\t${simState.config.prey.toxinQS.midpoint}\n`;
		settingsContent += `Prey_Toxin_QS_Cooperativity_n\t${simState.config.prey.toxinQS.cooperativity}\n`;
		settingsContent += `Prey_Toxin_Release_On_Lysis\t${simState.config.prey.releaseOnLysis}\n`;
		settingsContent += `Prey_Toxin_Lysis_Threshold_Min\t${simState.config.prey.lysisThresholdMin}\n`;
		settingsContent += `Prey_Toxin_Lysis_Threshold_Max\t${simState.config.prey.lysisThresholdMax}\n`;
		settingsContent += `Prey_Toxin_Start_Probability_Percent\t${simState.config.prey.startProbability * 100}\n`;
		settingsContent += `Prey_Toxin_Initiation_Threshold\t${simState.config.prey.toxinInitiationThreshold}\n`;
		settingsContent += `Prey_Toxin_NL_Production_Rate_per_min\t${simState.config.prey.toxinNL.productionRate}\n`;
		settingsContent += `Prey_Toxin_NL_Degradation_Rate_Percent_per_min\t${simState.config.prey.toxinNL.degradationRate * 100}\n`;
		settingsContent += `Prey_Toxin_NL_Diffusion_Rate\t${simState.config.prey.toxinNL.diffusionRate}\n`;
		settingsContent += `Prey_Toxin_L_Production_Rate_per_min\t${simState.config.prey.toxinL.productionRate}\n`;
		settingsContent += `Prey_Toxin_L_Degradation_Rate_Percent_per_min\t${simState.config.prey.toxinL.degradationRate * 100}\n`;
		settingsContent += `Prey_Toxin_L_Diffusion_Rate\t${simState.config.prey.toxinL.diffusionRate}\n`;

		// Defender Settings
		settingsContent += `Defender_Initial_Count\t${simState.config.defender.initialCount}\n`;
		settingsContent += `Defender_Replication_Mean_min\t${simState.config.defender.replication.mean}\n`;
		settingsContent += `Defender_Replication_Range_min\t${simState.config.defender.replication.range}\n`;
		settingsContent += `Defender_Retaliation_Sense_Chance_Percent\t${simState.config.defender.retaliation.senseChance * 100}\n`;
		settingsContent += `Defender_Retaliation_Max_Shots\t${simState.config.defender.retaliation.maxRetaliations}\n`;
		settingsContent += `Defender_Random_Fire_Cooldown_Min_min\t${simState.config.defender.randomFiring.cooldownMin}\n`;
		settingsContent += `Defender_Random_Fire_Cooldown_Max_min\t${simState.config.defender.randomFiring.cooldownMax}\n`;
		settingsContent += `Defender_Random_Fire_Chance_Percent\t${simState.config.defender.randomFiring.chance * 100}\n`;
		settingsContent += `Defender_T6SS_NL_Units_per_Hit\t${simState.config.defender.t6ss.nonLyticUnitsPerHit}\n`;
		settingsContent += `Defender_T6SS_NL_Delivery_Chance_Percent\t${simState.config.defender.t6ss.nonLyticDeliveryChance * 100}\n`;
		settingsContent += `Defender_T6SS_L_Units_per_Hit\t${simState.config.defender.t6ss.lyticUnitsPerHit}\n`;
		settingsContent += `Defender_T6SS_L_Delivery_Chance_Percent\t${simState.config.defender.t6ss.lyticDeliveryChance * 100}\n`;
		settingsContent += `Defender_Sensitivity_vs_Att_NL_Units_to_Die\t${simState.config.defender.sensitivity.nonLyticUnitsToDie}\n`;
		settingsContent += `Defender_Sensitivity_vs_Att_L_Units_to_Lyse\t${simState.config.defender.sensitivity.lyticUnitsToLyse}\n`;
		settingsContent += `Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min\t${simState.config.defender.sensitivity.baseLysisDelay}\n`;
		settingsContent += `Defender_Resistance_vs_Att_NL_Percent\t${simState.config.defender.sensitivity.nonLyticResistanceChance * 100}\n`;
		settingsContent += `Defender_Resistance_vs_Att_L_Percent\t${simState.config.defender.sensitivity.lyticResistanceChance * 100}\n`;
		settingsContent += `Defender_Movement_Cooldown_Min_min\t${simState.config.defender.movement.cooldownMin}\n`;
		settingsContent += `Defender_Movement_Cooldown_Max_min\t${simState.config.defender.movement.cooldownMax}\n`;
		settingsContent += `Defender_Movement_Probability_Percent\t${simState.config.defender.movement.probability * 100}\n`;
		settingsContent += `Defender_Movement_Directionality_Percent\t${simState.config.defender.movement.directionality * 100}\n`;
		settingsContent += `Defender_Replication_Reward_Lyses_per_Reward\t${simState.config.defender.replicationReward.lysesPerReward}\n`;
		settingsContent += `Defender_Replication_Reward_Mean_min\t${simState.config.defender.replicationReward.mean}\n`;
		settingsContent += `Defender_Replication_Reward_Range_min\t${simState.config.defender.replicationReward.range}\n`;
		settingsContent += `Defender_Resistance_vs_Prey_Toxin_NL_Percent\t${simState.config.defender.sensitivity.preyToxinNLResistanceChance * 100}\n`;
		settingsContent += `Defender_Resistance_vs_Prey_Toxin_L_Percent\t${simState.config.defender.sensitivity.preyToxinLResistanceChance * 100}\n`;
		settingsContent += `Defender_Prey_Toxin_NL_Threshold\t${simState.config.defender.sensitivity.preyToxinNLThreshold}\n`;
		settingsContent += `Defender_Prey_Toxin_L_Threshold\t${simState.config.defender.sensitivity.preyToxinLThreshold}\n`;
		settingsContent += `Defender_Prey_Toxin_NL_Absorption_Rate_Percent\t${simState.config.defender.sensitivity.preyToxinNLAbsorptionRate * 100}\n`;
		settingsContent += `Defender_Prey_Toxin_L_Absorption_Rate_Percent\t${simState.config.defender.sensitivity.preyToxinLAbsorptionRate * 100}\n`;


		// CPRG Reporter Settings
		settingsContent += `CPRG_Initial_Substrate_Units\t${simState.config.cprg.initialSubstrate}\n`;
		settingsContent += `CPRG_LacZ_kcat_Units_per_min_per_LacZ\t${simState.config.cprg.k_cat}\n`;
		settingsContent += `CPRG_LacZ_Km_Units\t${simState.config.cprg.Km}\n`;

		return settingsContent;
	}

	function downloadSettingsAsTSV() {
		updateConfigFromUI(true); 
		
		const settingsContent = generateSettingsTSV();
		
		const blob = new Blob([settingsContent], { type: 'text/tab-separated-values;charset=utf-8;' });
		const link = document.createElement("a");
		if (link.download !== undefined) {
			const url = URL.createObjectURL(blob);
			link.setAttribute("href", url);
			link.setAttribute("download", "t6ss_simulation_settings.tsv");
			link.style.visibility = 'hidden';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
		}
	}

function promptForBatchSave(dataType) {
    const overlay = document.getElementById('batchSaveModalOverlay');
    const title = document.getElementById('batchSaveModalTitle');
    const body = document.getElementById('batchSaveModalBody');
    const confirmBtn = document.getElementById('confirmBatchSaveButton');

    let titleText = "", bodyText = "";
    switch (dataType) {
        case 'Images':
            titleText = "Image Buffer Full";
            bodyText = "The image buffer has reached its capacity. Click below to save the current batch of images and continue the simulation.";
            break;
        case 'History':
            titleText = "History Buffer Full";
            bodyText = "The history memory limit has been reached. Click below to save the current history segment and continue the simulation.";
            break;
        case 'ArenaStates':
            titleText = "Arena State Buffer Full";
            bodyText = "The arena state buffer has reached its capacity. Click below to save the current batch of arena layouts and continue the simulation.";
            break;
    }
    title.textContent = titleText;
    body.innerHTML = `<p>${bodyText}</p>`;
    
    // The main click handler, now async
    const clickListener = async () => {
        // Disable button to prevent multiple saves
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Saving...';

        try {
            // Perform the correct save action.
            // The download functions will resume the simulation automatically.
            switch (dataType) {
                case 'Images':
                    await downloadImagesAsZIP(true);
                    break;
                case 'History':
                    await saveFullSimulationToFile(true);
                    break;
                case 'ArenaStates':
                    await downloadArenaStatesAsZIP(true);
                    break;
            }
        } catch (error) {
            console.error(`Batch save for ${dataType} failed:`, error);
            // If saving fails, we must manually re-enable UI and show the error
            startButton.disabled = false;
            pauseButton.disabled = true;
            stepButton.disabled = false;
            showInfoAlert(`Save failed: ${error.message}`, "Error");
        } finally {
            // This code runs whether the save succeeded or failed
            overlay.classList.add('hidden');
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Save & Continue';
        }
    };

    // Use { once: true } to ensure the listener only fires once and is self-cleaning.
    // We must first clone the button to remove any previous listeners before adding a new one.
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    newConfirmBtn.addEventListener('click', clickListener, { once: true });

    // Finally, show the modal.
    overlay.classList.remove('hidden');
}

async function getDirectoryHandle() {
    // If we already have a handle for this session, just return it instantly.
    if (simState.directoryHandle) {
        return simState.directoryHandle;
    }

    // If not, and the browser supports the API, prompt the user.
    if ('showDirectoryPicker' in window) {
        try {
            console.log("Directory handle not found. Prompting user...");
            // The one-time prompt to the user happens HERE.
            const handle = await window.showDirectoryPicker({
				id: 'bft6-simulation-saves', 
				mode: 'readwrite',
		        startIn: 'documents'
			});
            simState.directoryHandle = handle; // Store the handle for all future saves in this session.
            return handle;
        } catch (err) {
            console.warn("User cancelled directory selection.", err);
            simState.directoryHandle = null; // Ensure it's null if they cancel
            return null;
        }
    }
    
    // Return null if the API is not supported.
    return null;
}

async function saveFile(blob, fileName, { useDirectoryHandle = true, preApprovedHandle = null } = {}) {
    let handle = preApprovedHandle;

    // If no handle was passed in, try to get one.
    // This maintains the original "get-or-prompt" behavior.
    if (!handle && useDirectoryHandle && 'showDirectoryPicker' in window) {
        handle = await getDirectoryHandle();
    }

    // Now, proceed based on whether we have a handle.
    if (handle) {
        // Modern Way: We have a handle, so save silently to the directory.
        try {
            const fileHandle = await handle.getFileHandle(fileName, { create: true });
            const writable = await fileHandle.createWritable();
            await writable.write(blob);
            await writable.close();
            console.log(`Successfully saved to directory: ${fileName}`);
        } catch (err) {
            console.error(`Error saving file via File System Access API:`, err);
            // Fallback to single download if there's an error with the handle
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        }
    } else {
        // Fallback Way: No handle exists, trigger a standard "Save As..." prompt.
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }
}

async function downloadImagesAsZIP(isMidSimBatch = false, andClearBuffer = false) {
    const button = document.getElementById('saveAllArchivesButton'); // Use the main button for reference
    if (button && !isMidSimBatch) {
        button.disabled = true; // Still disable the button in the report modal
    }

    if (simState.capturedImagesDataURLs.length === 0) {
        if (!isMidSimBatch) await showInfoAlert("No images are currently buffered to download.", "No Images");
        if (button && !isMidSimBatch) { button.disabled = false; }
        return;
    }

    // 1. Get permission FIRST, while the user click is "trusted".
    const handle = await getDirectoryHandle();

    if (isMidSimBatch) {
        const confirmBtn = document.getElementById('confirmBatchSaveButton');
        if (confirmBtn) confirmBtn.textContent = 'Packaging Images... Please Wait';
    }

    // 2. NOW do the slow work.
    if (button && !isMidSimBatch) button.textContent = 'Packaging Images...';
    await new Promise(resolve => setTimeout(resolve, 0));
    
    // Chunking parameters
    const chunkLimitMB = simState.config.exports.sizeThresholdForZip || 100;
    const chunkLimitBytes = chunkLimitMB * 1024 * 1024;

    const db = await getDB();
    
    let currentZip = new JSZip();
    let currentZipSize = 0;
    let zipIndex = 1;
    let firstStepInZip = null;
    let lastStepInZip = null;
    const processedSteps = [];

    for (let i = 0; i < simState.capturedImagesDataURLs.length; ) {
        let batchRefs = [];
        let accumulatedSize = 0;
        let j = i;
        
        while (j < simState.capturedImagesDataURLs.length) {
            const ref = simState.capturedImagesDataURLs[j];
            const size = ref.sizeBytes || (1024 * 1024); // Fallback estimate (1MB) if undefined
            
            // If accumulated size plus this image exceeds the limit, stop adding to this batch
            if (batchRefs.length > 0 && accumulatedSize + size >= chunkLimitBytes) {
                break;
            }
            batchRefs.push(ref);
            accumulatedSize += size;
            j++;
        }

        const stepsToFetch = batchRefs.filter(ref => ref.isOffloaded).map(ref => ref.step);
        let dbBatchMap = new Map();
        
        if (stepsToFetch.length > 0) {
            dbBatchMap = await db.getImagesBySteps(stepsToFetch);
        }

        for (let j = 0; j < batchRefs.length; j++) {
            const imgRef = batchRefs[j];
            let dataURL = null;
            if (!imgRef.isOffloaded) {
                dataURL = imgRef.dataURL;
            } else {
                dataURL = dbBatchMap.get(imgRef.step);
            }
            if (!dataURL) continue;

            if (firstStepInZip === null) firstStepInZip = imgRef.step;
            lastStepInZip = imgRef.step;
            processedSteps.push(imgRef.step);

            const base64Data = dataURL.substring(dataURL.indexOf(',') + 1);
            currentZip.file(`image_${String(imgRef.step).padStart(5, '0')}.png`, base64Data, { base64: true });
            currentZipSize += dataURL.length;

            const overallIndex = i + j;
            const percent = Math.round((overallIndex / simState.capturedImagesDataURLs.length) * 100);
            updateSaveProgress(percent, `Packaging Images: ${percent}%`);

            // If we reached the size limit, or it is the last image, write the ZIP
            if (currentZipSize >= chunkLimitBytes || overallIndex === simState.capturedImagesDataURLs.length - 1) {
                const content = await currentZip.generateAsync({ type: "blob", compression: "STORE" });
                const fileName = `${simState.runTimestamp || generateTimestamp()}_images_steps_${String(firstStepInZip).padStart(5, '0')}_to_${String(lastStepInZip).padStart(5, '0')}_part${zipIndex}.zip`;
                
                await saveFile(content, fileName, { preApprovedHandle: handle });

                // Reset ZIP parameters
                currentZip = new JSZip();
                currentZipSize = 0;
                firstStepInZip = null;
                zipIndex++;
            }
        }
        i = j; // Move the outer loop index forward to the next unbatched item
    }
    updateSaveProgress(null, "Images saved successfully!");

    if (isMidSimBatch || andClearBuffer) {
        simState.capturedImagesDataURLs = [];
        simState.capturedImagesTotalSize = 0;
        // Delete processed images from IndexedDB
        for (const step of processedSteps) {
            await db.deleteImage(step);
        }
    }

    if (isMidSimBatch) {
        startButton.click();
    } else if (button) {
        button.textContent = 'Save All Data';
        button.disabled = false;
    }
}


async function downloadArenaStatesAsZIP(isMidSimBatch = false, andClearBuffer = false) {
    const button = document.getElementById('saveAllArchivesButton');
    if (button && !isMidSimBatch) {
        button.disabled = true;
    }

    if (simState.capturedArenaStatesTSV.length === 0) {
        if (!isMidSimBatch) await showInfoAlert("No arena states were saved to download.", "No Data");
        if (button && !isMidSimBatch) { button.disabled = false; }
        return;
    }

    // --- NEW LOGIC ---
    const handle = await getDirectoryHandle();
	
    if (isMidSimBatch) {
        const confirmBtn = document.getElementById('confirmBatchSaveButton');
        if (confirmBtn) confirmBtn.textContent = 'Packaging States... Please Wait';
    }

    if (button && !isMidSimBatch) button.textContent = 'Packaging States...';
    await new Promise(resolve => setTimeout(resolve, 0));

    // Chunking parameters
    const chunkLimitMB = simState.config.arenaStateBuffer.sizeLimitMB || 50;
    const chunkLimitBytes = chunkLimitMB * 1024 * 1024;
    const db = await getDB();
    
    let currentZip = new JSZip();
    let currentZipSize = 0;
    let zipIndex = 1;
    let firstStepInZip = null;
    let lastStepInZip = null;
    const processedSteps = [];

    for (let i = 0; i < simState.capturedArenaStatesTSV.length; ) {
        let batchRefs = [];
        let accumulatedSize = 0;
        let j = i;
        
        while (j < simState.capturedArenaStatesTSV.length) {
            const ref = simState.capturedArenaStatesTSV[j];
            const size = ref.sizeBytes || (50 * 1024); // Fallback estimate (50KB) if undefined
            
            if (batchRefs.length > 0 && accumulatedSize + size >= chunkLimitBytes) {
                break;
            }
            batchRefs.push(ref);
            accumulatedSize += size;
            j++;
        }

        const stepsToFetch = batchRefs.filter(ref => ref.isOffloaded).map(ref => ref.step);
        let dbBatchMap = new Map();
        
        if (stepsToFetch.length > 0) {
            dbBatchMap = await db.getArenaStatesBySteps(stepsToFetch);
        }

        for (let k = 0; k < batchRefs.length; k++) {
            const stateRef = batchRefs[k];
            let tsvData = null;
            if (!stateRef.isOffloaded) {
                tsvData = stateRef.tsvData;
            } else {
                tsvData = dbBatchMap.get(stateRef.step);
            }
            if (!tsvData) continue;

            if (firstStepInZip === null) firstStepInZip = stateRef.step;
            lastStepInZip = stateRef.step;
            processedSteps.push(stateRef.step);

            currentZip.file(`arena_state_step_${String(stateRef.step).padStart(5, '0')}.tsv`, tsvData);
            currentZipSize += tsvData.length;

            const overallIndex = i + k;
            const percent = Math.round((overallIndex / simState.capturedArenaStatesTSV.length) * 100);
            updateSaveProgress(percent, `Packaging States: ${percent}%`);

            if (currentZipSize >= chunkLimitBytes || overallIndex === simState.capturedArenaStatesTSV.length - 1) {
                const content = await currentZip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } });
                const fileName = `${simState.runTimestamp || generateTimestamp()}_arena_states_steps_${String(firstStepInZip).padStart(5, '0')}_to_${String(lastStepInZip).padStart(5, '0')}_part${zipIndex}.zip`;
                
                await saveFile(content, fileName, { preApprovedHandle: handle });

                currentZip = new JSZip();
                currentZipSize = 0;
                firstStepInZip = null;
                zipIndex++;
            }
        }
        i = j; // Move the outer loop index forward to the next unbatched item
    }
    updateSaveProgress(null, "Arena states saved successfully!");

    if (isMidSimBatch || andClearBuffer) {
        simState.capturedArenaStatesTSV = [];
        simState.capturedArenaStatesTSVTotalSize = 0;
        // Delete processed arena states from IndexedDB
        for (const step of processedSteps) {
            await db.deleteArenaState(step);
        }
    }

    if (isMidSimBatch) {
        startButton.click();
    } else if (button) {
        button.textContent = 'Save All Data';
        button.disabled = false;
    }
}


async function saveFullSimulationToFile(isBatch = false) {
    const button = document.getElementById('saveAllArchivesButton');
    if (button && !isBatch) {
        button.disabled = true;
    }

    const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
    if (!simState.config.historyEnabled || allKeys.length === 0) {
        if (!isBatch) await showInfoAlert("Full history saving is not enabled or no history has been recorded.", "Cannot Save Session");
        if (button && !isBatch) {
            button.disabled = false;
        }
        return;
    }

    // Get the handle and provide user feedback.
    const handle = await getDirectoryHandle();
    if (isBatch) {
        const confirmBtn = document.getElementById('confirmBatchSaveButton');
        if (confirmBtn) confirmBtn.textContent = 'Packaging History... Please Wait';
    }
    if (button && !isBatch) button.textContent = 'Packaging History...';
    await new Promise(resolve => setTimeout(resolve, 0));

    const firstStep = allKeys[0];
    const lastStep = allKeys[allKeys.length - 1];
    const fileName = `${simState.runTimestamp || generateTimestamp()}_history_steps_${String(firstStep).padStart(5, '0')}_to_${String(lastStep).padStart(5, '0')}.bft6`;

    // Stream the history file sequentially to keep a tiny memory footprint.
    let writableStream = null;
    const blobChunks = [];

    if (handle) {
        try {
            const fileHandle = await handle.getFileHandle(fileName, { create: true });
            writableStream = await fileHandle.createWritable();
        } catch (err) {
            console.error("Could not create writable stream, falling back to Blob chunks:", err);
            writableStream = null;
        }
    }

    let hasStreamError = false;
    let usingBlobFallback = (writableStream === null); // Record if we START in fallback mode

    async function writeChunk(data) {
        if (hasStreamError) return false;

        if (writableStream) {
            try {
                await writableStream.write(data);
                return true;
            } catch (err) {
                console.error("Writable stream write error. Aborting save.", err);
                hasStreamError = true;
                simState.directoryHandle = null; // force fresh handle next time
                try {
                    await writableStream.abort();
                } catch(e) {}
                writableStream = null;
                return false;
            }
        } else if (usingBlobFallback) {
            blobChunks.push(data);
            return true;
        }
        return false;
    }

    const db = await getDB();
    
    // Outer MsgPack map has 4 keys: "schema_version", "cell_schema", "settingsTSV", "history"
    await writeChunk(new Uint8Array([0x84])); // 0x84 represents a fixmap with 4 entries

    // 1. schema_version -> 3
    await writeChunk(msgpack.encode("schema_version"));
    await writeChunk(msgpack.encode(3));

    // 2. cell_schema -> CELL_SCHEMA
    await writeChunk(msgpack.encode("cell_schema"));
    await writeChunk(msgpack.encode(CELL_SCHEMA));

    // 3. settingsTSV -> generateSettingsTSV()
    await writeChunk(msgpack.encode("settingsTSV"));
    await writeChunk(msgpack.encode(generateSettingsTSV()));

    // 4. history -> Array of N frames
    await writeChunk(msgpack.encode("history"));

    const N = allKeys.length;
    if (N < 16) {
        if (!(await writeChunk(new Uint8Array([0x90 | N])))) return;
    } else if (N < 65536) {
        if (!(await writeChunk(new Uint8Array([0xdc, (N >> 8) & 0xff, N & 0xff])))) return;
    } else {
        if (!(await writeChunk(new Uint8Array([0xdd, (N >> 24) & 0xff, (N >> 16) & 0xff, (N >> 8) & 0xff, N & 0xff])))) return;
    }

    // Use a fixed chunk size of 100 to prevent aggressive memory usage that causes crashes
    const batchStepCount = 100;
    
    console.log(`Saving history in batches of ${batchStepCount} steps`);
    
    // Write frames in batches
    for (let i = 0; i < N; i += batchStepCount) {
        const batchKeys = allKeys.slice(i, i + batchStepCount);
        
        // Find which keys in this batch need to be fetched from DB
        const dbKeys = [];
        const ramFrames = new Map();
        for (const key of batchKeys) {
            const frame = simState.optimizedHistoryFrames.get(key);
            if (frame && !frame.isOffloaded) {
                ramFrames.set(key, frame);
            } else {
                dbKeys.push(key);
            }
        }
        
        // Fetch offloaded frames in a single transaction
        let dbFrames = new Map();
        if (dbKeys.length > 0) {
            try {
                dbFrames = await getHistoryFramesBatch(db, dbKeys);
            } catch (err) {
                console.error("Error fetching history batch from IndexedDB:", err);
            }
        }
        
        // Encode all frames in the batch
        const encodedChunks = [];
        for (const key of batchKeys) {
            const frame = ramFrames.get(key) || dbFrames.get(key);
            if (frame) {
                encodedChunks.push(msgpack.encode(frame));
            }
        }
        
        // Combine all encoded frames in this batch and write as one big chunk
        if (encodedChunks.length > 0) {
            let totalLength = 0;
            for (const chunk of encodedChunks) {
                totalLength += chunk.length;
            }
            const combinedChunk = new Uint8Array(totalLength);
            let offset = 0;
            for (const chunk of encodedChunks) {
                combinedChunk.set(chunk, offset);
                offset += chunk.length;
            }
            
            const success = await writeChunk(combinedChunk);
            if (!success) {
                break; // Stop immediately if there's an error
            }
        }
        
        const percent = Math.min(100, Math.round(((i + batchKeys.length) / N) * 100));
        updateSaveProgress(percent, `Saving History: ${percent}%`);
        // Yield to prevent thread locking
        await new Promise(resolve => setTimeout(resolve, 0));
    }

    // Complete saving process
    if (hasStreamError) {
        updateSaveProgress(null, null);
        await showInfoAlert("An error occurred while writing to disk. Make sure you have enough free space and that the file is not locked.", "Save Failed");
        if (button && !isBatch) button.disabled = false;
        return;
    }

    if (writableStream) {
        try {
            await writableStream.close();
            console.log(`Successfully stream-saved single history file: ${fileName}`);
        } catch (err) {
            console.error("Writable stream close error:", err);
            updateSaveProgress(null, null);
            await showInfoAlert(`The file was successfully written, but your browser failed to finalize it (often due to antivirus scans timing out on massive files). \n\nIf you see a '.crswap' file in your folder, your data is safe! Simply rename that file to:\n\n${fileName}\n\nand it will work perfectly.`, "Finalization Error");
            if (button && !isBatch) button.disabled = false;
            return;
        }
    } else {
        const singleFileBlob = new Blob(blobChunks, { type: 'application/octet-stream' });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(singleFileBlob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        console.log(`Successfully downloaded single history file via Blob fallback: ${fileName}`);
    }
    updateSaveProgress(null, "History saved successfully!");

    // Clear the main buffer right away if this is a batch save.
    if (isBatch) {
        simState.history = [];
        simState.optimizedHistoryFrames = new Map();
        simState.capturedHistoryTotalSize = 0;
        await db.clearHistory();
    }

    if (isBatch) {
        startButton.click();
    } else if (button) {
        button.textContent = 'Save All Data';
        button.disabled = false;
    }
}


async function exportCurrentStepState() {
    const button = document.getElementById('exportCurrentStepStateButton');

    try {
        button.disabled = true;
        button.textContent = 'Generating...';

        let stateSource;
        let sourceDescription = 'live_state';
        let rngCountValue;
        let rngCountType;

        if (simState.isScrubbing) {
            const slider = document.getElementById('timeTravelSlider');
            const stepIndex = parseInt(slider.value, 10);
            const optimizedState = await getHistoryFrame(stepIndex);
            
            if (!optimizedState) {
                showInfoAlert("Could not find the historical state to export.", "Error");
                return;
            }
            
            stateSource = rehydrateOptimizedStep(optimizedState);
            sourceDescription = 'history_scrub';

            // Check if the historical state contains the specific RNG count for that step
            if (stateSource.rngDrawCountAtStep !== undefined) {
                rngCountValue = stateSource.rngDrawCountAtStep;
                rngCountType = 'historical'; // It's a true snapshot
            } else {
                // This is an older history file, so we must use the live count
                rngCountValue = simState.rngDrawCount;
                rngCountType = 'current'; 
            }

        } else {
            // We are exporting the current, live state
            stateSource = simState;
            rngCountValue = simState.rngDrawCount;
            rngCountType = 'current';
        }

        const exportObject = {
            metadata: {
                exportTimestamp: new Date().toISOString(),
                simulationStepCount: stateSource.simulationStepCount,
                simulationSeed: simulationSeedInput.value,
                rngDrawCount: {
                    value: rngCountValue,
                    type: rngCountType // Explicitly states the source
                },
                source: sourceDescription
            },
			settingsTSV: generateSettingsTSV(),
            state: {
                nextCellId: stateSource.nextCellId,
                cumulativeFirings: stateSource.cumulativeFirings,
                cumulativeKills: stateSource.cumulativeKills,
                cumulativeLyses: stateSource.cumulativeLyses,
                totalCPRGConverted: stateSource.totalCPRGConverted,
		        remainingCPRGSubstrate: stateSource.remainingCPRGSubstrate,
				totalActiveLacZReleased: stateSource.totalActiveLacZReleased,
                cells: Array.from(stateSource.cells.values()),
				attackerAiGrid: Array.from(stateSource.attackerAiGrid.entries()),
				preyAiGrid: Array.from(stateSource.preyAiGrid.entries()),
				preyToxinNLGrid: Array.from(stateSource.preyToxinNLGrid.entries()),
				preyToxinLGrid: Array.from(stateSource.preyToxinLGrid.entries()),
	            activeFiringsThisStep: Array.from(stateSource.activeFiringsThisStep.entries())
            }
        };

        const jsonString = JSON.stringify(exportObject, (key, value) =>
            value === Infinity ? "Infinity" : value,
        2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const fileName = `bft6_state_step_${stateSource.simulationStepCount}_seed_${simulationSeedInput.value}.json`;
        
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", fileName);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

    } catch (error) {
        console.error("Error during state export:", error);
        showInfoAlert(`An error occurred during export: ${error.message}`, "Export Failed");
    } finally {
        button.disabled = false;
        button.textContent = 'Export Step';
    }
}


async function importStepStateFromFile() {
    // --- The confirmation modal logic is correct ---
    try {
        await showConfirmationModal(
            "This will overwrite all current settings and clear the arena to load the state from the file. Are you sure you want to continue?",
            "Import Simulation State?",
            "Import"
        );
    } catch (e) {
        console.log("Import cancelled by user.");
        return;
    }

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,application/json';

    fileInput.onchange = e => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = async (event) => { // Make the onload function async
                const button = document.getElementById('importStepStateButton');
                try {
                    button.disabled = true;
                    button.textContent = 'Importing...';

                    const fileContent = event.target.result;
                    const loadedObject = JSON.parse(fileContent);

                    // --- Validation, Settings Import, and State Reset are correct ---
                    if (!loadedObject.metadata || !loadedObject.settingsTSV || !loadedObject.state) {
                        throw new Error("Invalid state file. Missing required sections.");
                    }
                    importSettingsFromTSV(loadedObject.settingsTSV);
                    updateConfigFromUI(true);
                    await resetSimulationState(); // This resets rngDrawCount to 0

                    // --- Rehydration and State Restoration are correct ---
                    const rehydratedState = rehydrateOptimizedStep(loadedObject);
                    restoreSimStateFromHistoryObject(rehydratedState);

                    // --- 5. RNG SYNCHRONIZATION (NEW AND CRITICAL) ---
					// This robustly checks for the RNG count from either a .bft6 history frame or a .json metadata object
					const targetRngCount = rehydratedState.rngDrawCountAtStep !== undefined 
						? rehydratedState.rngDrawCountAtStep 
						: (loadedObject.metadata && loadedObject.metadata.rngDrawCount ? loadedObject.metadata.rngDrawCount.value : 0);

                    const currentRngCount = simState.rngDrawCount; // Will be 0 after reset
                    const numbersToBurn = targetRngCount - currentRngCount;
                    
					synchronizeRNG(targetRngCount);
                    
                    // --- 6. Final UI Update ---
                    updateUiFromState(rehydratedState);
                    updateButtonStatesAndUI();
                    simState.isInitialized = true;
                    showInfoAlert(`Successfully imported and synchronized state from step ${rehydratedState.simulationStepCount}.`, "Import Complete");

                } catch (error) {
                    console.error("Failed to import step state file:", error);
                    showInfoAlert(`Error importing file: ${error.message}`, "Import Error");
                } finally {
                    button.disabled = false;
                    button.textContent = 'Import Step';
                }
            };
            reader.readAsText(file);
        }
    };
    fileInput.click();
}

async function handleSaveAllData() {
    const button = document.getElementById('saveAllArchivesButton');
    const statusDiv = document.getElementById('saveStatusMessage');
    
    button.disabled = true;
    button.textContent = 'Saving...';
    
    try {
        updateSaveProgress(0, 'Preparing saves...');

        if (simState.historicalData.length > 0) {
            updateSaveProgress(0, 'Saving simulation data...');
            // This function saves the file but does NOT clear the data from memory.
            await downloadDataAsTSV();
        }
 
        if (simState.capturedImagesDataURLs.length > 0) {
            await downloadImagesAsZIP(false, true); 
        }

        if (simState.capturedArenaStatesTSV.length > 0) {
            await downloadArenaStatesAsZIP(false, false); 
        }

        if (simState.optimizedHistoryFrames.size > 0) {
            await saveFullSimulationToFile(false);
        }

        updateSaveProgress(null, 'All archives saved successfully!');

    } catch (err) {
        console.error("An error occurred during 'Save All' sequence:", err);
        updateSaveProgress(null, `An error occurred: ${err.message}`);
    } finally {
        button.disabled = false;
        button.textContent = 'Save All Data';
    }
}

async function loadFullSimulationFromFile(fileInputData) { // can be File, Blob or ArrayBuffer
    try {
        simState.importSessionCancelled = false;
        simState.isImportingSession = true;
        updateButtonStatesAndUI();

        if (cancelImportSessionButton) {
            cancelImportSessionButton.disabled = false;
            cancelImportSessionButton.textContent = "Stop & Save History Loaded";
        }
        updateImportSessionProgress(0, "Initializing session import...");

        let blob = fileInputData;
        if (fileInputData instanceof ArrayBuffer) {
            blob = new Blob([fileInputData]);
        }

        const textDecoder = new TextDecoder("utf-8");
        let sharedDataView = null;

        // 1. Recursive MsgPack decoder supporting core schema structures
        function decodeMsgPackPart(bytes, offset) {
            let pos = offset;
            if (pos >= bytes.length) {
                throw new RangeError("Out of bounds");
            }
            const type = bytes[pos];
            if (type === undefined) {
                throw new RangeError("Out of bounds");
            }
            
            if (type <= 0x7f) return { value: type, bytesRead: 1 };
            if (type >= 0xe0) return { value: type - 0x100, bytesRead: 1 };
            
            if (type >= 0x80 && type <= 0x8f) {
                const size = type & 0x0f;
                pos += 1;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }
            if (type >= 0x90 && type <= 0x9f) {
                const size = type & 0x0f;
                pos += 1;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type >= 0xa0 && type <= 0xbf) {
                const length = type & 0x1f;
                if (pos + 1 + length > bytes.length) throw new RangeError("Out of bounds");
                pos += 1;
                const strBytes = bytes.subarray(pos, pos + length);
                const str = textDecoder.decode(strBytes);
                return { value: str, bytesRead: 1 + length };
            }
            if (type === 0xc0) return { value: null, bytesRead: 1 };
            if (type === 0xc2) return { value: false, bytesRead: 1 };
            if (type === 0xc3) return { value: true, bytesRead: 1 };
            
            if (type === 0xcb) {
                if (pos + 9 > bytes.length) throw new RangeError("Out of bounds");
                if (!sharedDataView || sharedDataView.buffer !== bytes.buffer) {
                    sharedDataView = new DataView(bytes.buffer);
                }
                const val = sharedDataView.getFloat64(bytes.byteOffset + pos + 1, false);
                return { value: val, bytesRead: 9 };
            }
            if (type === 0xcc) {
                if (pos + 2 > bytes.length) throw new RangeError("Out of bounds");
                return { value: bytes[pos + 1], bytesRead: 2 };
            }
            if (type === 0xcd) {
                if (pos + 3 > bytes.length) throw new RangeError("Out of bounds");
                return { value: (bytes[pos + 1] << 8) | bytes[pos + 2], bytesRead: 3 };
            }
            if (type === 0xce) {
                if (pos + 5 > bytes.length) throw new RangeError("Out of bounds");
                const val = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                return { value: val, bytesRead: 5 };
            }
            if (type === 0xd0) {
                if (pos + 2 > bytes.length) throw new RangeError("Out of bounds");
                return { value: new Int8Array([bytes[pos + 1]])[0], bytesRead: 2 };
            }
            if (type === 0xd1) {
                if (pos + 3 > bytes.length) throw new RangeError("Out of bounds");
                return { value: new Int16Array([(bytes[pos + 1] << 8) | bytes[pos + 2]])[0], bytesRead: 3 };
            }
            if (type === 0xd2) {
                if (pos + 5 > bytes.length) throw new RangeError("Out of bounds");
                return { value: new Int32Array([(bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]])[0], bytesRead: 5 };
            }
            if (type === 0xd9) {
                if (pos + 2 > bytes.length) throw new RangeError("Out of bounds");
                const length = bytes[pos + 1];
                if (pos + 2 + length > bytes.length) throw new RangeError("Out of bounds");
                pos += 2;
                const strBytes = bytes.subarray(pos, pos + length);
                const str = textDecoder.decode(strBytes);
                return { value: str, bytesRead: 2 + length };
            }
            if (type === 0xda) {
                if (pos + 3 > bytes.length) throw new RangeError("Out of bounds");
                const length = (bytes[pos + 1] << 8) | bytes[pos + 2];
                if (pos + 3 + length > bytes.length) throw new RangeError("Out of bounds");
                pos += 3;
                const strBytes = bytes.subarray(pos, pos + length);
                const str = textDecoder.decode(strBytes);
                return { value: str, bytesRead: 3 + length };
            }
            if (type === 0xdb) {
                if (pos + 5 > bytes.length) throw new RangeError("Out of bounds");
                const length = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                if (pos + 5 + length > bytes.length) throw new RangeError("Out of bounds");
                pos += 5;
                const strBytes = bytes.subarray(pos, pos + length);
                const str = textDecoder.decode(strBytes);
                return { value: str, bytesRead: 5 + length };
            }
            if (type === 0xdc) {
                if (pos + 3 > bytes.length) throw new RangeError("Out of bounds");
                const size = (bytes[pos + 1] << 8) | bytes[pos + 2];
                pos += 3;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type === 0xdd) {
                if (pos + 5 > bytes.length) throw new RangeError("Out of bounds");
                const size = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                pos += 5;
                const arr = [];
                for (let i = 0; i < size; i++) {
                    const res = decodeMsgPackPart(bytes, pos);
                    pos += res.bytesRead;
                    arr.push(res.value);
                }
                return { value: arr, bytesRead: pos - offset };
            }
            if (type === 0xde) {
                if (pos + 3 > bytes.length) throw new RangeError("Out of bounds");
                const size = (bytes[pos + 1] << 8) | bytes[pos + 2];
                pos += 3;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }
            if (type === 0xdf) {
                if (pos + 5 > bytes.length) throw new RangeError("Out of bounds");
                const size = ((bytes[pos + 1] << 24) | (bytes[pos + 2] << 16) | (bytes[pos + 3] << 8) | bytes[pos + 4]) >>> 0;
                pos += 5;
                const map = {};
                for (let i = 0; i < size; i++) {
                    const keyRes = decodeMsgPackPart(bytes, pos);
                    pos += keyRes.bytesRead;
                    const valRes = decodeMsgPackPart(bytes, pos);
                    pos += valRes.bytesRead;
                    map[keyRes.value] = valRes.value;
                }
                return { value: map, bytesRead: pos - offset };
            }
            
            throw new Error(`Unsupported MsgPack type byte: 0x${type.toString(16)}`);
        }

        // 2. Sliding window helper to slice and read the file sequentially
        let filePos = 0;
        const fileSize = blob.size;
        const defaultBlockSize = 10 * 1024 * 1024; // 10MB read block size
        let currentBuffer = new Uint8Array(0);
        let currentBufferOffset = 0;

        async function ensureBytes(requiredBytes) {
            const remainingBuffered = currentBuffer.length - currentBufferOffset;
            if (remainingBuffered >= requiredBytes) {
                return;
            }
            const readSize = Math.max(defaultBlockSize, requiredBytes);
            const slice = blob.slice(filePos, filePos + readSize);
            const buffer = await slice.arrayBuffer();
            
            const newBuffer = new Uint8Array(remainingBuffered + buffer.byteLength);
            newBuffer.set(currentBuffer.subarray(currentBufferOffset));
            newBuffer.set(new Uint8Array(buffer), remainingBuffered);
            
            filePos += buffer.byteLength;
            currentBuffer = newBuffer;
            currentBufferOffset = 0;
        }

        let lastSuccessfulFrameSize = 10000;

        async function readMsgPackPart() {
            await ensureBytes(9);
            const type = currentBuffer[currentBufferOffset];
            
            let estimatedSize = 1;
            if (type >= 0xa0 && type <= 0xbf) estimatedSize = 1 + (type & 0x1f);
            else if (type === 0xcb) estimatedSize = 9;
            else if (type === 0xcc) estimatedSize = 2;
            else if (type === 0xcd) estimatedSize = 3;
            else if (type === 0xce) estimatedSize = 5;
            else if (type === 0xd0) estimatedSize = 2;
            else if (type === 0xd1) estimatedSize = 3;
            else if (type === 0xd2) estimatedSize = 5;
            else if (type === 0xd9) {
                await ensureBytes(2);
                estimatedSize = 2 + currentBuffer[currentBufferOffset + 1];
            } else if (type === 0xda) {
                await ensureBytes(3);
                estimatedSize = 3 + ((currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2]);
            } else if (type === 0xdb) {
                await ensureBytes(5);
                estimatedSize = 5 + (((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0);
            } else {
                // Large objects like maps/arrays: start estimate with the size of the last successfully parsed object
                estimatedSize = Math.max(10000, lastSuccessfulFrameSize);
            }

            await ensureBytes(estimatedSize);
            
            while (true) {
                try {
                    const result = decodeMsgPackPart(currentBuffer, currentBufferOffset);
                    const bytesRead = result.bytesRead;
                    currentBufferOffset += bytesRead;
                    if (bytesRead > 100) {
                        lastSuccessfulFrameSize = bytesRead;
                    }
                    return result.value;
                } catch (err) {
                    if (err.message.includes("out of bounds") || err instanceof RangeError) {
                        // Protect RAM: if the entire remainder of the file has already been loaded,
                        // doubling estimatedSize and retrying will result in an infinite loop/OOM crash.
                        const remainingFileBytes = fileSize - filePos;
                        if (remainingFileBytes <= 0) {
                            throw new RangeError("Out of bounds: Truncated or corrupted session file");
                        }

                        estimatedSize *= 2;
                        if (estimatedSize > fileSize) {
                            throw err;
                        }
                        await ensureBytes(estimatedSize);
                    } else {
                        throw err;
                    }
                }
            }
        }

        // 3. Decode the Outer Map Header
        await ensureBytes(9);
        const mapType = currentBuffer[currentBufferOffset];
        let mapSize = 0;
        if (mapType >= 0x80 && mapType <= 0x8f) {
            mapSize = mapType & 0x0f;
            currentBufferOffset += 1;
        } else if (mapType === 0xde) {
            mapSize = (currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2];
            currentBufferOffset += 3;
        } else if (mapType === 0xdf) {
            mapSize = ((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0;
            currentBufferOffset += 5;
        } else {
            throw new Error("Invalid session file: outer object is not a Map.");
        }

        let settingsTSV = null;
        let cellSchema = CELL_SCHEMA;
        let numFrames = 0;

        // 4. Extract TSV Settings first to initialize the board
        for (let entry = 0; entry < mapSize; entry++) {
            if (simState.importSessionCancelled) break;
            const key = await readMsgPackPart();
            if (key === "schema_version") {
                const version = await readMsgPackPart();
                if (version < 3) throw new Error("Outdated session file version.");
            } else if (key === "cell_schema") {
                cellSchema = await readMsgPackPart();
            } else if (key === "settingsTSV") {
                settingsTSV = await readMsgPackPart();
                
                if (simState.optimizedHistoryFrames.size === 0) {
                    console.log("Loading settings from stream...");
                    await initializeBlankSlate();
                    importSettingsFromTSV(settingsTSV);
                    updateConfigFromUI(true);
                    
                    const newFileSeed = settingsTSV.split('\n').find(l => l.startsWith("Simulation_Seed"))?.split('\t')[1]?.trim();
                    simState.runTimestamp = newFileSeed || generateTimestamp();
                } else {
                    // Additive loading: Validate that Seed and Arena Radius match
                    const lines = settingsTSV.split('\n');
                    const fileSeed = lines.find(l => l.startsWith("Simulation_Seed"))?.split('\t')[1]?.trim();
                    const radiusLine = lines.find(l => l.startsWith("Arena_Radius"));
                    const fileRadius = radiusLine ? parseInt(radiusLine.split('\t')[1]?.trim(), 10) : null;
                    
                    const currentSeed = simulationSeedInput.value;
                    const currentRadius = simState.config.hexGridActualRadius;
                    
                    if (fileSeed !== currentSeed || (fileRadius !== null && fileRadius !== currentRadius)) {
                        throw new Error(`Session mismatch. The file's Seed (${fileSeed}) or Arena Radius (${fileRadius}) does not match the current Seed (${currentSeed}) or Arena Radius (${currentRadius}).`);
                    }
                }
            } else if (key === "history") {
                await ensureBytes(9);
                const arrayType = currentBuffer[currentBufferOffset];
                if (arrayType >= 0x90 && arrayType <= 0x9f) {
                    numFrames = arrayType & 0x0f;
                    currentBufferOffset += 1;
                } else if (arrayType === 0xdc) {
                    numFrames = (currentBuffer[currentBufferOffset + 1] << 8) | currentBuffer[currentBufferOffset + 2];
                    currentBufferOffset += 3;
                } else if (arrayType === 0xdd) {
                    numFrames = ((currentBuffer[currentBufferOffset + 1] << 24) | (currentBuffer[currentBufferOffset + 2] << 16) | (currentBuffer[currentBufferOffset + 3] << 8) | currentBuffer[currentBufferOffset + 4]) >>> 0;
                    currentBufferOffset += 5;
                } else {
                    throw new Error("Invalid session file: 'history' field is not an Array.");
                }

                console.log(`Stream-decoding ${numFrames} history frames directly to database...`);
                const db = await getDB();
                
                let batch = [];
                const batchSize = 100;

                for (let frameIndex = 0; frameIndex < numFrames; frameIndex++) {
                    if (simState.importSessionCancelled) {
                        // Write any pending batch to IndexedDB before stopping
                        if (batch.length > 0) {
                            const transaction = db.db.transaction("history", "readwrite");
                            const store = transaction.objectStore("history");
                            
                            for (const stepObj of batch) {
                                store.put({ step: stepObj.simulationStepCount, data: stepObj });
                            }

                            await new Promise((resolve, reject) => {
                                transaction.oncomplete = () => resolve();
                                transaction.onerror = (e) => reject(e.target.error);
                            });

                            batch = [];
                        }
                        break;
                    }

                    const optimizedStep = await readMsgPackPart();
                    batch.push(optimizedStep);
                    
                    const lightweightStep = { ...optimizedStep };
                    lightweightStep.isOffloaded = true;
                    lightweightStep.cells = [];
                    lightweightStep.attackerAiGrid = [];
                    lightweightStep.preyAiGrid = [];
                    lightweightStep.preyToxinNLGrid = [];
                    lightweightStep.preyToxinLGrid = [];
                    simState.optimizedHistoryFrames.set(optimizedStep.simulationStepCount, lightweightStep);

                    // If batch is full, or it is the last frame, write to IndexedDB in a single transaction
                    if (batch.length >= batchSize || frameIndex === numFrames - 1) {
                        const transaction = db.db.transaction("history", "readwrite");
                        const store = transaction.objectStore("history");
                        
                        for (const stepObj of batch) {
                            store.put({ step: stepObj.simulationStepCount, data: stepObj });
                        }

                        await new Promise((resolve, reject) => {
                            transaction.oncomplete = () => resolve();
                            transaction.onerror = (e) => reject(e.target.error);
                        });

                        batch = []; // Clear batch to free memory

                        // Update progress & yield control to prevent memory exhaustion and freeze
                        const percent = Math.round(((frameIndex + 1) / numFrames) * 100);
                        updateImportSessionProgress(percent, `Imported ${frameIndex + 1}/${numFrames} frames (${percent}%)`);
                        await new Promise(resolve => setTimeout(resolve, 0)); // Allows garbage collection & UI repaint
                    }
                }
            } else {
                await readMsgPackPart(); // Skip unknown key values
            }
        }

        console.log(`Successfully stream-loaded ${numFrames} frames directly into IndexedDB.`);

        // 5. Update UI to reflect loaded state
        simState.isInitialized = true;
        updateButtonStatesAndUI();
        updateRenderRangeInputs(true);
        updateTimeTravelSlider();
        
        // Find the very last step in our newly merged history to display
        const allKeys = [...simState.optimizedHistoryFrames.keys()];
        const lastStepKey = allKeys.length > 0 ? allKeys.reduce((a, b) => a > b ? a : b) : 0;
        const lastOptimizedState = await getHistoryFrame(lastStepKey);

        if (lastOptimizedState) {
            const lastRehydratedState = rehydrateOptimizedStep(lastOptimizedState);
            restoreSimStateFromHistoryObject(lastRehydratedState);
            updateUiFromState(lastRehydratedState);
            const targetRngCount = lastOptimizedState.rngDrawCountAtStep || 0;
            initializeSeededRNG(simulationSeedInput.value);
            synchronizeRNG(targetRngCount);
        } else {
            drawGrid();
            updateStats();
        }

        updateImportSessionProgress(null, null); // Hide progress indicator
        if (simState.importSessionCancelled) {
            await showInfoAlert("Import stopped. Loaded steps saved successfully!", "Stopped");
        } else {
            await showInfoAlert("Full simulation session loaded directly to DB successfully.", "Session Loaded");
        }

    } catch (e) {
        console.error("Failed to load session file:", e);
        updateImportSessionProgress(null, null);
        await showInfoAlert(`Error loading session: ${e.message}`, "Load Error");
    } finally {
        simState.isImportingSession = false;
        updateButtonStatesAndUI();
    }
}

	async function handleLoadArenaStateToManual() {
		if (!simState.capturedArenaStatesTSV || simState.capturedArenaStatesTSV.length === 0) {
			await showInfoAlert("No arena states available to load.", "Load Error");
			return;
		}

		const stepNumberStr = loadStepNumberInput.value; // Get value from the input field
		const stepNumber = parseInt(stepNumberStr);

		const minStep = parseInt(loadStepNumberInput.min); // Get min from the input's attribute
		const maxStep = parseInt(loadStepNumberInput.max); // Get max from the input's attribute

		if (isNaN(stepNumber) || stepNumber < minStep || stepNumber > maxStep) {
			await showInfoAlert(`Invalid step number. Please enter a number between ${minStep} and ${maxStep}.`, "Invalid Input");
			loadStepNumberInput.focus(); // Focus the input for easy correction
			return;
		}

		const tsvData = await getArenaStateFrame(stepNumber);
		const foundState = tsvData ? { step: stepNumber, tsvData: tsvData } : null;

		if (!foundState || !foundState.tsvData) {
			// This condition should ideally not be met if stepNumber is validated against min/max 
			// derived from actually available capturedArenaStatesTSV
			await showInfoAlert(`Arena state for step ${stepNumber} could not be retrieved. Please check the step number.`, "Load Error");
			return;
		}

		// 1. Reset simulation to a blank slate. This also calls updateConfigFromUI(true).
		await initializeBlankSlate();

		// 2. Explicitly activate manual setup mode
		simState.manualSetupActive = true;
		simState.selectedManualCellType = 'prey'; // Default placement tool
		updateButtonStatesAndUI(); // Update UI immediately to reflect manual mode and selected tool

		// 3. Use the existing import function for manual arena.
		importManualArenaFromTSV(foundState.tsvData); // This handles parsing and populating

		// 4. Close all modals
		reportModalOverlay.classList.add('hidden');
		graphModalOverlay.classList.add('hidden');
		presetsModalOverlay.classList.add('hidden');
		if (literatureModalOverlay) literatureModalOverlay.classList.add('hidden'); // New

		window.scrollTo({ top: canvasContainer.offsetTop - 20 || 0, behavior: 'smooth' });

		simulationErrorDisplay.textContent = `Arena from step ${stepNumber} loaded into Manual Placement mode.`;
		simulationErrorDisplay.classList.remove('hidden');
		simulationErrorDisplay.style.color = 'green';
		if (!globalThis.__HEADLESS_CLI__) {
			setTimeout(() => {
				simulationErrorDisplay.classList.add('hidden');
				simulationErrorDisplay.style.color = 'red'; // Reset color for actual errors
			}, 4000);
		}
	}
	
	function importSettingsFromTSV(fileContent) {
		const importedKeys = new Set();
		if (typeof parameterToElementIdMap === 'undefined') {
			console.error("CRITICAL: parameterToElementIdMap is not defined for settings import.");
			simulationErrorDisplay.textContent = "Error: Settings map not found.";
			simulationErrorDisplay.classList.remove('hidden');
			return { importedKeys, settingsImportedCount: 0, failedParseCount: 0 }; // Indicate failure or no action
		}

		const lines = fileContent.split('\n');
		const expectedHeader = "Parameter\tValue";
		let headerProcessed = false;
		let settingsImportedCount = 0;
		let failedParseCount = 0;
		const unknownKeys = [];
	    const importStatusDiv = document.getElementById('importStatusMessage');

		// Clear previous messages and errors
		if (importStatusDiv) importStatusDiv.innerHTML = '';

		let radiusPotentiallyChanged = false;

		simulationErrorDisplay.classList.add('hidden');

		for (const line of lines) {
			const trimmedLine = line.trim();
			if (!trimmedLine || trimmedLine.startsWith("#")) continue;

			if (!headerProcessed) {
				if (trimmedLine.toLowerCase() === expectedHeader.toLowerCase()) {
					headerProcessed = true;
					continue;
				} else {
					simulationErrorDisplay.textContent = "Invalid settings TSV header. Expected 'Parameter\tValue'.";
					simulationErrorDisplay.classList.remove('hidden');
					console.error("Invalid TSV header for settings import. Found: ", trimmedLine);
					return { importedKeys, settingsImportedCount, failedParseCount };
				}
			}

			const parts = trimmedLine.split('\t');
			if (parts.length === 2) {
				let paramName = parts[0].trim();
				let valueFromFile = parts[1].trim();

				// Convert legacy parameters
				if (paramName === "Prey_Toxin_QS_Regulated") {
					paramName = "Prey_Toxin_Trigger_Mode";
					valueFromFile = (valueFromFile.toLowerCase() === 'true' || valueFromFile === '1') ? 'qs' : 'standard';
				} else if (paramName === "Prey_Toxin_Activation_Mode") {
					paramName = "Prey_Toxin_Trigger_Mode";
					if (valueFromFile === 'constitutive' || valueFromFile === 'stochastic') {
						valueFromFile = 'standard';
					} else if (valueFromFile === 'toxin') {
						valueFromFile = 'attacker';
					}
				}

				if (paramName === "Data_Table_Record_Rate") {
					const parsedRate = parseInt(valueFromFile, 10);
					if (!Number.isNaN(parsedRate) && parsedRate >= 1) {
						globalThis.__settingsDataTableRecordRate = parsedRate;
						if (simState && simState.config) {
							simState.config.dataTableRecordRate = parsedRate;
						}
						importedKeys.add(paramName);
						settingsImportedCount++;
					} else {
						console.warn(`Import: Invalid value "${valueFromFile}" for parameter "${paramName}".`);
						failedParseCount++;
					}
					continue;
				}

				const elementId = parameterToElementIdMap[paramName];

				if (elementId) {
					const element = document.getElementById(elementId);
					if (element) {
						updateInputElement(elementId, valueFromFile, true);
						importedKeys.add(paramName);
						settingsImportedCount++;
						if (elementId === 'arenaGridRadiusInput') {
							radiusPotentiallyChanged = true;
						}
					} else {
						console.warn(`Import: Element ID "${elementId}" not found for parameter "${paramName}".`);
						failedParseCount++;
					}
				} else {
					console.warn(`Import: Unknown parameter "${paramName}" in settings file.`);
					unknownKeys.push(paramName);
					failedParseCount++;
				}
			} else {
				console.warn(`Import: Skipping malformed line in settings TSV: "${trimmedLine}".`);
				failedParseCount++;
			}
		}

		if (!headerProcessed && lines.filter(l => l.trim() && !l.startsWith("#")).length > 0) {
			simulationErrorDisplay.textContent = "Settings TSV file seems to be missing the header or is empty.";
			simulationErrorDisplay.classList.remove('hidden');
			return { importedKeys, settingsImportedCount, failedParseCount };
		}

		if (importStatusDiv && (settingsImportedCount > 0 || failedParseCount > 0)) {
			let message = `Successfully recognized ${settingsImportedCount} parameters.`;
			let messageColor = 'text-green-600';

			if (failedParseCount > 0) {
				message += ` (Could not parse ${failedParseCount}).`;
				messageColor = 'text-yellow-700';
			}
			
			importStatusDiv.textContent = message;
			importStatusDiv.className = `text-xs text-center mt-2 ${messageColor}`;

			if (!globalThis.__HEADLESS_CLI__) {
				setTimeout(() => { if (importStatusDiv) importStatusDiv.innerHTML = ''; }, 6000);
			}
		}
	
		if (settingsImportedCount > 0) {
			const seedFromSettings = simulationSeedInput.value;
			initializeSeededRNG(seedFromSettings);
			updateConfigFromUI(true);
			drawGrid();
			updateStats();
			updateButtonStatesAndUI();
			console.log(`${settingsImportedCount} settings imported. Config updated.`);
		} else if (headerProcessed) {
			simulationErrorDisplay.textContent = "No valid settings were found or applied from the file.";
			simulationErrorDisplay.classList.remove('hidden');
		}
		return { importedKeys, settingsImportedCount, failedParseCount, unknownKeys };
	}
	
	importSettingsButton.addEventListener('click', () => {
		const fileInput = document.createElement('input');
		fileInput.type = 'file';
		fileInput.accept = '.tsv,text/tab-separated-values';

		fileInput.onchange = e => {
			const file = e.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = (event) => {
					try {
						importSettingsFromTSV(event.target.result);
					} catch (error) {
						// This catch is for unexpected errors during the import process itself
						console.error("Critical error during settings import process:", error);
						simulationErrorDisplay.textContent = `Critical error importing settings: ${error.message}. Check console.`;
						simulationErrorDisplay.classList.remove('hidden');
					}
				};
				reader.onerror = (error) => {
					console.error("Error reading settings file:", error);
					simulationErrorDisplay.textContent = "Error reading settings file.";
					simulationErrorDisplay.classList.remove('hidden');
				};
				reader.readAsText(file);
			}
		};
		fileInput.click();
	});
	
	// New: Function to import arena state for manual placement
	function importManualArenaFromTSV(fileContent) {
		if (!simState.manualSetupActive) {
			console.warn("Arena import attempted outside of manual setup mode.");
			simulationErrorDisplay.textContent = "Arena import is only available during manual placement.";
			simulationErrorDisplay.classList.remove('hidden');
			if (!globalThis.__HEADLESS_CLI__) {
				setTimeout(() => simulationErrorDisplay.classList.add('hidden'), 3000);
			}
			return;
		}
		console.log("Importing manual arena state...");

		let placedCount = 0;
		let failedCount = 0;
		const statusDiv = document.getElementById('arenaImportStatusMessage');
		if(statusDiv) statusDiv.innerHTML = ''; // Clear previous messages

		const lines = fileContent.split('\n');
		const expectedHeader = "q\tr\ttype";
		let headerProcessed = false;

		for (const line of lines) {
			const trimmedLine = line.trim();
			if (!trimmedLine) continue; // Skip empty lines

			if (!headerProcessed) {
				if (trimmedLine.toLowerCase() === expectedHeader.toLowerCase()) {
					headerProcessed = true;
					continue;
				} else {
					simulationErrorDisplay.textContent = "Invalid TSV header. Expected 'q	r	type'.";
					simulationErrorDisplay.classList.remove('hidden');
					console.error("Invalid TSV header for arena import.");
					// Optional: clear cells again if some were added before header check failed, though unlikely here.
					simState.cells.clear();
					drawGrid(); updateStats(); updateButtonStatesAndUI();
					return;
				}
			}

			const parts = trimmedLine.split('\t');
			if (parts.length === 3) {
				const q = parseInt(parts[0]);
				const r = parseInt(parts[1]);
				const type = parts[2].trim().toLowerCase();

				if (!isNaN(q) && !isNaN(r) && ['attacker', 'prey', 'defender', 'barrier'].includes(type)) {
					if (isWithinHexBounds(q, r, simState.config.hexGridActualRadius)) {
						const key = `${q},${r}`;
						// It's good practice to remove any cell that might be at the target location already
						// if multiple lines in TSV try to define the same spot. Last one wins.
						simState.cells.delete(key);
						const cell = new Cell(q, r, type, `${type}-${simState.nextCellId++}`);
						simState.cells.set(key, cell);
						placedCount++;
					} else {
						console.warn(`Cell at ${q},${r} is out of bounds for current arena radius.`);
						failedCount++;

					}
				} else {
					console.warn(`Invalid cell data in TSV: q=${parts[0]}, r=${parts[1]}, type=${parts[2]}`);
					failedCount++;
				}
			} else {
				 console.warn(`Skipping malformed TSV line for arena import: ${trimmedLine}`);
 				 failedCount++;
			}
		}

		if (!headerProcessed && lines.filter(l => l.trim()).length > 0) {
			 simulationErrorDisplay.textContent = "TSV file for arena import seems to be missing the header 'q	r	type'.";
			 simulationErrorDisplay.classList.remove('hidden');
			 simState.cells.clear(); // Clear any partially imported cells
		}

		// New: Display the summary message
		if (statusDiv && (placedCount > 0 || failedCount > 0)) {
			let message = `Placed ${placedCount} cells.`;
			let messageColor = 'text-green-600';
			if (failedCount > 0) {
				message += ` (${failedCount} positions failed).`;
				messageColor = 'text-yellow-700';
			}
			statusDiv.textContent = message;
			statusDiv.className = `text-xs text-center mt-2 ${messageColor}`;
			if (!globalThis.__HEADLESS_CLI__) {
				setTimeout(() => { if (statusDiv) statusDiv.innerHTML = ''; }, 6000);
			}
		}

		drawGrid();
		updateStats();
		updateButtonStatesAndUI(); // Crucial to update button states like 'Clear All' or 'Finalize'
		console.log("Arena state imported into manual placement mode.");
	}

	// New: Event listener for importing arena state in manual mode
	importManualArenaButton.addEventListener('click', () => {
		if (!simState.manualSetupActive) return;
		const fileInput = document.createElement('input');
		fileInput.type = 'file';
		fileInput.accept = '.tsv,text/tab-separated-values';
		fileInput.onchange = e => {
			const file = e.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = (event) => {
					try {
						importManualArenaFromTSV(event.target.result);
					} catch (error) {
						console.error("Error importing manual arena:", error);
						simulationErrorDisplay.textContent = `Error importing arena: ${error.message}`;
						simulationErrorDisplay.classList.remove('hidden');
					}
				};
				reader.onerror = (error) => {
					console.error("Error reading arena file:", error);
					simulationErrorDisplay.textContent = "Error reading arena file.";
					simulationErrorDisplay.classList.remove('hidden');
				};
				reader.readAsText(file);
			}
		};
		fileInput.click();
	});

	// New: Event listener for exporting current arena state in manual mode
	exportManualArenaButton.addEventListener('click', async () => {
		if (!simState.manualSetupActive || simState.cells.size === 0) return;
		const tsvContent = captureCurrentArenaStateTSV(simState.cells);
		const blob = new Blob([tsvContent], { type: 'text/tab-separated-values;charset=utf-8;' });
		const link = document.createElement("a");
		if (link.download !== undefined) {
			const url = URL.createObjectURL(blob);
			link.setAttribute("href", url);
			link.setAttribute("download", "manual_arena_layout.tsv");
			link.style.visibility = 'hidden';
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
		} else {
			await showInfoAlert("TSV download not supported by your browser.", "Download Not Supported");
		}
	});

	if (exportSettingsButtonMain) {
		exportSettingsButtonMain.addEventListener('click', downloadSettingsAsTSV);
	}

	if (renderFromHistoryButton) {
		renderFromHistoryButton.addEventListener('click', renderImagesFromHistory);
	}
	if (cancelRenderButton) {
		cancelRenderButton.addEventListener('click', () => {
			simState.renderCancelled = true;
			cancelRenderButton.disabled = true;
			cancelRenderButton.textContent = "Stopping...";
		});
	}

	resetSimulationButton.addEventListener('click', async () => {
		try {
			await showConfirmationModal("Are you sure you want to reset the simulation? This will generate a new random seed and clear the arena.", "Reset Simulation?", "Reset");
			
			const newSeed = generateNewSeed();
			simulationSeedInput.value = newSeed;
			
			simState.areCellsInSync = true; // A full reset always results in a synced state
			await resetSimulationState(); // This will call initializeSeedenRNG and update buttons

		} catch (e) {
			console.log("Arena reset cancelled by user.");
		}
	});

	newSeedButton.addEventListener('click', () => {
		const newSeed = generateNewSeed();
		simulationSeedInput.value = newSeed;
		simulationSeedInput.dispatchEvent(new Event('change'));
	});


	window.addEventListener('resize', () => {
		if (!simState.isRunning) { 
			const oldLogicalRadius = simState.config.hexGridActualRadius; 
			updateConfigFromUI(true); 
			if (simState.manualSetupActive) simState.config.hexGridActualRadius = oldLogicalRadius; 

			updateMainCanvasSizing();
			drawGrid();
		} else { 
			updateMainCanvasSizing();
			drawGrid();
		}
	});

	function formatCellProperty(label, value) {
		let displayValue = value;
		if (typeof value === 'boolean') {
			displayValue = value ? 'Yes' : 'No';
		} else if (typeof value === 'number' && !Number.isInteger(value)) {
			displayValue = value.toFixed(2);
		} else if (value === null || value === undefined) {
			displayValue = 'N/A';
		}
		return `<div><span class="font-medium">${label}:</span> ${displayValue}</div>`;
	}

function updateHoverInfoPanel(q_coord, r_coord, rawStateSource) {
    if (!hoverInfoPanel || !rawStateSource) return;

    const simpleKey = `${q_coord},${r_coord}`;
    let infoHtml = `<div class="font-bold mb-1">Hex (q: ${q_coord}, r: ${r_coord})</div>`;

    if (!isWithinHexBounds(q_coord, r_coord, simState.config.hexGridActualRadius)) {
        infoHtml += "<div>Out of bounds</div>";
        hoverInfoPanel.innerHTML = infoHtml;
        simState.lastHoveredHexKey = null;
        return;
    }

    simState.lastHoveredHexKey = simpleKey;

    // --- This part is robust and correct ---
    const sourceForGrids = rawStateSource.state || rawStateSource;

    const getGridValue = (gridObj, key) => {
        if (!gridObj) return 0;
        if (typeof gridObj.getByCoords === 'function') return gridObj.getByCoords(q_coord, r_coord) || 0;
        if (typeof gridObj.get === 'function') return gridObj.get(key) || 0;
        if (Array.isArray(gridObj)) {
            const entry = gridObj.find(e => e[0] === key);
            return entry ? entry[1] : 0;
        }
        return gridObj[key] || 0;
    };

    const attackerAiConc = getGridValue(sourceForGrids.attackerAiGrid, simpleKey);
    const preyAiConc = getGridValue(sourceForGrids.preyAiGrid, simpleKey);
    const preyToxinNLConc = getGridValue(sourceForGrids.preyToxinNLGrid || sourceForGrids.preyToxinGrid, simpleKey);
    const preyToxinLConc = getGridValue(sourceForGrids.preyToxinLGrid, simpleKey);

    infoHtml += formatCellProperty("Attacker AI", attackerAiConc);
    infoHtml += formatCellProperty("Prey AI", preyAiConc);
    infoHtml += formatCellProperty("Prey NL Toxin", preyToxinNLConc);
    infoHtml += formatCellProperty("Prey L Toxin", preyToxinLConc);

    const cellsDataSource = rawStateSource.state ? rawStateSource.state.cells : rawStateSource.cells;
    let plainCellData = null;

    if (cellsDataSource && typeof cellsDataSource.getByCoords === 'function') {
        plainCellData = cellsDataSource.getByCoords(q_coord, r_coord);
    } else if (cellsDataSource instanceof Map) {
        plainCellData = cellsDataSource.get(simpleKey);
    } else if (Array.isArray(cellsDataSource)) {
        const cellSchema = rawStateSource.cell_schema || CELL_SCHEMA;
        const foundCellData = cellsDataSource.find(c => {
            if (Array.isArray(c)) {
                return c[cellSchema.indexOf('q')] === q_coord && c[cellSchema.indexOf('r')] === r_coord;
            } else { return c.q === q_coord && c.r === r_coord; }
        });
        if (foundCellData) {
            plainCellData = {};
            if (Array.isArray(foundCellData)) {
                cellSchema.forEach((key, index) => { plainCellData[key] = foundCellData[index]; });
            } else { plainCellData = foundCellData; }
        }
    }

    // --- Display Logic ---
    if (plainCellData) {
        const cell = plainCellData;
        const cellTypeStr = typeof cell.type === 'number' ? INT_TO_TYPE[cell.type] : cell.type; // This is the correct variable to use for checks
        const cellIdNum = cell.id_num !== undefined ? cell.id_num : (cell.id || 'err').split('-').pop();

        infoHtml += `<div class="mt-1.5 pt-0.5 border-t border-gray-200"></div>`;
        infoHtml += formatCellProperty("Cell ID", `${cellTypeStr}-${cellIdNum}`);
        infoHtml += formatCellProperty("Type", cellTypeStr);

        if (cellTypeStr !== 'barrier') {
            infoHtml += formatCellProperty("Dead", cell.isDead);
            infoHtml += formatCellProperty("Lysing", cell.isLysing);
            if (cell.isLysing) infoHtml += formatCellProperty("Lysis Timer", cell.lysisTimer);
            infoHtml += formatCellProperty("Eff. Gone", cell.isEffectivelyGone);
            infoHtml += formatCellProperty("Repl. CD", cell.replicationCooldown);
            infoHtml += formatCellProperty("Move CD", cell.movementCooldown);
            infoHtml += formatCellProperty("NL Toxins", cell.accumulatedNonLyticToxins);
            infoHtml += formatCellProperty("L Toxins", cell.accumulatedLyticToxins);
            infoHtml += formatCellProperty("Prey NL Toxins", (cell.accumulatedPreyToxinNL || 0).toFixed(2));
            infoHtml += formatCellProperty("Prey L Toxins", (cell.accumulatedPreyToxinL || 0).toFixed(2));
            
            // FIX: Use cellTypeStr in all following checks
            if (cellTypeStr === 'attacker' || cellTypeStr === 'defender') {
                infoHtml += formatCellProperty("Kills", cell.kills || 0);
                infoHtml += formatCellProperty("Lyses", cell.lyses || 0);
            }

            if (cellTypeStr === 'attacker') {
                infoHtml += formatCellProperty("T6SS Fire CD", cell.t6ssFireCooldownTimer);
                const qsConfig = simState.config.attacker.qs;
                const K_val = qsConfig.midpoint;
                const n_val = qsConfig.cooperativity;
                let p_active_hover = 0.0;
                if (K_val < 0) { p_active_hover = 1.0; } 
                else if (K_val === 0) { p_active_hover = (attackerAiConc > 0) ? 1.0 : 0.0; }
                else {
                    const K_pow_n = Math.pow(K_val, n_val);
                    const AI_pow_n = Math.pow(attackerAiConc, n_val);
                    if ((K_pow_n + AI_pow_n) !== 0) { p_active_hover = AI_pow_n / (K_pow_n + AI_pow_n); }
                }
                if (Number.isNaN(p_active_hover)) p_active_hover = 0.0;
                infoHtml += formatCellProperty("QS P(active)", p_active_hover.toFixed(3));

            } else if (cellTypeStr === 'defender') {
                infoHtml += formatCellProperty("Rand. Fire CD", cell.t6ssRandomFireCooldownTimer);
                infoHtml += formatCellProperty("Retaliating", cell.isRetaliating);
                if (cell.isRetaliating) {
                    infoHtml += formatCellProperty("Ret. Target", cell.retaliationTargetKey);
                    infoHtml += formatCellProperty("Ret. Left", cell.retaliationsRemainingThisBurst);
                }
                if (cell.sensedAttackFromKey) infoHtml += formatCellProperty("Sensed From", cell.sensedAttackFromKey);

            } else if (cellTypeStr === 'prey') {
                infoHtml += formatCellProperty("Capsule Layers", cell.capsuleLayers);
                if (cell.isFormingCapsule) {
                    infoHtml += formatCellProperty("Capsule CD", cell.capsuleCooldown);
                }
                const capsuleConfig = simState.config.prey.capsule;
                if (capsuleConfig.isEnabled) {
                    let p_synthesis_hover = 0.0;
                    const K_cap = capsuleConfig.midpoint;
                    const n_cap = capsuleConfig.cooperativity;
                    if (K_cap < 0) { p_synthesis_hover = 1.0; }
                    else if (K_cap === 0) { p_synthesis_hover = (preyAiConc > 0) ? 1.0 : 0.0; }
                    else {
                        const K_pow_n_cap = Math.pow(K_cap, n_cap);
                        const AI_pow_n_cap = Math.pow(preyAiConc, n_cap);
                        if ((K_pow_n_cap + AI_pow_n_cap) > 0) { p_synthesis_hover = AI_pow_n_cap / (K_pow_n_cap + AI_pow_n_cap); }
                    }
                    if (Number.isNaN(p_synthesis_hover)) p_synthesis_hover = 0.0;
                    infoHtml += formatCellProperty("Capsule P(Derepression)", p_synthesis_hover.toFixed(3));
                    infoHtml += formatCellProperty("Capsule Inherit", Boolean(capsuleConfig.inheritOnDivision));
                }
                const toxinQSConfig = simState.config.prey.toxinQS;
                if (toxinQSConfig && toxinQSConfig.isRegulated) {
                    let p_toxin_hover = 0.0;
                    const K_tox = toxinQSConfig.midpoint;
                    const n_tox = toxinQSConfig.cooperativity;
                    if (K_tox < 0) { p_toxin_hover = 1.0; }
                    else if (K_tox === 0) { p_toxin_hover = (preyAiConc > 0) ? 1.0 : 0.0; }
                    else {
                        const K_pow_n_tox = Math.pow(K_tox, n_tox);
                        const AI_pow_n_tox = Math.pow(preyAiConc, n_tox);
                        if ((K_pow_n_tox + AI_pow_n_tox) > 0) { p_toxin_hover = AI_pow_n_tox / (K_pow_n_tox + AI_pow_n_tox); }
                    }
                    if (Number.isNaN(p_toxin_hover)) p_toxin_hover = 0.0;
                    infoHtml += formatCellProperty("Toxin P(synthesis)", p_toxin_hover.toFixed(3));
                }
                infoHtml += formatCellProperty("Toxin Producer", cell.isPreyToxinProducer);
                if (cell.isPreyToxinProducer) {
                    if (simState.config.prey.releaseOnLysis) {
                        infoHtml += formatCellProperty("Internal NL Toxin", cell.internalPreyToxinNL || 0);
                        infoHtml += formatCellProperty("Internal L Toxin", cell.internalPreyToxinL || 0);
                        infoHtml += formatCellProperty("Lysis Threshold", cell.preyToxinLysisThreshold || 1000);
                    } else {
                        infoHtml += formatCellProperty("Toxin Produced", Math.round(cell.continuousToxinProduced || 0));
                        infoHtml += formatCellProperty("Max Production", cell.preyToxinLysisThreshold || 1000);
                    }
                }
            }
        }
    } else {
        infoHtml += "<div>(No cell)</div>";
    }
    hoverInfoPanel.innerHTML = infoHtml;
}

async function handleCanvasHover(event) {
    if ((!simState.isInitialized && !simState.manualSetupActive) || !hoverInfoPanel) {
        if (hoverInfoPanel) hoverInfoPanel.innerHTML = 'Initialize simulation first ...';
        simState.lastHoveredHexKey = null;
        return;
    }

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    simState.lastMouseX = x;
    simState.lastMouseY = y;

    const { q, r } = pixelToAxial(x, y, simState.config.hexRadius, simState.offsetX, simState.offsetY);

    let stateSourceForInspector = simState; // Default to the live state

    // Inspect the recorded history frame only when scrubbing or playing back history;
    // when live (running or paused at the latest step), read live simState directly in O(1).
    if (simState.isScrubbing || simState.isHistoryPlaying) {
        const slider = document.getElementById('timeTravelSlider');
        const stepIndex = parseInt(slider.value, 10);
        stateSourceForInspector = await getHistoryFrame(stepIndex);
    }
    
    // Pass the raw (or live) state source directly to the inspector
    if (stateSourceForInspector) {
        updateHoverInfoPanel(q, r, stateSourceForInspector);
    }
}

	canvas.addEventListener('mousemove', handleCanvasHover);

	// Ensure your mouseleave event is also clearing lastHoveredHexKey
	canvas.addEventListener('mouseleave', () => {
		if (hoverInfoPanel) {
			hoverInfoPanel.innerHTML = 'Mouse over the arena ...';
		}
		simState.lastHoveredHexKey = null; // Clear the stored key
		simState.lastMouseX = null;
		simState.lastMouseY = null;

	});

	// --- Keyboard Shortcuts for Simulation Control ---
    document.addEventListener('keydown', (event) => {
        // Do nothing if the user is typing in an input field.
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }

        // Do nothing if a modal is open.
        const isModalOpen = !reportModalOverlay.classList.contains('hidden') ||
                            !helpModalOverlay.classList.contains('hidden') ||
                            !literatureModalOverlay.classList.contains('hidden') ||
                            !graphModalOverlay.classList.contains('hidden') ||
                            !presetsModalOverlay.classList.contains('hidden');
        if (isModalOpen) {
            return;
        }
	    // Ignore shortcuts if Ctrl, Alt, or Meta (Cmd) keys are pressed.
		if (event.ctrlKey || event.metaKey || event.altKey) {
			return;
		}

        // Use toLowerCase() for letter keys to make them case-insensitive.
        // The .key property for arrow keys is "ArrowLeft", which becomes "arrowleft".
        switch (event.key.toLowerCase()) {
            case 's': // S for Start
                if (!startButton.disabled) {
                    event.preventDefault();
                    startButton.click();
                }
                break;

            case 'p': // P for Pause
                if (!pauseButton.disabled) {
                    event.preventDefault();
                    pauseButton.click();
                }
                break;
            
            case 'r': // R for Report (Stop & Report)
                if (!stopButton.disabled) {
                    event.preventDefault();
                    stopButton.click();
                }
                break;

            case 'o': // O for One Step Forward
                if (!stepButton.disabled) {
                    event.preventDefault();
                    stepButton.click();
                }
                break;

            // New shortcuts for Time-Travel controls
            case 'arrowleft':
                if (!historyStepBackButton.disabled) {
                    event.preventDefault();
                    historyStepBackButton.click();
                }
                break;

            case 'arrowright':
                if (!historyStepForwardButton.disabled) {
                    event.preventDefault();
                    historyStepForwardButton.click();
                }
                break;
        }
    });
	function setupTooltips() {
		const controlPanel = document.querySelector('.control-panel');
		if (!controlPanel) return;

		document.querySelectorAll('.tooltip-trigger').forEach(trigger => {
			const tooltip = trigger.querySelector('.tooltip-content');
			if (!tooltip) return;

			trigger.addEventListener('mouseenter', () => {
				// Get the positions of the trigger text and the scrolling panel
				const triggerRect = trigger.getBoundingClientRect();
				const panelRect = controlPanel.getBoundingClientRect();
				
				// Calculate the 'top' position for the tooltip.
				// It's the trigger's top, minus the panel's top, plus the scroll amount,
				// minus the tooltip's own height, minus a 10px gap.
				const newTop = (triggerRect.top - panelRect.top) + controlPanel.scrollTop - tooltip.offsetHeight - 10;

				tooltip.style.top = `${newTop}px`;
			});
		});
	}

document.getElementById('saveAllArchivesButton').addEventListener('click', handleSaveAllData);

async function initializeSimulationCore() {
    // --- Step 1: Initial UI & State Setup ---
    setupTooltips();

	applySettingsObject(SIMULATION_DEFAULTS); // Apply master defaults to the UI
	updateConfigFromUI(true); // Sync simState.config to the UI
	
	// Event Listeners for the new buttons and seed input
	resetRngButton.addEventListener('click', () => {
		if (resetRngButton.disabled) return;
		console.log("RNG sequence reset for current seed.");
		initializeSeededRNG(simulationSeedInput.value);

		if (simState.cells.size > 0) {
			simState.areCellsInSync = false;
			updateSyncAndRngButtons();
		}
	});

	resyncCellsButton.addEventListener('click', () => {
		if (resyncCellsButton.disabled) return;
		reinitializeAllCellStates();
	});

	simulationSeedInput.addEventListener('change', (event) => {
		const newSeed = event.target.value;
		console.log(`Seed changed manually to: ${newSeed}`);
		initializeSeededRNG(newSeed);

		if (simState.cells.size > 0) {
			simState.areCellsInSync = false;
			updateSyncAndRngButtons();
		}
	});

	if (resetSettingsToDefaultsButton) {
		resetSettingsToDefaultsButton.addEventListener('click', async () => {
			if (simState.isRunning) return; // Don't allow while running

			try {
				// Ask for confirmation
				await showConfirmationModal(
					"This will reset all parameters to their default values. It will NOT clear the arena or change the current seed. Are you sure?",
					"Reset All Settings?",
					"Reset"
				);
			} catch (e) {
				console.log("Reset settings cancelled.");
				return; // User cancelled
			}

			// 1. Apply the default settings object to the UI
			applySettingsObject(SIMULATION_DEFAULTS);
			
			// 2. Read the new UI values back into simState.config
			updateConfigFromUI(true);

			// 3. Mark cells as out of sync
			//    This is crucial because parameters like replication/movement time
			//    have changed, so the cells' internal states are no longer valid.
			if (simState.cells.size > 0) {
				simState.areCellsInSync = false;
				updateSyncAndRngButtons();
			}
			
			// 4. Redraw the grid (in case arena radius changed) and update stats
			drawGrid();
			updateStats();

			// 5. Show a temporary confirmation message
			const importStatusMessage = document.getElementById('importStatusMessage');
			if (importStatusMessage) {
				importStatusMessage.textContent = 'All settings have been reset to default values.';
				importStatusMessage.className = 'text-xs text-center mt-2 text-green-600';
				if (!globalThis.__HEADLESS_CLI__) {
					setTimeout(() => { if (importStatusMessage) importStatusMessage.innerHTML = ''; }, 4000);
				}
			}
		});
	}


    const initialSeed = generateNewSeed();
    simulationSeedInput.value = initialSeed;
    initializeSeededRNG(initialSeed);

    await initializeBlankSlate();
    simState.manualSetupActive = true;
    updateButtonStatesAndUI();

    // --- Step 2: Attach All Event Listeners ---
    // By attaching listeners here, they are always active regardless of URL params.
    const timeTravelSlider = document.getElementById('timeTravelSlider');
    const historyStepBackButton = document.getElementById('historyStepBackButton');
	const historyStepForwardButton = document.getElementById('historyStepForwardButton');
    if(timeTravelSlider) {
		timeTravelSlider.addEventListener('input', handleTimeTravelScrub);
	}

	if(historyStepBackButton) historyStepBackButton.addEventListener('click', () => {
		const currentValue = parseInt(timeTravelSlider.value, 10);
		const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
		// Find the largest key that is less than currentValue
		const prevKey = allKeys.reverse().find(k => k < currentValue);
		if (prevKey !== undefined) {
			timeTravelSlider.value = prevKey;
			// Manually trigger the 'input' event to update everything
			timeTravelSlider.dispatchEvent(new Event('input', { bubbles: true }));
		}
	});

	if(historyStepForwardButton) historyStepForwardButton.addEventListener('click', () => {
		const currentValue = parseInt(timeTravelSlider.value, 10);
		const allKeys = [...simState.optimizedHistoryFrames.keys()].sort((a, b) => a - b);
		// Find the smallest key that is greater than currentValue
		const nextKey = allKeys.find(k => k > currentValue);
		if (nextKey !== undefined) {
			timeTravelSlider.value = nextKey;
			// Manually trigger the 'input' event to update everything
			timeTravelSlider.dispatchEvent(new Event('input', { bubbles: true }));
		}
	});

	const exportStepButton = document.getElementById('exportCurrentStepStateButton');
	if (exportStepButton) {
		exportStepButton.addEventListener('click', exportCurrentStepState);
	}
	const importStepButton = document.getElementById('importStepStateButton');
	if (importStepButton) {
		importStepButton.addEventListener('click', importStepStateFromFile);
	}
	
	const resumeButton = document.getElementById('resumeFromStateButton');
	if(resumeButton) resumeButton.addEventListener('click', () => restoreStateForResume(false));
	
	const resumeSyncButton = document.getElementById('resumeFromStateSyncButton');
	if(resumeSyncButton) resumeSyncButton.addEventListener('click', () => restoreStateForResume(true));
	const saveSessionButton = document.getElementById('saveSessionButton');
	if(saveSessionButton) saveSessionButton.addEventListener('click', saveFullSimulationToFile);
	const loadSessionButton = document.getElementById('loadSessionButton');
	if(loadSessionButton) {
		loadSessionButton.addEventListener('click', () => {
			const fileInput = document.createElement('input');
			fileInput.type = 'file';
			fileInput.accept = '.bft6,application/octet-stream';
			fileInput.onchange = e => {
				const file = e.target.files[0];
				if(file) {
					loadFullSimulationFromFile(file);
				}
			};
			fileInput.click();
		});
	}
	if (cancelImportSessionButton) {
		cancelImportSessionButton.addEventListener('click', () => {
			simState.importSessionCancelled = true;
			cancelImportSessionButton.disabled = true;
			cancelImportSessionButton.textContent = "Stopping...";
		});
	}

	const playHistoryButton = document.getElementById('playHistoryButton');
	const stopHistoryButton = document.getElementById('stopHistoryButton');
	if (playHistoryButton) {
		playHistoryButton.addEventListener('click', playHistory);
	}
	if (stopHistoryButton) {
		stopHistoryButton.addEventListener('click', stopHistory);
	}

    // --- Step 3: URL Parameter Processing ---
    const urlParams = new URLSearchParams(window.location.search);
    const sessionURL = urlParams.get('sessionFileURL');

    if (sessionURL) {
        // High priority: Load session and then stop.
        console.log(`High priority: Loading session from URL: ${sessionURL}`);
        const fileContent = await fetchFileContent(sessionURL, "Session (.bft6)", 'arrayBuffer');
        if (fileContent) {
            loadFullSimulationFromFile(fileContent);
        }
    } else {
        // Standard parameter processing (only if no sessionFileURL)
        if (!globalThis.__HEADLESS_CLI__ || globalThis.__cliVerboseFlag) {
            console.log("No sessionFileURL found, processing other URL parameters...");
        }
        let configModifiedByUrl = false;
        let hasExplicitCellCounts = false;
        const unknownUrlKeys = [];
        let unknownPresetName = null;
        const knownMetaUrlKeys = new Set([
            'preset', 'settingsFileURL', 'arenaFileURL', 'sessionFileURL', 'cellsData',
            'Data_Table_Record_Rate', 'Video_Export_Enabled', 'Video_Export_FPS',
            'Video_Export_Preset', 'Video_Export_CRF', 'Video_Export_Pix_Fmt'
        ]);

        // Load settingsFileURL FIRST so explicit URL parameters override it identically in Browser and CLI
        let unknownTsvKeys = [];
        if (urlParams.has('settingsFileURL')) {
            configModifiedByUrl = true;
            const fileContent = await fetchFileContent(urlParams.get('settingsFileURL'), 'settingsFileURL', 'text');
            if (fileContent) {
                const importRes = importSettingsFromTSV(fileContent);
                if (importRes && Array.isArray(importRes.unknownKeys)) {
                    unknownTsvKeys = importRes.unknownKeys;
                }
                if (importRes && importRes.importedKeys) {
                    for (const k of importRes.importedKeys) {
                        if (k.includes('Initial_Count')) {
                            hasExplicitCellCounts = true;
                            break;
                        }
                    }
                }
            }
        }

        urlParams.forEach((value, key) => {
            if (key === 'preset') {
                const group = String(value).toLowerCase();
                if (!PRESET_OVERRIDES[group] && !AppConfig.presetLogic[group]) {
                    unknownPresetName = value;
                }
                applyPresetByName(value);
                hasExplicitCellCounts = false;
                configModifiedByUrl = true;
            } else {
                const elementId = parameterToElementIdMap[key];
                if (elementId) {
                    updateInputElement(elementId, value, true);
                    configModifiedByUrl = true;
                    if (key.includes('Initial_Count')) hasExplicitCellCounts = true;
                } else if (knownMetaUrlKeys.has(key)) {
                    configModifiedByUrl = true;
                } else {
                    unknownUrlKeys.push(key);
                }
            }
        });

        globalThis.__lastUrlValidationInfo = { unknownUrlKeys, unknownPresetName, unknownTsvKeys };

        if (urlParams.has('arenaFileURL')) {
            const fileContent = await fetchFileContent(urlParams.get('arenaFileURL'), 'arenaFileURL', 'text');
            if (fileContent) {
                 simState.manualSetupActive = true;
                 importManualArenaFromTSV(fileContent);
                 simState.manualSetupActive = false;
            }
        }
        if (urlParams.has('cellsData')) {
            const value = urlParams.get('cellsData');
            if (value) {
                updateConfigFromUI(true);
                const { operations } = parseQrCellString(value);
                operations.forEach(op => {
                    if (isWithinHexBounds(op.q, op.r, simState.config.hexGridActualRadius)) {
                        const key = `${op.q},${op.r}`;
                        if (op.action === 'remove') {
                            simState.cells.delete(key);
                        } else {
                            simState.cells.set(key, new Cell(op.q, op.r, op.type, `${op.type}-qrurl-${simState.nextCellId++}`));
                        }
                    }
                });
            }
        }

        if (configModifiedByUrl) {
            if (!globalThis.__HEADLESS_CLI__ || globalThis.__cliVerboseFlag) {
                console.log("Finalizing UI state after processing URL parameters.");
            }

            if (!hasExplicitCellCounts && simState.activePresetConfig && simState.activePresetConfig.group && simState.activePresetConfig.group !== 'custom') {
                const currentRadius = parseInt(arenaGridRadiusInput.value, 10);
                if (!isNaN(currentRadius)) {
                    // Update the active preset config to use the final parsed radius
                    simState.activePresetConfig.brArenaRadius = currentRadius;
                    simState.activePresetConfig.densityArenaRadius = currentRadius;
                    simState.activePresetConfig.defenseArenaRadius = currentRadius;
                    simState.activePresetConfig.movementArenaRadius = currentRadius;
                    simState.activePresetConfig.preyToxinArenaRadius = currentRadius;
                    simState.activePresetConfig.titfortatArenaRadius = currentRadius;
                    simState.activePresetConfig.contactKinArenaRadius = currentRadius;
                    simState.activePresetConfig.capsuleArenaRadius = currentRadius;
                    simState.activePresetConfig.sensitivityArenaRadius = currentRadius;
                    simState.activePresetConfig.attackerQSArenaRadius = currentRadius;
                    simState.activePresetConfig.predationArenaRadius = currentRadius;
                }
                const presetLogicHandler = AppConfig.presetLogic[simState.activePresetConfig.group]?.handler;
                if (presetLogicHandler) {
                    // Re-run handler math to adjust cell counts to the new radius without overwriting other URL params
                    presetLogicHandler(simState.activePresetConfig);
                }
            }
            updateConfigFromUI(true);
			simState.remainingCPRGSubstrate = simState.config.cprg.initialSubstrate;

            if (globalThis.__HEADLESS_CLI__ && typeof validateSimulationConfig === 'function') {
                const earlyValidation = validateSimulationConfig(simState.config, {
                    strict: Boolean(globalThis.cliStrictFlag),
                    unknownKeys: [...unknownUrlKeys, ...unknownTsvKeys],
                    unknownPreset: unknownPresetName,
                    hasCustomArenaCells: simState.cells.size > 0 && Boolean(globalThis.__cliArenaFilePath || urlParams.has('cellsData') || urlParams.has('arenaFileURL'))
                });
                globalThis.__earlyValidationResult = earlyValidation;
                if (earlyValidation.errors.length > 0) {
                    return;
                }
            }

            const preRadius = simState.config.hexGridActualRadius;
            if (!Number.isInteger(preRadius) || preRadius < 1) {
                if (!globalThis.__HEADLESS_CLI__ && simulationErrorDisplay) {
                    simulationErrorDisplay.textContent = `Invalid Arena_Radius (${preRadius}): must be an integer >= 1.`;
                    simulationErrorDisplay.classList.remove('hidden');
                }
            } else {
                if (simState.cells.size === 0) {
                    // Check if we should populate
                    const totalRequested = simState.config.attacker.initialCount + 
                                           simState.config.prey.initialCount + 
                                           simState.config.defender.initialCount;
                    
                    if (totalRequested > 0) {
                        // Apply the seed from the URL or the preset default
                        initializeSeededRNG(simulationSeedInput.value);
                        ensureDataStructuresSize();
                        populateCellsRandomly();
                        simState.isInitialized = true;
                    }
                } else {
                    // Ensure custom arenas (arenaFileURL / cellsData) apply Simulation_Seed deterministically
                    initializeSeededRNG(simulationSeedInput.value);
                    reinitializeAllCellStates();
                    simState.isInitialized = true;
                }

                drawGrid();
                updateStats();
                updateButtonStatesAndUI();
            }

            if (!globalThis.__HEADLESS_CLI__ && typeof validateSimulationConfig === 'function') {
                const { errors, warnings } = validateSimulationConfig(simState.config, {
                    strict: false,
                    unknownKeys: unknownUrlKeys,
                    unknownPreset: unknownPresetName
                });
                for (const w of warnings) console.warn(`[Config Warning] ${w}`);
                if (errors.length > 0 && simulationErrorDisplay) {
                    simulationErrorDisplay.textContent = errors[0];
                    simulationErrorDisplay.classList.remove('hidden');
                }
            }
        }
    }

	const shareButton = document.getElementById('shareConfigurationButton');
	if (shareButton) {
		shareButton.addEventListener('click', generateShareableLink);
	}



    // --- Step 4: Final UI Polish ---
    switchCellParamsTab('attacker');
    setActivePresetGroup(`presetGroup${simState.activePresetConfig.group.charAt(0).toUpperCase() + simState.activePresetConfig.group.slice(1)}`);
    window.dispatchEvent(new Event('resize'));
}

function _levenshteinDistance(a, b) {
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
        }
    }
    return dp[m][n];
}

function validateSimulationConfig(config, options = {}) {
    const strict = Boolean(options.strict);
    const unknownKeys = Array.isArray(options.unknownKeys) ? options.unknownKeys : [];
    const unknownPreset = options.unknownPreset || null;
    const hasCustomArenaCells = Boolean(options.hasCustomArenaCells);
    const errors = [];
    const warnings = [];

    const validPresets = Object.keys(typeof PRESET_OVERRIDES !== 'undefined' ? PRESET_OVERRIDES : {});
    if (unknownPreset) {
        errors.push(`Unknown preset '${unknownPreset}'. Valid presets: ${validPresets.join(', ')}.`);
    }

    const R = config.hexGridActualRadius;
    if (!Number.isInteger(R) || R < 1) {
        errors.push(`Arena_Radius must be an integer >= 1 (received: ${R}).`);
    }

    const totalMins = config.simulationControl ? config.simulationControl.totalSimulationMinutes : NaN;
    if (!Number.isInteger(totalMins) || totalMins <= 0) {
        errors.push(`Simulation_Duration_Minutes must be an integer > 0 (received: ${totalMins}).`);
    }

    const initCounts = [
        ['Attacker_Initial_Count', config.attacker?.initialCount],
        ['Prey_Initial_Count', config.prey?.initialCount],
        ['Defender_Initial_Count', config.defender?.initialCount]
    ];
    for (const [name, cnt] of initCounts) {
        if (!Number.isFinite(cnt) || cnt < 0) {
            warnings.push(`${name} must be >= 0 (received: ${cnt}).`);
        }
    }
    if (Number.isInteger(R) && R >= 1 && !hasCustomArenaCells) {
        const totalArenaSpaces = 3 * R * (R + 1) + 1;
        const initSum = (config.attacker?.initialCount || 0) + (config.prey?.initialCount || 0) + (config.defender?.initialCount || 0);
        if (initSum > totalArenaSpaces) {
            warnings.push(`Total initial cell count (${initSum}) exceeds arena capacity (${totalArenaSpaces} hexes at R=${R}); excess cells will fail placement.`);
        }
    }

    const diffChecks = [
        ['Attacker_QS_Diffusion_Rate', config.attacker?.qs?.diffusionRate],
        ['Prey_QS_Diffusion_Rate', config.prey?.qs?.diffusionRate],
        ['Prey_Toxin_NL_Diffusion_Rate', config.prey?.toxinNL?.diffusionRate],
        ['Prey_Toxin_L_Diffusion_Rate', config.prey?.toxinL?.diffusionRate]
    ];
    for (const [name, val] of diffChecks) {
        if (!Number.isFinite(val) || val < 0 || val > 0.166) {
            errors.push(`${name} must be within [0, 0.166] (received: ${val}; >1/6 violates positivity on a 6-neighbor hex grid).`);
        }
    }

    const validParamKeys = (typeof parameterToElementIdMap !== 'undefined') ? Object.keys(parameterToElementIdMap) : [];
    for (const k of unknownKeys) {
        let bestKey = null, bestDist = 5;
        for (const candidate of validParamKeys) {
            const d = _levenshteinDistance(k.toLowerCase(), candidate.toLowerCase());
            if (d < bestDist) {
                bestDist = d;
                bestKey = candidate;
            }
        }
        const hint = bestKey ? ` Did you mean "${bestKey}"?` : '';
        warnings.push(`Unknown parameter "${k}" ignored.${hint}`);
    }

    const repChecks = [
        ['Attacker_Replication', config.attacker?.replication],
        ['Prey_Replication', config.prey?.replication],
        ['Defender_Replication', config.defender?.replication]
    ];
    for (const [label, rep] of repChecks) {
        if (rep && Number.isFinite(rep.mean) && rep.mean >= 0) {
            if (rep.mean < 15 || (rep.mean - (rep.range || 0)) < 15) {
                warnings.push(`${label} Mean (${rep.mean}) - Range (${rep.range}) is below the recommended minimum 15 min.`);
            }
        }
    }
    const rewardChecks = [
        ['Attacker_Replication_Reward', config.attacker?.replicationReward],
        ['Defender_Replication_Reward', config.defender?.replicationReward]
    ];
    for (const [label, rw] of rewardChecks) {
        if (rw && rw.lysesPerReward > 0 && Number.isFinite(rw.mean) && rw.mean !== -1) {
            if (rw.mean < 15 || (rw.mean - (rw.range || 0)) < 15) {
                warnings.push(`${label} Mean (${rw.mean}) - Range (${rw.range}) is below the recommended minimum 15 min.`);
            }
        }
    }

    const attCargo = (config.attacker?.t6ss?.nonLyticUnitsPerHit || 0) + (config.attacker?.t6ss?.lyticUnitsPerHit || 0);
    if (attCargo > 10) {
        warnings.push(`Attacker T6SS cargo NL+L (${attCargo}) exceeds the recommended physiological cap of 10 units/hit.`);
    }
    const defCargo = (config.defender?.t6ss?.nonLyticUnitsPerHit || 0) + (config.defender?.t6ss?.lyticUnitsPerHit || 0);
    if (defCargo > 10) {
        warnings.push(`Defender T6SS cargo NL+L (${defCargo}) exceeds the recommended physiological cap of 10 units/hit.`);
    }

    const cooldownPairs = [
        ['Attacker_T6SS_Fire_Cooldown', config.attacker?.t6ss?.fireCooldownMin, config.attacker?.t6ss?.fireCooldownMax],
        ['Attacker_Movement_Cooldown', config.attacker?.movement?.cooldownMin, config.attacker?.movement?.cooldownMax],
        ['Prey_Movement_Cooldown', config.prey?.movement?.cooldownMin, config.prey?.movement?.cooldownMax],
        ['Prey_Capsule_Cooldown', config.prey?.capsule?.cooldownMin, config.prey?.capsule?.cooldownMax],
        ['Defender_Movement_Cooldown', config.defender?.movement?.cooldownMin, config.defender?.movement?.cooldownMax],
        ['Defender_Random_Fire_Cooldown', config.defender?.randomFiring?.cooldownMin, config.defender?.randomFiring?.cooldownMax]
    ];
    for (const [label, cMin, cMax] of cooldownPairs) {
        if (!Number.isFinite(cMin) || !Number.isFinite(cMax) || cMin < 1 || cMax < cMin) {
            warnings.push(`${label} Min/Max (${cMin}..${cMax}) violates Min >= 1 and Max >= Min.`);
        }
    }

    const lysisDelayChecks = [
        ['Attacker_Sensitivity_Base_Lysis_Delay_min', config.attacker?.sensitivity?.baseLysisDelay],
        ['Prey_Sensitivity_vs_Att_Base_Lysis_Delay_min', config.prey?.sensitivityToAttacker?.baseLysisDelay],
        ['Prey_Sensitivity_vs_Def_Base_Lysis_Delay_min', config.prey?.sensitivityToDefender?.baseLysisDelay],
        ['Defender_Sensitivity_vs_Att_Base_Lysis_Delay_min', config.defender?.sensitivity?.baseLysisDelay]
    ];
    for (const [label, delayVal] of lysisDelayChecks) {
        if (!Number.isFinite(delayVal) || delayVal <= 0) {
            warnings.push(`${label} (${delayVal}) must be > 0.`);
        }
    }

    const fracChecks = [
        ['Attacker_T6SS_Precision_Percent', config.attacker?.t6ss?.precision],
        ['Attacker_T6SS_Contact_Sensing_Bias_Percent', config.attacker?.t6ss?.contactSensingBias],
        ['Attacker_T6SS_Kin_Exclusion_Percent', config.attacker?.t6ss?.kinExclusion],
        ['Attacker_T6SS_NL_Delivery_Chance_Percent', config.attacker?.t6ss?.nonLyticDeliveryChance],
        ['Attacker_T6SS_L_Delivery_Chance_Percent', config.attacker?.t6ss?.lyticDeliveryChance],
        ['Attacker_Movement_Probability_Percent', config.attacker?.movement?.probability],
        ['Attacker_Movement_Directionality_Percent', config.attacker?.movement?.directionality],
        ['Attacker_Movement_Prey_AI_Attraction_Percent', config.attacker?.movement?.preyAiAttraction],
        ['Attacker_QS_Degradation_Rate_Percent_per_min', config.attacker?.qs?.degradationRate],
        ['Attacker_Resistance_vs_Prey_Toxin_NL_Percent', config.attacker?.sensitivity?.preyToxinNLResistanceChance],
        ['Attacker_Resistance_vs_Prey_Toxin_L_Percent', config.attacker?.sensitivity?.preyToxinLResistanceChance],
        ['Attacker_Prey_Toxin_NL_Absorption_Rate_Percent', config.attacker?.sensitivity?.preyToxinNLAbsorptionRate],
        ['Attacker_Prey_Toxin_L_Absorption_Rate_Percent', config.attacker?.sensitivity?.preyToxinLAbsorptionRate],
        ['Prey_Resistance_vs_Att_NL_Percent', config.prey?.sensitivityToAttacker?.nonLyticResistanceChance],
        ['Prey_Resistance_vs_Att_L_Percent', config.prey?.sensitivityToAttacker?.lyticResistanceChance],
        ['Prey_Resistance_vs_Def_NL_Percent', config.prey?.sensitivityToDefender?.nonLyticResistanceChance],
        ['Prey_Resistance_vs_Def_L_Percent', config.prey?.sensitivityToDefender?.lyticResistanceChance],
        ['Prey_Movement_Probability_Percent', config.prey?.movement?.probability],
        ['Prey_Movement_Directionality_Percent', config.prey?.movement?.directionality],
        ['Prey_QS_Degradation_Rate_Percent_per_min', config.prey?.qs?.degradationRate],
        ['Prey_Toxin_NL_Degradation_Rate_Percent_per_min', config.prey?.toxinNL?.degradationRate],
        ['Prey_Toxin_L_Degradation_Rate_Percent_per_min', config.prey?.toxinL?.degradationRate],
        ['Prey_Toxin_Start_Probability_Percent', config.prey?.startProbability],
        ['Defender_Retaliation_Sense_Chance_Percent', config.defender?.retaliation?.senseChance],
        ['Defender_Random_Fire_Chance_Percent', config.defender?.randomFiring?.chance],
        ['Defender_T6SS_NL_Delivery_Chance_Percent', config.defender?.t6ss?.nonLyticDeliveryChance],
        ['Defender_T6SS_L_Delivery_Chance_Percent', config.defender?.t6ss?.lyticDeliveryChance],
        ['Defender_Resistance_vs_Att_NL_Percent', config.defender?.sensitivity?.nonLyticResistanceChance],
        ['Defender_Resistance_vs_Att_L_Percent', config.defender?.sensitivity?.lyticResistanceChance],
        ['Defender_Movement_Probability_Percent', config.defender?.movement?.probability],
        ['Defender_Movement_Directionality_Percent', config.defender?.movement?.directionality],
        ['Defender_Resistance_vs_Prey_Toxin_NL_Percent', config.defender?.sensitivity?.preyToxinNLResistanceChance],
        ['Defender_Resistance_vs_Prey_Toxin_L_Percent', config.defender?.sensitivity?.preyToxinLResistanceChance],
        ['Defender_Prey_Toxin_NL_Absorption_Rate_Percent', config.defender?.sensitivity?.preyToxinNLAbsorptionRate],
        ['Defender_Prey_Toxin_L_Absorption_Rate_Percent', config.defender?.sensitivity?.preyToxinLAbsorptionRate]
    ];
    for (const [label, frac] of fracChecks) {
        if (!Number.isFinite(frac) || frac < 0 || frac > 1) {
            warnings.push(`${label} is out of [0, 100]% bounds.`);
        }
    }
    const maxCapProt = config.prey?.capsule?.maxProtection;
    if (maxCapProt !== undefined && (!Number.isFinite(maxCapProt) || maxCapProt < 0 || maxCapProt > 100)) {
        warnings.push(`Prey_Capsule_Max_Protection_Percent (${maxCapProt}) is out of [0, 100]% bounds.`);
    }

    const triggerModeVal = config.prey?.triggerMode;
    if (triggerModeVal && !['standard', 'qs', 'attacker'].includes(triggerModeVal)) {
        warnings.push(`Invalid Prey_Toxin_Trigger_Mode '${triggerModeVal}' (expected 'standard', 'qs', or 'attacker').`);
    } else if (triggerModeVal === 'attacker') {
        const initThresh = config.prey.toxinInitiationThreshold;
        const nlDie = config.prey.sensitivityToAttacker?.nonLyticUnitsToDie;
        const nlPerHit = config.attacker?.t6ss?.nonLyticUnitsPerHit ?? 0;
        const nlDeliv = config.attacker?.t6ss?.nonLyticDeliveryChance ?? 0;
        if (!Number.isFinite(initThresh) || initThresh <= 0) {
            warnings.push(`Prey_Toxin_Trigger_Mode='attacker' has Initiation_Threshold (${initThresh}) <= 0.`);
        } else if (Number.isFinite(nlDie) && initThresh >= nlDie) {
            warnings.push(`Prey_Toxin_Trigger_Mode='attacker' has Initiation_Threshold (${initThresh}) >= Prey_Sensitivity_vs_Att_NL_Units_to_Die (${nlDie}): Prey will die before toxin production can initiate.`);
        } else if (nlPerHit <= 0 || nlDeliv <= 0) {
            warnings.push(`Prey_Toxin_Trigger_Mode='attacker' has Attacker NL delivery 0 (${nlPerHit} units/hit at ${(nlDeliv * 100).toFixed(1)}%): toxin production cannot initiate.`);
        } else if (Number.isFinite(nlDie) && nlDie > 0 && Math.ceil(Math.max(1, initThresh) / nlPerHit) * nlPerHit >= nlDie) {
            warnings.push(`Prey_Toxin_Trigger_Mode='attacker' step hit (${nlPerHit} NL/hit) jumps past Initiation_Threshold (${initThresh}) straight to lethal Prey_Sensitivity_vs_Att_NL_Units_to_Die (${nlDie}) before Prey can produce toxin.`);
        }
    } else if (triggerModeVal === 'qs') {
        if ((config.prey.qs?.productionRate || 0) <= 0) {
            warnings.push(`Prey_Toxin_Trigger_Mode='qs' has Prey_QS_Production_Rate_per_min <= 0: Prey AI stays 0 so QS toxin cannot derepress.`);
        }
        const qsK = config.prey.toxinQS?.midpoint;
        if (!Number.isFinite(qsK) || qsK < 0) {
            warnings.push(`Prey_Toxin_Trigger_Mode='qs' has Prey_Toxin_QS_Derepression_Midpoint_K (${qsK}) < 0: Hill switch stays at 1.0 (collapses to standard constitutive mode).`);
        }
    }

    if (strict && warnings.length > 0) {
        errors.push(...warnings);
        return { errors, warnings: [] };
    }
    return { errors, warnings };
}

document.addEventListener('DOMContentLoaded', initializeSimulationCore);
