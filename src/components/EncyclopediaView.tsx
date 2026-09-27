import React, { useState } from 'react';
import { EncyclopediaEntry } from '../types/game';
import { BookOpen, Sparkles, CheckCircle2, Lock, Lightbulb, Microscope } from 'lucide-react';

interface EncyclopediaViewProps {
  entries: EncyclopediaEntry[];
}

export const EncyclopediaView: React.FC<EncyclopediaViewProps> = ({ entries }) => {
  const [selectedEntryId, setSelectedEntryId] = useState<string>(entries[0]?.id || 'enc_atp');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const categories = ['ALL', 'CELLULAR', 'PHYSIOLOGY', 'PATHOLOGY', 'MEDICINE'];

  const filteredEntries = entries.filter(e => {
    if (filterCategory === 'ALL') return true;
    return e.category === filterCategory;
  });

  const selectedEntry = entries.find(e => e.id === selectedEntryId) || entries[0];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <h1 className="text-base sm:text-lg font-pixel text-cyan-400">
            Bio-Medical Anatomical Compendium
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real scientific literature and physiological facts unlocked through cellular discovery.
          </p>
        </div>
        <div className="text-xs font-pixel text-slate-400 bg-slate-900 px-3 py-1.5 rounded border border-slate-800">
          Discovered: {entries.filter(e => e.unlocked).length}/{entries.length} Topics
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 text-xs font-pixel rounded transition-colors cursor-pointer whitespace-nowrap ${
              filterCategory === cat
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 bg-slate-900/60 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: List of Encyclopedia Entries */}
        <div className="lg:col-span-4 space-y-2 max-h-[600px] overflow-y-auto pr-1">
          {filteredEntries.map(entry => {
            const isSelected = selectedEntryId === entry.id;
            return (
              <div
                key={entry.id}
                onClick={() => setSelectedEntryId(entry.id)}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500/80 shadow-md ring-1 ring-cyan-500/30'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-pixel text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-500/20">
                    {entry.category}
                  </span>
                  {entry.unlocked ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] font-pixel text-slate-500">
                      <Lock className="w-3 h-3" /> Locked
                    </span>
                  )}
                </div>
                <h3 className="text-xs font-bold text-slate-200 truncate">
                  {entry.title}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  Ref: {entry.organOrSystemRef}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Column: Detailed Reader View */}
        <div className="lg:col-span-8 bg-slate-900/80 border border-slate-800 rounded-lg p-6 space-y-5">
          {selectedEntry ? (
            <>
              <div className="border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-pixel text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-500/30">
                    {selectedEntry.category}
                  </span>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs font-pixel text-slate-400">
                    System: {selectedEntry.organOrSystemRef}
                  </span>
                </div>
                <h2 className="text-base sm:text-xl font-bold text-slate-100">
                  {selectedEntry.title}
                </h2>
              </div>

              {/* Summary */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-pixel text-slate-300 flex items-center gap-1.5">
                  <Microscope className="w-4 h-4 text-cyan-400" />
                  <span>Clinical Overview</span>
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded border border-slate-800/80">
                  {selectedEntry.summary}
                </p>
              </div>

              {/* Deep Dive */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-pixel text-slate-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  <span>Biochemical Mechanisms</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-4 rounded border border-slate-800/80">
                  {selectedEntry.deepDive}
                </p>
              </div>

              {/* Did you know callout */}
              <div className="bg-amber-950/30 border border-amber-500/30 rounded-lg p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-pixel text-amber-300">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>Did You Know?</span>
                </div>
                <p className="text-xs text-amber-200/90 leading-relaxed italic">
                  "{selectedEntry.didYouKnow}"
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-slate-500 font-pixel text-xs">
              Select an encyclopedia entry on the left to read.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
