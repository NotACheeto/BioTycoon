import React, { useRef, useEffect } from 'react';

interface CellCanvasProps {
  pulseTrigger: number;
  mitochondriaCount: number;
  ribosomeCount: number;
  comboCount: number;
}

export const CellCanvas: React.FC<CellCanvasProps> = ({
  pulseTrigger,
  mitochondriaCount,
  ribosomeCount,
  comboCount
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const clickTimeRef = useRef<number>(0);
  const prevTriggerRef = useRef<number>(pulseTrigger);

  // Update animation timestamp when pulseTrigger changes
  if (pulseTrigger !== prevTriggerRef.current) {
    prevTriggerRef.current = pulseTrigger;
    clickTimeRef.current = performance.now();
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    // Floating cytoplasmic organelles
    const organelleDots: { x: number; y: number; vx: number; vy: number; color: string; size: number }[] = [];
    const count = Math.min(28, 6 + Math.floor(ribosomeCount / 5) + Math.floor(mitochondriaCount / 2));
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 18 + Math.random() * 50;
      organelleDots.push({
        x: 100 + Math.cos(angle) * dist,
        y: 100 + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        color: i % 3 === 0 ? '#f97316' : i % 3 === 1 ? '#38bdf8' : '#ec4899',
        size: i % 3 === 0 ? 5 : 3
      });
    }

    const render = () => {
      time += 0.05;
      const now = performance.now();
      const elapsedSinceClick = now - clickTimeRef.current;
      const animDuration = 200; // 200ms snappy mitosis animation
      const isMitosisActive = elapsedSinceClick < animDuration;
      
      // Calculate mitosis division pinch progress (0 -> 1 -> 0)
      const animProgress = isMitosisActive ? elapsedSinceClick / animDuration : 1;
      const pinchFactor = isMitosisActive ? Math.sin(animProgress * Math.PI) : 0;

      ctx.clearRect(0, 0, 200, 200);
      ctx.imageSmoothingEnabled = false;

      const centerX = 100;
      const centerY = 100;
      const idlePulse = Math.sin(time * 2.5) * 2 + (comboCount > 0 ? Math.min(5, comboCount * 0.4) : 0);

      // Biological Mitosis Cleavage Furrow & Elongation
      // During telophase / cytokinesis: cell stretches horizontally and pinches vertically
      const rx = 76 + idlePulse + (pinchFactor * 16); // Horizontal elongation
      const ry = 76 + idlePulse - (pinchFactor * 18); // Vertical constriction

      // Cytokinesis Cleavage Furrow Membrane (Hourglass pinch effect)
      ctx.save();
      ctx.beginPath();
      if (pinchFactor > 0.05) {
        // Draw pinched cytokinesis daughter lobules
        const waistPinch = pinchFactor * 24;
        const leftCenterX = centerX - (pinchFactor * 20);
        const rightCenterX = centerX + (pinchFactor * 20);
        const lobeRadius = 45 + idlePulse * 0.5;

        // Path of twin daughter cell lobes connected by cleavage furrow
        ctx.beginPath();
        ctx.arc(leftCenterX, centerY, lobeRadius, Math.PI * 0.25, Math.PI * 1.75);
        ctx.bezierCurveTo(
          centerX - 5, centerY - lobeRadius + waistPinch,
          centerX + 5, centerY - lobeRadius + waistPinch,
          rightCenterX + lobeRadius * Math.cos(Math.PI * 1.25), centerY + lobeRadius * Math.sin(Math.PI * 1.25)
        );
        ctx.arc(rightCenterX, centerY, lobeRadius, Math.PI * 1.25, Math.PI * 0.75);
        ctx.bezierCurveTo(
          centerX + 5, centerY + lobeRadius - waistPinch,
          centerX - 5, centerY + lobeRadius - waistPinch,
          leftCenterX + lobeRadius * Math.cos(Math.PI * 0.75), centerY + lobeRadius * Math.sin(Math.PI * 0.75)
        );
        ctx.closePath();
      } else {
        // Normal rounded cell membrane
        ctx.ellipse(centerX, centerY, Math.max(10, rx), Math.max(10, ry), 0, 0, Math.PI * 2);
      }

      // Cytoplasm fill gradient
      const grad = ctx.createRadialGradient(centerX, centerY, 8, centerX, centerY, 82);
      grad.addColorStop(0, '#0e2d4d');
      grad.addColorStop(0.7, '#071729');
      grad.addColorStop(1, '#020617');
      ctx.fillStyle = grad;
      ctx.fill();

      // Outer membrane stroke
      ctx.strokeStyle = pinchFactor > 0.1 ? '#22d3ee' : '#06b6d4';
      ctx.lineWidth = pinchFactor > 0.1 ? 3 : 2.5;
      ctx.stroke();
      ctx.restore();

      // Mitotic Spindle Microtubules (During active division)
      if (pinchFactor > 0.1) {
        const leftPoleX = centerX - 42;
        const rightPoleX = centerX + 42;

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1;
        for (let i = -16; i <= 16; i += 8) {
          ctx.beginPath();
          ctx.moveTo(leftPoleX, centerY + i * 0.4);
          ctx.lineTo(centerX, centerY + i);
          ctx.lineTo(rightPoleX, centerY + i * 0.4);
          ctx.stroke();
        }

        // Aster Centrosome Centrioles at Poles
        ctx.fillStyle = '#facc15';
        ctx.fillRect(leftPoleX - 2, centerY - 2, 4, 4);
        ctx.fillRect(rightPoleX - 2, centerY - 2, 4, 4);
      }

      // Nucleus / Sister Nuclei (Mitotic Separation)
      if (pinchFactor > 0.1) {
        // Two daughter nuclei pulling apart to left and right poles
        const sep = pinchFactor * 22;
        const nRadius = 16;

        // Left Sister Nucleus
        ctx.fillStyle = '#8b5cf6';
        ctx.beginPath();
        ctx.arc(centerX - sep, centerY, nRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(centerX - sep - 2, centerY - 2, 5, 0, Math.PI * 2);
        ctx.fill();

        // Right Sister Nucleus
        ctx.fillStyle = '#8b5cf6';
        ctx.beginPath();
        ctx.arc(centerX + sep, centerY, nRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(centerX + sep + 2, centerY - 2, 5, 0, Math.PI * 2);
        ctx.fill();

        // Chromosome chromatids pulling apart
        ctx.fillStyle = '#ffffff';
        for (let j = -8; j <= 8; j += 4) {
          ctx.fillRect(centerX - sep + 4, centerY + j, 2, 2);
          ctx.fillRect(centerX + sep - 4, centerY + j, 2, 2);
        }
      } else {
        // Resting Interphase Nucleus
        const nucleusRadius = 22 + Math.sin(time * 3) * 1.5;
        ctx.fillStyle = '#8b5cf6';
        ctx.beginPath();
        ctx.arc(centerX, centerY, nucleusRadius, 0, Math.PI * 2);
        ctx.fill();

        // Nucleolus (DNA Core)
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(centerX - 4, centerY - 4, 7, 0, Math.PI * 2);
        ctx.fill();

        // Chromatin strands
        ctx.fillStyle = '#ffffff';
        for (let i = -8; i <= 8; i += 4) {
          const py = centerY + Math.sin(time * 4 + i) * 5;
          ctx.fillRect(centerX + i, py, 2, 2);
        }
      }

      // Draw floating cytoplasmic organelles
      organelleDots.forEach((dot) => {
        dot.x += dot.vx;
        dot.y += dot.vy;

        // Keep inside cell boundaries
        const dx = dot.x - centerX;
        const dy = dot.y - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 62 || dist < 24) {
          dot.vx *= -1;
          dot.vy *= -1;
        }

        ctx.fillStyle = dot.color;
        ctx.fillRect(Math.floor(dot.x), Math.floor(dot.y), dot.size, dot.size);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [ribosomeCount, mitochondriaCount, comboCount]);

  return (
    <div className="relative flex items-center justify-center p-2">
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        className="w-48 h-48 pixelated transition-transform active:scale-95 duration-75 select-none"
      />
    </div>
  );
};
