import React, { useState } from 'react';
import { Sparkles, CheckCircle, ChevronRight, X, HelpCircle, Zap, Activity } from 'lucide-react';
import { sound } from '../services/sound';

interface TutorialGuideProps {
  currentClicks: number;
  comboCount: number;
  totalOrganelleCount: number;
  lifetimeAtp: number;
  tutorialCompleted: boolean;
  onCompleteTutorial: () => void;
  onClose?: () => void;
}

export const TutorialGuide: React.FC<TutorialGuideProps> = ({
  currentClicks,
  comboCount,
  totalOrganelleCount,
  lifetimeAtp,
  tutorialCompleted,
  onCompleteTutorial,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [minimized, setMinimized] = useState(false);

  const steps = [
    {
      title: 'Phase I: Mitotic Division',
      desc: 'All human life starts with cellular division. Tap the central cell membrane to induce mitosis and harvest your first ATP energy.',
      requirement: 'Click the cell 5 times',
      isCompleted: currentClicks >= 5,
      progress: Math.min(5, currentClicks),
      target: 5,
      icon: Zap,
      color: 'text-cyan-400 border-cyan-500/40 bg-cyan-950/80'
    },
    {
      title: 'Phase II: Mitotic Rhythm & Crits',
      desc: 'Click in rapid rhythm! Stacking consecutive pulses builds your Mitotic Combo meter, increasing yields by +5% per streak and triggering 2.5x Critical Strikes.',
      requirement: 'Build a 5x combo streak',
      isCompleted: comboCount >= 5 || currentClicks >= 25,
      progress: Math.min(5, comboCount),
      target: 5,
      icon: Activity,
      color: 'text-amber-400 border-amber-500/40 bg-amber-950/80'
    },
    {
      title: 'Phase III: Organelle Foundry',
      desc: 'Automate ATP generation! Invest your harvested energy in Cytoplasmic Matrix and Ribosomes on the right to produce passive ATP per second.',
      requirement: 'Synthesize at least 1 Organelle',
      isCompleted: totalOrganelleCount >= 1 || lifetimeAtp >= 50,
      progress: Math.min(1, totalOrganelleCount),
      target: 1,
      icon: Sparkles,
      color: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/80'
    },
    {
      title: 'Phase IV: Multicellular Interconnection',
      desc: 'As your ATP reservoir reaches 400, your cell differentiates into Anatomical Organs! Organs actively boost your cells (Heart boosts ATP, Brain boosts clicks), while Hospital patient cures award massive biochemical grants.',
      requirement: 'Reach 400 Lifetime ATP to evolve',
      isCompleted: lifetimeAtp >= 400 || totalOrganelleCount >= 5,
      progress: Math.min(400, Math.floor(lifetimeAtp)),
      target: 400,
      icon: CheckCircle,
      color: 'text-purple-400 border-purple-500/40 bg-purple-950/80'
    }
  ];

  const activeStep = steps[currentStep];

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setMinimized(false)}
          className="flex items-center gap-2 px-3 py-2 bg-slate-900 border border-cyan-500/50 rounded-lg shadow-lg hover:bg-slate-800 text-xs font-pixel text-cyan-300 transition-colors cursor-pointer animate-pulse"
        >
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>Genesis Guide (Step {currentStep + 1}/4)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-96 bg-slate-950/95 border-2 border-cyan-500/60 rounded-xl shadow-2xl p-4 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-pixel uppercase tracking-wider text-cyan-300">
            Genesis Protocol · Step {currentStep + 1} of {steps.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMinimized(true)}
            className="text-slate-400 hover:text-slate-200 text-xs px-1.5 py-0.5 rounded hover:bg-slate-800 cursor-pointer"
            title="Minimize"
          >
            _
          </button>
          <button
            onClick={() => {
              if (onClose) onClose();
              else setMinimized(true);
            }}
            className="text-slate-400 hover:text-rose-400 text-xs p-1 rounded hover:bg-slate-800 cursor-pointer"
            title="Close"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2.5">
        <div className="flex items-start gap-2.5">
          <div className={`p-2 rounded-lg border shrink-0 ${activeStep.color}`}>
            <activeStep.icon className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-pixel font-bold text-slate-100">
              {activeStep.title}
            </h4>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
              {activeStep.desc}
            </p>
          </div>
        </div>

        {/* Objective Progress Bar */}
        <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
          <div className="flex justify-between text-[10px] font-pixel text-slate-400 mb-1">
            <span>Objective: {activeStep.requirement}</span>
            <span className="text-cyan-300">
              {activeStep.progress}/{activeStep.target}
            </span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-300"
              style={{ width: `${Math.min(100, (activeStep.progress / activeStep.target) * 100)}%` }}
            />
          </div>
        </div>

        {/* Navigation / Actions */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => {
              sound.playUpgrade();
              onCompleteTutorial();
            }}
            className="text-[10px] text-slate-400 hover:text-slate-200 underline font-pixel cursor-pointer"
          >
            Skip Tutorial
          </button>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(s => s - 1)}
                className="px-2 py-1 text-[11px] font-pixel text-slate-400 hover:text-slate-200 bg-slate-900 rounded border border-slate-800 cursor-pointer"
              >
                Back
              </button>
            )}

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => {
                  sound.playClick(600);
                  setCurrentStep(s => s + 1);
                }}
                className="flex items-center gap-1 px-3 py-1 text-[11px] font-pixel text-slate-950 bg-cyan-400 hover:bg-cyan-300 font-bold rounded cursor-pointer transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            ) : (
              <button
                onClick={() => {
                  sound.playPrestige();
                  onCompleteTutorial();
                }}
                className="flex items-center gap-1 px-3 py-1 text-[11px] font-pixel text-slate-950 bg-emerald-400 hover:bg-emerald-300 font-bold rounded cursor-pointer transition-transform hover:scale-105"
              >
                <Sparkles className="w-3 h-3" />
                <span>Claim Pioneer Grant (+100 ATP)</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
