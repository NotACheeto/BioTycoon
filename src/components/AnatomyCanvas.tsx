import React, { useRef, useEffect } from 'react';
import { OrganSystem } from '../types/game';
import { sound } from '../services/sound';

interface AnatomyCanvasProps {
  organs: OrganSystem[];
  selectedOrganId: string | null;
  onSelectOrgan: (organId: string) => void;
}

export const AnatomyCanvas: React.FC<AnatomyCanvasProps> = ({
  organs,
  selectedOrganId,
  onSelectOrgan
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Handle direct organ click targeting on canvas
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 200;
    const y = ((e.clientY - rect.top) / rect.height) * 320;

    const organTargets: { id: string; x: number; y: number; r: number }[] = [
      { id: 'brain', x: 100, y: 40, r: 18 },
      { id: 'heart', x: 102, y: 108, r: 16 },
      { id: 'lungs', x: 84, y: 94, r: 14 },
      { id: 'liver', x: 84, y: 130, r: 14 },
      { id: 'kidneys', x: 114, y: 140, r: 12 },
      { id: 'microbiome', x: 100, y: 162, r: 14 },
      { id: 'immune', x: 70, y: 92, r: 12 },
      { id: 'musculoskeletal', x: 100, y: 240, r: 18 }
    ];

    for (const t of organTargets) {
      const dist = Math.sqrt((x - t.x) ** 2 + (y - t.y) ** 2);
      if (dist <= t.r) {
        sound.playClick(600);
        onSelectOrgan(t.id);
        break;
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    // Refined, purposeful blood corpuscles along vascular path
    // 4 Arterial (oxygen-rich crimson) flowing downward, 4 Venous (oxygen-depleted blue) flowing upward
    const arterialCorpuscles = [0, 0.25, 0.5, 0.75].map(offset => ({ progress: offset, speed: 0.007 }));
    const venousCorpuscles = [0.12, 0.37, 0.62, 0.87].map(offset => ({ progress: offset, speed: 0.007 }));

    const render = () => {
      time += 0.04;
      ctx.clearRect(0, 0, 200, 320);
      ctx.imageSmoothingEnabled = false;

      // 1. Draw Retro Pixel Human Silhouette
      ctx.fillStyle = '#090d16';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;

      // Cranium
      ctx.beginPath();
      ctx.arc(100, 42, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cervical Neck
      ctx.fillRect(94, 62, 12, 10);

      // Thorax / Chest
      ctx.beginPath();
      ctx.roundRect(66, 72, 68, 108, 8);
      ctx.fill();
      ctx.stroke();

      // Abdomen / Pelvis
      ctx.fillRect(72, 180, 56, 26);

      // Lower Extremities (Legs)
      ctx.fillRect(74, 206, 18, 90);
      ctx.fillRect(108, 206, 18, 90);

      // Upper Extremities (Arms)
      ctx.fillRect(46, 76, 16, 85);
      ctx.fillRect(138, 76, 16, 85);

      // 2. Vascular Tree Channels (Arterial Aorta & Vena Cava)
      ctx.strokeStyle = '#ef444440';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(102, 115);
      ctx.lineTo(102, 200);
      ctx.stroke();

      ctx.strokeStyle = '#38bdf840';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(96, 115);
      ctx.lineTo(96, 200);
      ctx.stroke();

      // Branching carotid arteries to brain
      ctx.strokeStyle = '#ef444430';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(100, 95);
      ctx.lineTo(100, 58);
      ctx.stroke();

      // 3. Clean, Smooth Vascular Blood Corpuscles (No erratic scattering)
      // Arterial flow down aorta
      arterialCorpuscles.forEach(c => {
        c.progress = (c.progress + c.speed) % 1;
        const cy = 115 + c.progress * 85;
        ctx.fillStyle = '#f87171';
        ctx.fillRect(101, Math.floor(cy), 3, 3);
      });

      // Venous flow up vena cava
      venousCorpuscles.forEach(c => {
        c.progress = (c.progress + c.speed) % 1;
        const cy = 200 - c.progress * 85;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(95, Math.floor(cy), 3, 3);
      });

      // 4. Anatomical Organs Visualizer

      // BRAIN (Cortical Gyri)
      const brainUnlocked = organs.find(o => o.id === 'brain')?.level || 0;
      const isBrainSelected = selectedOrganId === 'brain';
      ctx.fillStyle = brainUnlocked ? (isBrainSelected ? '#e9d5ff' : '#c084fc') : '#334155';
      ctx.beginPath();
      ctx.arc(95, 38, 9, 0, Math.PI * 2);
      ctx.arc(105, 38, 9, 0, Math.PI * 2);
      ctx.arc(100, 44, 8, 0, Math.PI * 2);
      ctx.fill();
      if (brainUnlocked) {
        ctx.strokeStyle = '#ffffffaa';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(100, 30);
        ctx.lineTo(100, 48);
        ctx.stroke();
      }

      // LUNGS (Bilateral Pulmonary Lobes)
      const lungsUnlocked = organs.find(o => o.id === 'lungs')?.level || 0;
      const isLungsSelected = selectedOrganId === 'lungs';
      ctx.fillStyle = lungsUnlocked ? (isLungsSelected ? '#bae6fd' : '#38bdf8') : '#334155';
      // Left Lung Lobe
      ctx.beginPath();
      ctx.roundRect(75, 86, 12, 24, 4);
      ctx.fill();
      // Right Lung Lobe
      ctx.beginPath();
      ctx.roundRect(114, 86, 12, 24, 4);
      ctx.fill();

      // LIVER (Hepatic Wedge)
      const liverUnlocked = organs.find(o => o.id === 'liver')?.level || 0;
      const isLiverSelected = selectedOrganId === 'liver';
      ctx.fillStyle = liverUnlocked ? (isLiverSelected ? '#fef08a' : '#eab308') : '#334155';
      ctx.beginPath();
      ctx.moveTo(76, 132);
      ctx.lineTo(94, 126);
      ctx.lineTo(94, 138);
      ctx.closePath();
      ctx.fill();

      // KIDNEYS (Bilateral Nephron Beans)
      const kidneysUnlocked = organs.find(o => o.id === 'kidneys')?.level || 0;
      const isKidneysSelected = selectedOrganId === 'kidneys';
      ctx.fillStyle = kidneysUnlocked ? (isKidneysSelected ? '#a7f3d0' : '#10b981') : '#334155';
      // Left Kidney
      ctx.fillRect(86, 142, 6, 9);
      // Right Kidney
      ctx.fillRect(112, 142, 6, 9);

      // GUT MICROBIOME (Enteric Peristaltic Loop)
      const gutUnlocked = organs.find(o => o.id === 'microbiome')?.level || 0;
      const isGutSelected = selectedOrganId === 'microbiome';
      ctx.strokeStyle = gutUnlocked ? (isGutSelected ? '#fed7aa' : '#fb923c') : '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(100, 164, 8, 0, Math.PI);
      ctx.stroke();

      // IMMUNE LYMPH BASTION (Spleen / Lymph node)
      const immuneUnlocked = organs.find(o => o.id === 'immune')?.level || 0;
      const isImmuneSelected = selectedOrganId === 'immune';
      ctx.fillStyle = immuneUnlocked ? (isImmuneSelected ? '#a5f3fc' : '#06b6d4') : '#334155';
      ctx.beginPath();
      ctx.arc(69, 94, 5, 0, Math.PI * 2);
      ctx.fill();

      // SKELETON (Pelvic Mineral Matrix)
      const skelUnlocked = organs.find(o => o.id === 'musculoskeletal')?.level || 0;
      const isSkelSelected = selectedOrganId === 'musculoskeletal';
      ctx.strokeStyle = skelUnlocked ? (isSkelSelected ? '#fecdd3' : '#f43f5e') : '#334155';
      ctx.lineWidth = 2;
      ctx.strokeRect(78, 206, 10, 80);
      ctx.strokeRect(112, 206, 10, 80);

      // ==========================================
      // 5. AUTHENTIC RETRO PIXEL BEATING HEART
      // ==========================================
      const heartUnlocked = organs.find(o => o.id === 'heart')?.level || 0;
      const isHeartSelected = selectedOrganId === 'heart';

      // Physiological double-beat (lub-dub systole/diastole)
      const lub = Math.max(0, Math.sin(time * 5)) ** 3;
      const dub = Math.max(0, Math.sin(time * 5 - 0.5)) ** 3 * 0.7;
      const cardiacBeatScale = heartUnlocked ? 1 + (lub + dub) * 0.18 : 1;

      ctx.save();
      ctx.translate(102, 108);
      ctx.scale(cardiacBeatScale, cardiacBeatScale);

      // Halo glow on contraction
      if (heartUnlocked && (lub > 0.3 || dub > 0.3)) {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 3;
        ctx.strokeRect(-12, -12, 24, 24);
      }

      // Draw Anatomical Pixel Heart
      const heartColor = heartUnlocked ? (isHeartSelected ? '#f87171' : '#ef4444') : '#475569';
      const shadowColor = heartUnlocked ? '#991b1b' : '#1e293b';

      // Aorta & Vena Cava arch roots at top
      ctx.fillStyle = heartUnlocked ? '#fca5a5' : '#64748b';
      ctx.fillRect(-4, -13, 4, 4); // Aorta arch
      ctx.fillStyle = heartUnlocked ? '#38bdf8' : '#475569';
      ctx.fillRect(1, -12, 3, 3);  // Superior vena cava

      // Heart Left & Right Atria / Ventricles (Pixel heart shape)
      ctx.fillStyle = heartColor;
      // Top two lobes
      ctx.fillRect(-8, -9, 7, 6);
      ctx.fillRect(1, -9, 7, 6);
      // Main muscular mid-body
      ctx.fillRect(-9, -3, 18, 8);
      // Lower conical ventricular apex
      ctx.fillRect(-7, 5, 14, 5);
      ctx.fillRect(-4, 10, 8, 4);
      ctx.fillRect(-1, 14, 3, 3); // Apex tip pointing slightly left

      // Interior shadow / muscle shading
      ctx.fillStyle = shadowColor;
      ctx.fillRect(2, -2, 6, 7);
      ctx.fillRect(0, 5, 6, 4);

      // Selected ring outline
      if (isHeartSelected) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-11, -11, 22, 28);
      }

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [organs, selectedOrganId]);

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-950/80 border border-slate-800 rounded-lg">
      <div className="text-[11px] font-pixel text-slate-300 mb-2 uppercase tracking-wide">
        Anatomical Biome Map
      </div>
      <canvas
        ref={canvasRef}
        width={200}
        height={320}
        onClick={handleCanvasClick}
        className="w-48 h-72 pixelated select-none cursor-pointer transition-transform active:scale-[0.99]"
        title="Click an organ to inspect and synthesize"
      />
      <div className="text-[10px] text-slate-400 font-pixel mt-2 text-center">
        Tap Any Organ to Synthesize
      </div>
    </div>
  );
};
