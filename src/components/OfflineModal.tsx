import React from 'react';
import { OfflineProgressReport } from '../types/game';
import { formatNumber, formatTime } from '../utils/formatters';
import { Moon, Zap, Heart, FlaskConical, Sparkles, Check } from 'lucide-react';
import { sound } from '../services/sound';

interface OfflineModalProps {
  report: OfflineProgressReport;
  scientificNotation: boolean;
  onClaim: () => void;
}

export const OfflineModal: React.FC<OfflineModalProps> = ({
  report,
  scientificNotation,
  onClaim
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="text-center space-y-1.5 border-b border-slate-800 pb-4">
          <div className="inline-flex p-3 bg-cyan-950/80 border border-cyan-500/40 rounded-full text-cyan-400 mb-1">
            <Moon className="w-6 h-6" />
          </div>
          <h2 className="text-base sm:text-lg font-pixel text-slate-100">
            Circulatory Recovery Report
          </h2>
          <p className="text-xs text-slate-400">
            While you were away for <strong className="text-cyan-300 font-mono-nums">{formatTime(report.secondsOffline)}</strong>, your cellular biome continued autonomous metabolic synthesis!
          </p>
        </div>

        {/* Restorative Sleep Bonus Notice */}
        {report.sleepBonusApplied && (
          <div className="bg-purple-950/40 border border-purple-500/30 p-3 rounded-lg flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-purple-400 shrink-0" />
            <div className="text-xs text-purple-200 leading-snug">
              <span className="font-pixel text-purple-300">Circadian Sleep Restoration:</span>
              <p className="text-[11px] text-purple-300/80 mt-0.5">
                Resting longer than 6 hours provided physiological deep recovery: +25% extra bonus resources synthesized!
              </p>
            </div>
          </div>
        )}

        {/* Resources Synthesized */}
        <div className="space-y-2 text-xs font-mono-nums">
          <div className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-slate-300">ATP Energy Harvested:</span>
            </div>
            <span className="text-cyan-400 font-bold text-sm">
              +{formatNumber(report.atpEarned, scientificNotation)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <span className="text-slate-300">Organ Vitality Synthesized:</span>
            </div>
            <span className="text-rose-400 font-bold text-sm">
              +{formatNumber(report.vitalityEarned, scientificNotation)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-950 rounded border border-slate-800">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Clinical Cure Research:</span>
            </div>
            <span className="text-emerald-400 font-bold text-sm">
              +{formatNumber(report.cureEarned, scientificNotation)}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            sound.playUpgrade();
            onClaim();
          }}
          className="w-full py-3 px-4 text-xs font-pixel bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg shadow-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Claim Restored Resources</span>
        </button>
      </div>
    </div>
  );
};
