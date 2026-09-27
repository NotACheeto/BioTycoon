import React, { useState } from 'react';
import { GeneticPerk, Organelle, RebirthCycleRecord, UpgradeItem } from '../types/game';
import { formatNumber, formatTime } from '../utils/formatters';
import { 
  checkRebirthConditions, 
  calculateClaimableDnaCodons, 
  calculateClaimableTelomerase,
  calculateRebirthMultiplier,
  getStartingOrganelleCounts
} from '../utils/gameMath';
import { DnaCanvas } from './DnaCanvas';
import { sound } from '../services/sound';
import confetti from 'canvas-confetti';
import { 
  Dna, 
  Sparkles, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle, 
  CheckCircle2,
  XCircle,
  Zap, 
  Crown,
  History,
  TrendingUp,
  Layers,
  ArrowRight,
  ShieldCheck,
  Package
} from 'lucide-react';

interface RebirthViewProps {
  currentRunAtp: number;
  lifetimeAtp: number;
  lifetimeVitality: number;
  dnaCodons: number;
  telomerase: number;
  mitoticRebirths: number;
  ascensions: number;
  organelles: Organelle[];
  upgrades?: UpgradeItem[];
  geneticPerks: GeneticPerk[];
  rebirthHistory: RebirthCycleRecord[];
  scientificNotation: boolean;
  onMitoticRebirth: (claimableCodons: number) => void;
  onAscensionRebirth: (claimableTelomerase: number) => void;
  onBuyGeneticPerk: (perkId: string) => void;
}

