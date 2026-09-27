import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  GameTab, 
  ResourceState, 
  Organelle, 
  OrganSystem, 
  HospitalWard, 
  PatientCase, 
  UpgradeItem, 
  GeneticPerk, 
  Achievement, 
  EncyclopediaEntry, 
  ActiveCrisisEvent, 
  OfflineProgressReport, 
  GameSettings,
  RebirthCycleRecord
} from './types/game';
import { 
  INITIAL_ORGANELLES, 
  INITIAL_ORGANS, 
  INITIAL_HOSPITAL_WARDS, 
  INITIAL_UPGRADES, 
  INITIAL_GENETIC_PERKS, 
  INITIAL_ACHIEVEMENTS, 
  INITIAL_ENCYCLOPEDIA, 
  PATIENT_AILMENTS 
} from './data/initialData';
import { 
  calculateTotalAtpPerSec, 
  calculateTotalVitalityPerSec, 
  calculateTotalCurePerSec,
  calculateClickPower, 
  calculatePerkMultipliers,
  calculateAchievementMultiplier,
  getStartingOrganelleCounts,
  getOrganelleMultiplier,
  getOrganMultiplier
} from './utils/gameMath';
import { sound } from './services/sound';
import { Header } from './components/Header';
import { ResourceBar } from './components/ResourceBar';
import { CellularView } from './components/CellularView';
import { OrgansView } from './components/OrgansView';
import { HospitalView } from './components/HospitalView';
import { RebirthView } from './components/RebirthView';
import { EncyclopediaView } from './components/EncyclopediaView';
import { StatsView } from './components/StatsView';
import { OfflineModal } from './components/OfflineModal';
import { CrisisEventBanner } from './components/CrisisEventBanner';
import { TutorialGuide } from './components/TutorialGuide';
import { SystemUnlockBanner, UnlockEvent } from './components/SystemUnlockBanner';
import { SettingsModal } from './components/SettingsModal';

const SAVE_KEY = 'biotycoon_save_v1';

