import React, { useState, useEffect } from 'react';
import { Organelle, UpgradeItem } from '../types/game';
import { CellCanvas } from './CellCanvas';
import { formatNumber } from '../utils/formatters';
import { 
  calculateOrganelleCost, 
  calculateMultiOrganelleCost, 
  calculateMaxAffordableOrganelles 
} from '../utils/gameMath';
import { sound } from '../services/sound';
import { 
  Zap, 
  Dna, 
  Layers, 
  Package, 
  Trash2, 
  ShieldAlert, 
  Sparkles, 
  HeartPulse, 
  CheckCircle,
  Flame
} from 'lucide-react';

interface CellularViewProps {
  atp: number;
  atpPerSec: number;
  clickPower: number;
  organelles: Organelle[];
  upgrades: UpgradeItem[];
  costDiscount: number;
  effectiveOrganelleMultiplier?: number;
  heartLevel?: number;
  brainLevel?: number;
  kidneyLevel?: number;
  crisisActive?: boolean;
  onDamageCrisis?: (damage: number) => void;
  scientificNotation: boolean;
  onManualPulse: (x: number, y: number, amount: number, isCrit: boolean, comboCount?: number) => void;
  onBuyOrganelle: (organelleId: string, amount: number) => void;
  onBuyUpgrade: (upgradeId: string) => void;
}