export const RebirthView: React.FC<RebirthViewProps> = ({
  currentRunAtp,
  lifetimeAtp,
  lifetimeVitality,
  dnaCodons,
  telomerase,
  mitoticRebirths,
  ascensions,
  organelles,
  upgrades,
  geneticPerks,
  rebirthHistory,
  scientificNotation,
  onMitoticRebirth,
  onAscensionRebirth,
  onBuyGeneticPerk
}) => {
  const [showMitosisConfirm, setShowMitosisConfirm] = useState(false);
  const [showAscendConfirm, setShowAscendConfirm] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<string>('ALL');

  const conditions = checkRebirthConditions(currentRunAtp, organelles);
  const claimableCodons = calculateClaimableDnaCodons(currentRunAtp, organelles, upgrades);
  const claimableTelomerase = calculateClaimableTelomerase(lifetimeVitality);
  const currentMultiplier = calculateRebirthMultiplier(mitoticRebirths);
  const nextMultiplier = calculateRebirthMultiplier(mitoticRebirths + 1);
  const startingCounts = getStartingOrganelleCounts(geneticPerks);

  const telomerasePerkActive = geneticPerks.find(p => p.id === 'perk_telomerase_activation')?.purchased;

  const handleMitosisClick = () => {
    if (!conditions.canRebirth || claimableCodons <= 0) return;
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
    sound.playPrestige();
    onMitoticRebirth(claimableCodons);
    setShowMitosisConfirm(false);
  };

  const handleAscensionClick = () => {
    if (claimableTelomerase <= 0) return;
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    });
    sound.playPrestige();
    onAscensionRebirth(claimableTelomerase);
    setShowAscendConfirm(false);
  };

  const branches = [
    { id: 'ALL', label: 'All Mutations' },
    { id: 'ADVANTAGES', label: 'Starting Advantages' },
    { id: 'ACCELERATION', label: 'Cell Generation' },
    { id: 'EPIGENETICS', label: 'Epigenetics' },
    { id: 'STEM_PATHS', label: 'Stem Paths' },
    { id: 'ASCENSION', label: 'Superhuman (Tier II)' }
  ];

  const filteredPerks = geneticPerks.filter(p => {
    if (selectedBranch === 'ALL') return true;
    return p.branch === selectedBranch;
  });

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-base sm:text-lg font-pixel text-purple-400">
            Cellular Rebirth &amp; Genetic Prestige
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Reset cell cytoplasm to trigger an evolutionary leap, earning permanent generation multipliers and new starting advantages.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono-nums text-slate-300">
            Rebirth Cycles: <span className="text-purple-400 font-bold">{mitoticRebirths}</span>
          </div>
          <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono-nums text-slate-300">
            Compounding Boost: <span className="text-emerald-400 font-bold">+{((currentMultiplier - 1) * 100).toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Main Rebirth Engine: Conditions Checklist + DNA Helix + Action Portal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Rebirth Conditions & Readiness Matrix (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h2 className="text-sm font-pixel text-slate-200">Rebirth Readiness Matrix</h2>
              <span className={`text-[10px] font-pixel px-2 py-0.5 rounded border ${
                conditions.canRebirth 
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 animate-pulse'
                  : 'bg-slate-950 text-slate-500 border-slate-800'
              }`}>
                {conditions.canRebirth ? 'READY FOR REBIRTH' : 'CRITERIA PENDING'}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              To trigger a Cellular Rebirth, your biome must achieve either cellular energy saturation or foundational organelle synthesis:
            </p>

            {/* Condition 1: ATP Threshold */}
            <div className={`p-3 rounded-lg border mb-3 transition-colors ${
              conditions.hasEnoughAtp 
                ? 'bg-purple-950/30 border-purple-500/40' 
                : 'bg-slate-950/60 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  {conditions.hasEnoughAtp ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-500" />
                  )}
                  <span>1. Energy Saturation Threshold</span>
                </span>
                <span className="text-[11px] font-mono-nums text-purple-300">
                  {formatNumber(currentRunAtp, scientificNotation)} / 250K ATP
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                <div 
                  className="bg-purple-500 h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.floor((currentRunAtp / conditions.minAtpThreshold) * 100))}%` }}
                />
              </div>
            </div>

            {/* Condition 2: Foundational Basic Cell Organelles */}
            <div className={`p-3 rounded-lg border mb-4 transition-colors ${
              conditions.hasRequiredOrganelles 
                ? 'bg-cyan-950/30 border-cyan-500/40' 
                : 'bg-slate-950/60 border-slate-800'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                  {conditions.hasRequiredOrganelles ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-500" />
                  )}
                  <span>2. Synthesize Basic Organelles</span>
                </span>
                <span className="text-[11px] font-mono-nums text-cyan-300">
                  {conditions.unlockedOrganelleCount}/4 Synthesized
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[11px] font-pixel">
                {[
                  { id: 'ribosome', name: 'Ribosomes' },
                  { id: 'mitochondria', name: 'Mitochondria' },
                  { id: 'endoplasmic_reticulum', name: 'Endoplasmic' },
                  { id: 'golgi_apparatus', name: 'Golgi' },
                ].map(item => {
                  const organelleData = organelles.find(o => o.id === item.id);
                  const isSynthesized = organelleData && organelleData.count > 0;
                  return (
                    <div 
                      key={item.id}
                      className={`p-1.5 rounded flex items-center justify-between border ${
                        isSynthesized 
                          ? 'bg-slate-900 text-cyan-300 border-cyan-500/30' 
                          : 'bg-slate-950 text-slate-600 border-slate-800'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span>{isSynthesized ? '✓' : '—'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Rebirth Multiplier Forecast */}
          <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-xs font-mono-nums space-y-1.5">
            <div className="flex justify-between text-slate-400">
              <span>Current Rebirth Multiplier:</span>
              <span className="text-slate-200 font-bold">{currentMultiplier.toFixed(2)}x (+{((currentMultiplier - 1) * 100).toFixed(0)}%)</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Next Rebirth Multiplier:</span>
              <span className="text-emerald-400 font-bold">{nextMultiplier.toFixed(2)}x (+{((nextMultiplier - 1) * 100).toFixed(0)}%)</span>
            </div>
            <div className="flex justify-between text-slate-400 text-[11px] pt-1 border-t border-slate-800">
              <span>Compounding Rate:</span>
              <span className="text-purple-300">+25% Compounding per cycle</span>
            </div>
          </div>
        </div>

        {/* Center: DNA Canvas Visualizer (3 cols) */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center bg-slate-900/80 border border-slate-800 rounded-lg p-4">
          <DnaCanvas rebirthCount={mitoticRebirths} />
          <div className="mt-3 text-center space-y-1">
            <span className="text-xs font-pixel text-slate-300">Genetic Heritage</span>
            <p className="text-[11px] text-slate-400 max-w-xs">
              Each mitotic rebirth strengthens cellular memory, accelerating all future lifespans.
            </p>
          </div>
        </div>

        {/* Right: Rebirth Action Portal (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/80 border border-purple-500/30 rounded-lg p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-950 border border-purple-500/40 rounded text-purple-400">
                  <Dna className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-pixel text-purple-200 uppercase">Prestige Harvest</h3>
                  <span className="text-[10px] text-slate-400 font-mono-nums">Cycle #{mitoticRebirths + 1}</span>
                </div>
              </div>
              <span className="text-xs font-pixel text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded border border-purple-500/30">
                +{claimableCodons} Codons
              </span>
            </div>

            {/* Starting Advantages Preview */}
            <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 space-y-2">
              <span className="text-xs font-pixel text-cyan-300 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" />
                <span>Next Cycle Starter Kit</span>
              </span>
              <div className="text-[11px] text-slate-300 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Starting Ribosomes:</span>
                  <span className="text-cyan-300 font-bold">+{startingCounts['ribosome'] || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Starting Mitochondria:</span>
                  <span className="text-cyan-300 font-bold">+{startingCounts['mitochondria'] || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Starting Reticulum:</span>
                  <span className="text-cyan-300 font-bold">+{startingCounts['endoplasmic_reticulum'] || 0}</span>
                </div>
              </div>
            </div>

            {/* Reset vs Preserved Summary */}
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-400">
                <span className="text-rose-400">● Resets:</span> Current ATP, Organelles, Base Organ Levels
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <span className="text-emerald-400">● Retains:</span> DNA Codons, Genetic Perks, Hospital Progress, Lore, Trophy cabinet
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            {showMitosisConfirm ? (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-pixel">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Execute Cellular Rebirth?</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleMitosisClick}
                    className="flex-1 py-2 text-xs font-pixel bg-purple-600 hover:bg-purple-500 text-white rounded cursor-pointer transition-colors shadow-sm"
                  >
                    Confirm &amp; Evolve
                  </button>
                  <button
                    onClick={() => setShowMitosisConfirm(false)}
                    className="px-3 py-2 text-xs font-pixel bg-slate-800 hover:bg-slate-700 text-slate-300 rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                disabled={!conditions.canRebirth}
                onClick={() => setShowMitosisConfirm(true)}
                className={`w-full py-3 px-4 text-xs font-pixel rounded flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  conditions.canRebirth
                    ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg animate-pulse'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>
                  {conditions.canRebirth 
                    ? `Trigger Cellular Rebirth (+${claimableCodons} Codons)` 
                    : 'Rebirth Criteria Incomplete'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Genetic Mutation Mastery Tree */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-pixel text-purple-300">Genetic Mutation Mastery Tree</h2>
            <p className="text-xs text-slate-400">
              Permanent genomic modifications bought with DNA Codons. These persist across all rebirth cycles.
            </p>
          </div>
          <div className="text-xs font-pixel text-purple-300 bg-purple-950/80 px-3 py-1.5 rounded border border-purple-500/40">
            Available: {dnaCodons} DNA Codons
          </div>
        </div>

        {/* Branch Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {branches.map(b => (
            <button
              key={b.id}
              onClick={() => setSelectedBranch(b.id)}
              className={`px-3 py-1.5 text-xs font-pixel rounded transition-colors cursor-pointer whitespace-nowrap ${
                selectedBranch === b.id
                  ? 'bg-purple-500/30 text-purple-200 border border-purple-500/50 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 bg-slate-950/60 border border-slate-800'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPerks.map(perk => {
            const isAscension = perk.tier === 2;
            const currencyAmount = isAscension ? telomerase : dnaCodons;
            const canAfford = !perk.purchased && currencyAmount >= perk.costCodons;

            return (
              <div
                key={perk.id}
                className={`p-4 rounded-lg border flex flex-col justify-between transition-all ${
                  perk.purchased
                    ? isAscension
                      ? 'bg-amber-950/30 border-amber-500/50 text-slate-200'
                      : 'bg-purple-950/30 border-purple-500/50 text-slate-200'
                    : canAfford
                    ? isAscension
                      ? 'bg-slate-950 border-amber-500/30 hover:border-amber-400/80'
                      : 'bg-slate-950 border-purple-500/30 hover:border-purple-400/80'
                    : 'bg-slate-950/40 border-slate-800 opacity-60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-slate-100">{perk.name}</span>
                    <span className={`text-[10px] font-pixel px-2 py-0.5 rounded border shrink-0 ${
                      isAscension 
                        ? 'text-amber-400 bg-amber-950/60 border-amber-500/30' 
                        : 'text-purple-300 bg-purple-950/60 border-purple-500/30'
                    }`}>
                      {perk.multiplierText}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                    {perk.description}
                  </p>
                </div>

                {perk.purchased ? (
                  <div className={`py-2 text-xs font-pixel flex items-center justify-center gap-1.5 rounded border ${
                    isAscension 
                      ? 'text-amber-300 bg-amber-950/40 border-amber-500/30' 
                      : 'text-emerald-400 bg-emerald-950/30 border-emerald-500/20'
                  }`}>
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{isAscension ? 'Bionic Augmented' : 'Gene Active'}</span>
                  </div>
                ) : (
                  <button
                    disabled={!canAfford}
                    onClick={() => {
                      sound.playUpgrade();
                      onBuyGeneticPerk(perk.id);
                    }}
                    className={`w-full py-2 px-3 text-xs font-pixel rounded flex items-center justify-between transition-colors cursor-pointer ${
                      canAfford
                        ? isAscension
                          ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-sm'
                          : 'bg-purple-600 hover:bg-purple-500 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>{isAscension ? 'Implant' : 'Inscribe'}</span>
                    <span className="font-mono-nums">
                      {perk.costCodons} {isAscension ? 'Elixir' : 'Codons'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Evolution Lineage Chronicle (Rebirth History) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
          <History className="w-4 h-4 text-purple-400" />
          <h2 className="text-sm font-pixel text-slate-200">Evolution Lineage Chronicle</h2>
        </div>

        {rebirthHistory.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 font-pixel">
            No rebirths registered yet. Complete your first Cellular Rebirth to begin the lineage chronicle!
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {rebirthHistory.map((rec) => (
              <div 
                key={rec.cycleNumber}
                className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono-nums"
              >
                <div className="flex items-center gap-3">
                  <span className="font-pixel text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                    Cycle #{rec.cycleNumber}
                  </span>
                  <span className="font-semibold text-slate-200 font-body">
                    {rec.milestoneTitle}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-slate-400 text-[11px]">
                  <span>Duration: <strong className="text-slate-300">{formatTime(rec.durationSeconds)}</strong></span>
                  <span>Peak ATP: <strong className="text-cyan-300">{formatNumber(rec.peakAtp, scientificNotation)}</strong></span>
                  <span>Yield: <strong className="text-purple-300">+{rec.codonsEarned} Codons</strong></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tier 2: Transcendent Metamorphosis Portal */}
      <div className="bg-slate-900/80 border border-amber-500/30 rounded-lg p-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-pixel text-amber-300">Transcendent Metamorphosis (Tier II)</h2>
              <p className="text-xs text-slate-400">
                Ascend beyond mortal biology to achieve cybernetic superhuman immortality.
              </p>
            </div>
          </div>
          <span className="text-xs font-pixel text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded border border-amber-500/20">
            Ascensions: {ascensions} · Available: {telomerase} Elixir
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-950/80 p-4 rounded-lg border border-slate-800">
          <div className="space-y-1 text-xs font-mono-nums">
            <div className="text-slate-400">
              Lifetime Vitality: <strong className="text-slate-200">{formatNumber(lifetimeVitality, scientificNotation)}</strong>
            </div>
            <div className="text-slate-400">
              Claimable Telomerase: <strong className="text-amber-300 font-bold">+{claimableTelomerase} Elixir</strong>
            </div>
          </div>

          {showAscendConfirm ? (
            <div className="flex gap-2">
              <button
                onClick={handleAscensionClick}
                className="px-4 py-2 text-xs font-pixel bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded cursor-pointer transition-colors shadow-sm"
              >
                Confirm Ascension
              </button>
              <button
                onClick={() => setShowAscendConfirm(false)}
                className="px-3 py-2 text-xs font-pixel bg-slate-800 hover:bg-slate-700 text-slate-300 rounded cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              disabled={!telomerasePerkActive || claimableTelomerase <= 0}
              onClick={() => setShowAscendConfirm(true)}
              className={`px-5 py-2.5 text-xs font-pixel rounded transition-colors cursor-pointer ${
                telomerasePerkActive && claimableTelomerase > 0
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4 inline mr-1.5" />
              <span>
                {telomerasePerkActive 
                  ? claimableTelomerase > 0 
                    ? `Transcend Body (+${claimableTelomerase} Telomerase)` 
                    : 'Requires 100M Lifetime Vitality'
                  : 'Unlock via Telomerase Gene Perk'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
