import { 
  Organelle, 
  OrganSystem, 
  HospitalWard, 
  UpgradeItem, 
  GeneticPerk, 
  Achievement, 
  EncyclopediaEntry 
} from '../types/game';

export const INITIAL_ORGANELLES: Organelle[] = [
  {
    id: 'ribosome',
    name: 'Ribosome Clusters',
    bioRole: 'Translates messenger RNA into proteins essential for all cellular structure.',
    count: 0,
    baseCost: 15,
    costMultiplier: 1.15,
    baseAtpPerSec: 1,
    unlockedAtAtp: 0,
    color: '#38bdf8',
    iconName: 'Dna'
  },
  {
    id: 'mitochondria',
    name: 'Mitochondria Matrix',
    bioRole: 'The cellular powerhouse: drives oxidative phosphorylation to mass-produce ATP.',
    count: 0,
    baseCost: 100,
    costMultiplier: 1.16,
    baseAtpPerSec: 6,
    unlockedAtAtp: 60,
    color: '#f97316',
    iconName: 'Zap'
  },
  {
    id: 'endoplasmic_reticulum',
    name: 'Endoplasmic Reticulum',
    bioRole: 'Rough and smooth membrane tubes synthesizing vital lipids, steroids, and folding proteins.',
    count: 0,
    baseCost: 1100,
    costMultiplier: 1.15,
    baseAtpPerSec: 32,
    unlockedAtAtp: 800,
    color: '#a855f7',
    iconName: 'Layers'
  },
  {
    id: 'golgi_apparatus',
    name: 'Golgi Apparatus',
    bioRole: 'Packages biochemical macromolecules into transport vesicles destined for export.',
    count: 0,
    baseCost: 12000,
    costMultiplier: 1.15,
    baseAtpPerSec: 260,
    unlockedAtAtp: 8000,
    color: '#ec4899',
    iconName: 'Package'
  },
  {
    id: 'lysosome',
    name: 'Lysosome Digestors',
    bioRole: 'Contains digestive enzymes for autophagy—breaking down spent cellular debris.',
    count: 0,
    baseCost: 130000,
    costMultiplier: 1.14,
    baseAtpPerSec: 1400,
    unlockedAtAtp: 90000,
    color: '#10b981',
    iconName: 'Trash2'
  },
  {
    id: 'peroxisome',
    name: 'Peroxisome Enzymes',
    bioRole: 'Neutralizes toxic hydrogen peroxide and metabolizes long-chain fatty acids.',
    count: 0,
    baseCost: 1400000,
    costMultiplier: 1.14,
    baseAtpPerSec: 7800,
    unlockedAtAtp: 1000000,
    color: '#eab308',
    iconName: 'ShieldAlert'
  },
  {
    id: 'centrosome',
    name: 'Centrosome Spindle',
    bioRole: 'Organizes microtubules to regulate chromosome separation during active mitosis.',
    count: 0,
    baseCost: 20000000,
    costMultiplier: 1.13,
    baseAtpPerSec: 44000,
    unlockedAtAtp: 15000000,
    color: '#06b6d4',
    iconName: 'Sparkles'
  },
  {
    id: 'stem_nursery',
    name: 'Pluripotent Stem Nursery',
    bioRole: 'Self-renewing progenitor cells capable of differentiating into any tissue or organ in the human body.',
    count: 0,
    baseCost: 330000000,
    costMultiplier: 1.13,
    baseAtpPerSec: 260000,
    unlockedAtAtp: 250000000,
    color: '#f43f5e',
    iconName: 'HeartPulse'
  }
];

