import React, { useState } from 'react';
import { Achievement, ResourceState, GameSettings } from '../types/game';
import { formatNumber, formatTime } from '../utils/formatters';
import { sound } from '../services/sound';
import { 
  Trophy, 
  BarChart3, 
  Settings, 
  HardDrive, 
  RotateCcw, 
  CheckCircle, 
  Copy, 
  AlertTriangle, 
  Award,
  Sliders,
  Volume2,
  VolumeX,
  Music,
  Tv,
  Sparkles,
  Check
} from 'lucide-react';

interface StatsViewProps {
  resources: ResourceState;
  achievements: Achievement[];
  settings: GameSettings;
  playtimeSeconds: number;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onExportSave: () => string;
  onImportSave: (jsonStr: string) => boolean;
  onResetSave: () => void;
  onManualSave?: () => void;
  onOpenSettingsModal?: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({
  resources,
  achievements,
  settings,
  playtimeSeconds,
  onUpdateSettings,
  onExportSave,
  onImportSave,
  onResetSave,
  onManualSave,
  onOpenSettingsModal
}) => {
  const [importInput, setImportInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState<'IDLE' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const masterVol = settings.masterVolume ?? 80;
  const sfxVol = settings.sfxVolume ?? 80;
  const musicVol = settings.musicVolume ?? 70;

  const handleCopyExport = () => {
    const data = onExportSave();
    if (data) {
      navigator.clipboard.writeText(data).then(() => {
        sound.playUpgrade();
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const handleImport = () => {
    if (!importInput.trim()) return;
    const success = onImportSave(importInput.trim());
    if (success) {
      setImportStatus('SUCCESS');
      sound.playUpgrade();
    } else {
      setImportStatus('ERROR');
      sound.playZap();
    }
  };

  const handleSaveClick = () => {
    if (onManualSave) {
      onManualSave();
      sound.playUpgrade();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2500);
    }
  };

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-base sm:text-lg font-pixel text-slate-100">
            Biometric Analytics &amp; Settings
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Lifetime telemetry, volume sliders, persistent save, and achievements.
          </p>
        </div>

        {onOpenSettingsModal && (
          <button
            onClick={onOpenSettingsModal}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg text-xs font-pixel text-rose-400 cursor-pointer self-start sm:self-auto"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Open Dedicated Settings Area</span>
          </button>
        )}
      </div>

      {/* Top 2 Columns: Lifetime Stats + Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1: Lifetime Statistics */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-pixel text-slate-200">Lifetime Telemetry</h2>
          </div>

          <div className="space-y-2.5 text-xs font-mono-nums">
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Total Lifetime ATP:</span>
              <span className="text-cyan-300 font-bold">
                {formatNumber(resources.totalLifetimeAtp, settings.scientificNotation)}
              </span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Total Lifetime Vitality:</span>
              <span className="text-rose-300 font-bold">
                {formatNumber(resources.totalLifetimeVitality, settings.scientificNotation)}
              </span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Total Cure Research:</span>
              <span className="text-emerald-300 font-bold">
                {formatNumber(resources.totalLifetimeCure, settings.scientificNotation)}
              </span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Hospital Patients Healed:</span>
              <span className="text-slate-200 font-bold">{resources.patientsTreated} patients</span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Mitotic Rebirths:</span>
              <span className="text-purple-300 font-bold">{resources.mitoticRebirths} cycles</span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Superhuman Ascensions:</span>
              <span className="text-amber-300 font-bold">{resources.ascensions} ascensions</span>
            </div>
            <div className="flex justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800/80">
              <span className="text-slate-400">Total Active Playtime:</span>
              <span className="text-slate-300 font-bold">{formatTime(playtimeSeconds)}</span>
            </div>
          </div>
        </div>

        {/* Column 2: Settings & Save Management */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-rose-400" />
                <h2 className="text-sm font-pixel text-slate-200">System Preferences &amp; Volume</h2>
              </div>
            </div>

            {/* Volume Sliders Sub-section */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3.5 space-y-3 mb-4">
              <div className="flex items-center gap-1.5 text-xs font-pixel text-slate-300 mb-1">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                <span>Audio Volume Sliders</span>
              </div>

              {/* Master Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 font-pixel text-[11px]">Master Volume</span>
                  <span className="font-mono-nums text-cyan-400 font-bold text-xs">{masterVol}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={masterVol}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateSettings({ masterVolume: val });
                    sound.setMasterVolume(val);
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* SFX Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        const next = !settings.soundEnabled;
                        onUpdateSettings({ soundEnabled: next });
                        sound.setSfxEnabled(next);
                      }}
                      className="cursor-pointer text-slate-400 hover:text-slate-200"
                    >
                      {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-600" />}
                    </button>
                    <span className="text-slate-400 font-pixel text-[11px]">Sound Effects (SFX)</span>
                  </div>
                  <span className="font-mono-nums text-emerald-400 font-bold text-xs">{sfxVol}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  disabled={!settings.soundEnabled}
                  value={sfxVol}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateSettings({ sfxVolume: val });
                    sound.setSfxVolume(val);
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 disabled:opacity-30"
                />
              </div>

              {/* Music Volume Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        const next = !settings.musicEnabled;
                        onUpdateSettings({ musicEnabled: next });
                        sound.setMusicEnabled(next);
                      }}
                      className="cursor-pointer text-slate-400 hover:text-slate-200"
                    >
                      <Music className={`w-3.5 h-3.5 ${settings.musicEnabled ? 'text-purple-400' : 'text-slate-600'}`} />
                    </button>
                    <span className="text-slate-400 font-pixel text-[11px]">8-Bit Chiptune Music</span>
                  </div>
                  <span className="font-mono-nums text-purple-400 font-bold text-xs">{musicVol}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  disabled={!settings.musicEnabled}
                  value={musicVol}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onUpdateSettings({ musicVolume: val });
                    sound.setMusicVolume(val);
                  }}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400 disabled:opacity-30"
                />
              </div>
            </div>

            {/* Display Toggles */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="flex items-center justify-between p-2 bg-slate-950/60 rounded border border-slate-800 text-xs">
                <span className="text-slate-400 font-pixel text-[11px]">Notation:</span>
                <button
                  onClick={() => onUpdateSettings({ scientificNotation: !settings.scientificNotation })}
                  className={`px-2 py-0.5 text-[10px] font-pixel rounded cursor-pointer ${
                    settings.scientificNotation ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {settings.scientificNotation ? '1.25e6' : '1.25M'}
                </button>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-950/60 rounded border border-slate-800 text-xs">
                <span className="text-slate-400 font-pixel text-[11px]">CRT Lines:</span>
                <button
                  onClick={() => onUpdateSettings({ scanlinesEnabled: !settings.scanlinesEnabled })}
                  className={`px-2 py-0.5 text-[10px] font-pixel rounded cursor-pointer ${
                    settings.scanlinesEnabled ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {settings.scanlinesEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {/* Save & Data Controls */}
            <div className="space-y-2 mb-4">
              {onManualSave && (
                <button
                  onClick={handleSaveClick}
                  className="w-full py-2 px-3 text-xs font-pixel bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                >
                  {saveSuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-slate-950" />
                      <span>Progress Saved Successfully!</span>
                    </>
                  ) : (
                    <>
                      <HardDrive className="w-3.5 h-3.5 text-slate-950" />
                      <span>Save Progress Now</span>
                    </>
                  )}
                </button>
              )}

              <button
                onClick={handleCopyExport}
                className="w-full py-2 px-3 text-xs font-pixel bg-slate-800 hover:bg-slate-750 text-slate-200 rounded border border-slate-700 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-cyan-400" />
                <span>{copied ? 'Copied Save JSON to Clipboard!' : 'Export Save String'}</span>
              </button>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste Save JSON..."
                  value={importInput}
                  onChange={(e) => setImportInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={handleImport}
                  className="px-3 py-1 text-xs font-pixel bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded cursor-pointer transition-colors"
                >
                  Load
                </button>
              </div>
              {importStatus === 'SUCCESS' && (
                <p className="text-[11px] text-emerald-400 font-pixel">Save loaded successfully! Reloading...</p>
              )}
              {importStatus === 'ERROR' && (
                <p className="text-[11px] text-rose-400 font-pixel">Invalid save JSON format.</p>
              )}
            </div>
          </div>

          {/* Danger Zone: Reset Save */}
          <div className="pt-3 border-t border-slate-800">
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="w-full py-1.5 px-3 text-xs font-pixel text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded border border-rose-900/60 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Progress...</span>
              </button>
            ) : (
              <div className="p-3 bg-rose-950/50 border border-rose-500/60 rounded space-y-2">
                <p className="text-[11px] text-rose-300 font-pixel flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                  Erase all progress and factory reset?
                </p>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="px-2.5 py-1 text-[11px] font-pixel text-slate-400 hover:text-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      sound.playZap();
                      onResetSave();
                    }}
                    className="px-3 py-1 text-[11px] font-pixel font-bold bg-rose-600 hover:bg-rose-500 text-white rounded cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Section: Achievements Grid */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-pixel text-slate-200">
              Milestone Achievements
            </h2>
          </div>
          <span className="text-xs font-pixel text-amber-400">
            {unlockedCount} of {achievements.length} Unlocked ({Math.round((unlockedCount / achievements.length) * 100)}%)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-3 rounded-lg border flex items-start gap-2.5 transition-all ${
                ach.unlocked
                  ? 'bg-slate-950/80 border-amber-500/40 text-slate-200'
                  : 'bg-slate-950/40 border-slate-800 text-slate-500'
              }`}
            >
              <div className={`p-1.5 rounded shrink-0 ${
                ach.unlocked ? 'bg-amber-950/80 text-amber-400 border border-amber-500/40' : 'bg-slate-900 text-slate-700'
              }`}>
                <Award className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`text-xs font-bold font-pixel truncate ${ach.unlocked ? 'text-slate-100' : 'text-slate-500'}`}>
                    {ach.title}
                  </span>
                  {ach.unlocked && <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" />}
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  {ach.description}
                </p>
                <span className="text-[10px] font-pixel text-amber-400/80 block mt-1">
                  Reward: {ach.rewardText}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
