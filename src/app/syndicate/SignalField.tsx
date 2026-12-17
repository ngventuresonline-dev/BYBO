'use client';

import { useEffect, useRef } from 'react';

/**
 * The hero's moving network: nodes drift, nearby ones link up, and pulses
 * travel along the links. Follows the pointer gently. Static under
 * prefers-reduced-motion.
 */
export function SignalField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };
    type Node = { x: number; y: number; vx: number; vy: number; r: number; hot: boolean };
    let nodes: Node[] = [];
    type Pulse = { a: number; b: number; t: number; s: number };
    let pulses: Pulse[] = [];

    const css = getComputedStyle(canvas);
    const ink = css.getPropertyValue('--syn-line-rgb').trim() || '160,180,255';
    const hot = css.getPropertyValue('--syn-hot-rgb').trim() || '255,140,90';

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas!.width = w * dpr; canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(38, (w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.6, hot: Math.random() < 0.08,
      }));
      pulses = [];
    }

    const link = Math.min(170, Math.max(110, window.innerWidth / 9));

    function frame() {
      ctx!.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduce) { n.x += n.vx; n.y += n.vy; }
        if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20;
        const dx = n.x - mouse.x, dy = n.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140 && d > 0) { n.x += (dx / d) * 0.6; n.y += (dy / d) * 0.6; }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx!.strokeStyle = `rgba(${ink},${(1 - d / link) * 0.32})`;
            ctx!.lineWidth = 0.7;
            ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
            if (!reduce && pulses.length < 14 && Math.random() < 0.0009) pulses.push({ a: i, b: j, t: 0, s: 0.008 + Math.random() * 0.012 });
          }
        }
      }
      pulses = pulses.filter((p) => {
        p.t += p.s;
        const a = nodes[p.a], b = nodes[p.b];
        if (!a || !b || p.t >= 1 || Math.hypot(a.x - b.x, a.y - b.y) > link) return false;
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        const g = ctx!.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, `rgba(${hot},0.95)`); g.addColorStop(1, `rgba(${hot},0)`);
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.arc(x, y, 9, 0, Math.PI * 2); ctx!.fill();
        return true;
      });
      for (const n of nodes) {
        ctx!.fillStyle = n.hot ? `rgba(${hot},0.95)` : `rgba(${ink},0.8)`;
        ctx!.beginPath(); ctx!.arc(n.x, n.y, n.hot ? n.r + 1.2 : n.r, 0, Math.PI * 2); ctx!.fill();
      }
      if (!reduce) raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = mouse.y = -9999; };
    resize(); frame();
    const ro = new ResizeObserver(() => { resize(); if (reduce) frame(); });
    ro.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !reduce) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', onVis);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  return <canvas ref={ref} className="syn-field" aria-hidden />;
}