export const INITIAL_ORGANS: OrganSystem[] = [
  {
    id: 'heart',
    name: 'Cardiovascular Heart',
    category: 'Circulatory',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 50,
    costMultiplier: 1.25,
    baseVitalityPerSec: 5,
    synergyBonusDesc: '+6% ATP/s to all organelles per level via coronary blood perfusion',
    educationalFact: 'The human heart beats ~100,000 times per day, pumping 2,000 gallons of oxygen-rich blood through 60,000 miles of vessels.',
    icon: 'Heart',
    color: '#ef4444',
    unlocked: false,
    unlockRequirementAtp: 500,
    efficiencyPercent: 100
  },
  {
    id: 'lungs',
    name: 'Pulmonary Alveoli',
    category: 'Respiratory',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 400,
    costMultiplier: 1.25,
    baseVitalityPerSec: 28,
    synergyBonusDesc: '-1.5% organelle purchase cost discount per level via aerobic respiration',
    educationalFact: 'Human lungs contain roughly 300 to 500 million alveoli, giving a total surface area comparable to a full tennis court (~70 m²).',
    icon: 'Wind',
    color: '#38bdf8',
    unlocked: false,
    unlockRequirementAtp: 2500,
    efficiencyPercent: 100
  },
  {
    id: 'brain',
    name: 'Cerebral Neural Core',
    category: 'Nervous',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 2500,
    costMultiplier: 1.24,
    baseVitalityPerSec: 180,
    synergyBonusDesc: '+8% Click Power & +5% Hospital diagnostic speed per level',
    educationalFact: 'The human brain has 86 billion neurons, each connected by up to 10,000 synapses, processing information at up to 268 mph.',
    icon: 'Brain',
    color: '#c084fc',
    unlocked: false,
    unlockRequirementAtp: 15000,
    efficiencyPercent: 100
  },
  {
    id: 'liver',
    name: 'Hepatic Metabolic Forge',
    category: 'Digestive & Metabolic',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 18000,
    costMultiplier: 1.23,
    baseVitalityPerSec: 1150,
    synergyBonusDesc: '+6% Cure Research per level via hepatic detoxification clearance',
    educationalFact: 'The liver performs over 500 vital chemical functions simultaneously and is the only human organ capable of complete self-regeneration from just 25% of its tissue.',
    icon: 'Activity',
    color: '#eab308',
    unlocked: false,
    unlockRequirementAtp: 90000,
    efficiencyPercent: 100
  },
  {
    id: 'kidneys',
    name: 'Renal Nephron Network',
    category: 'Excretory',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 120000,
    costMultiplier: 1.22,
    baseVitalityPerSec: 7200,
    synergyBonusDesc: '+100ms combo decay window & mitigates crisis pathogen outbreak frequency',
    educationalFact: 'Each kidney contains around 1 million microscopic filters called nephrons, filtering about 200 quarts of fluid daily to produce 1-2 quarts of waste.',
    icon: 'Droplets',
    color: '#10b981',
    unlocked: false,
    unlockRequirementAtp: 600000,
    efficiencyPercent: 100
  },
  {
    id: 'microbiome',
    name: 'Enteric Gut Microbiome',
    category: 'Digestive Symbiosis',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 950000,
    costMultiplier: 1.21,
    baseVitalityPerSec: 46000,
    synergyBonusDesc: '+3% DNA Codons on Cellular Rebirth per level via epigenetic metabolites',
    educationalFact: 'Your gut microbiome houses ~38 trillion microorganisms, producing 90% of the body’s serotonin and maintaining critical immune tolerance.',
    icon: 'ShieldCheck',
    color: '#fb923c',
    unlocked: false,
    unlockRequirementAtp: 4000000,
    efficiencyPercent: 100
  },
  {
    id: 'immune',
    name: 'Lymphatic Immune Bastion',
    category: 'Immune Defense',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 8500000,
    costMultiplier: 1.20,
    baseVitalityPerSec: 320000,
    synergyBonusDesc: 'Auto-damages crisis pathogens & grants bonus research when patients are cured',
    educationalFact: 'White blood cells (leukocytes) constantly patrol tissues; dendritic cells sample antigens and instruct T-cells to form lifelong immunological memory.',
    icon: 'Shield',
    color: '#06b6d4',
    unlocked: false,
    unlockRequirementAtp: 28000000,
    efficiencyPercent: 100
  },
  {
    id: 'musculoskeletal',
    name: 'Musculoskeletal Scaffold',
    category: 'Structural',
    level: 0,
    maxLevel: 100,
    baseCostVitality: 75000000,
    costMultiplier: 1.20,
    baseVitalityPerSec: 2200000,
    synergyBonusDesc: '+1 Base Click ATP per level & boosts offline cellular progress efficiency',
    educationalFact: 'The human adult skeleton has 206 bones, while muscle fibers store glycogen and release anti-inflammatory myokines during physical exertion.',
    icon: 'Bone',
    color: '#f43f5e',
    unlocked: false,
    unlockRequirementAtp: 300000000000,
    efficiencyPercent: 100
  }
];

