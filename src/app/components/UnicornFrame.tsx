'use client';

import { useEffect, useRef } from 'react';

interface UnicornFrameProps {
  mode?: 'hero' | 'editor';
  className?: string;
}

const CHARS = ['A', 'a', 'F', 'N', 'T', '0', '1', ':', 'I', 'X', 'S', 'Y'];

export function UnicornFrame({ mode = 'editor', className = '' }: UnicornFrameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.66, y: 0.24, active: false });
  const smoothPointerRef = useRef({ x: 0.66, y: 0.24 });
  const modeRef = useRef(mode);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= -0.05 && nx <= 1.05 && ny >= -0.05 && ny <= 1.05) {
        pointerRef.current.x = Math.min(1, Math.max(0, nx));
        pointerRef.current.y = Math.min(1, Math.max(0, ny));
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    const monoFamily =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--font-jetbrains-mono')
        .trim() || 'ui-monospace, monospace';

    const startTime = performance.now();

    const draw = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      const t = prefersReduced ? 0 : (now - startTime) * 0.001;
      const isHero = modeRef.current === 'hero';
      const isMobile = width < 640;

      const orbitX = isMobile
        ? 0.58 + Math.cos(t * 0.44) * 0.2
        : 0.58 + Math.cos(t * 0.44) * 0.22;
      const orbitY = isMobile
        ? 0.19 + Math.sin(t * 0.6) * 0.08
        : 0.24 + Math.sin(t * 0.6) * 0.12;

      const targetX = pointerRef.current.active && !isMobile ? pointerRef.current.x : orbitX;
      const targetY = pointerRef.current.active && !isMobile ? pointerRef.current.y : orbitY;

      smoothPointerRef.current.x += (targetX - smoothPointerRef.current.x) * 0.035;
      smoothPointerRef.current.y += (targetY - smoothPointerRef.current.y) * 0.035;

      const hx = smoothPointerRef.current.x * width;
      const hy = smoothPointerRef.current.y * height;
      const tailX = (smoothPointerRef.current.x - 0.26) * width;
      const tailY = (smoothPointerRef.current.y + 0.16) * height;

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#040407';
      ctx.fillRect(0, 0, width, height);

      const sweepScale = isHero ? 0.9 : 0.45;

      // Electric Blue / Cyan sweep
      const gHead = ctx.createRadialGradient(
        hx,
        hy,
        4,
        hx - width * 0.06,
        hy + height * 0.04,
        Math.max(width, height) * (isMobile ? 0.58 : 0.42)
      );
      gHead.addColorStop(0, `rgba(147, 197, 253, ${(0.14 * sweepScale).toFixed(3)})`);
      gHead.addColorStop(0.24, `rgba(59, 130, 246, ${(0.08 * sweepScale).toFixed(3)})`);
      gHead.addColorStop(0.58, `rgba(29, 78, 216, ${(0.025 * sweepScale).toFixed(3)})`);
      gHead.addColorStop(1, 'rgba(4, 4, 7, 0)');
      ctx.fillStyle = gHead;
      ctx.fillRect(0, 0, width, height);

      const gTail = ctx.createRadialGradient(
        tailX,
        tailY,
        8,
        tailX,
        tailY,
        Math.max(width, height) * 0.42
      );
      gTail.addColorStop(0, `rgba(37, 99, 235, ${(0.05 * sweepScale).toFixed(3)})`);
      gTail.addColorStop(0.55, `rgba(30, 58, 138, ${(0.015 * sweepScale).toFixed(3)})`);
      gTail.addColorStop(1, 'rgba(4, 4, 7, 0)');
      ctx.fillStyle = gTail;
      ctx.fillRect(0, 0, width, height);

      const step = isMobile ? 10 : 11;
      const fontSize = isMobile ? 8 : 9;
      ctx.font = `500 ${fontSize}px ${monoFamily}, ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const cols = Math.floor(width / step);
      const rows = Math.floor(height / step);
      const offsetX = (width - cols * step) * 0.5;
      const offsetY = (height - rows * step) * 0.5;
      const edgeDepth = isMobile ? 3 : 4;
      const phaseShift = Math.floor(t * 2.2);

      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * step + step * 0.5;
        const dyEdge = Math.min(r, rows - 1 - r);
        for (let c = 0; c < cols; c++) {
          const dxEdge = Math.min(c, cols - 1 - c);
          const edgeDist = Math.min(dxEdge, dyEdge);
          const x = offsetX + c * step + step * 0.5;
          const inEdge = edgeDist < edgeDepth;

          let alpha = 0;
          let rgb = '59, 130, 246';

          if (inEdge) {
            const perimCoord = c * 0.14 + r * 0.18 - t * 1.15;
            const wave = 0.5 + 0.5 * Math.sin(perimCoord);
            const falloff = (edgeDepth - edgeDist) / edgeDepth;
            const baseEdgeAlpha = (isHero ? 0.56 : 0.46) * Math.pow(falloff, 1.6);
            alpha = baseEdgeAlpha * (0.7 + 0.45 * wave);

            if (r < edgeDepth || r >= rows - edgeDepth) {
              if (wave > 0.68) rgb = '191, 219, 254';
              else if (wave > 0.34) rgb = '96, 165, 250';
              else rgb = '56, 189, 248';
            } else {
              rgb = wave > 0.48 ? '59, 130, 246' : '99, 102, 241';
            }
          }

          const rx = (x - hx) / (width * (isMobile ? 0.34 : 0.22));
          const ry = (y - hy) / (height * (isMobile ? 0.24 : 0.32));
          const dHead = Math.hypot(rx, ry);

          if (dHead < 1.12) {
            const wakeIntensity =
              Math.pow(Math.max(0, 1 - dHead / 1.12), 1.45) * (isHero ? 0.32 : 0.15);
            if (wakeIntensity > alpha) {
              alpha = wakeIntensity;
              rgb =
                dHead < 0.38
                  ? '219, 234, 254'
                  : dHead < 0.72
                  ? '96, 165, 250'
                  : '37, 99, 235';
            }
          }

          if (alpha > 0.035) {
            const idx = (c * 3 + r * 5 + (dHead < 0.55 ? phaseShift : 0)) % CHARS.length;
            const ch = dHead < 0.42 ? CHARS[(idx + 2) % CHARS.length] : CHARS[idx];
            ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.92, alpha).toFixed(2)})`;
            ctx.fillText(ch, x, y);
          }
        }
      }

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, width - 1, height - 1);

      ctx.restore();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
