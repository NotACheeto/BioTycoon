import { Organelle, OrganSystem, UpgradeItem, GeneticPerk, Achievement, HospitalWard } from '../types/game';

// Calculate cost for 1 organelle
export function calculateOrganelleCost(organelle: Organelle, discount = 0): number {
  const rawCost = organelle.baseCost * Math.pow(organelle.costMultiplier, organelle.count);
  return Math.max(1, Math.floor(rawCost * (1 - discount)));
}

// Calculate cost for multiple organelles (e.g., 10x, 25x)
export function calculateMultiOrganelleCost(organelle: Organelle, amount: number, discount = 0): number {
  let total = 0;
  const currentCount = organelle.count;
  for (let i = 0; i < amount; i++) {
    const rawCost = organelle.baseCost * Math.pow(organelle.costMultiplier, currentCount + i);
    total += Math.floor(rawCost * (1 - discount));
  }
  return total;
}

// Calculate max affordable organelles
export function calculateMaxAffordableOrganelles(organelle: Organelle, currentAtp: number, discount = 0): { count: number; totalCost: number } {
  let count = 0;
  let totalCost = 0;
  let remainingAtp = currentAtp;
  let nextCost = calculateOrganelleCost({ ...organelle, count: organelle.count + count }, discount);

  while (remainingAtp >= nextCost && count < 1000) {
    remainingAtp -= nextCost;
    totalCost += nextCost;
    count++;
    nextCost = calculateOrganelleCost({ ...organelle, count: organelle.count + count }, discount);
  }

  return { count, totalCost };
}

// Calculate organ level upgrade cost
export function calculateOrganUpgradeCost(organ: OrganSystem, discount = 0): number {
  const rawCost = organ.baseCostVitality * Math.pow(organ.costMultiplier, organ.level);
  return Math.max(10, Math.floor(rawCost * (1 - discount)));
}

// Calculate hospital ward upgrade cost
export function calculateHospitalWardCost(ward: HospitalWard): number {
  const rawCost = ward.costCure * Math.pow(1.4, ward.level);
  return Math.max(10, Math.floor(rawCost));
}

// Global Achievement multiplier bonus
export function calculateAchievementMultiplier(achievements: Achievement[]): number {
  const totalBonus = achievements
    .filter(a => a.unlocked)
    .reduce((sum, a) => sum + a.bonusMultiplier, 0);
  return 1 + totalBonus;
}

// Check conditions required to trigger a Cellular Rebirth
export function checkRebirthConditions(
  currentRunAtp: number,
  organelles: Organelle[]
): {
  minAtpThreshold: number;
  hasEnoughAtp: boolean;
  requiredOrganelleIds: string[];
  unlockedOrganelleCount: number;
  hasRequiredOrganelles: boolean;
  canRebirth: boolean;
  progressPercent: number;
} {
  const minAtpThreshold = 250000;
  const hasEnoughAtp = currentRunAtp >= minAtpThreshold;

  const requiredOrganelleIds = ['ribosome', 'mitochondria', 'endoplasmic_reticulum', 'golgi_apparatus'];
  const unlockedCount = requiredOrganelleIds.filter(id => {
    const o = organelles.find(item => item.id === id);
    return o && o.count > 0;
  }).length;

  const hasRequiredOrganelles = unlockedCount >= requiredOrganelleIds.length;
  const canRebirth = hasEnoughAtp || hasRequiredOrganelles;

  const atpRatio = Math.min(1, currentRunAtp / minAtpThreshold);
  const organelleRatio = unlockedCount / requiredOrganelleIds.length;
  const progressPercent = Math.min(100, Math.floor(Math.max(atpRatio, organelleRatio) * 100));

  return {
    minAtpThreshold,
    hasEnoughAtp,
    requiredOrganelleIds,
    unlockedOrganelleCount: unlockedCount,
    hasRequiredOrganelles,
    canRebirth,
    progressPercent
  };
}

// Compounding cellular rebirth generation multiplier (+25% per rebirth)
export function calculateRebirthMultiplier(mitoticRebirths: number): number {
  return Math.pow(1.25, mitoticRebirths);
}

