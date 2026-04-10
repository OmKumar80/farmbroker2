import { useEffect, useRef, useCallback } from "react";

const EMOJIS = ["🍎", "🥦", "🌽", "🥕", "🌾", "🍅"];
const PER_STRAND = 50;
const AMPLITUDE = 100;

function getPos(index: number, phase: number, time: number, w: number, h: number) {
  const t = ((index / PER_STRAND) + time * 0.08) % 1;
  const sineVal = Math.sin(t * Math.PI * 6 + time * 2 + phase);
  const perpX = sineVal * AMPLITUDE * 0.5;
  const perpY = sineVal * AMPLITUDE * 0.5;
  const x = (t * 1.2 - 0.1) * w + perpX;
  const y = ((1 - t) * 1.2 - 0.1) * h + perpY;
  return { x, y, sineVal };
}

const AgriDNA = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef(0);
  const rafRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    ctx.clearRect(0, 0, w, h);
    const time = timeRef.current;

    // Draw connectors
    for (let i = 0; i < PER_STRAND; i++) {
      const a = getPos(i, 0, time, w, h);
      const b = getPos(i, Math.PI, time, w, h);
      const avgDepth = ((a.sineVal + 1) / 2 + (b.sineVal + 1) / 2) / 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = `rgba(59, 122, 58, ${0.12 + (1 - avgDepth) * 0.2})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Draw icons - back layer first, then front
    const items: { x: number; y: number; sineVal: number; emoji: string }[] = [];
    for (let s = 0; s < 2; s++) {
      const phase = s === 0 ? 0 : Math.PI;
      for (let i = 0; i < PER_STRAND; i++) {
        const { x, y, sineVal } = getPos(i, phase, time, w, h);
        items.push({ x, y, sineVal, emoji: EMOJIS[(i + s * 3) % EMOJIS.length] });
      }
    }
    // Sort: back (high sineVal) first, front (low sineVal) last
    items.sort((a, b) => b.sineVal - a.sineVal);

    for (const item of items) {
      const depth = (item.sineVal + 1) / 2; // 0=front, 1=back
      const scale = 1.1 - depth * 0.45;
      const opacity = 0.85 - depth * 0.5;
      const blur = depth * 2;
      const fontSize = 18 * scale;

      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.filter = blur > 0.1 ? `blur(${blur}px)` : "none";

      // Glow
      const glowIntensity = (1 - depth) * 0.6;
      if (glowIntensity > 0.05) {
        ctx.shadowColor = `rgba(120, 255, 100, ${glowIntensity})`;
        ctx.shadowBlur = 12 + (1 - depth) * 10;
      }

      ctx.font = `${fontSize}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.emoji, item.x, item.y);
      ctx.restore();
    }
  }, []);

  useEffect(() => {
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      timeRef.current += dt * 0.6;
      draw();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
};

export default AgriDNA;