export const INITIAL_HOSPITAL_WARDS: HospitalWard[] = [
  {
    id: 'triage',
    name: 'Emergency Bio-Triage',
    description: 'Rapid intake station stabilizing incoming patients with cellular infusions.',
    level: 1,
    costCure: 10,
    patientCapacity: 2,
    cureRatePerPatient: 2,
    educationalInfo: 'Triage systems systematically prioritize patient care based on clinical severity, blood oxygen saturation, and hemodynamic stability.',
    icon: 'Stethoscope',
    color: '#38bdf8',
    unlocked: true
  },
  {
    id: 'cardio_icu',
    name: 'Coronary Care & Cath Lab',
    description: 'Advanced telemetry monitoring ECG waveforms and restoring myocardial blood flow.',
    level: 0,
    costCure: 250,
    patientCapacity: 4,
    cureRatePerPatient: 12,
    educationalInfo: 'Angioplasty and cardiac stenting can reopen occluded coronary arteries within minutes during acute myocardial infarction.',
    icon: 'HeartPulse',
    color: '#ef4444',
    unlocked: false
  },
  {
    id: 'pulmonary_icu',
    name: 'Hyperbaric O2 & Pulmonology',
    description: 'High-fraction oxygen therapy healing lung tissue and replenishing blood gas deficits.',
    level: 0,
    costCure: 3500,
    patientCapacity: 6,
    cureRatePerPatient: 75,
    educationalInfo: 'Hyperbaric oxygen increases dissolved plasma oxygen up to 15 times normal levels, accelerating cellular fibroblast wound healing.',
    icon: 'Wind',
    color: '#06b6d4',
    unlocked: false
  },
  {
    id: 'neuro_suite',
    name: 'Neuroplasticity & Stroke Center',
    description: 'Neuro-stimulation and rapid thrombolytic therapies reversing synaptic ischemia.',
    level: 0,
    costCure: 45000,
    patientCapacity: 8,
    cureRatePerPatient: 480,
    educationalInfo: 'During acute stroke, time is brain: ~1.9 million neurons die every minute until cerebral blood flow is successfully reperfused.',
    icon: 'Brain',
    color: '#a855f7',
    unlocked: false
  },
  {
    id: 'immunotherapy',
    name: 'Cellular Immunotherapy Foundry',
    description: 'Genetically programmed CAR-T cells and monoclonal antibody infusions defeating deep pathogens.',
    level: 0,
    costCure: 600000,
    patientCapacity: 10,
    cureRatePerPatient: 3200,
    educationalInfo: 'CAR-T cell therapy re-engineers a patient’s own immune T-cells with synthetic receptors to identify and eliminate malignant targets with surgical precision.',
    icon: 'Dna',
    color: '#10b981',
    unlocked: false
  },
  {
    id: 'regenerative_pod',
    name: 'Cryo-Regenerative Bio-Chamber',
    description: 'Full-body cellular stem rejuvenation repairing organ telomeres and restoring prime physiological health.',
    level: 0,
    costCure: 8000000,
    patientCapacity: 12,
    cureRatePerPatient: 22000,
    educationalInfo: 'Stem cell therapies promote endogenous repair mechanisms, replacing damaged myocytes, hepatocytes, and epithelial linings throughout the body.',
    icon: 'Sparkles',
    color: '#f59e0b',
    unlocked: false
  }
];