// Genetic perks multiplier
export function calculatePerkMultipliers(perks: GeneticPerk[]): {
  globalMultiplier: number;
  atpMultiplier: number;
  costDiscount: number;
  autoClicksPerSec: number;
  clickBonusMultiplier: number;
  cardioMultiplier: number;
  clinicalSpeedMultiplier: number;
  idleBoostMultiplier: number;
} {
  let globalMultiplier = 1;
  let atpMultiplier = 1;
  let costDiscount = 0;
  let autoClicksPerSec = 0;
  let clickBonusMultiplier = 1;
  let cardioMultiplier = 1;
  let clinicalSpeedMultiplier = 1;
  let idleBoostMultiplier = 1;

  perks.forEach(perk => {
    if (!perk.purchased) return;
    if (perk.id === 'perk_crispr_cas9') {
      globalMultiplier *= 2;
    }
    if (perk.id === 'perk_auto_pulse') {
      autoClicksPerSec += 10;
    }
    if (perk.id === 'perk_atp_synthase_overdrive') {
      clickBonusMultiplier *= 2.5;
    }
    if (perk.id === 'perk_epigenetic_memory') {
      costDiscount = 0.20;
    }
    if (perk.id === 'perk_mitochondrial_heteroplasmy') {
      atpMultiplier *= 3.5;
    }
    if (perk.id === 'perk_chrono_recovery') {
      idleBoostMultiplier *= 1.5;
    }
    if (perk.id === 'perk_stem_pluripotency') {
      globalMultiplier *= 1.75;
    }
    if (perk.id === 'perk_bionic_cardio') {
      cardioMultiplier *= 10;
    }
    if (perk.id === 'perk_quantum_synapse') {
      clinicalSpeedMultiplier *= 4;
    }
    if (perk.id === 'perk_synthetic_blood') {
      globalMultiplier *= 5;
    }
  });

  return {
    globalMultiplier,
    atpMultiplier,
    costDiscount,
    autoClicksPerSec,
    clickBonusMultiplier,
    cardioMultiplier,
    clinicalSpeedMultiplier,
    idleBoostMultiplier
  };
}

// Compute starting organelles granted by unlocked genetic perks
export function getStartingOrganelleCounts(perks: GeneticPerk[]): Record<string, number> {
  const result: Record<string, number> = {};
  perks.forEach(perk => {
    if (perk.purchased && perk.startingOrganelles) {
      perk.startingOrganelles.forEach(starter => {
        result[starter.id] = (result[starter.id] || 0) + starter.count;
      });
    }
  });
  return result;
}

// Compute total ATP per second
export function calculateTotalAtpPerSec(
  organelles: Organelle[],
  organs: OrganSystem[],
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  mitoticRebirths = 0,
  breakthroughStacks = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const rebirthMult = calculateRebirthMultiplier(mitoticRebirths);
  const { globalMultiplier, atpMultiplier } = calculatePerkMultipliers(perks);
  const breakthroughMult = 1 + (breakthroughStacks * 0.10);

  // Upgrades affecting ATP rate
  let upgradeAtpMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'atp_rate') {
      upgradeAtpMult *= u.multiplierValue;
    }
  });

  // Organelle base rate
  let baseAtpSum = 0;
  organelles.forEach(o => {
    baseAtpSum += o.count * o.baseAtpPerSec;
  });

  // Synergy from Heart (Circulatory blood flow boosts ATP production +6% per level)
  const heart = organs.find(o => o.id === 'heart');
  const heartBonus = heart && heart.level > 0 ? 1 + (heart.level * 0.06) : 1;

  return baseAtpSum * upgradeAtpMult * atpMultiplier * globalMultiplier * achMult * heartBonus * rebirthMult * breakthroughMult;
}

// Compute total Vitality per second
export function calculateTotalVitalityPerSec(
  organs: OrganSystem[],
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  mitoticRebirths = 0,
  adrenalineActive = false,
  breakthroughStacks = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const rebirthMult = calculateRebirthMultiplier(mitoticRebirths);
  const { globalMultiplier, cardioMultiplier } = calculatePerkMultipliers(perks);
  const adrenalineMult = adrenalineActive ? 1.5 : 1.0;
  const breakthroughMult = 1 + (breakthroughStacks * 0.10);

  let upgradeOrganMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'organ_rate') {
      upgradeOrganMult *= u.multiplierValue;
    }
  });

  let totalVitality = 0;
  organs.forEach(organ => {
    if (organ.level > 0) {
      let organRate = organ.level * organ.baseVitalityPerSec * (organ.efficiencyPercent / 100);
      if (organ.id === 'heart') {
        organRate *= cardioMultiplier;
      }
      totalVitality += organRate;
    }
  });

  return totalVitality * upgradeOrganMult * globalMultiplier * achMult * rebirthMult * adrenalineMult * breakthroughMult;
}