export default function App() {
  const [currentTab, setCurrentTab] = useState<GameTab>('CELLULAR');

  // Core Game State
  const [resources, setResources] = useState<ResourceState>(() => ({
    atp: 0,
    vitality: 0,
    cureResearch: 0,
    dnaCodons: 0,
    telomerase: 0,
    currentRunAtp: 0,
    currentRunStartTime: Date.now(),
    totalLifetimeAtp: 0,
    totalLifetimeVitality: 0,
    totalLifetimeCure: 0,
    patientsTreated: 0,
    mitoticRebirths: 0,
    ascensions: 0,
    rebirthHistory: []
  }));

  const [organelles, setOrganelles] = useState<Organelle[]>(INITIAL_ORGANELLES);
  const [organs, setOrgans] = useState<OrganSystem[]>(INITIAL_ORGANS);
  const [wards, setWards] = useState<HospitalWard[]>(INITIAL_HOSPITAL_WARDS);
  const [patients, setPatients] = useState<PatientCase[]>([]);
  const [upgrades, setUpgrades] = useState<UpgradeItem[]>(INITIAL_UPGRADES);
  const [geneticPerks, setGeneticPerks] = useState<GeneticPerk[]>(INITIAL_GENETIC_PERKS);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [encyclopedia, setEncyclopedia] = useState<EncyclopediaEntry[]>(INITIAL_ENCYCLOPEDIA);

  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    musicEnabled: true,
    scanlinesEnabled: false,
    scientificNotation: false,
    autoSaveSeconds: 5,
    masterVolume: 80,
    sfxVolume: 80,
    musicVolume: 70
  });

  const [playtimeSeconds, setPlaytimeSeconds] = useState(0);
  const [offlineReport, setOfflineReport] = useState<OfflineProgressReport | null>(null);
  const [crisis, setCrisis] = useState<ActiveCrisisEvent | null>(null);

  // Cross-system interactive state
  const [comboStreak, setComboStreak] = useState(0);
  const [breakthroughStacks, setBreakthroughStacks] = useState(0);
  const [manualClickCount, setManualClickCount] = useState(0);

  // Progressive unlock tracking
  const [seenUnlocks, setSeenUnlocks] = useState<Record<string, boolean>>({});
  const [unlockBanner, setUnlockBanner] = useState<UnlockEvent | null>(null);

  // Tutorial tracking
  const [tutorialCompleted, setTutorialCompleted] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  // Settings Modal & Save tracking
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [lastSavedTimestamp, setLastSavedTimestamp] = useState<number>(Date.now());

  // Sound and Music sync with volume sliders
  useEffect(() => {
    sound.setSfxEnabled(settings.soundEnabled);
    sound.setMusicEnabled(settings.musicEnabled);
    if (typeof settings.masterVolume === 'number') sound.setMasterVolume(settings.masterVolume);
    if (typeof settings.sfxVolume === 'number') sound.setSfxVolume(settings.sfxVolume);
    if (typeof settings.musicVolume === 'number') sound.setMusicVolume(settings.musicVolume);
  }, [settings.soundEnabled, settings.musicEnabled, settings.masterVolume, settings.sfxVolume, settings.musicVolume]);

  // Switch background music dynamically when an outbreak crisis occurs!
  useEffect(() => {
    if (crisis && crisis.active) {
      sound.setMusicMode('CRISIS');
    } else {
      sound.setMusicMode('NORMAL');
    }
  }, [crisis]);

  // Start retro chiptune background music on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
      sound.initContext();
      if (settings.musicEnabled) {
        sound.startMusic();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [settings.musicEnabled]);

  // Extract individual organ levels for cross-feature synergies
  const heartLevel = organs.find(o => o.id === 'heart')?.level || 0;
  const lungsLevel = organs.find(o => o.id === 'lungs')?.level || 0;
  const brainLevel = organs.find(o => o.id === 'brain')?.level || 0;
  const liverLevel = organs.find(o => o.id === 'liver')?.level || 0;
  const kidneyLevel = organs.find(o => o.id === 'kidneys')?.level || 0;
  const microbiomeLevel = organs.find(o => o.id === 'microbiome')?.level || 0;
  const immuneLevel = organs.find(o => o.id === 'immune')?.level || 0;
  const skeletonLevel = organs.find(o => o.id === 'musculoskeletal')?.level || 0;

  // Cross-system synergy conditions
  const adrenalineActive = comboStreak >= 8;
  const { costDiscount: perkDiscount, autoClicksPerSec, clinicalSpeedMultiplier } = calculatePerkMultipliers(geneticPerks);
  // Lungs respiratory discount: -1.5% per lung level (up to -30%)
  const effectiveCostDiscount = Math.min(0.40, perkDiscount + (lungsLevel * 0.015));

  // Dynamic rates computation (with compounding rebirth multipliers, organ synergies, and clinical breakthroughs)
  const atpPerSec = calculateTotalAtpPerSec(
    organelles, 
    organs, 
    upgrades, 
    geneticPerks, 
    achievements, 
    resources.mitoticRebirths,
    breakthroughStacks
  );

  const vitalityPerSec = calculateTotalVitalityPerSec(
    organs, 
    upgrades, 
    geneticPerks, 
    achievements, 
    resources.mitoticRebirths,
    adrenalineActive,
    breakthroughStacks
  );
  
  // Hospital Cure per sec (boosted by Liver detoxification clearance & clinical upgrades)
  const curePerSec = calculateTotalCurePerSec(wards, upgrades, geneticPerks, achievements, liverLevel);

  // Effective multipliers for card display
  const effectiveOrganelleMultiplier = getOrganelleMultiplier(
    upgrades,
    geneticPerks,
    achievements,
    resources.mitoticRebirths,
    heartLevel,
    breakthroughStacks
  );

  const effectiveOrganMultiplier = getOrganMultiplier(
    upgrades,
    geneticPerks,
    achievements,
    resources.mitoticRebirths,
    adrenalineActive,
    breakthroughStacks
  );

  let clinicUpgradeMult = 1;
  upgrades.forEach(u => {
    if (u.purchased && u.multiplierType === 'cure_rate') {
      clinicUpgradeMult *= u.multiplierValue;
    }
  });

  const clickPower = calculateClickPower(
    atpPerSec, 
    upgrades, 
    geneticPerks, 
    achievements, 
    resources.mitoticRebirths,
    brainLevel,
    skeletonLevel
  );

  // Progressive Feature Unlock Conditions
  const isOrgansUnlocked = resources.totalLifetimeAtp >= 400 || organelles.some(o => o.count >= 8) || resources.mitoticRebirths >= 1;
  const isHospitalUnlocked = resources.totalLifetimeVitality >= 50 || organs.some(o => o.level >= 1) || resources.mitoticRebirths >= 1;
  const isEncyclopediaUnlocked = resources.patientsTreated >= 1 || resources.totalLifetimeAtp >= 1500 || upgrades.some(u => u.purchased) || resources.mitoticRebirths >= 1;
  const isRebirthUnlocked = resources.totalLifetimeAtp >= 10000 || resources.mitoticRebirths >= 1;

  const unlockedTabs: Record<GameTab, boolean> = {
    CELLULAR: true,
    ORGANS: isOrgansUnlocked,
    HOSPITAL: isHospitalUnlocked,
    ENCYCLOPEDIA: isEncyclopediaUnlocked,
    REBIRTH: isRebirthUnlocked,
    STATS: true
  };

  const unlockHints: Record<GameTab, string> = {
    CELLULAR: '',
    ORGANS: 'Req: 400 Lifetime ATP or 8 Organelles',
    HOSPITAL: 'Req: 1 Synthesized Organ or 50 Vitality',
    ENCYCLOPEDIA: 'Req: 1 Cured Patient or 1.5k ATP',
    REBIRTH: 'Req: 10k Lifetime ATP (Prestige)',
    STATS: ''
  };

  // Check for progressive unlock celebrations
  useEffect(() => {
    if (isOrgansUnlocked && !seenUnlocks.organs) {
      setSeenUnlocks(s => ({ ...s, organs: true }));
      setUnlockBanner({
        tab: 'ORGANS',
        badge: 'Milestone: Multicellular Emergence',
        title: 'Anatomical Organs Unlocked!',
        subtitle: 'Tissue Differentiation Matrix',
        description: 'Your single-celled organism has organized into complex organ systems! The Cardiovascular Heart, Pulmonary Lungs, and Brain now provide active reciprocal synergies to your cellular metabolism.'
      });
      sound.playPrestige();
      return;
    }

    if (isHospitalUnlocked && !seenUnlocks.hospital) {
      setSeenUnlocks(s => ({ ...s, hospital: true }));
      setUnlockBanner({
        tab: 'HOSPITAL',
        badge: 'Milestone: Clinical Medicine',
        title: 'General Hospital Unlocked!',
        subtitle: 'Pathology & Patient Care',
        description: 'Complex human bodies encounter pathology. Hospital Wards and patient therapeutics are now operational. Curing patients awards Cure Research, Vitality, and massive Biochemical Grants!'
      });
      sound.playPrestige();
      return;
    }

    if (isEncyclopediaUnlocked && !seenUnlocks.encyclopedia) {
      setSeenUnlocks(s => ({ ...s, encyclopedia: true }));
      setUnlockBanner({
        tab: 'ENCYCLOPEDIA',
        badge: 'Milestone: Medical Codex',
        title: 'Medical Archives Unlocked!',
        subtitle: 'Biological Discoveries',
        description: 'Biological discoveries and pathology treatises are now catalogued in the Encyclopedia. Review real scientific entries as your organism evolves.'
      });
      sound.playUpgrade();
      return;
    }

    if (isRebirthUnlocked && !seenUnlocks.rebirth) {
      setSeenUnlocks(s => ({ ...s, rebirth: true }));
      setUnlockBanner({
        tab: 'REBIRTH',
        badge: 'Milestone: Epigenetic Evolution',
        title: 'Cellular Rebirth Unlocked!',
        subtitle: 'Genomic Prestige & DNA Codons',
        description: 'Trigger mitotic rebirth to reset ATP in exchange for permanent DNA Codons and Telomerase, unlocking powerful genetic perk trees!'
      });
      sound.playPrestige();
    }
  }, [isOrgansUnlocked, isHospitalUnlocked, isEncyclopediaUnlocked, isRebirthUnlocked, seenUnlocks]);

  // Breakthrough stacks decay timer (1 stack drops every 40s)
  useEffect(() => {
    if (breakthroughStacks <= 0) return;
    const timer = setInterval(() => {
      setBreakthroughStacks(b => Math.max(0, b - 1));
    }, 40000);
    return () => clearInterval(timer);
  }, [breakthroughStacks]);

  // Immune Bastion auto-combat during active crisis
  useEffect(() => {
    if (!crisis || !crisis.active || immuneLevel <= 0) return;
    const combatTimer = setInterval(() => {
      const autoDmg = immuneLevel * 3;
      setCrisis(prev => {
        if (!prev || !prev.active) return null;
        const newHealth = Math.max(0, prev.health - autoDmg);
        if (newHealth <= 0) {
          sound.playZap();
          setResources(r => ({
            ...r,
            atp: r.atp + prev.rewardVitality * 2,
            vitality: r.vitality + prev.rewardVitality,
            cureResearch: r.cureResearch + prev.rewardCure,
            totalLifetimeVitality: r.totalLifetimeVitality + prev.rewardVitality,
            totalLifetimeCure: r.totalLifetimeCure + prev.rewardCure
          }));
          return null;
        }
        return { ...prev, health: newHealth };
      });
    }, 1500);

    return () => clearInterval(combatTimer);
  }, [crisis, immuneLevel]);

  // Helper to generate a new patient
  const createPatient = useCallback((): PatientCase => {
    const ailmentObj = PATIENT_AILMENTS[Math.floor(Math.random() * PATIENT_AILMENTS.length)];
    const id = 'pat_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const names = ['Alex R.', 'Elena M.', 'Marcus V.', 'Dr. Chen', 'Sarah K.', 'Lucas T.', 'Nadia B.', 'James H.'];
    const name = names[Math.floor(Math.random() * names.length)];

    return {
      id,
      name,
      ailment: ailmentObj.ailment,
      severity: ailmentObj.severity,
      organAffected: ailmentObj.organAffected,
      cureRequirement: ailmentObj.baseRequirement,
      currentProgress: 0,
      rewardCure: ailmentObj.baseRewardCure,
      rewardVitality: ailmentObj.baseRewardVitality,
      educationalPathology: ailmentObj.educationalPathology,
      avatarSeed: Math.floor(Math.random() * 100)
    };
  }, []);

  // Initialize patients if empty
  useEffect(() => {
    if (patients.length === 0) {
      setPatients([createPatient(), createPatient()]);
    }
  }, [patients.length, createPatient]);

  // Load Save State & Calculate Offline Idle Progress
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        // Brand new game - start tutorial
        setShowTutorial(true);
        return;
      }
      const data = JSON.parse(raw);

      if (data.resources) setResources(data.resources);
      if (data.organelles) setOrganelles(data.organelles);
      if (data.organs) setOrgans(data.organs);
      if (data.wards) setWards(data.wards);
      if (data.upgrades) setUpgrades(data.upgrades);
      if (data.geneticPerks) setGeneticPerks(data.geneticPerks);
      if (data.achievements) setAchievements(data.achievements);
      if (data.encyclopedia) setEncyclopedia(data.encyclopedia);
      if (data.settings) setSettings(data.settings);
      if (data.playtimeSeconds) setPlaytimeSeconds(data.playtimeSeconds);
      if (data.seenUnlocks) setSeenUnlocks(data.seenUnlocks);
      if (data.lastSavedTimestamp) setLastSavedTimestamp(data.lastSavedTimestamp);
      if (typeof data.tutorialCompleted === 'boolean') {
        setTutorialCompleted(data.tutorialCompleted);
        setShowTutorial(!data.tutorialCompleted && (data.resources?.totalLifetimeAtp || 0) < 50);
      } else {
        setShowTutorial((data.resources?.totalLifetimeAtp || 0) < 50);
      }

      // Offline Calculation
      if (data.lastSavedTimestamp) {
        const secondsAway = Math.floor((Date.now() - data.lastSavedTimestamp) / 1000);
        let maxOfflineSeconds = 24 * 3600;
        const hasCircadianUpgrade = data.upgrades?.some(
          (u: UpgradeItem) => u.id === 'upgrade_circadian_clock' && u.purchased
        );
        if (hasCircadianUpgrade) maxOfflineSeconds += 8 * 3600;

        const hasChronoPerk = data.geneticPerks?.some(
          (p: GeneticPerk) => p.id === 'perk_chrono_recovery' && p.purchased
        );
        if (hasChronoPerk) maxOfflineSeconds += 12 * 3600;

        const effectiveSeconds = Math.min(secondsAway, maxOfflineSeconds);

        if (effectiveSeconds >= 10) {
          const isSleepBonus = effectiveSeconds >= 6 * 3600;
          let bonusMult = isSleepBonus ? 1.25 : 1.0;
          if (hasChronoPerk) bonusMult *= 1.5;

          const savedAtpRate = calculateTotalAtpPerSec(
            data.organelles || INITIAL_ORGANELLES,
            data.organs || INITIAL_ORGANS,
            data.upgrades || INITIAL_UPGRADES,
            data.geneticPerks || INITIAL_GENETIC_PERKS,
            data.achievements || INITIAL_ACHIEVEMENTS,
            data.resources?.mitoticRebirths || 0
          );
          const savedVitaRate = calculateTotalVitalityPerSec(
            data.organs || INITIAL_ORGANS,
            data.upgrades || INITIAL_UPGRADES,
            data.geneticPerks || INITIAL_GENETIC_PERKS,
            data.achievements || INITIAL_ACHIEVEMENTS,
            data.resources?.mitoticRebirths || 0
          );

          const atpEarned = Math.floor(savedAtpRate * effectiveSeconds * bonusMult);
          const vitalityEarned = Math.floor(savedVitaRate * effectiveSeconds * bonusMult);
          const cureEarned = Math.floor(effectiveSeconds * 0.5 * bonusMult);

          setOfflineReport({
            secondsOffline: secondsAway,
            atpEarned,
            vitalityEarned,
            cureEarned,
            sleepBonusApplied: isSleepBonus,
            bonusMultiplier: bonusMult
          });
        }
      }
    } catch (e) {
      console.error('Failed to load save state', e);
    }
  }, []);

  // Save State function
  const saveGame = useCallback(() => {
    try {
      const now = Date.now();
      const payload = {
        resources,
        organelles,
        organs,
        wards,
        upgrades,
        geneticPerks,
        achievements,
        encyclopedia,
        settings,
        playtimeSeconds,
        seenUnlocks,
        tutorialCompleted,
        lastSavedTimestamp: now
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      setLastSavedTimestamp(now);
    } catch (e) {
      console.error('Failed to save game', e);
    }
  }, [resources, organelles, organs, wards, upgrades, geneticPerks, achievements, encyclopedia, settings, playtimeSeconds, seenUnlocks, tutorialCompleted]);

  // Periodic Auto-Save every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      saveGame();
    }, (settings.autoSaveSeconds || 5) * 1000);
    return () => clearInterval(timer);
  }, [saveGame, settings.autoSaveSeconds]);

  // Main High-Precision Game Loop (100ms ticks)
  useEffect(() => {
    let lastTime = performance.now();

    const interval = setInterval(() => {
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      setPlaytimeSeconds(p => p + dt);

      // Auto-pacemaker clicks
      const autoClicks = autoClicksPerSec > 0 ? autoClicksPerSec * dt * clickPower : 0;

      // ATP & Vitality accumulation
      const deltaAtp = (atpPerSec * dt) + autoClicks;
      const deltaVitality = vitalityPerSec * dt;
      const deltaCure = curePerSec * dt;

      setResources(prev => ({
        ...prev,
        atp: prev.atp + deltaAtp,
        currentRunAtp: (prev.currentRunAtp || 0) + deltaAtp,
        vitality: prev.vitality + deltaVitality,
        cureResearch: prev.cureResearch + deltaCure,
        totalLifetimeAtp: prev.totalLifetimeAtp + deltaAtp,
        totalLifetimeVitality: prev.totalLifetimeVitality + deltaVitality,
        totalLifetimeCure: prev.totalLifetimeCure + deltaCure
      }));

      // Progress active patients (accelerated by Brain diagnosis, Adrenaline rush & clinical upgrades)
      const brainDiagMult = 1 + (brainLevel * 0.05);
      const adrenalineDiagMult = adrenalineActive ? 1.25 : 1.0;

      setPatients(prevPatients => {
        return prevPatients.map(p => {
          if (p.currentProgress >= p.cureRequirement) return p;
          const advance = dt * 2.5 * (1 + clinicalSpeedMultiplier * 0.2) * clinicUpgradeMult * brainDiagMult * adrenalineDiagMult;
          return {
            ...p,
            currentProgress: Math.min(p.cureRequirement, p.currentProgress + advance)
          };
        });
      });

      // Crisis event countdown
      setCrisis(prevCrisis => {
        if (!prevCrisis || !prevCrisis.active) return null;
        if (prevCrisis.timeLeft <= 1) {
          return null;
        }
        return {
          ...prevCrisis,
          timeLeft: prevCrisis.timeLeft - 1
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [atpPerSec, vitalityPerSec, curePerSec, autoClicksPerSec, clickPower, clinicalSpeedMultiplier, clinicUpgradeMult, brainLevel, adrenalineActive]);

  // Periodic Crisis Event Spawner (Kidneys reduce frequency)
  useEffect(() => {
    const crisisInterval = 180000 + (kidneyLevel * 10000); // 3+ minutes
    const crisisTimer = setInterval(() => {
      if (Math.random() < 0.6) {
        const events = [
          {
            id: 'crisis_free_radical',
            name: 'Reactive Oxygen Species Surge',
            pathogenType: 'FREE_RADICAL' as const,
            description: 'Unpaired electron radicals bombarding lipid membranes.',
            educationalRemedy: 'Deploy Superoxide Dismutase & Glutathione antioxidants',
            maxHealth: 100,
            health: 100,
            timeLeft: 35,
            rewardVitality: Math.max(500, vitalityPerSec * 15),
            rewardCure: 50,
            active: true
          },
          {
            id: 'crisis_endotoxin',
            name: 'Bacterial Lipopolysaccharide Incursion',
            pathogenType: 'BACTERIA' as const,
            description: 'Gram-negative cell walls triggering inflammatory Toll-like receptors.',
            educationalRemedy: 'Synthesize Neutrophil & Macrophage phagocytosis',
            maxHealth: 150,
            health: 150,
            timeLeft: 40,
            rewardVitality: Math.max(1200, vitalityPerSec * 25),
            rewardCure: 120,
            active: true
          }
        ];

        const selected = events[Math.floor(Math.random() * events.length)];
        setCrisis(selected);
      }
    }, crisisInterval);

    return () => clearInterval(crisisTimer);
  }, [vitalityPerSec, kidneyLevel]);

  // Dynamic Achievement & Encyclopedia Unlocks Checker
  useEffect(() => {
    setAchievements(prev => {
      let changed = false;
      const updated = prev.map(a => {
        if (a.unlocked) return a;

        let shouldUnlock = false;
        if (a.id === 'ach_first_spark' && resources.totalLifetimeAtp >= 1) shouldUnlock = true;
        if (a.id === 'ach_powerhouse') {
          const mito = organelles.find(o => o.id === 'mitochondria')?.count || 0;
          if (mito >= 10) shouldUnlock = true;
        }
        if (a.id === 'ach_first_heartbeat') {
          const heart = organs.find(o => o.id === 'heart');
          if (heart && (heart.unlocked || heart.level > 0)) shouldUnlock = true;
        }
        if (a.id === 'ach_breath_of_life') {
          const lungs = organs.find(o => o.id === 'lungs');
          if (lungs && (lungs.unlocked || lungs.level > 0)) shouldUnlock = true;
        }
        if (a.id === 'ach_neural_genesis') {
          const brain = organs.find(o => o.id === 'brain');
          if (brain && (brain.unlocked || brain.level > 0)) shouldUnlock = true;
        }
        if (a.id === 'ach_first_cure' && resources.patientsTreated >= 1) shouldUnlock = true;
        if (a.id === 'ach_clinic_master' && resources.patientsTreated >= 50) shouldUnlock = true;
        if (a.id === 'ach_mitotic_rebirth' && resources.mitoticRebirths >= 1) shouldUnlock = true;
        if (a.id === 'ach_superhuman' && resources.ascensions >= 1) shouldUnlock = true;
        if (a.id === 'ach_homeostasis') {
          const allUnlocked = organs.every(o => o.unlocked || o.level > 0);
          if (allUnlocked) shouldUnlock = true;
        }

        if (shouldUnlock) {
          changed = true;
          return { ...a, unlocked: true };
        }
        return a;
      });
      return changed ? updated : prev;
    });

    setEncyclopedia(prev => {
      let changed = false;
      const updated = prev.map(e => {
        if (e.unlocked) return e;

        let shouldUnlock = false;
        if (e.id === 'enc_mitochondria' && (organelles.find(o => o.id === 'mitochondria')?.count || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_heart' && (organs.find(o => o.id === 'heart')?.level || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_alveoli' && (organs.find(o => o.id === 'lungs')?.level || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_brain_synapse' && (organs.find(o => o.id === 'brain')?.level || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_microbiome' && (organs.find(o => o.id === 'microbiome')?.level || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_immunology' && (organs.find(o => o.id === 'immune')?.level || 0) >= 1) shouldUnlock = true;
        if (e.id === 'enc_crispr' && resources.mitoticRebirths >= 1) shouldUnlock = true;

        if (shouldUnlock) {
          changed = true;
          return { ...e, unlocked: true };
        }
        return e;
      });
      return changed ? updated : prev;
    });
  }, [resources, organelles, organs]);

  // Handlers for Cellular actions
  const handleManualPulse = useCallback((x: number, y: number, amount?: number, isCrit?: boolean, comboCount?: number) => {
    const gain = typeof amount === 'number' && amount > 0 ? amount : clickPower;
    setManualClickCount(c => c + 1);
    if (typeof comboCount === 'number') {
      setComboStreak(comboCount);
    }

    setResources(prev => ({
      ...prev,
      atp: prev.atp + gain,
      currentRunAtp: (prev.currentRunAtp || 0) + gain,
      totalLifetimeAtp: prev.totalLifetimeAtp + gain
    }));
  }, [clickPower]);

  const handleBuyOrganelle = useCallback((organelleId: string, amount: number) => {
    setOrganelles(prev => {
      return prev.map(o => {
        if (o.id !== organelleId) return o;
        let totalCost = 0;
        for (let i = 0; i < amount; i++) {
          const raw = o.baseCost * Math.pow(o.costMultiplier, o.count + i);
          totalCost += Math.floor(raw * (1 - effectiveCostDiscount));
        }

        setResources(r => ({
          ...r,
          atp: Math.max(0, r.atp - totalCost)
        }));

        return {
          ...o,
          count: o.count + amount
        };
      });
    });
  }, [effectiveCostDiscount]);

  const handleBuyUpgrade = useCallback((upgradeId: string) => {
    setUpgrades(prev => {
      const target = prev.find(u => u.id === upgradeId);
      if (!target || target.purchased) return prev;

      setResources(r => {
        const next = { ...r };
        if (target.costResource === 'atp') next.atp = Math.max(0, next.atp - target.costAmount);
        if (target.costResource === 'vitality') next.vitality = Math.max(0, next.vitality - target.costAmount);
        if (target.costResource === 'cureResearch') next.cureResearch = Math.max(0, next.cureResearch - target.costAmount);
        if (target.costResource === 'dnaCodons') next.dnaCodons = Math.max(0, next.dnaCodons - target.costAmount);
        if (target.costResource === 'telomerase') next.telomerase = Math.max(0, next.telomerase - target.costAmount);
        return next;
      });

      return prev.map(u => u.id === upgradeId ? { ...u, purchased: true } : u);
    });
  }, []);

  // Handlers for Organs actions
  const handleUnlockOrgan = useCallback((organId: string) => {
    const organ = organs.find(o => o.id === organId);
    if (!organ || resources.atp < organ.unlockRequirementAtp) return;

    setResources(r => ({
      ...r,
      atp: r.atp - organ.unlockRequirementAtp
    }));

    setOrgans(prev => prev.map(o => o.id === organId ? { ...o, unlocked: true, level: 1 } : o));
  }, [organs, resources.atp]);

  const handleUpgradeOrgan = useCallback((organId: string) => {
    setOrgans(prev => {
      return prev.map(o => {
        if (o.id !== organId) return o;
        const rawCost = o.baseCostVitality * Math.pow(o.costMultiplier, o.level);
        const cost = Math.max(10, Math.floor(rawCost * (1 - effectiveCostDiscount)));

        setResources(r => ({
          ...r,
          vitality: Math.max(0, r.vitality - cost)
        }));

        return {
          ...o,
          level: o.level + 1
        };
      });
    });
  }, [effectiveCostDiscount]);

  // Handlers for Hospital actions
  const handleUpgradeWard = useCallback((wardId: string) => {
    setWards(prev => {
      return prev.map(w => {
        if (w.id !== wardId) return w;
        const rawCost = w.costCure * Math.pow(1.4, w.level);
        const cost = Math.max(10, Math.floor(rawCost));

        setResources(r => ({
          ...r,
          cureResearch: Math.max(0, r.cureResearch - cost)
        }));

        return {
          ...w,
          level: w.level + 1
        };
      });
    });
  }, []);

  // Hospital Treatment with Cross-System Biomedical Grant & Breakthrough
  const handleTreatPatient = useCallback((patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    if (patient.currentProgress >= patient.cureRequirement) {
      // Discharge & Reward: Grants Cure Research, Vitality, and instant Biochemical ATP Grants!
      const bonusImmuneCure = immuneLevel * 4;
      const totalCureEarned = patient.rewardCure + bonusImmuneCure;
      const biochemicalAtpGrant = Math.max(50, patient.rewardVitality * 12 + patient.rewardCure * 6);

      sound.playCure();
      setBreakthroughStacks(b => Math.min(5, b + 1));

      setResources(r => ({
        ...r,
        atp: r.atp + biochemicalAtpGrant,
        currentRunAtp: (r.currentRunAtp || 0) + biochemicalAtpGrant,
        vitality: r.vitality + patient.rewardVitality,
        cureResearch: r.cureResearch + totalCureEarned,
        totalLifetimeAtp: r.totalLifetimeAtp + biochemicalAtpGrant,
        totalLifetimeVitality: r.totalLifetimeVitality + patient.rewardVitality,
        totalLifetimeCure: r.totalLifetimeCure + totalCureEarned,
        patientsTreated: r.patientsTreated + 1
      }));

      // Replace with new patient
      setPatients(prev => [
        ...prev.filter(p => p.id !== patientId),
        createPatient()
      ]);
    } else {
      // Manual rapid therapeutic boost (boosted by Brain diagnostic acumen)
      const brainBoost = 8 + (brainLevel * 2);
      setPatients(prev => prev.map(p => {
        if (p.id !== patientId) return p;
        return {
          ...p,
          currentProgress: Math.min(p.cureRequirement, p.currentProgress + brainBoost)
        };
      }));
    }
  }, [patients, createPatient, immuneLevel, brainLevel]);

  // Handlers for Rebirth / Prestige
  const handleMitoticRebirth = useCallback((codons: number) => {
    const cycleDuration = Math.floor((Date.now() - (resources.currentRunStartTime || Date.now())) / 1000);
    const titles = [
      'Prokaryotic Primordial Leap',
      'Eukaryotic Cytoskeleton Mastery',
      'Mitochondrial Hyper-Fusion',
      'Multicellular Specialization',
      'Tissue Differentiation Matrix',
      'Organ System Harmony',
      'Immune Fortress Vanguard',
      'Supreme Super-Organism'
    ];
    const milestoneTitle = titles[Math.min(titles.length - 1, resources.mitoticRebirths)];
    const newRecord: RebirthCycleRecord = {
      cycleNumber: resources.mitoticRebirths + 1,
      timestamp: Date.now(),
      durationSeconds: Math.max(1, cycleDuration),
      peakAtp: resources.currentRunAtp || resources.atp,
      codonsEarned: codons,
      milestoneTitle
    };

    const startingCounts = getStartingOrganelleCounts(geneticPerks);

    setResources(prev => ({
      ...prev,
      atp: 10,
      vitality: 0,
      cureResearch: 0,
      dnaCodons: prev.dnaCodons + codons,
      currentRunAtp: 0,
      currentRunStartTime: Date.now(),
      mitoticRebirths: prev.mitoticRebirths + 1,
      rebirthHistory: [newRecord, ...(prev.rebirthHistory || []).slice(0, 19)]
    }));

    // Reset organelles to base + starters
    setOrganelles(INITIAL_ORGANELLES.map(o => ({
      ...o,
      count: startingCounts[o.id] || 0
    })));

    // Reset organ levels
    setOrgans(INITIAL_ORGANS);
    // Reset wards
    setWards(INITIAL_HOSPITAL_WARDS);
    // Reset non-genetic upgrades
    setUpgrades(prev => prev.map(u => u.category === 'GENETIC' ? u : { ...u, purchased: false }));

    sound.playPrestige();
    setCurrentTab('CELLULAR');
  }, [resources, geneticPerks]);

  const handleAscension = useCallback((elixir: number) => {
    setResources(prev => ({
      ...prev,
      atp: 100,
      vitality: 0,
      cureResearch: 0,
      dnaCodons: 0,
      telomerase: prev.telomerase + elixir,
      currentRunAtp: 0,
      currentRunStartTime: Date.now(),
      mitoticRebirths: 0,
      ascensions: prev.ascensions + 1
    }));

    setOrganelles(INITIAL_ORGANELLES);
    setOrgans(INITIAL_ORGANS);
    setWards(INITIAL_HOSPITAL_WARDS);
    setUpgrades(INITIAL_UPGRADES);

    sound.playPrestige();
    setCurrentTab('CELLULAR');
  }, []);

  const handleBuyPerk = useCallback((perkId: string) => {
    setGeneticPerks(prev => {
      const perk = prev.find(p => p.id === perkId);
      if (!perk || perk.purchased || resources.dnaCodons < perk.costCodons) return prev;

      setResources(r => ({
        ...r,
        dnaCodons: r.dnaCodons - perk.costCodons
      }));

      sound.playUpgrade();
      return prev.map(p => p.id === perkId ? { ...p, purchased: true } : p);
    });
  }, [resources.dnaCodons]);

  // Soft Reset (Current Run only - keeps prestige codons & ascensions)
  const handleSoftResetRun = useCallback(() => {
    sound.playPrestige();
    const startingCounts = getStartingOrganelleCounts(geneticPerks);
    setResources(prev => ({
      ...prev,
      atp: 10,
      vitality: 0,
      cureResearch: 0,
      currentRunAtp: 0,
      currentRunStartTime: Date.now()
    }));
    setOrganelles(INITIAL_ORGANELLES.map(o => ({
      ...o,
      count: startingCounts[o.id] || 0
    })));
    setOrgans(INITIAL_ORGANS);
    setWards(INITIAL_HOSPITAL_WARDS);
    setUpgrades(prev => prev.map(u => u.category === 'GENETIC' ? u : { ...u, purchased: false }));
    setCurrentTab('CELLULAR');
  }, [geneticPerks]);

  // Hard Reset (Erase all data and reload)
  const handleHardReset = useCallback(() => {
    try {
      localStorage.removeItem(SAVE_KEY);
      window.location.reload();
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Attack Active Pathogen Crisis
  const handleAttackCrisis = useCallback(() => {
    setCrisis(prev => {
      if (!prev || !prev.active) return null;
      const dmg = Math.max(15, Math.floor(clickPower * 2));
      const newHealth = Math.max(0, prev.health - dmg);

      sound.playZap();

      if (newHealth <= 0) {
        sound.playCure();
        setResources(r => ({
          ...r,
          atp: r.atp + prev.rewardVitality * 2,
          vitality: r.vitality + prev.rewardVitality,
          cureResearch: r.cureResearch + prev.rewardCure,
          totalLifetimeVitality: r.totalLifetimeVitality + prev.rewardVitality,
          totalLifetimeCure: r.totalLifetimeCure + prev.rewardCure
        }));
        return null;
      }

      return {
        ...prev,
        health: newHealth
      };
    });
  }, [clickPower]);

  // Cell clicks damage pathogen
  const handleDamageCrisisFromCell = useCallback((damage: number) => {
    setCrisis(prev => {
      if (!prev || !prev.active) return null;
      const newHealth = Math.max(0, prev.health - damage);
      if (newHealth <= 0) {
        sound.playCure();
        setResources(r => ({
          ...r,
          atp: r.atp + prev.rewardVitality * 2,
          vitality: r.vitality + prev.rewardVitality,
          cureResearch: r.cureResearch + prev.rewardCure,
          totalLifetimeVitality: r.totalLifetimeVitality + prev.rewardVitality,
          totalLifetimeCure: r.totalLifetimeCure + prev.rewardCure
        }));
        return null;
      }
      return { ...prev, health: newHealth };
    });
  }, []);

  // Total organelles owned
  const totalOrganelleCount = organelles.reduce((sum, o) => sum + o.count, 0);

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative ${
      settings.scanlinesEnabled ? 'crt-scanlines' : ''
    }`}>
      {/* Top Header Navigation */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          if (unlockedTabs[tab]) {
            setCurrentTab(tab);
          }
        }}
        unlockedTabs={unlockedTabs}
        unlockHints={unlockHints}
        soundEnabled={settings.soundEnabled}
        onToggleSound={() => setSettings(s => ({ ...s, soundEnabled: !s.soundEnabled }))}
        musicEnabled={settings.musicEnabled}
        onToggleMusic={() => setSettings(s => ({ ...s, musicEnabled: !s.musicEnabled }))}
        scanlinesEnabled={settings.scanlinesEnabled}
        onToggleScanlines={() => setSettings(s => ({ ...s, scanlinesEnabled: !s.scanlinesEnabled }))}
        onManualSave={saveGame}
        onOpenTutorial={() => setShowTutorial(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        unlockedAchievementsCount={achievements.filter(a => a.unlocked).length}
        totalAchievementsCount={achievements.length}
      />

      {/* Resource HUD with active cross-system buffs */}
      <ResourceBar
        resources={resources}
        atpPerSec={atpPerSec}
        vitalityPerSec={vitalityPerSec}
        curePerSec={curePerSec}
        scientificNotation={settings.scientificNotation}
        unlockedSystems={{
          organs: isOrgansUnlocked,
          hospital: isHospitalUnlocked,
          rebirth: isRebirthUnlocked
        }}
        adrenalineActive={adrenalineActive}
        breakthroughStacks={breakthroughStacks}
      />

      {/* Active Crisis Alert Banner */}
      <CrisisEventBanner
        crisis={crisis}
        scientificNotation={settings.scientificNotation}
        onAttackCrisis={handleAttackCrisis}
      />

      {/* Progressive Unlock Announcement Banner */}
      <SystemUnlockBanner
        unlock={unlockBanner}
        onGoToTab={(tab) => setCurrentTab(tab)}
        onDismiss={() => setUnlockBanner(null)}
      />

      {/* Genesis Protocol Interactive Tutorial */}
      {showTutorial && (
        <TutorialGuide
          currentClicks={manualClickCount}
          comboCount={comboStreak}
          totalOrganelleCount={totalOrganelleCount}
          lifetimeAtp={resources.totalLifetimeAtp}
          tutorialCompleted={tutorialCompleted}
          onCompleteTutorial={() => {
            setTutorialCompleted(true);
            setShowTutorial(false);
            setResources(r => ({
              ...r,
              atp: r.atp + 100,
              totalLifetimeAtp: r.totalLifetimeAtp + 100
            }));
          }}
          onClose={() => setShowTutorial(false)}
        />
      )}

      {/* Main Tab Content */}
      <main className="flex-1 pb-16">
        {currentTab === 'CELLULAR' && (
          <CellularView
            atp={resources.atp}
            atpPerSec={atpPerSec}
            clickPower={clickPower}
            organelles={organelles}
            upgrades={upgrades}
            costDiscount={effectiveCostDiscount}
            effectiveOrganelleMultiplier={effectiveOrganelleMultiplier}
            heartLevel={heartLevel}
            brainLevel={brainLevel}
            kidneyLevel={kidneyLevel}
            crisisActive={crisis?.active ?? false}
            onDamageCrisis={handleDamageCrisisFromCell}
            scientificNotation={settings.scientificNotation}
            onManualPulse={handleManualPulse}
            onBuyOrganelle={handleBuyOrganelle}
            onBuyUpgrade={handleBuyUpgrade}
          />
        )}

        {currentTab === 'ORGANS' && isOrgansUnlocked && (
          <OrgansView
            atp={resources.atp}
            vitality={resources.vitality}
            vitalityPerSec={vitalityPerSec}
            organs={organs}
            upgrades={upgrades}
            costDiscount={effectiveCostDiscount}
            effectiveOrganMultiplier={effectiveOrganMultiplier}
            scientificNotation={settings.scientificNotation}
            onUnlockOrgan={handleUnlockOrgan}
            onUpgradeOrgan={handleUpgradeOrgan}
            onBuyUpgrade={handleBuyUpgrade}
          />
        )}

        {currentTab === 'HOSPITAL' && isHospitalUnlocked && (
          <HospitalView
            cureResearch={resources.cureResearch}
            curePerSec={curePerSec}
            patientsTreated={resources.patientsTreated}
            wards={wards}
            patients={patients}
            upgrades={upgrades}
            clinicUpgradeMultiplier={clinicUpgradeMult}
            scientificNotation={settings.scientificNotation}
            onUpgradeWard={handleUpgradeWard}
            onTreatPatient={handleTreatPatient}
            onBuyUpgrade={handleBuyUpgrade}
          />
        )}

        {currentTab === 'REBIRTH' && isRebirthUnlocked && (
          <RebirthView
            currentRunAtp={resources.currentRunAtp || 0}
            lifetimeAtp={resources.totalLifetimeAtp}
            lifetimeVitality={resources.totalLifetimeVitality}
            dnaCodons={resources.dnaCodons}
            telomerase={resources.telomerase}
            mitoticRebirths={resources.mitoticRebirths}
            ascensions={resources.ascensions}
            organelles={organelles}
            upgrades={upgrades}
            geneticPerks={geneticPerks}
            rebirthHistory={resources.rebirthHistory || []}
            scientificNotation={settings.scientificNotation}
            onMitoticRebirth={handleMitoticRebirth}
            onAscensionRebirth={handleAscension}
            onBuyGeneticPerk={handleBuyPerk}
          />
        )}

        {currentTab === 'ENCYCLOPEDIA' && isEncyclopediaUnlocked && (
          <EncyclopediaView
            entries={encyclopedia}
          />
        )}

        {currentTab === 'STATS' && (
          <StatsView
            resources={resources}
            achievements={achievements}
            settings={settings}
            playtimeSeconds={playtimeSeconds}
            onUpdateSettings={newSettings => setSettings(s => ({ ...s, ...newSettings }))}
            onExportSave={() => {
              return localStorage.getItem(SAVE_KEY) || '';
            }}
            onImportSave={(imported) => {
              try {
                const parsed = JSON.parse(imported);
                if (parsed.resources) {
                  localStorage.setItem(SAVE_KEY, imported);
                  window.location.reload();
                  return true;
                }
                return false;
              } catch {
                return false;
              }
            }}
            onResetSave={handleHardReset}
            onManualSave={saveGame}
            onOpenSettingsModal={() => setIsSettingsOpen(true)}
          />
        )}
      </main>

      {/* Dedicated Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={newSettings => setSettings(s => ({ ...s, ...newSettings }))}
        onManualSave={saveGame}
        onExportSave={() => localStorage.getItem(SAVE_KEY) || ''}
        onImportSave={(imported) => {
          try {
            const parsed = JSON.parse(imported);
            if (parsed.resources) {
              localStorage.setItem(SAVE_KEY, imported);
              window.location.reload();
              return true;
            }
            return false;
          } catch {
            return false;
          }
        }}
        onResetRun={handleSoftResetRun}
        onHardReset={handleHardReset}
        lastSavedTimestamp={lastSavedTimestamp}
      />

      {/* Offline Progress Report Modal */}
      {offlineReport && (
        <OfflineModal
          report={offlineReport}
          scientificNotation={settings.scientificNotation}
          onClaim={() => {
            sound.playUpgrade();
            setResources(prev => ({
              ...prev,
              atp: prev.atp + offlineReport.atpEarned,
              vitality: prev.vitality + offlineReport.vitalityEarned,
              cureResearch: prev.cureResearch + offlineReport.cureEarned,
              totalLifetimeAtp: prev.totalLifetimeAtp + offlineReport.atpEarned,
              totalLifetimeVitality: prev.totalLifetimeVitality + offlineReport.vitalityEarned,
              totalLifetimeCure: prev.totalLifetimeCure + offlineReport.cureEarned
            }));
            setOfflineReport(null);
          }}
        />
      )}
    </div>
  );
}
