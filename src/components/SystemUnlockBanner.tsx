import React from 'react';
import { GameTab } from '../types/game';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { sound } from '../services/sound';

export interface UnlockEvent {
  tab: GameTab;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

interface SystemUnlockBannerProps {
  unlock: UnlockEvent | null;
  onGoToTab: (tab: GameTab) => void;
  onDismiss: () => void;
}

export const SystemUnlockBanner: React.FC<SystemUnlockBannerProps> = ({
  unlock,
  onGoToTab,
  onDismiss
}) => {
  if (!unlock) return null;

  return (
    <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 w-11/12 max-w-lg bg-slate-950/95 border-2 border-amber-500/80 rounded-xl shadow-2xl p-4 transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-950/80 border border-amber-500/50 text-amber-400">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="text-[10px] font-pixel text-amber-400 uppercase tracking-widest">
              {unlock.badge}
            </div>
            <h3 className="text-sm sm:text-base font-pixel font-bold text-slate-100">
              {unlock.title}
            </h3>
          </div>
        </div>

        <button
          onClick={onDismiss}
          className="text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-800 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-slate-300 mt-2 font-mono-nums leading-relaxed">
        {unlock.description}
      </p>

      <div className="flex items-center justify-end gap-2 mt-3 pt-2 border-t border-slate-800">
        <button
          onClick={onDismiss}
          className="px-3 py-1 text-xs font-pixel text-slate-400 hover:text-slate-200 rounded cursor-pointer"
        >
          Dismiss
        </button>
        <button
          onClick={() => {
            sound.playUpgrade();
            onGoToTab(unlock.tab);
            onDismiss();
          }}
          className="flex items-center gap-1.5 px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs font-pixel rounded cursor-pointer transition-colors shadow-lg"
        >
          <span>Explore {unlock.title}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
