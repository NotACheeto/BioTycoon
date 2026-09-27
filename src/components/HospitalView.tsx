import React from 'react';
import { HospitalWard, PatientCase, UpgradeItem } from '../types/game';
import { formatNumber } from '../utils/formatters';
import { calculateHospitalWardCost } from '../utils/gameMath';
import { sound } from '../services/sound';
import { 
  Stethoscope, 
  HeartPulse, 
  Wind, 
  Brain, 
  Dna, 
  Sparkles, 
  FlaskConical,
  Activity,
  AlertCircle,
  CheckCircle2,
  Syringe
} from 'lucide-react';

interface HospitalViewProps {
  cureResearch: number;
  curePerSec: number;
  patientsTreated: number;
  wards: HospitalWard[];
  patients: PatientCase[];
  upgrades: UpgradeItem[];
  clinicUpgradeMultiplier?: number;
  scientificNotation: boolean;
  onUpgradeWard: (wardId: string) => void;
  onTreatPatient: (patientId: string) => void;
  onBuyUpgrade: (upgradeId: string) => void;
}

export const HospitalView: React.FC<HospitalViewProps> = ({
  cureResearch,
  curePerSec,
  patientsTreated,
  wards,
  patients,
  upgrades,
  clinicUpgradeMultiplier = 1,
  scientificNotation,
  onUpgradeWard,
  onTreatPatient,
  onBuyUpgrade
}) => {
  const getWardIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-5 h-5" style={{ color }} />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5" style={{ color }} />;
      case 'Wind': return <Wind className="w-5 h-5" style={{ color }} />;
      case 'Brain': return <Brain className="w-5 h-5" style={{ color }} />;
      case 'Dna': return <Dna className="w-5 h-5" style={{ color }} />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" style={{ color }} />;
      default: return <Stethoscope className="w-5 h-5 text-emerald-400" />;
    }
  };

  const clinicUpgrades = upgrades.filter(u => u.category === 'CLINIC');
  const availableClinicUpgrades = clinicUpgrades.filter(u => !u.purchased);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-base sm:text-lg font-pixel text-emerald-400">
            MicroMed Hospital &amp; Emergency Triage
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Admit, diagnose, and treat acute pathologies to generate Cure Research and clinical prestige.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono-nums text-slate-300">
            Patients Healed: <span className="text-emerald-400 font-bold">{patientsTreated}</span>
          </div>
          <div className="bg-slate-900 px-3 py-1.5 rounded border border-slate-800 text-xs font-mono-nums text-slate-300">
            Cure Rate: <span className="text-emerald-400 font-bold">+{formatNumber(curePerSec, scientificNotation)}/s</span>
          </div>
        </div>
      </div>

      {/* Active Patients Queue */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h2 className="text-sm font-pixel text-slate-200">Active Admitted Patients</h2>
          </div>
          <span className="text-xs text-slate-400 font-pixel">
            {patients.length} Cases in Care
          </span>
        </div>

        {patients.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 font-pixel">
            All current patients fully cured! New admissions incoming...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {patients.map(p => {
              const progressPercent = Math.min(100, Math.floor((p.currentProgress / p.cureRequirement) * 100));
              const isReady = p.currentProgress >= p.cureRequirement;

              return (
                <div
                  key={p.id}
                  className="bg-slate-950/80 border border-slate-800 hover:border-slate-700 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="text-xs font-bold text-slate-200">{p.name}</div>
                        <div className="text-[11px] text-rose-400 font-medium">{p.ailment}</div>
                      </div>
                      <span className={`text-[10px] font-pixel px-2 py-0.5 rounded border ${
                        p.severity === 'CRITICAL' 
                          ? 'bg-red-950/60 text-red-400 border-red-500/30 animate-pulse'
                          : p.severity === 'ACUTE'
                          ? 'bg-amber-950/60 text-amber-400 border-amber-500/30'
                          : 'bg-blue-950/60 text-blue-400 border-blue-500/30'
                      }`}>
                        {p.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                      {p.educationalPathology}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1 mb-3">
                      <div className="flex justify-between text-[10px] font-mono-nums text-slate-400">
                        <span>Treatment Protocol:</span>
                        <span>{progressPercent}%</span>
                      </div>
                      <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                        <div
                          className="bg-emerald-500 h-full transition-all duration-300"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-[10px] font-mono-nums text-slate-400 flex justify-between bg-slate-900/50 p-1.5 rounded mb-3">
                      <span>Reward:</span>
                      <span className="text-emerald-300 font-bold">
                        +{formatNumber(p.rewardCure, scientificNotation)} CURE · +{formatNumber(p.rewardVitality, scientificNotation)} VITA
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (isReady) {
                        sound.playCure();
                      } else {
                        sound.playClick(750);
                      }
                      onTreatPatient(p.id);
                    }}
                    className={`w-full py-2 px-3 text-xs font-pixel rounded flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isReady
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm animate-bounce'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                  >
                    {isReady ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Discharge Patient &amp; Claim Cure</span>
                      </>
                    ) : (
                      <>
                        <Syringe className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Administer Therapy ({progressPercent}%)</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Hospital Wards Expansion & Clinical Upgrades */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Wards Expansion (Col 8) */}
        <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-lg p-5">
          <div className="border-b border-slate-800 pb-3 mb-4">
            <h2 className="text-sm font-pixel text-slate-200">Clinical Wards &amp; Specialized Units</h2>
            <p className="text-xs text-slate-400">
              Expand clinical capacity and treatment efficiency to automate patient throughput.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {wards.map(ward => {
              const upgradeCost = calculateHospitalWardCost(ward);
              const canAfford = cureResearch >= upgradeCost;

              return (
                <div
                  key={ward.id}
                  className="bg-slate-950/70 border border-slate-800 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-slate-900 border border-slate-800 rounded">
                          {getWardIcon(ward.icon, ward.color)}
                        </div>
                        <span className="text-xs font-bold text-slate-200">{ward.name}</span>
                      </div>
                      <span className="text-xs font-pixel text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
                        lvl {ward.level}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 mb-3 leading-relaxed">
                      {ward.description}
                    </p>

                    <div className="bg-slate-900/60 p-2 rounded border border-slate-800/80 text-[11px] font-mono-nums space-y-1 mb-3">
                      <div className="flex justify-between text-slate-400">
                        <span>Patient Capacity:</span>
                        <span className="text-slate-200 font-semibold">{ward.patientCapacity + ward.level * 2} beds</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Cure Rate:</span>
                        <span className="text-emerald-300 font-semibold">+{formatNumber(ward.cureRatePerPatient * (ward.level || 1) * clinicUpgradeMultiplier, scientificNotation)}/s</span>
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={!canAfford}
                    onClick={() => {
                      sound.playUpgrade();
                      onUpgradeWard(ward.id);
                    }}
                    className={`w-full py-2 px-3 text-xs font-pixel rounded flex items-center justify-between transition-colors cursor-pointer ${
                      canAfford
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Expand Ward</span>
                    <span className="font-mono-nums">{formatNumber(upgradeCost, scientificNotation)} CURE</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical Upgrades Drawer (Col 4) */}
        <div className="lg:col-span-4 bg-slate-900/80 border border-slate-800 rounded-lg p-5">
          <div className="border-b border-slate-800 pb-3 mb-4">
            <h2 className="text-sm font-pixel text-slate-200">Clinical Research</h2>
            <p className="text-xs text-slate-400">
              Discover medical methodologies to boost cure velocity.
            </p>
          </div>

          {availableClinicUpgrades.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 font-pixel">
              All clinical research completed!
            </div>
          ) : (
            <div className="space-y-3">
              {availableClinicUpgrades.map(u => {
                const canAfford = cureResearch >= u.costAmount;
                return (
                  <div
                    key={u.id}
                    className="p-3 bg-slate-950/80 border border-slate-800 rounded-lg text-xs space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-slate-200">{u.name}</span>
                      <span className="text-[10px] text-emerald-400 font-mono-nums shrink-0">
                        {u.educationalTag}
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
                      className={`w-full py-1.5 text-xs font-pixel rounded transition-colors cursor-pointer ${
                        canAfford
                          ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      Research ({formatNumber(u.costAmount, scientificNotation)} CURE)
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