// Compute click power (manual pulse value)
export function calculateClickPower(
  totalAtpPerSec: number,
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  mitoticRebirths = 0,
  brainLevel = 0,
  skeletonLevel = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const rebirthMult = calculateRebirthMultiplier(mitoticRebirths);
  const { globalMultiplier, clickBonusMultiplier } = calculatePerkMultipliers(perks);

  let clickMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'click') {
      clickMult *= u.multiplierValue;
    }
  });

  // Brain Synergy: +8% click yield per brain level
  const brainMult = 1 + (brainLevel * 0.08);
  // Skeleton Synergy: +1 flat base ATP per skeleton level
  const skeletonFlat = skeletonLevel * 1;

  // Base 1 ATP + skeletonFlat + 8% of passive ATP/sec
  const baseValue = 1 + skeletonFlat + (totalAtpPerSec * 0.08);
  return Math.max(1, Math.floor(baseValue * clickMult * globalMultiplier * achMult * clickBonusMultiplier * rebirthMult * brainMult));
}

// Compute clinical research generated per second
export function calculateTotalCurePerSec(
  wards: HospitalWard[],
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  liverLevel = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const { clinicalSpeedMultiplier } = calculatePerkMultipliers(perks);
  // Liver Synergy: +6% Cure Research per liver level (detox & pharmacological clearance)
  const liverMult = 1 + (liverLevel * 0.06);

  let clinicUpgradeMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'cure_rate') {
      clinicUpgradeMult *= u.multiplierValue;
    }
  });

  let baseCureSum = 0;
  wards.forEach(w => {
    if (w.level > 0) {
      baseCureSum += w.cureRatePerPatient * w.level;
    }
  });

  return baseCureSum * clinicUpgradeMult * clinicalSpeedMultiplier * achMult * liverMult;
}

// Compute the global multiplier applied to each organelle
export function getOrganelleMultiplier(
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  mitoticRebirths = 0,
  heartLevel = 0,
  breakthroughStacks = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const rebirthMult = calculateRebirthMultiplier(mitoticRebirths);
  const { globalMultiplier, atpMultiplier } = calculatePerkMultipliers(perks);
  const breakthroughMult = 1 + (breakthroughStacks * 0.10);

  let upgradeAtpMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'atp_rate') {
      upgradeAtpMult *= u.multiplierValue;
    }
  });

  const heartBonus = heartLevel > 0 ? 1 + (heartLevel * 0.06) : 1;
  return upgradeAtpMult * atpMultiplier * globalMultiplier * achMult * heartBonus * rebirthMult * breakthroughMult;
}

// Compute the global multiplier applied to each organ system
export function getOrganMultiplier(
  upgrades: UpgradeItem[],
  perks: GeneticPerk[],
  achievements: Achievement[],
  mitoticRebirths = 0,
  adrenalineActive = false,
  breakthroughStacks = 0
): number {
  const achMult = calculateAchievementMultiplier(achievements);
  const rebirthMult = calculateRebirthMultiplier(mitoticRebirths);
  const { globalMultiplier } = calculatePerkMultipliers(perks);
  const adrenalineMult = adrenalineActive ? 1.5 : 1.0;
  const breakthroughMult = 1 + (breakthroughStacks * 0.10);

  let upgradeOrganMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'organ_rate') {
      upgradeOrganMult *= u.multiplierValue;
    }
  });

  return upgradeOrganMult * globalMultiplier * achMult * rebirthMult * adrenalineMult * breakthroughMult;
}

// Calculate prestige codons claimable on Cellular Rebirth
export function calculateClaimableDnaCodons(
  currentRunAtp: number,
  organelles: Organelle[],
  upgrades?: UpgradeItem[],
  microbiomeLevel = 0
): number {
  const conditions = checkRebirthConditions(currentRunAtp, organelles);
  if (!conditions.canRebirth) return 0;

  // Organelle diversity bonus
  const organelleBonus = conditions.unlockedOrganelleCount * 2;
  let rawCodons = Math.floor(8 * Math.pow(Math.max(1, currentRunAtp) / 250000, 0.35)) + organelleBonus;
  
  // Microbiome synergy (+3% codons per microbiome level)
  if (microbiomeLevel > 0) {
    rawCodons = Math.floor(rawCodons * (1 + microbiomeLevel * 0.03));
  }

  // Check if Epigenetic Sequencing upgrade is purchased (+25% Codons)
  const hasSeq = upgrades?.some(u => u.id === 'upgrade_epigenetic_sequencing' && u.purchased);
  if (hasSeq) {
    rawCodons = Math.floor(rawCodons * 1.25);
  }

  return Math.max(5, rawCodons);
}

// Calculate prestige telomerase elixir claimable on Ascension
export function calculateClaimableTelomerase(lifetimeVitality: number): number {
  if (lifetimeVitality < 1e8) return 0;
  const elixir = Math.floor(Math.pow(lifetimeVitality / 1e8, 0.3));
  return Math.max(0, elixir);
}
