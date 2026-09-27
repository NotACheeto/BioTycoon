import React, { useState } from 'react';
import { OrganSystem, UpgradeItem } from '../types/game';
import { AnatomyCanvas } from './AnatomyCanvas';
import { formatNumber } from '../utils/formatters';
import { calculateOrganUpgradeCost } from '../utils/gameMath';
import { sound } from '../services/sound';
import { 
  Heart, 
  Wind, 
  Brain, 
  Activity, 
  Droplets, 
  ShieldCheck, 
  Shield, 
  Bone, 
  Lock, 
  ArrowUpCircle,
  BookOpen,
  Zap
} from 'lucide-react';

interface OrgansViewProps {
  atp: number;
  vitality: number;
  vitalityPerSec: number;
  organs: OrganSystem[];
  upgrades: UpgradeItem[];
  costDiscount: number;
  effectiveOrganMultiplier?: number;
  scientificNotation: boolean;
  onUnlockOrgan: (organId: string) => void;
  onUpgradeOrgan: (organId: string) => void;
  onBuyUpgrade: (upgradeId: string) => void;
}

export const OrgansView: React.FC<OrgansViewProps> = ({
  atp,
  vitality,
  vitalityPerSec,
  organs,
  upgrades,
  costDiscount,
  effectiveOrganMultiplier = 1,
  scientificNotation,
  onUnlockOrgan,
  onUpgradeOrgan,
  onBuyUpgrade
}) => {
  const [selectedOrganId, setSelectedOrganId] = useState<string>('heart');
  const [expandedFactId, setExpandedFactId] = useState<string | null>('heart');

  const getOrganIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-5 h-5" style={{ color }} />;
      case 'Wind': return <Wind className="w-5 h-5" style={{ color }} />;
      case 'Brain': return <Brain className="w-5 h-5" style={{ color }} />;
      case 'Activity': return <Activity className="w-5 h-5" style={{ color }} />;
      case 'Droplets': return <Droplets className="w-5 h-5" style={{ color }} />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" style={{ color }} />;
      case 'Shield': return <Shield className="w-5 h-5" style={{ color }} />;
      case 'Bone': return <Bone className="w-5 h-5" style={{ color }} />;
      default: return <Activity className="w-5 h-5 text-slate-400" />;
    }
  };

  const organUpgrades = upgrades.filter(u => u.category === 'ORGAN');
  const availableOrganUpgrades = organUpgrades.filter(u => !u.purchased);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Header / Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-base sm:text-lg font-pixel text-rose-400">
            Anatomical Organ Synthesizers
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Construct specialized organ systems to generate systemic Vitality and biological synergies.
          </p>
        </div>
        <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono-nums text-slate-300">
          Total Vitality Rate: <span className="text-rose-400 font-bold">+{formatNumber(vitalityPerSec, scientificNotation)}/s</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Interactive Retro Anatomy Silhouette */}
        <div className="lg:col-span-4 space-y-4">
          <AnatomyCanvas
            organs={organs}
            selectedOrganId={selectedOrganId}
            onSelectOrgan={setSelectedOrganId}
          />

          {/* Physiological Upgrades Panel */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-4">
            <h3 className="text-xs font-pixel text-slate-300 mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-rose-400" />
              <span>Physiological Enhancements</span>
            </h3>

            {availableOrganUpgrades.length === 0 ? (
              <p className="text-xs text-slate-500 font-pixel py-3 text-center">
                All discovered organ upgrades active!
              </p>
            ) : (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {availableOrganUpgrades.map(u => {
                  const canAfford = vitality >= u.costAmount;
                  return (
                    <div
                      key={u.id}
                      className="p-2.5 bg-slate-950/80 border border-slate-800 rounded text-xs space-y-1.5"
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-semibold text-slate-200">{u.name}</span>
                        <span className="text-[10px] text-rose-400 font-mono-nums">
                          {formatNumber(u.costAmount, scientificNotation)} VITA
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight">
                        {u.description}
                      </p>
                      <button
                        disabled={!canAfford}
                        onClick={() => {
                          sound.playUpgrade();
                          onBuyUpgrade(u.id);
                        }}
                        className={`w-full py-1 text-[11px] font-pixel rounded transition-colors cursor-pointer ${
                          canAfford
                            ? 'bg-rose-600 hover:bg-rose-500 text-white'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        Synthesize Upgrade
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Organ Systems Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {organs.map(organ => {
              const isUnlocked = organ.unlocked || organ.level > 0;
              const canUnlock = !isUnlocked && atp >= organ.unlockRequirementAtp;
              const upgradeCost = calculateOrganUpgradeCost(organ, costDiscount);
              const canUpgrade = isUnlocked && vitality >= upgradeCost;
              const isFactOpen = expandedFactId === organ.id;

              return (
                <div
                  key={organ.id}
                  onClick={() => setSelectedOrganId(organ.id)}
                  className={`bg-slate-900/80 border rounded-lg p-4 flex flex-col justify-between transition-all cursor-pointer ${
                    selectedOrganId === organ.id
                      ? 'border-rose-500/80 shadow-md ring-1 ring-rose-500/30'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-950 border border-slate-800 rounded">
                          {getOrganIcon(organ.icon, organ.color)}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-100">
                            {organ.name}
                          </div>
                          <div className="text-[10px] text-slate-400 font-pixel">
                            {organ.category}
                          </div>
                        </div>
                      </div>

                      {isUnlocked ? (
                        <span className="text-xs font-pixel text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-500/20">
                          lvl {organ.level}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] font-pixel text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">
                          <Lock className="w-3 h-3" /> Locked
                        </span>
                      )}
                    </div>

                    {/* Synergy Description */}
                    <p className="text-xs text-rose-300/90 mb-3 bg-rose-950/20 p-2 rounded border border-rose-950/50">
                      <strong>Synergy:</strong> {organ.synergyBonusDesc}
                    </p>

                    {/* Stats */}
                    {isUnlocked ? (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800 space-y-1 text-xs font-mono-nums mb-3">
                        <div className="flex justify-between text-slate-400">
                          <span>Base Vitality:</span>
                          <span className="text-rose-300">+{formatNumber(organ.baseVitalityPerSec * effectiveOrganMultiplier, scientificNotation)}/s</span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Current Output:</span>
                          <span className="text-slate-100 font-semibold">
                            +{formatNumber(organ.level * organ.baseVitalityPerSec * effectiveOrganMultiplier, scientificNotation)}/s
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-slate-950/60 p-2 rounded border border-slate-800 mb-3 text-xs">
                        <span className="text-slate-400">Synthesis Requirement:</span>
                        <div className="text-cyan-400 font-mono-nums font-semibold mt-0.5">
                          {formatNumber(organ.unlockRequirementAtp, scientificNotation)} ATP
                        </div>
                      </div>
                    )}

                    {/* Cross-System Synergy Badge */}
                    <div className="mb-2.5 p-2 bg-slate-950/80 rounded border border-cyan-500/30 text-[11px]">
                      <span className="text-cyan-400 font-pixel font-bold block mb-0.5">⚡ Cross-System Synergy:</span>
                      <span className="text-slate-300 leading-tight">{organ.synergyBonusDesc}</span>
                    </div>

                    {/* Educational Biological Fact Accordion */}
                    <div className="mb-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedFactId(isFactOpen ? null : organ.id);
                        }}
                        className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{isFactOpen ? 'Hide Anatomy Fact' : 'View Anatomy Fact'}</span>
                      </button>
                      {isFactOpen && (
                        <div className="mt-1.5 p-2 bg-slate-950/80 rounded border border-slate-800 text-[11px] text-slate-300 leading-relaxed italic">
                          "{organ.educationalFact}"
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {isUnlocked ? (
                    <button
                      disabled={!canUpgrade}
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playUpgrade();
                        onUpgradeOrgan(organ.id);
                      }}
                      className={`w-full py-2 px-3 text-xs font-pixel rounded flex items-center justify-between transition-colors cursor-pointer ${
                        canUpgrade
                          ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      <span className="flex items-center gap-1">
                        <ArrowUpCircle className="w-3.5 h-3.5" /> Upgrade
                      </span>
                      <span className="font-mono-nums">{formatNumber(upgradeCost, scientificNotation)} VITA</span>
                    </button>
                  ) : (
                    <button
                      disabled={!canUnlock}
                      onClick={(e) => {
                        e.stopPropagation();
                        sound.playUpgrade();
                        onUnlockOrgan(organ.id);
                      }}
                      className={`w-full py-2 px-3 text-xs font-pixel rounded transition-colors cursor-pointer ${
                        canUnlock
                          ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Construct Organ ({formatNumber(organ.unlockRequirementAtp, scientificNotation)} ATP)
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
