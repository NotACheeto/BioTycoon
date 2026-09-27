import React from 'react';
import { GameTab } from '../types/game';
import { Volume2, VolumeX, Music, Tv, HardDrive, Lock, HelpCircle, Settings } from 'lucide-react';
import { sound } from '../services/sound';

interface HeaderProps {
  currentTab: GameTab;
  onSelectTab: (tab: GameTab) => void;
  unlockedTabs: Record<GameTab, boolean>;
  unlockHints: Record<GameTab, string>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  scanlinesEnabled: boolean;
  onToggleScanlines: () => void;
  onManualSave: () => void;
  onOpenTutorial: () => void;
  onOpenSettings: () => void;
  unlockedAchievementsCount: number;
  totalAchievementsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  unlockedTabs,
  unlockHints,
  soundEnabled,
  onToggleSound,
  musicEnabled,
  onToggleMusic,
  scanlinesEnabled,
  onToggleScanlines,
  onManualSave,
  onOpenTutorial,
  onOpenSettings,
  unlockedAchievementsCount,
  totalAchievementsCount
}) => {
  const tabs: { id: GameTab; label: string }[] = [
    { id: 'CELLULAR', label: 'Cellular' },
    { id: 'ORGANS', label: 'Organs' },
    { id: 'HOSPITAL', label: 'Hospital' },
    { id: 'REBIRTH', label: 'Rebirth' },
    { id: 'ENCYCLOPEDIA', label: 'Encyclopedia' },
    { id: 'STATS', label: 'Stats' },
  ];

  return (
    <header className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-40 select-none">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-2">
        <button 
          onClick={() => onSelectTab('CELLULAR')}
          className="text-base sm:text-lg font-pixel tracking-wider text-rose-500 hover:text-rose-400 transition-colors uppercase cursor-pointer"
        >
          BioTycoon
        </button>
        <span className="hidden xl:inline text-xs text-slate-500 font-pixel">· v1.0</span>
      </div>

      {/* Zone 2: Navigation links with progressive lock states */}
      <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-1 scrollbar-none max-w-[55vw] sm:max-w-none">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const isUnlocked = unlockedTabs[tab.id] ?? true;
          const hint = unlockHints[tab.id] || 'Locked';

          return (
            <button
              key={tab.id}
              onClick={() => {
                if (isUnlocked) {
                  sound.playClick(500);
                  onSelectTab(tab.id);
                } else {
                  sound.playClick(200);
                }
              }}
              title={isUnlocked ? tab.label : `Locked: ${hint}`}
              disabled={!isUnlocked}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-pixel whitespace-nowrap transition-colors rounded ${
                !isUnlocked
                  ? 'opacity-40 text-slate-500 bg-slate-950/50 border border-slate-900 cursor-not-allowed'
                  : isActive
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40 shadow-sm cursor-pointer'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent cursor-pointer'
              }`}
            >
              {!isUnlocked && <Lock className="w-2.5 h-2.5 text-slate-500 shrink-0" />}
              <span>{tab.label}</span>
              {tab.id === 'STATS' && unlockedAchievementsCount > 0 && (
                <span className="ml-1 text-[10px] text-amber-400">
                  {unlockedAchievementsCount}/{totalAchievementsCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Primary quick actions */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        <button
          onClick={onOpenTutorial}
          title="Genesis Protocol Guide"
          className="flex items-center gap-1 p-1.5 px-2 rounded transition-colors text-xs cursor-pointer text-cyan-400 hover:text-cyan-200 bg-cyan-950/40 border border-cyan-500/40"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="hidden md:inline font-pixel text-[10px]">Guide</span>
        </button>

        <button
          onClick={onToggleScanlines}
          title={scanlinesEnabled ? 'Disable CRT Scanlines' : 'Enable CRT Scanlines'}
          className={`p-1.5 rounded transition-colors text-xs cursor-pointer ${
            scanlinesEnabled 
              ? 'text-cyan-400 bg-cyan-950/60 border border-cyan-500/40' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <Tv className="w-4 h-4" />
        </button>

        <button
          onClick={onToggleMusic}
          title={musicEnabled ? 'Disable 8-bit Music' : 'Enable 8-bit Music'}
          className={`p-1.5 rounded transition-colors text-xs cursor-pointer ${
            musicEnabled 
              ? 'text-purple-400 bg-purple-950/60 border border-purple-500/40' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900 border border-transparent'
          }`}
        >
          <Music className="w-4 h-4" />
        </button>

        <button
          onClick={onToggleSound}
          title={soundEnabled ? 'Mute 8-bit SFX' : 'Unmute 8-bit SFX'}
          className={`p-1.5 rounded transition-colors text-xs cursor-pointer ${
            soundEnabled 
              ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-500/40' 
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900 border border-transparent'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        <button
          onClick={() => {
            sound.playUpgrade();
            onManualSave();
          }}
          title="Save Game to Local Storage"
          className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-pixel text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded transition-colors cursor-pointer"
        >
          <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">Save</span>
        </button>

        <button
          onClick={onOpenSettings}
          title="Settings, Volume Sliders & Save Controls"
          className="flex items-center gap-1 p-1.5 px-2 rounded transition-colors text-xs cursor-pointer text-slate-300 hover:text-slate-100 bg-slate-900 hover:bg-slate-800 border border-slate-750"
        >
          <Settings className="w-3.5 h-3.5 text-rose-400" />
          <span className="hidden md:inline font-pixel text-[10px]">Settings</span>
        </button>
      </div>
    </header>
  );
};
