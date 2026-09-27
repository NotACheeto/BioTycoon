export type GameTab = 
  | 'CELLULAR' 
  | 'ORGANS' 
  | 'HOSPITAL' 
  | 'REBIRTH' 
  | 'ENCYCLOPEDIA' 
  | 'STATS';

export interface ResourceState {
  atp: number; // Primary energy
  vitality: number; // Systemic organ vitality
  cureResearch: number; // Medical research from clinics
  dnaCodons: number; // Prestige tier 1
  telomerase: number; // Prestige tier 2 (Ascension)
  currentRunAtp: number; // ATP collected during current rebirth cycle
  currentRunStartTime: number; // Timestamp of current cycle start
  totalLifetimeAtp: number;
  totalLifetimeVitality: number;
  totalLifetimeCure: number;
  patientsTreated: number;
  mitoticRebirths: number;
  ascensions: number;
  rebirthHistory: RebirthCycleRecord[];
}

export interface RebirthCycleRecord {
  cycleNumber: number;
  timestamp: number;
  durationSeconds: number;
  peakAtp: number;
  codonsEarned: number;
  milestoneTitle: string;
}

export interface RebirthConditions {
  minAtpThreshold: number;
  hasEnoughAtp: boolean;
  requiredOrganelleIds: string[];
  unlockedOrganelleCount: number;
  hasRequiredOrganelles: boolean;
  canRebirth: boolean;
}

export interface Organelle {
  id: string;
  name: string;
  bioRole: string; // Educational description
  count: number;
  baseCost: number;
  costMultiplier: number;
  baseAtpPerSec: number;
  unlockedAtAtp: number;
  color: string;
  iconName: string;
}

export interface OrganSystem {
  id: string;
  name: string;
  category: string;
  level: number;
  maxLevel: number;
  baseCostVitality: number;
  costMultiplier: number;
  baseVitalityPerSec: number;
  synergyBonusDesc: string;
  educationalFact: string;
  icon: string;
  color: string;
  unlocked: boolean;
  unlockRequirementAtp: number;
  efficiencyPercent: number; // 0-100% based on health maintenance
}

export interface HospitalWard {
  id: string;
  name: string;
  description: string;
  level: number;
  costCure: number;
  patientCapacity: number;
  cureRatePerPatient: number;
  educationalInfo: string;
  icon: string;
  color: string;
  unlocked: boolean;
}

export interface PatientCase {
  id: string;
  name: string;
  ailment: string;
  severity: 'MILD' | 'ACUTE' | 'CRITICAL';
  organAffected: string;
  cureRequirement: number;
  currentProgress: number;
  rewardCure: number;
  rewardVitality: number;
  educationalPathology: string;
  avatarSeed: number;
}

export interface UpgradeItem {
  id: string;
  name: string;
  category: 'CELL' | 'ORGAN' | 'CLINIC' | 'GENETIC';
  description: string;
  costResource: 'atp' | 'vitality' | 'cureResearch' | 'dnaCodons' | 'telomerase';
  costAmount: number;
  multiplierType: 'click' | 'atp_rate' | 'organ_rate' | 'cure_rate' | 'offline_cap' | 'crit_chance';
  multiplierValue: number;
  purchased: boolean;
  requiresUpgradeId?: string;
  educationalTag: string;
}

export interface GeneticPerk {
  id: string;
  name: string;
  tier: 1 | 2;
  branch: 'ACCELERATION' | 'ADVANTAGES' | 'EPIGENETICS' | 'STEM_PATHS' | 'ASCENSION';
  description: string;
  costCodons: number;
  purchased: boolean;
  multiplierText: string;
  level?: number;
  maxLevel?: number;
  minRebirthsRequired?: number;
  startingOrganelles?: { id: string; count: number }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'CLICK' | 'ORGAN' | 'HOSPITAL' | 'PRESTIGE' | 'HEALTH';
  unlocked: boolean;
  rewardText: string;
  bonusMultiplier: number; // e.g., 0.02 = +2% global production
}

export interface EncyclopediaEntry {
  id: string;
  title: string;
  category: 'CELLULAR' | 'PHYSIOLOGY' | 'PATHOLOGY' | 'MEDICINE';
  unlocked: boolean;
  summary: string;
  deepDive: string;
  didYouKnow: string;
  organOrSystemRef: string;
}

export interface ActiveCrisisEvent {
  id: string;
  name: string;
  pathogenType: 'BACTERIA' | 'VIRUS' | 'FREE_RADICAL' | 'ALLERGEN';
  description: string;
  health: number;
  maxHealth: number;
  timeLeft: number; // seconds
  rewardVitality: number;
  rewardCure: number;
  educationalRemedy: string;
  active: boolean;
}

export interface OfflineProgressReport {
  secondsOffline: number;
  atpEarned: number;
  vitalityEarned: number;
  cureEarned: number;
  sleepBonusApplied: boolean;
  bonusMultiplier: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  scanlinesEnabled: boolean;
  scientificNotation: boolean;
  autoSaveSeconds: number;
  masterVolume?: number; // 0 - 100%
  sfxVolume?: number;    // 0 - 100%
  musicVolume?: number;  // 0 - 100%
}