export const INITIAL_UPGRADES: UpgradeItem[] = [
  // Cell Upgrades
  {
    id: 'upgrade_atp_synthase',
    name: 'ATP Synthase Rotary Motor',
    category: 'CELL',
    description: 'Molecular rotary turbines inside mitochondrial membranes produce +50% more ATP per click.',
    costResource: 'atp',
    costAmount: 50,
    multiplierType: 'click',
    multiplierValue: 1.5,
    purchased: false,
    educationalTag: 'Cellular Bioenergetics'
  },
  {
    id: 'upgrade_cristae_folding',
    name: 'Dense Mitochondrial Cristae',
    category: 'CELL',
    description: 'Increases the internal membrane folding of mitochondria, boosting all organelle ATP output by +25%.',
    costResource: 'atp',
    costAmount: 500,
    multiplierType: 'atp_rate',
    multiplierValue: 1.25,
    purchased: false,
    educationalTag: 'Mitochondrial Morphology'
  },
  {
    id: 'upgrade_active_transport',
    name: 'Sodium-Potassium Ion Pumps',
    category: 'CELL',
    description: 'Maintains electrochemical resting membrane potentials; increases click power by +100%.',
    costResource: 'atp',
    costAmount: 2500,
    multiplierType: 'click',
    multiplierValue: 2.0,
    purchased: false,
    educationalTag: 'Membrane Transport'
  },
  {
    id: 'upgrade_chaperone_proteins',
    name: 'Molecular Heat-Shock Chaperones',
    category: 'CELL',
    description: 'Assists with correct tertiary protein folding; organelles generate +40% more ATP.',
    costResource: 'atp',
    costAmount: 18000,
    multiplierType: 'atp_rate',
    multiplierValue: 1.4,
    purchased: false,
    educationalTag: 'Protein Folding'
  },
  {
    id: 'upgrade_glycolysis_speed',
    name: 'Phosphofructokinase Catalysis',
    category: 'CELL',
    description: 'The key regulatory pacemaker enzyme of glycolysis; doubles manual pulse click value.',
    costResource: 'atp',
    costAmount: 120000,
    multiplierType: 'click',
    multiplierValue: 2.0,
    purchased: false,
    educationalTag: 'Enzyme Regulation'
  },
  {
    id: 'upgrade_mitotic_synchrony',
    name: 'Spindle Checkpoint Automation',
    category: 'CELL',
    description: 'Coordinates cell cycle cytokinesis perfectly; all organelle generation boosted by +50%.',
    costResource: 'atp',
    costAmount: 950000,
    multiplierType: 'atp_rate',
    multiplierValue: 1.5,
    purchased: false,
    educationalTag: 'Cell Division'
  },

  // Organ Upgrades
  {
    id: 'upgrade_sinus_pacemaker',
    name: 'Sinoatrial Node Regularity',
    category: 'ORGAN',
    description: 'Heart fires rhythmic 70 BPM electrical impulses; Organ Vitality output increases by +35%.',
    costResource: 'vitality',
    costAmount: 300,
    multiplierType: 'organ_rate',
    multiplierValue: 1.35,
    purchased: false,
    educationalTag: 'Cardiac Electrophysiology'
  },
  {
    id: 'upgrade_surfactant_coating',
    name: 'Pulmonary Surfactant Film',
    category: 'ORGAN',
    description: 'Prevents alveolar collapse during expiration; boosts all organ Vitality by +40%.',
    costResource: 'vitality',
    costAmount: 2400,
    multiplierType: 'organ_rate',
    multiplierValue: 1.40,
    purchased: false,
    educationalTag: 'Pulmonary Mechanics'
  },
  {
    id: 'upgrade_myelin_sheath',
    name: 'Oligodendrocyte Myelination',
    category: 'ORGAN',
    description: 'Insulates neural axons for saltatory conduction; doubles Neural & Organ Vitality.',
    costResource: 'vitality',
    costAmount: 20000,
    multiplierType: 'organ_rate',
    multiplierValue: 2.0,
    purchased: false,
    educationalTag: 'Neurobiology'
  },
  {
    id: 'upgrade_kupffer_cells',
    name: 'Kupffer Macrophage Patrol',
    category: 'ORGAN',
    description: 'Specialized hepatic macrophages cleanse sinusoidal blood; boosts Vitality by +50%.',
    costResource: 'vitality',
    costAmount: 180000,
    multiplierType: 'organ_rate',
    multiplierValue: 1.50,
    purchased: false,
    educationalTag: 'Hepatic Immunology'
  },
  {
    id: 'upgrade_podocyte_integrity',
    name: 'Glomerular Podocyte Slits',
    category: 'ORGAN',
    description: 'Reinforces renal filtration barrier, maintaining blood proteins; boosts Vitality by +60%.',
    costResource: 'vitality',
    costAmount: 1500000,
    multiplierType: 'organ_rate',
    multiplierValue: 1.60,
    purchased: false,
    educationalTag: 'Renal Physiology'
  },
  {
    id: 'upgrade_circadian_clock',
    name: 'Suprachiasmatic Circadian Sync',
    category: 'ORGAN',
    description: 'Aligns melatonin and cortisol cycles; extends offline idle collection cap by +8 hours!',
    costResource: 'vitality',
    costAmount: 12000000,
    multiplierType: 'offline_cap',
    multiplierValue: 8,
    purchased: false,
    educationalTag: 'Chronobiology'
  },

  // Hospital & Clinical Upgrades
  {
    id: 'upgrade_aseptic_technique',
    name: 'Lister Aseptic Protocol',
    category: 'CLINIC',
    description: 'Rigorous antiseptic sterilization protocols speed patient recovery by +50%.',
    costResource: 'cureResearch',
    costAmount: 50,
    multiplierType: 'cure_rate',
    multiplierValue: 1.5,
    purchased: false,
    educationalTag: 'Medical History & Antisepsis'
  },
  {
    id: 'upgrade_ecg_telemetry',
    name: '12-Lead Digital Telemetry',
    category: 'CLINIC',
    description: 'Real-time ST-segment analysis doubles clinical research generated per treated case.',
    costResource: 'cureResearch',
    costAmount: 600,
    multiplierType: 'cure_rate',
    multiplierValue: 2.0,
    purchased: false,
    educationalTag: 'Diagnostic Cardiology'
  },
  {
    id: 'upgrade_monoclonal_synthesizer',
    name: 'Automated Hybridoma Synthesis',
    category: 'CLINIC',
    description: 'Produces target-specific monoclonal antibodies; boosts clinical cure rate by +75%.',
    costResource: 'cureResearch',
    costAmount: 8500,
    multiplierType: 'cure_rate',
    multiplierValue: 1.75,
    purchased: false,
    educationalTag: 'Immunotherapy'
  },
  {
    id: 'upgrade_epigenetic_sequencing',
    name: 'Next-Gen Whole Genome Array',
    category: 'CLINIC',
    description: 'Identifies hereditary risk variants; doubles clinical cure output and grants +25% DNA Codon prestige gain.',
    costResource: 'cureResearch',
    costAmount: 120000,
    multiplierType: 'cure_rate',
    multiplierValue: 2.0,
    purchased: false,
    educationalTag: 'Genomic Medicine'
  }
];

