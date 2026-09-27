import React, { useState } from 'react';
import { GameSettings } from '../types/game';
import { sound } from '../services/sound';
import { 
  X, 
  Settings, 
  Volume2, 
  VolumeX, 
  Music, 
  Tv, 
  HardDrive, 
  RotateCcw, 
  AlertTriangle, 
  Copy, 
  Check, 
  CheckCircle,
  Clock,
  Sparkles,
  Sliders
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onManualSave: () => void;
  onExportSave: () => string;
  onImportSave: (jsonStr: string) => boolean;
  onResetRun?: () => void;
  onHardReset: () => void;
  lastSavedTimestamp?: number;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onManualSave,
  onExportSave,
  onImportSave,
  onResetRun,
  onHardReset,
  lastSavedTimestamp
}) => {
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);
  const [showHardResetConfirm, setShowHardResetConfirm] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState('');

  if (!isOpen) return null;

  const masterVol = settings.masterVolume ?? 80;
  const sfxVol = settings.sfxVolume ?? 80;
  const musicVol = settings.musicVolume ?? 70;

  const handleMasterChange = (val: number) => {
    onUpdateSettings({ masterVolume: val });
    sound.setMasterVolume(val);
  };

  const handleSfxChange = (val: number) => {
    onUpdateSettings({ sfxVolume: val });
    sound.setSfxVolume(val);
  };

  const handleMusicChange = (val: number) => {
    onUpdateSettings({ musicVolume: val });
    sound.setMusicVolume(val);
  };

  const handleToggleSound = () => {
    const next = !settings.soundEnabled;
    onUpdateSettings({ soundEnabled: next });
    sound.setSfxEnabled(next);
  };

  const handleToggleMusic = () => {
    const next = !settings.musicEnabled;
    onUpdateSettings({ musicEnabled: next });
    sound.setMusicEnabled(next);
  };

  const handleSaveClick = () => {
    sound.playUpgrade();
    onManualSave();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleCopyExport = () => {
    const data = onExportSave();
    if (data) {
      navigator.clipboard.writeText(data).then(() => {
        sound.playUpgrade();
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const handleImportSubmit = () => {
    if (!importInput.trim()) return;
    setImportError(null);
    const success = onImportSave(importInput.trim());
    if (success) {
      setImportSuccess(true);
      setTimeout(() => setImportSuccess(false), 2000);
    } else {
      setImportError('Invalid save string. Please ensure valid JSON was pasted.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
      <div 
        className="w-full max-w-2xl bg-slate-950 border-2 border-slate-700/80 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-rose-950/80 border border-rose-500/40 rounded text-rose-400">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-pixel text-slate-100 uppercase tracking-wide">
                System Preferences &amp; Config
              </h2>
              <p className="text-[11px] text-slate-400">
                Audio sliders, display modes, and persistent save controls
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Close Settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 overflow-y-auto space-y-6 scrollbar-thin">
          {/* SECTION 1: Audio & Volume Sliders */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-pixel text-slate-200 uppercase tracking-wider">
                  Audio &amp; Volume Synthesis
                </h3>
              </div>
              <button
                onClick={() => sound.playUpgrade()}
                className="text-[10px] font-pixel text-cyan-400 hover:text-cyan-300 bg-cyan-950/60 border border-cyan-500/40 px-2 py-1 rounded transition-colors cursor-pointer"
              >
                Test Sound
              </button>
            </div>

            {/* Master Volume */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-pixel">
                  <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>Master Volume</span>
                </div>
                <span className="font-mono-nums font-bold text-cyan-400 text-xs">
                  {masterVol}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={masterVol}
                onChange={(e) => handleMasterChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* SFX Volume */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-pixel">
                  <button
                    onClick={handleToggleSound}
                    className={`p-1 rounded cursor-pointer transition-colors ${
                      settings.soundEnabled ? 'text-emerald-400 hover:bg-emerald-950/40' : 'text-slate-600 hover:bg-slate-800'
                    }`}
                    title={settings.soundEnabled ? 'Mute SFX' : 'Unmute SFX'}
                  >
                    {settings.soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                  <span>Sound Effects (SFX)</span>
                  {!settings.soundEnabled && (
                    <span className="text-[10px] text-rose-400 font-pixel">(MUTED)</span>
                  )}
                </div>
                <span className="font-mono-nums font-bold text-emerald-400 text-xs">
                  {sfxVol}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                disabled={!settings.soundEnabled}
                value={sfxVol}
                onChange={(e) => handleSfxChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 disabled:opacity-30"
              />
            </div>

            {/* 8-Bit Chiptune Music Volume */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-pixel">
                  <button
                    onClick={handleToggleMusic}
                    className={`p-1 rounded cursor-pointer transition-colors ${
                      settings.musicEnabled ? 'text-purple-400 hover:bg-purple-950/40' : 'text-slate-600 hover:bg-slate-800'
                    }`}
                    title={settings.musicEnabled ? 'Mute Chiptune Music' : 'Unmute Chiptune Music'}
                  >
                    <Music className="w-3.5 h-3.5" />
                  </button>
                  <span>8-Bit Chiptune Music</span>
                  {!settings.musicEnabled && (
                    <span className="text-[10px] text-rose-400 font-pixel">(PAUSED)</span>
                  )}
                </div>
                <span className="font-mono-nums font-bold text-purple-400 text-xs">
                  {musicVol}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                disabled={!settings.musicEnabled}
                value={musicVol}
                onChange={(e) => handleMusicChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400 disabled:opacity-30"
              />
            </div>
          </div>

          {/* SECTION 2: Save Progress & Cloud Simulation */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-pixel text-slate-200 uppercase tracking-wider">
                  Save State &amp; Data Persistence
                </h3>
              </div>
              {lastSavedTimestamp && (
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono-nums">
                  <Clock className="w-3 h-3 text-slate-500" />
                  <span>Last saved: {new Date(lastSavedTimestamp).toLocaleTimeString()}</span>
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleSaveClick}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold font-pixel text-xs rounded-lg transition-colors cursor-pointer shadow-md"
              >
                {saveSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950" />
                    <span>Progress Saved Successfully!</span>
                  </>
                ) : (
                  <>
                    <HardDrive className="w-4 h-4" />
                    <span>Save Progress Now</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyExport}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 font-pixel text-xs rounded-lg transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-cyan-400" />
                    <span>Save String Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-400" />
                    <span>Export to Clipboard</span>
                  </>
                )}
              </button>
            </div>

            {/* Auto-Save & Import Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {/* Auto Save frequency */}
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block text-[11px] font-pixel text-slate-400 mb-1.5">
                  Auto-Save Frequency:
                </span>
                <div className="grid grid-cols-4 gap-1">
                  {[5, 15, 30, 60].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => onUpdateSettings({ autoSaveSeconds: sec })}
                      className={`py-1 text-[11px] font-pixel rounded cursor-pointer transition-colors ${
                        (settings.autoSaveSeconds || 5) === sec
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              </div>

              {/* Import save string */}
              <div className="p-2.5 bg-slate-950/60 rounded border border-slate-800">
                <span className="block text-[11px] font-pixel text-slate-400 mb-1.5">
                  Import Save JSON:
                </span>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Paste save string..."
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={handleImportSubmit}
                    className="px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold font-pixel text-xs rounded transition-colors cursor-pointer"
                  >
                    Load
                  </button>
                </div>
                {importError && (
                  <p className="text-[10px] text-rose-400 mt-1 font-mono-nums">{importError}</p>
                )}
                {importSuccess && (
                  <p className="text-[10px] text-emerald-400 mt-1 font-mono-nums">Save loaded! Reloading game...</p>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 3: Display & Format Preferences */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-lg p-4 space-y-3">
            <h3 className="text-xs font-pixel text-slate-200 uppercase tracking-wider border-b border-slate-800/80 pb-2">
              Display &amp; Notation
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Scanlines Toggle */}
              <div className="flex items-center justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800 text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-pixel">
                  <Tv className="w-4 h-4 text-cyan-400" />
                  <span>CRT Scanlines</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ scanlinesEnabled: !settings.scanlinesEnabled })}
                  className={`px-3 py-1 text-[11px] font-pixel rounded transition-colors cursor-pointer ${
                    settings.scanlinesEnabled
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {settings.scanlinesEnabled ? 'ENABLED' : 'DISABLED'}
                </button>
              </div>

              {/* Scientific Notation */}
              <div className="flex items-center justify-between p-2.5 bg-slate-950/60 rounded border border-slate-800 text-xs">
                <div className="flex items-center gap-2 text-slate-300 font-pixel">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Scientific Notation</span>
                </div>
                <button
                  onClick={() => onUpdateSettings({ scientificNotation: !settings.scientificNotation })}
                  className={`px-3 py-1 text-[11px] font-pixel rounded transition-colors cursor-pointer ${
                    settings.scientificNotation
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {settings.scientificNotation ? '1.25e6' : '1.25M'}
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 4: Danger Zone - Reset Progress */}
          <div className="bg-rose-950/20 border border-rose-500/40 rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-rose-500/30 pb-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <h3 className="text-xs font-pixel text-rose-300 uppercase tracking-wider">
                Reset Progress (Danger Zone)
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Need a fresh start? You can either restart the current run or execute a complete factory wipe of all lifetime progress, discoveries, and prestige history.
            </p>

            {onResetRun && (
              <div className="p-3 bg-slate-950/60 rounded border border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-pixel font-bold text-slate-200">Reset Current Run Only</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Resets ATP and organelles. Preserves all DNA Codons, Ascensions, and Codex milestones.
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (confirm('Reset your current run? DNA Codons and achievements will be kept.')) {
                      onResetRun();
                      onClose();
                    }
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-pixel text-xs rounded border border-slate-700 cursor-pointer shrink-0"
                >
                  Reset Run
                </button>
              </div>
            )}

            {!showHardResetConfirm ? (
              <button
                onClick={() => setShowHardResetConfirm(true)}
                className="w-full py-2.5 px-3 text-xs font-pixel text-rose-300 bg-rose-950/60 hover:bg-rose-900/60 border border-rose-500/50 rounded flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Hard Factory Reset (Erase All Progress)</span>
              </button>
            ) : (
              <div className="p-3.5 bg-rose-950/50 border border-rose-500/70 rounded space-y-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-pixel font-bold text-rose-200">
                      Permanent Factory Wipe Confirmation
                    </h4>
                    <p className="text-[11px] text-rose-300/80 mt-1">
                      This will permanently erase ALL lifetime ATP, organ levels, patient treatments, DNA Codons, and unlocked encyclopedia entries.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-pixel text-slate-300">Type "RESET" to confirm:</span>
                  <input
                    type="text"
                    value={resetConfirmText}
                    onChange={(e) => setResetConfirmText(e.target.value)}
                    placeholder="RESET"
                    className="w-24 bg-slate-900 border border-rose-500/50 rounded px-2 py-1 text-xs text-rose-200 font-pixel uppercase focus:outline-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => {
                      setShowHardResetConfirm(false);
                      setResetConfirmText('');
                    }}
                    className="px-3 py-1.5 text-xs font-pixel text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={resetConfirmText.trim().toUpperCase() !== 'RESET'}
                    onClick={() => {
                      sound.playZap();
                      onHardReset();
                    }}
                    className="px-4 py-1.5 text-xs font-pixel font-bold bg-rose-600 hover:bg-rose-500 text-white rounded cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Permanently Erase Everything
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-pixel">
            BioTycoon Engine · v1.0
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-pixel font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
