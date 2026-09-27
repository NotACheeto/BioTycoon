import React, { useRef, useEffect } from 'react';

interface DnaCanvasProps {
  rebirthCount: number;
}

export const DnaCanvas: React.FC<DnaCanvasProps> = ({ rebirthCount }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angle = 0;
    const speed = 0.03 + Math.min(0.06, rebirthCount * 0.008);

    const basePairColors = [
      { a: '#ef4444', b: '#38bdf8' }, // A - T (Red - Cyan)
      { a: '#10b981', b: '#facc15' }, // G - C (Green - Yellow)
      { a: '#c084fc', b: '#f43f5e' }  // Synthetic (Purple - Rose)
    ];

    const render = () => {
      angle += speed;
      ctx.clearRect(0, 0, 160, 220);
      ctx.imageSmoothingEnabled = false;

      const centerX = 80;
      const numNodes = 14;
      const verticalSpacing = 14;

      for (let i = 0; i < numNodes; i++) {
        const y = 20 + i * verticalSpacing;
        const currentAngle = angle + (i * 0.45);
        const sinVal = Math.sin(currentAngle);
        const cosVal = Math.cos(currentAngle);

        const strand1X = centerX + sinVal * 45;
        const strand2X = centerX - sinVal * 45;
        const zIndex = cosVal; // Depth indicator

        const pairColor = basePairColors[i % basePairColors.length];

        // Draw connecting base pair ladder bar
        ctx.strokeStyle = zIndex > 0 ? '#475569' : '#1e293b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(strand1X, y);
        ctx.lineTo(strand2X, y);
        ctx.stroke();

        // Base Pair Beads (Nucleotides)
        const midX = (strand1X + strand2X) / 2;
        // Left nucleotide
        ctx.fillStyle = pairColor.a;
        ctx.fillRect(Math.floor((strand1X + midX) / 2 - 2), y - 2, 4, 4);

        // Right nucleotide
        ctx.fillStyle = pairColor.b;
        ctx.fillRect(Math.floor((strand2X + midX) / 2 - 2), y - 2, 4, 4);

        // Outer Sugar-Phosphate Backbone Node 1
        const size1 = zIndex > 0 ? 5 : 4;
        ctx.fillStyle = zIndex > 0 ? '#a855f7' : '#581c87';
        ctx.fillRect(Math.floor(strand1X - size1 / 2), Math.floor(y - size1 / 2), size1, size1);

        // Outer Sugar-Phosphate Backbone Node 2
        const size2 = zIndex <= 0 ? 5 : 4;
        ctx.fillStyle = zIndex <= 0 ? '#06b6d4' : '#164e63';
        ctx.fillRect(Math.floor(strand2X - size2 / 2), Math.floor(y - size2 / 2), size2, size2);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [rebirthCount]);

  return (
    <div className="flex flex-col items-center justify-center p-3 bg-slate-950/80 border border-purple-500/30 rounded-lg">
      <canvas
        ref={canvasRef}
        width={160}
        height={220}
        className="w-36 h-48 pixelated select-none"
      />
      <div className="text-[10px] font-pixel text-purple-300 mt-2 text-center tracking-wider">
        Cellular Genome Helix
      </div>
    </div>
  );
};