export const INITIAL_GENETIC_PERKS: GeneticPerk[] = [
  // Branch: Starting Advantages
  {
    id: 'perk_starter_ribosomes',
    name: 'Primordial Ribosome Inoculation',
    tier: 1,
    branch: 'ADVANTAGES',
    description: 'Permanent cytoplasmic seeding: start every new rebirth cycle with 10 free Ribosome Clusters pre-synthesized!',
    costCodons: 5,
    purchased: false,
    multiplierText: '+10 Starter Ribosomes',
    startingOrganelles: [{ id: 'ribosome', count: 10 }]
  },
  {
    id: 'perk_starter_mitochondria',
    name: 'Mitochondrial Inheritance',
    tier: 1,
    branch: 'ADVANTAGES',
    description: 'Pass down energized maternal organelles: start every new rebirth cycle with 3 free Mitochondria Matrices!',
    costCodons: 15,
    purchased: false,
    multiplierText: '+3 Starter Mitochondria',
    startingOrganelles: [{ id: 'mitochondria', count: 3 }]
  },
  {
    id: 'perk_starter_reticulum',
    name: 'Endoplasmic Membrane Fold',
    tier: 1,
    branch: 'ADVANTAGES',
    description: 'Pre-folds synthetic lipid pipelines: start every rebirth cycle with 1 free Endoplasmic Reticulum!',
    costCodons: 35,
    purchased: false,
    multiplierText: '+1 Starter Reticulum',
    startingOrganelles: [{ id: 'endoplasmic_reticulum', count: 1 }]
  },

  // Branch: Cell Generation & Bioenergetics Acceleration
  {
    id: 'perk_crispr_cas9',
    name: 'CRISPR-Cas9 Precision Editing',
    tier: 1,
    branch: 'ACCELERATION',
    description: 'Targeted genome engineering permanently doubles ALL cellular ATP and Organ Vitality synthesis.',
    costCodons: 10,
    purchased: false,
    multiplierText: '2x Global Generation'
  },
  {
    id: 'perk_mitochondrial_heteroplasmy',
    name: 'Mitochondrial Hyper-Fusion',
    tier: 1,
    branch: 'ACCELERATION',
    description: 'Mitochondria merge into an interconnected hyper-conductive network (+250% ATP generation rate).',
    costCodons: 30,
    purchased: false,
    multiplierText: '+250% ATP Speed'
  },
  {
    id: 'perk_atp_synthase_overdrive',
    name: 'Rotary Synthase Overdrive',
    tier: 1,
    branch: 'ACCELERATION',
    description: 'Nanoscale biological turbines spin at 9,000 RPM; manual cell pulses produce +150% more ATP.',
    costCodons: 20,
    purchased: false,
    multiplierText: '+150% Click Power'
  },
  {
    id: 'perk_auto_pulse',
    name: 'Metabolic Autonomic Pacemaker',
    tier: 1,
    branch: 'ACCELERATION',
    description: 'Simulates rhythmic sinoatrial contractions: cell pulses automatically 10 times per second hands-free!',
    costCodons: 25,
    purchased: false,
    multiplierText: '10 Auto-Clicks/sec'
  },

  // Branch: Epigenetics & Metabolic Resilience
  {
    id: 'perk_epigenetic_memory',
    name: 'Epigenetic Memory Histones',
    tier: 1,
    branch: 'EPIGENETICS',
    description: 'Ancestral adaptations loosen chromatin coils, permanently reducing organelle and organ costs by 20%.',
    costCodons: 40,
    purchased: false,
    multiplierText: '-20% Cost Discount'
  },
  {
    id: 'perk_chrono_recovery',
    name: 'Chrono-Circadian Shield',
    tier: 1,
    branch: 'EPIGENETICS',
    description: 'Aligns metabolic rhythms with celestial cycles: offline idle generation boosted by +50% and max offline time extended by +12 hours!',
    costCodons: 45,
    purchased: false,
    multiplierText: '+50% Idle & +12h Cap'
  },

  // Branch: Unique Upgrade Paths & Ascension Key
  {
    id: 'perk_stem_pluripotency',
    name: 'Pluripotent Stem Induction',
    tier: 1,
    branch: 'STEM_PATHS',
    description: 'Unlocks rare Yamanaka transcription factors, granting +75% bonus to all organ clinical synergy bonuses.',
    costCodons: 75,
    purchased: false,
    multiplierText: '+75% Organ Synergies'
  },
  {
    id: 'perk_telomerase_activation',
    name: 'Active Telomerase Enzyme',
    tier: 1,
    branch: 'STEM_PATHS',
    description: 'Prevents cellular senescence and short telomeres; unlocks Transcendent Ascension!',
    costCodons: 150,
    purchased: false,
    multiplierText: 'Ascension Key Unlocked'
  },

  // Tier 2 Superhuman Ascendant Perks
  {
    id: 'perk_bionic_cardio',
    name: 'Titanium Mag-Lev Heart',
    tier: 2,
    branch: 'ASCENSION',
    description: 'Replaces organic cardiac muscle with continuous pulse-less magnetic levitation pump.',
    costCodons: 5,
    purchased: false,
    multiplierText: '10x Heart Vitality'
  },
  {
    id: 'perk_quantum_synapse',
    name: 'Quantum Optical Brain Interface',
    tier: 2,
    branch: 'ASCENSION',
    description: 'Cerebral neurons transmit thoughts at speed of light; patient cure time reduced by 75%.',
    costCodons: 10,
    purchased: false,
    multiplierText: '4x Clinical Speed'
  },
  {
    id: 'perk_synthetic_blood',
    name: 'Perfluorocarbon Hemoglobin Micro-Bots',
    tier: 2,
    branch: 'ASCENSION',
    description: 'Artificial micro-carriers carry 50x more oxygen than human erythrocytes; permanent 5x global multiplier.',
    costCodons: 20,
    purchased: false,
    multiplierText: '5x Global Multiplier'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_first_spark',
    title: 'First Cellular Pulse',
    description: 'Generate your very first manual ATP burst via mitosis.',
    category: 'CLICK',
    unlocked: false,
    rewardText: '+2% Manual Click Power',
    bonusMultiplier: 0.02
  },
  {
    id: 'ach_powerhouse',
    title: 'Powerhouse of the Cell',
    description: 'Synthesize 10 Mitochondria organelles.',
    category: 'CLICK',
    unlocked: false,
    rewardText: '+3% ATP Generation Rate',
    bonusMultiplier: 0.03
  },
  {
    id: 'ach_first_heartbeat',
    title: 'Anatomical Awakening',
    description: 'Unlock and synthesize the Cardiovascular Heart system.',
    category: 'ORGAN',
    unlocked: false,
    rewardText: '+5% Organ Vitality',
    bonusMultiplier: 0.05
  },
  {
    id: 'ach_breath_of_life',
    title: 'Breath of Life',
    description: 'Unlock the Pulmonary Alveoli and ventilate human lungs.',
    category: 'ORGAN',
    unlocked: false,
    rewardText: '+5% Global Production',
    bonusMultiplier: 0.05
  },
  {
    id: 'ach_neural_genesis',
    title: 'Cognitive Emergence',
    description: 'Activate the Cerebral Neural Core with 1M ATP.',
    category: 'ORGAN',
    unlocked: false,
    rewardText: '+8% Global Production',
    bonusMultiplier: 0.08
  },
  {
    id: 'ach_first_cure',
    title: 'Hippocratic Oath',
    description: 'Successfully treat your first hospital triage patient.',
    category: 'HOSPITAL',
    unlocked: false,
    rewardText: '+5% Clinical Cure Speed',
    bonusMultiplier: 0.05
  },
  {
    id: 'ach_clinic_master',
    title: 'Chief Medical Officer',
    description: 'Treat 50 acute patients across specialized hospital wards.',
    category: 'HOSPITAL',
    unlocked: false,
    rewardText: '+10% Cure Research Rate',
    bonusMultiplier: 0.10
  },
  {
    id: 'ach_mitotic_rebirth',
    title: 'Evolutionary Leap',
    description: 'Perform your first Mitotic Rebirth and earn Genetic Codons.',
    category: 'PRESTIGE',
    unlocked: false,
    rewardText: '+15% Global Production',
    bonusMultiplier: 0.15
  },
  {
    id: 'ach_superhuman',
    title: 'Transcendent Biology',
    description: 'Ascend to Superhuman Status with Telomerase Elixir.',
    category: 'PRESTIGE',
    unlocked: false,
    rewardText: '+30% Global Production',
    bonusMultiplier: 0.30
  },
  {
    id: 'ach_homeostasis',
    title: 'Supreme Homeostasis',
    description: 'Have all 8 major human organ systems fully active simultaneously.',
    category: 'HEALTH',
    unlocked: false,
    rewardText: '+20% Vitality Output',
    bonusMultiplier: 0.20
  }
];

