import React from 'react';
import { ResourceState } from '../types/game';
import { formatNumber } from '../utils/formatters';
import { Zap, Heart, FlaskConical, Dna, Sparkles, Lock, Flame } from 'lucide-react';

interface ResourceBarProps {
  resources: ResourceState;
  atpPerSec: number;
  vitalityPerSec: number;
  curePerSec: number;
  scientificNotation: boolean;
  unlockedSystems?: {
    organs: boolean;
    hospital: boolean;
    rebirth: boolean;
  };
  adrenalineActive?: boolean;
  breakthroughStacks?: number;
}

export const ResourceBar: React.FC<ResourceBarProps> = ({
  resources,
  atpPerSec,
  vitalityPerSec,
  curePerSec,
  scientificNotation,
  unlockedSystems = { organs: true, hospital: true, rebirth: true },
  adrenalineActive = false,
  breakthroughStacks = 0
}) => {
  return (
    <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-2">
      {/* Active Cross-Feature Synergy Banners */}
      {(adrenalineActive || breakthroughStacks > 0) && (
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 mb-2">
          {adrenalineActive && (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-950/80 border border-amber-500/50 rounded-full text-amber-300 text-[10px] font-pixel animate-pulse shadow-sm">
              <Flame className="w-3 h-3 text-amber-400" />
              <span>⚡ ADRENALINE RUSH ACTIVE (+50% Organ Vitality, +25% Diagnostic Speed)</span>
            </div>
          )}
          {breakthroughStacks > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-950/80 border border-emerald-500/50 rounded-full text-emerald-300 text-[10px] font-pixel shadow-sm">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>CLINICAL BREAKTHROUGH x{breakthroughStacks} (+{breakthroughStacks * 10}% ATP &amp; Vitality)</span>
            </div>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
        {/* ATP (Always available) */}
        <div className="flex items-center gap-2.5 p-2 bg-slate-950/60 border border-slate-800 rounded">
          <div className="p-1.5 bg-cyan-950/80 border border-cyan-500/40 rounded text-cyan-400 shrink-0">
            <Zap className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-pixel tracking-wider text-cyan-400/90 truncate">
              ATP Energy
            </div>
            <div className="text-sm sm:text-base font-bold font-mono-nums text-slate-100 truncate">
              {formatNumber(resources.atp, scientificNotation)}
            </div>
            <div className="text-[10px] font-mono-nums text-cyan-300/70">
              +{formatNumber(atpPerSec, scientificNotation)}/s
            </div>
          </div>
        </div>

        {/* Vitality (Locked until Organs) */}
        <div className={`flex items-center gap-2.5 p-2 bg-slate-950/60 border rounded transition-opacity ${
          unlockedSystems.organs ? 'border-slate-800' : 'border-slate-900 opacity-50'
        }`}>
          <div className={`p-1.5 rounded shrink-0 ${
            unlockedSystems.organs 
              ? 'bg-rose-950/80 border border-rose-500/40 text-rose-400' 
              : 'bg-slate-900 border border-slate-800 text-slate-600'
          }`}>
            <Heart className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-pixel tracking-wider text-rose-400/90 truncate">
              Organ Vitality
            </div>
            {unlockedSystems.organs ? (
              <>
                <div className="text-sm sm:text-base font-bold font-mono-nums text-slate-100 truncate">
                  {formatNumber(resources.vitality, scientificNotation)}
                </div>
                <div className="text-[10px] font-mono-nums text-rose-300/70">
                  +{formatNumber(vitalityPerSec, scientificNotation)}/s
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-pixel text-slate-500 mt-1">
                <Lock className="w-2.5 h-2.5" />
                <span>Req: 400 ATP</span>
              </div>
            )}
          </div>
        </div>

        {/* Cure Points (Locked until Hospital) */}
        <div className={`flex items-center gap-2.5 p-2 bg-slate-950/60 border rounded transition-opacity ${
          unlockedSystems.hospital ? 'border-slate-800' : 'border-slate-900 opacity-50'
        }`}>
          <div className={`p-1.5 rounded shrink-0 ${
            unlockedSystems.hospital 
              ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-400' 
              : 'bg-slate-900 border border-slate-800 text-slate-600'
          }`}>
            <FlaskConical className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-pixel tracking-wider text-emerald-400/90 truncate">
              Cure Research
            </div>
            {unlockedSystems.hospital ? (
              <>
                <div className="text-sm sm:text-base font-bold font-mono-nums text-slate-100 truncate">
                  {formatNumber(resources.cureResearch, scientificNotation)}
                </div>
                <div className="text-[10px] font-mono-nums text-emerald-300/70">
                  +{formatNumber(curePerSec, scientificNotation)}/s
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-pixel text-slate-500 mt-1">
                <Lock className="w-2.5 h-2.5" />
                <span>Req: 1 Organ</span>
              </div>
            )}
          </div>
        </div>

        {/* DNA Codons (Prestige Tier 1 - Locked until Rebirth) */}
        <div className={`flex items-center gap-2.5 p-2 bg-slate-950/60 border rounded transition-opacity ${
          unlockedSystems.rebirth ? 'border-slate-800' : 'border-slate-900 opacity-50'
        }`}>
          <div className={`p-1.5 rounded shrink-0 ${
            unlockedSystems.rebirth 
              ? 'bg-purple-950/80 border border-purple-500/40 text-purple-400' 
              : 'bg-slate-900 border border-slate-800 text-slate-600'
          }`}>
            <Dna className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-pixel tracking-wider text-purple-400/90 truncate">
              DNA Codons
            </div>
            {unlockedSystems.rebirth ? (
              <>
                <div className="text-sm sm:text-base font-bold font-mono-nums text-purple-200 truncate">
                  {formatNumber(resources.dnaCodons, scientificNotation)}
                </div>
                <div className="text-[10px] font-pixel text-purple-400/70">
                  Rebirths: {resources.mitoticRebirths}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-pixel text-slate-500 mt-1">
                <Lock className="w-2.5 h-2.5" />
                <span>Req: 10k ATP</span>
              </div>
            )}
          </div>
        </div>

        {/* Telomerase (Prestige Tier 2) */}
        <div className={`flex items-center gap-2.5 p-2 bg-slate-950/60 border rounded col-span-2 sm:col-span-1 transition-opacity ${
          resources.mitoticRebirths > 0 ? 'border-slate-800' : 'border-slate-900 opacity-40'
        }`}>
          <div className={`p-1.5 rounded shrink-0 ${
            resources.mitoticRebirths > 0
              ? 'bg-amber-950/80 border border-amber-500/40 text-amber-400'
              : 'bg-slate-900 border border-slate-800 text-slate-600'
          }`}>
            <Sparkles className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase font-pixel tracking-wider text-amber-400/90 truncate">
              Telomerase Elixir
            </div>
            {resources.mitoticRebirths > 0 ? (
              <>
                <div className="text-sm sm:text-base font-bold font-mono-nums text-amber-200 truncate">
                  {formatNumber(resources.telomerase, scientificNotation)}
                </div>
                <div className="text-[10px] font-pixel text-amber-400/70">
                  Ascended: {resources.ascensions}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-pixel text-slate-500 mt-1">
                <Lock className="w-2.5 h-2.5" />
                <span>Post-Rebirth</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