export const CellularView: React.FC<CellularViewProps> = ({
  atp,
  atpPerSec,
  clickPower,
  organelles,
  upgrades,
  costDiscount,
  effectiveOrganelleMultiplier = 1,
  heartLevel = 0,
  brainLevel = 0,
  kidneyLevel = 0,
  crisisActive = false,
  onDamageCrisis,
  scientificNotation,
  onManualPulse,
  onBuyOrganelle,
  onBuyUpgrade
}) => {
  const [buyMultiplier, setBuyMultiplier] = useState<'1' | '10' | '25' | 'MAX'>('1');
  const [pulseCount, setPulseCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [floatingTexts, setFloatingTexts] = useState<{ id: number; text: string; x: number; y: number; isCrit: boolean }[]>([]);

  // Combo decay timer (Kidneys extend combo window)
  useEffect(() => {
    if (combo <= 0) return;
    const decayDelay = 1800 + (kidneyLevel * 100);
    const timer = setTimeout(() => {
      setCombo(prev => Math.max(0, prev - 1));
    }, decayDelay);
    return () => clearTimeout(timer);
  }, [combo, kidneyLevel]);

  const handleCellClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPulseCount(p => p + 1);
    const nextCombo = Math.min(25, combo + 1);
    setCombo(nextCombo);

    const isCrit = Math.random() < 0.18;
    const comboMult = 1 + (nextCombo * 0.05); // e.g. +5% per combo point
    const amount = Math.max(1, Math.floor(clickPower * comboMult * (isCrit ? 2.5 : 1)));

    sound.playHeartbeat(isCrit ? 1.4 : 1.0);
    onManualPulse(x, y, amount, isCrit, nextCombo);

    // Crisis defense: cell clicks damage the active pathogen!
    if (crisisActive && onDamageCrisis) {
      onDamageCrisis(Math.max(1, Math.floor(amount / 2)));
    }

    const newId = Date.now() + Math.random();
    setFloatingTexts(prev => [
      ...prev.slice(-6),
      {
        id: newId,
        text: isCrit ? `CRIT! +${formatNumber(amount, scientificNotation)}` : `+${formatNumber(amount, scientificNotation)}`,
        x,
        y,
        isCrit
      }
    ]);

    setTimeout(() => {
      setFloatingTexts(prev => prev.filter(f => f.id !== newId));
    }, 900);
  };

  const getOrganelleIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dna': return <Dna className="w-5 h-5 text-cyan-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-400" />;
      case 'Package': return <Package className="w-5 h-5 text-pink-400" />;
      case 'Trash2': return <Trash2 className="w-5 h-5 text-emerald-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-yellow-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-blue-400" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 text-rose-400" />;
      default: return <Zap className="w-5 h-5 text-slate-400" />;
    }
  };

  // Filter upgrades for Cell
  const cellUpgrades = upgrades.filter(u => u.category === 'CELL');
  const availableUpgrades = cellUpgrades.filter(u => !u.purchased);
  const purchasedUpgrades = cellUpgrades.filter(u => u.purchased);

  const mitochondria = organelles.find(o => o.id === 'mitochondria')?.count || 0;
  const ribosomes = organelles.find(o => o.id === 'ribosome')?.count || 0;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Banner / Cell Primary Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Interactive Mitosis Clicker */}
        <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col items-center justify-between relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="font-pixel text-cyan-400 uppercase tracking-wider">Cellular Mitosis</span>
            {combo > 1 && (
              <span className="flex items-center gap-1 font-pixel text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30 animate-pulse">
                <Flame className="w-3.5 h-3.5" />
                {combo}x Combo!
              </span>
            )}
          </div>

          {/* Clickable Area */}
          <div 
            onClick={handleCellClick}
            className="relative cursor-pointer group my-2"
          >
            <CellCanvas
              pulseTrigger={pulseCount}
              mitochondriaCount={mitochondria}
              ribosomeCount={ribosomes}
              comboCount={combo}
            />

            {/* Click Ripple Indicator */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 group-hover:border-cyan-500/60 transition-colors pointer-events-none" />

            {/* Floating click numbers */}
            {floatingTexts.map(f => (
              <div
                key={f.id}
                style={{ left: f.x, top: f.y }}
                className={`absolute pointer-events-none transform -translate-x-1/2 -translate-y-full font-pixel text-xs transition-all duration-700 ${
                  f.isCrit ? 'text-amber-300 font-bold scale-125' : 'text-cyan-300'
                } animate-bounce`}
              >
                {f.text}
              </div>
            ))}
          </div>

          <div className="w-full text-center space-y-1">
            <p className="text-xs text-slate-400">
              Tap or click to induce mitotic division &amp; harvest <span className="text-cyan-400 font-medium">ATP</span>.
            </p>
            <div className="text-xs font-mono-nums text-slate-300 bg-slate-950/80 py-1.5 px-3 rounded border border-slate-800">
              Click Yield: <span className="text-cyan-300 font-bold">+{formatNumber(Math.floor(clickPower * (1 + combo * 0.05)), scientificNotation)} ATP</span>
              {combo > 0 && <span className="text-amber-400 ml-1.5 font-bold">(+{(combo * 5)}% combo)</span>}
              <span className="text-slate-500 ml-1.5">· 18% Crit (2.5x)</span>
            </div>

            {combo >= 8 && (
              <div className="text-[11px] font-pixel text-amber-300 bg-amber-950/60 border border-amber-500/50 py-1 px-2 rounded animate-pulse">
                ⚡ Adrenaline Surge Active! (+50% Vitality &amp; +25% Hospital Diagnostics)
              </div>
            )}

            {(heartLevel > 0 || brainLevel > 0) && (
              <div className="text-[10px] font-mono-nums text-slate-400 flex flex-wrap justify-center gap-x-3 pt-0.5">
                {heartLevel > 0 && <span>🫀 Heart Perfusion: <span className="text-rose-400 font-bold">+{heartLevel * 6}% ATP/s</span></span>}
                {brainLevel > 0 && <span>🧠 Cortical Synapses: <span className="text-purple-400 font-bold">+{brainLevel * 8}% Clicks</span></span>}
              </div>
            )}

            {crisisActive && (
              <div className="text-[11px] font-pixel text-rose-400 bg-rose-950/60 border border-rose-500/50 py-1 px-2 rounded animate-pulse">
                ⚔️ Mitosis Defending! Each click strikes the invading pathogen!
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Cellular Upgrades Drawer & Bio Info */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div>
                <h2 className="text-sm sm:text-base font-pixel text-slate-200">Molecular Upgrades</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Optimize enzymes, transport pumps, and organelle morphology.
                </p>
              </div>
              <span className="text-xs font-pixel text-slate-500">
                {purchasedUpgrades.length}/{cellUpgrades.length} Complete
              </span>
            </div>

            {/* Available Upgrades */}
            {availableUpgrades.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 font-pixel">
                All currently discovered cellular upgrades synthesized!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                {availableUpgrades.map(upgrade => {
                  const canAfford = atp >= upgrade.costAmount;
                  return (
                    <div
                      key={upgrade.id}
                      className={`p-3 rounded border transition-all ${
                        canAfford
                          ? 'bg-slate-950/80 border-cyan-500/40 hover:border-cyan-400/80'
                          : 'bg-slate-950/40 border-slate-800 opacity-70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className="text-xs font-semibold text-slate-200 truncate">
                          {upgrade.name}
                        </span>
                        <span className="text-[10px] text-cyan-400 font-mono-nums shrink-0">
                          {upgrade.educationalTag}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-2 leading-tight">
                        {upgrade.description}
                      </p>
                      <button
                        disabled={!canAfford}
                        onClick={() => {
                          sound.playUpgrade();
                          onBuyUpgrade(upgrade.id);
                        }}
                        className={`w-full py-1.5 px-2 text-xs font-pixel rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                          canAfford
                            ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <Zap className="w-3 h-3" />
                        <span>Synthesize ({formatNumber(upgrade.costAmount, scientificNotation)} ATP)</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Stats Footnote */}
          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono-nums">
            <span>Passive Generation: <strong className="text-cyan-400">+{formatNumber(atpPerSec, scientificNotation)}/s</strong></span>
            <span>Cost Reduction: <strong className="text-purple-400">{(costDiscount * 100).toFixed(0)}%</strong></span>
          </div>
        </div>
      </div>

      {/* Organelle Synthesis Store */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
          <div>
            <h2 className="text-sm sm:text-base font-pixel text-slate-200">Organelle Synthesizer</h2>
            <p className="text-xs text-slate-400">
              Cultivate specialized organelles to scale automated ATP production.
            </p>
          </div>

          {/* Multiplier Selector */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded border border-slate-800 self-start sm:self-auto">
            <span className="text-[11px] font-pixel text-slate-400 px-2">Buy:</span>
            {(['1', '10', '25', 'MAX'] as const).map(mult => (
              <button
                key={mult}
                onClick={() => {
                  sound.playClick(600);
                  setBuyMultiplier(mult);
                }}
                className={`px-2.5 py-1 text-xs font-pixel rounded transition-colors cursor-pointer ${
                  buyMultiplier === mult
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {mult}
              </button>
            ))}
          </div>
        </div>

        {/* Organelle Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {organelles.map(organelle => {
            // Compute cost and amount according to buyMultiplier
            let buyCount = 1;
            let totalCost = 0;

            if (buyMultiplier === '1') {
              buyCount = 1;
              totalCost = calculateOrganelleCost(organelle, costDiscount);
            } else if (buyMultiplier === '10') {
              buyCount = 10;
              totalCost = calculateMultiOrganelleCost(organelle, 10, costDiscount);
            } else if (buyMultiplier === '25') {
              buyCount = 25;
              totalCost = calculateMultiOrganelleCost(organelle, 25, costDiscount);
            } else {
              const maxCalc = calculateMaxAffordableOrganelles(organelle, atp, costDiscount);
              buyCount = Math.max(1, maxCalc.count);
              totalCost = maxCalc.totalCost > 0 ? maxCalc.totalCost : calculateOrganelleCost(organelle, costDiscount);
            }

            const canAfford = atp >= totalCost;
            const rateEach = organelle.baseAtpPerSec * effectiveOrganelleMultiplier;
            const productionPerSec = organelle.count * rateEach;
            const percentOfTotal = atpPerSec > 0 ? ((productionPerSec / atpPerSec) * 100).toFixed(1) : '0';

            return (
              <div
                key={organelle.id}
                className="bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-lg p-4 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-slate-900 border border-slate-800 rounded">
                        {getOrganelleIcon(organelle.iconName)}
                      </div>
                      <span className="text-xs font-bold text-slate-200">
                        {organelle.name}
                      </span>
                    </div>
                    <span className="text-xs font-pixel text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                      lvl {organelle.count}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 mb-3 line-clamp-2 leading-relaxed">
                    {organelle.bioRole}
                  </p>

                  <div className="space-y-1 mb-4 text-[11px] font-mono-nums bg-slate-900/60 p-2 rounded border border-slate-800/80">
                    <div className="flex justify-between text-slate-400">
                      <span>Rate:</span>
                      <span className="text-cyan-300">+{formatNumber(rateEach, scientificNotation)}/s each</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Total Yield:</span>
                      <span className="text-slate-200 font-semibold">+{formatNumber(productionPerSec, scientificNotation)}/s ({percentOfTotal}%)</span>
                    </div>
                  </div>
                </div>

                <button
                  disabled={!canAfford}
                  onClick={() => {
                    sound.playUpgrade();
                    onBuyOrganelle(organelle.id, buyCount);
                  }}
                  className={`w-full py-2 px-3 text-xs font-pixel rounded flex items-center justify-between transition-colors cursor-pointer ${
                    canAfford
                      ? 'bg-slate-800 hover:bg-cyan-600 text-slate-100 hover:text-white border border-cyan-500/30 shadow-sm'
                      : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
                  }`}
                >
                  <span>+{buyCount}</span>
                  <span>{formatNumber(totalCost, scientificNotation)} ATP</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