export const INITIAL_ENCYCLOPEDIA: EncyclopediaEntry[] = [
  {
    id: 'enc_atp',
    title: 'ATP: The Energy Currency of Life',
    category: 'CELLULAR',
    unlocked: true,
    summary: 'Adenosine triphosphate (ATP) captures chemical energy obtained from food breakdown and releases it to fuel cellular processes.',
    deepDive: 'At the molecular level, ATP consists of an adenosine molecule attached to three phosphate groups. Hydrolysis of the phosphoanhydride bond between the second and third phosphate yields ADP and free inorganic phosphate, releasing approximately 30.5 kJ/mol of usable cellular work.',
    didYouKnow: 'An average human turns over roughly their entire body weight in ATP every single day! At rest, you synthesize ~40 kg of ATP every 24 hours.',
    organOrSystemRef: 'Mitochondria'
  },
  {
    id: 'enc_mitochondria',
    title: 'Mitochondria: Ancient Symbionts',
    category: 'CELLULAR',
    unlocked: false,
    summary: 'Mitochondria evolved through endosymbiosis over 1.5 billion years ago when an ancestral eukaryote engulfed an aerobic alphaproteobacterium.',
    deepDive: 'Mitochondria retain their own distinct circular DNA genome (mtDNA) and double-membrane structure. The inner membrane houses the Electron Transport Chain (Complexes I-IV) which pump protons into the intermembrane space to power ATP Synthase.',
    didYouKnow: 'Almost all human mitochondrial DNA is inherited maternally—passed down solely through the mother\'s egg cell.',
    organOrSystemRef: 'Mitochondria'
  },
  {
    id: 'enc_heart',
    title: 'The Cardiovascular Symphony',
    category: 'PHYSIOLOGY',
    unlocked: false,
    summary: 'A four-chambered muscular pump creating continuous unidirectional blood circulation via coordinated electro-mechanical contractions.',
    deepDive: 'The sinoatrial (SA) node acts as the natural biological pacemaker, sending action potentials through internodal pathways to the atrioventricular (AV) node. The 0.1-second delay at the AV node allows the atria to fully empty into ventricles before ventricular systole initiates.',
    didYouKnow: 'Your vascular network—including arteries, veins, and capillaries—is over 60,000 miles long. That’s enough to wrap around the Earth more than twice!',
    organOrSystemRef: 'Cardiovascular Heart'
  },
  {
    id: 'enc_alveoli',
    title: 'Alveoli & Hemoglobin Gas Diffusion',
    category: 'PHYSIOLOGY',
    unlocked: false,
    summary: 'Microscopic air sacs where oxygen diffuses through a 0.2-micron blood-air barrier into red blood cells while CO2 is expelled.',
    deepDive: 'Fick’s Law of Diffusion dictates that gas exchange rate is proportional to surface area and inversely proportional to membrane thickness. Type I alveolar cells form the ultra-thin diffusion surface, while Type II cells secrete dipalmitoylphosphatidylcholine (surfactant) to prevent surface tension collapse.',
    didYouKnow: 'Every hemoglobin protein has 4 iron atoms that bind 4 oxygen molecules, changing color from dark maroon (deoxygenated) to bright crimson (oxygenated).',
    organOrSystemRef: 'Pulmonary Alveoli'
  },
  {
    id: 'enc_brain_synapse',
    title: 'Neuroplasticity & Synaptic Transmission',
    category: 'PHYSIOLOGY',
    unlocked: false,
    summary: 'Electrical action potentials trigger calcium influx at axonal terminals, releasing neurotransmitters across 20-nanometer synaptic clefts.',
    deepDive: 'The human brain is not a static machine—it continually reorganizes its synaptic connections through Long-Term Potentiation (LTP). High-frequency stimulation recruits NMDA and AMPA glutamate receptors, strengthening dendritic spine connections and encoding memories.',
    didYouKnow: 'While the human brain represents only 2% of total body weight, it consumes over 20% of the body’s total glucose and oxygen intake at rest.',
    organOrSystemRef: 'Cerebral Neural Core'
  },
  {
    id: 'enc_microbiome',
    title: 'The Enteric Second Brain',
    category: 'PATHOLOGY',
    unlocked: false,
    summary: 'Trillions of bacteria, fungi, and viruses in your gut modulate digestion, systemic inflammation, and even mood via the vagus nerve.',
    deepDive: 'The gut-brain axis is a bidirectional communication network. Commensal bacterial species ferment complex carbohydrates into short-chain fatty acids (acetate, propionate, butyrate), which reinforce epithelial junctions, promote regulatory T-cells, and stimulate neurochemical synthesis.',
    didYouKnow: 'Approximately 90% of your body\'s serotonin—the key chemical messenger for mood and sleep regulation—is synthesized in the gastrointestinal tract!',
    organOrSystemRef: 'Enteric Gut Microbiome'
  },
  {
    id: 'enc_immunology',
    title: 'Innate vs. Adaptive Immunity',
    category: 'MEDICINE',
    unlocked: false,
    summary: 'The human immune system combines rapid first-responder granulocytes and macrophages with highly specific, memory-forming B and T lymphocytes.',
    deepDive: 'When pathogens breach physical barriers, Pattern Recognition Receptors (such as Toll-like receptors) recognize Pathogen-Associated Molecular Patterns (PAMPs). Antigen-presenting dendritic cells migrate to lymph nodes, presenting peptides on MHC proteins to activate naive CD4+ helper and CD8+ cytotoxic T cells.',
    didYouKnow: 'A single mature plasma B-cell can secrete upwards of 2,000 antibody proteins per second into the bloodstream during an active infection!',
    organOrSystemRef: 'Lymphatic Immune Bastion'
  },
  {
    id: 'enc_crispr',
    title: 'CRISPR & The Future of Gene Therapy',
    category: 'MEDICINE',
    unlocked: false,
    summary: 'Clustered Regularly Interspaced Short Palindromic Repeats: a revolutionary tool adapted from bacterial anti-viral immune systems.',
    deepDive: 'Using a synthetic single guide RNA (sgRNA) matched to target DNA sequences, Cas9 endonuclease introduces precise double-strand breaks. Cellular repair mechanisms (NHEJ or HDR) allow scientists to disable harmful mutant genes or insert corrective genetic sequences.',
    didYouKnow: 'CRISPR was originally discovered in 1987 in E. coli bacteria, which used it as a molecular archive of past viral phages to chop up invading viral DNA.',
    organOrSystemRef: 'Pluripotent Stem Nursery'
  }
];

