'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, className = '', delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { el.dataset.in = ''; return; }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { el.dataset.in = ''; io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const props = { className: `syn-rv ${className}`, style: { '--d': `${delay}ms` } as React.CSSProperties };
  return as === 'li'
    ? <li ref={ref as React.RefObject<HTMLLIElement>} {...props}>{children}</li>
    : <div ref={ref as React.RefObject<HTMLDivElement>} {...props}>{children}</div>;
}
