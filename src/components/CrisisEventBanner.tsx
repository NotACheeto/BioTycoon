import React from 'react';
import { ActiveCrisisEvent } from '../types/game';
import { formatNumber } from '../utils/formatters';
import { ShieldAlert, Crosshair, Zap, AlertTriangle } from 'lucide-react';
import { sound } from '../services/sound';

interface CrisisEventBannerProps {
  crisis: ActiveCrisisEvent | null;
  scientificNotation: boolean;
  onAttackCrisis: () => void;
}

export const CrisisEventBanner: React.FC<CrisisEventBannerProps> = ({
  crisis,
  scientificNotation,
  onAttackCrisis
}) => {
  if (!crisis || !crisis.active) return null;

  const healthPercent = Math.max(0, Math.min(100, Math.floor((crisis.health / crisis.maxHealth) * 100)));

  return (
    <div className="bg-red-950/90 border-b border-red-500/50 px-4 py-2.5 text-white animate-in slide-in-from-top-4 duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left: Crisis Info */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-900 border border-red-500 rounded text-red-200 animate-pulse">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-pixel text-red-300 uppercase tracking-wide">
                Pathogen Crisis: {crisis.name}
              </span>
              <span className="text-[10px] font-mono-nums text-red-400 bg-red-900/60 px-1.5 py-0.5 rounded border border-red-500/30">
                {crisis.timeLeft}s Remaining
              </span>
            </div>
            <p className="text-[11px] text-red-200/80 line-clamp-1 mt-0.5">
              {crisis.description} ({crisis.educationalRemedy})
            </p>
          </div>
        </div>

        {/* Center: Health Bar */}
        <div className="w-full sm:w-48 space-y-1">
          <div className="flex justify-between text-[10px] font-mono-nums text-red-300">
            <span>Pathogen HP:</span>
            <span>{healthPercent}%</span>
          </div>
          <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden border border-red-700/60">
            <div 
              className="bg-red-500 h-full transition-all duration-150"
              style={{ width: `${healthPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Defense Attack Button */}
        <button
          onClick={() => {
            sound.playZap();
            onAttackCrisis();
          }}
          className="w-full sm:w-auto px-4 py-1.5 text-xs font-pixel bg-red-600 hover:bg-red-500 text-white rounded border border-red-400 flex items-center justify-center gap-1.5 transition-transform active:scale-95 shadow-md cursor-pointer"
        >
          <Crosshair className="w-3.5 h-3.5 text-amber-300" />
          <span>Deploy Antibody Strike</span>
        </button>
      </div>
    </div>
  );
};