export const PATIENT_AILMENTS = [
  {
    ailment: 'Supraventricular Arrhythmia',
    severity: 'MILD' as const,
    organAffected: 'heart',
    baseRequirement: 30,
    baseRewardCure: 15,
    baseRewardVitality: 100,
    educationalPathology: 'Erratic electrical impulses originating above the ventricles, causing abnormally rapid heart palpitations.',
    doctorAdvice: 'Administer anti-arrhythmic agents and monitor cardiac telemetry rhythms.'
  },
  {
    ailment: 'Acute Bronchospasm & Hypoxia',
    severity: 'MILD' as const,
    organAffected: 'lungs',
    baseRequirement: 60,
    baseRewardCure: 35,
    baseRewardVitality: 320,
    educationalPathology: 'Constriction of bronchiolar smooth muscle obstructing airflow, lowering peripheral oxygen saturation.',
    doctorAdvice: 'Inhaled beta-2 agonists relax smooth muscle; hyperbaric O2 restores arterial saturation.'
  },
  {
    ailment: 'Ischemic Neuro-Synaptic Deficit',
    severity: 'ACUTE' as const,
    organAffected: 'brain',
    baseRequirement: 180,
    baseRewardCure: 120,
    baseRewardVitality: 1500,
    educationalPathology: 'Localized cerebral blood flow obstruction leading to ATP depletion in cortical neuron synapses.',
    doctorAdvice: 'Initiate rapid reperfusion therapy and neuro-protective antioxidants immediately.'
  },
  {
    ailment: 'Toxic Hepatic Steatohepatitis',
    severity: 'ACUTE' as const,
    organAffected: 'liver',
    baseRequirement: 500,
    baseRewardCure: 380,
    baseRewardVitality: 6200,
    educationalPathology: 'Intense lipid accumulation in hepatocytes triggering oxidative stress and inflammatory fibrosis.',
    doctorAdvice: 'Administer glutathione precursors to neutralize reactive oxygen species.'
  },
  {
    ailment: 'Severe Glomerulonephritis',
    severity: 'CRITICAL' as const,
    organAffected: 'kidneys',
    baseRequirement: 1400,
    baseRewardCure: 1200,
    baseRewardVitality: 24000,
    educationalPathology: 'Immune complex deposition in renal capillaries hindering blood ultrafiltration.',
    doctorAdvice: 'Deploy targeted immunosuppression and continuous renal hemodiafiltration.'
  },
  {
    ailment: 'Septic Bacterial Endotoxin Shock',
    severity: 'CRITICAL' as const,
    organAffected: 'immune',
    baseRequirement: 4000,
    baseRewardCure: 3800,
    baseRewardVitality: 95000,
    educationalPathology: 'Systemic cytokine storm provoked by lipopolysaccharide (LPS) toxins from Gram-negative bacteria.',
    doctorAdvice: 'Broad-spectrum antimicrobial therapy combined with vasopressors and monoclonal endotoxin binders.'
  }
];
