'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * The page's illustrations: isometric models built from a few solids, all in one
 * violet range with a single amber accent each. They assemble once when scrolled
 * into view. Without JavaScript or with reduced motion they are simply still.
 */
export type ArtName = 'food' | 'ai' | 'beauty' | 'property' | 'health' | 'logistics' | 'marketing' | 'studio' | 'recurring' | 'equity' | 'checks';

type Tone = [top: string, left: string, right: string];
const PALE: Tone = ['#ffffff', '#e4dcf6', '#cdbfec'];
const GLASS: Tone = ['#d9cbff', '#bfa8fa', '#a48bea'];
const VIOLET: Tone = ['#8f5cff', '#6f35ee', '#5321c4'];
const DEEP: Tone = ['#4a2490', '#35156f', '#260d55'];
const AMBER: Tone = ['#ffd488', '#f0b548', '#cf9129'];
const BG = '#f0ecf8', NIGHT = '#2b105d';

const at = (i: number) => ({ '--i': i }) as CSSProperties;

/** An isometric drawing surface: x runs down-right, y runs down-left, z runs up. */
function iso(ox: number, oy: number, u: number) {
  const n = (v: number) => Math.round(v * 10) / 10;
  const p = (x: number, y: number, z: number) => `${n(ox + (x - y) * 0.866 * u)} ${n(oy + (x + y) * 0.5 * u - z * u)}`;
  const poly = (pts: Array<[number, number, number]>, fill: string, key?: string | number) => <path key={key} d={`M${pts.map((q) => p(...q)).join('L')}z`} fill={fill} />;
  /** Flat shapes lying on a solid's left side (fixed y), right side (fixed x) or top (fixed z). */
  const onLeft = (y: number, x: number, z: number, w: number, h: number, fill: string, key?: string | number) => poly([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], fill, key);
  const onRight = (x: number, y: number, z: number, d: number, h: number, fill: string, key?: string | number) => poly([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]], fill, key);
  const onTop = (z: number, x: number, y: number, w: number, d: number, fill: string, key?: string | number) => poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], fill, key);
  const box = (x: number, y: number, z: number, w: number, d: number, h: number, t: Tone, key?: string | number) => (
    <g key={key}>{onTop(z + h, x, y, w, d, t[0])}{onLeft(y + d, x, z, w, h, t[1])}{onRight(x + w, y, z, d, h, t[2])}</g>
  );
  const drum = (x: number, y: number, z: number, r: number, h: number, t: Tone, key?: string | number) => {
    const [cx, cy] = p(x, y, z).split(' ').map(Number), rx = n(r * 1.2247 * u), ry = n(r * 0.7071 * u), top = n(cy - h * u);
    return <g key={key}><path d={`M${cx - rx} ${top}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${top}z`} fill={t[1]} /><path d={`M${cx} ${top}V${cy + ry}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${top}z`} fill={t[2]} /><ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={t[0]} /></g>;
  };
  const line = (pts: Array<[number, number, number]>) => `M${pts.map((q) => p(...q)).join('L')}`;
  return { p, poly, box, drum, onLeft, onRight, onTop, line };
}
const range = (n: number) => Array.from({ length: n }, (_, k) => k);
const In = ({ i, children }: { i: number; children: ReactNode }) => <g className="a-rise" style={at(i)}>{children}</g>;

const food = (() => {
  const g = iso(190, 88, 8.4);
  return (
    <>
      <rect width="360" height="200" fill={BG} />
      <In i={0}>{g.box(-1, -1, -0.5, 13, 11, 0.5, PALE)}</In>
      <In i={1}>
        {g.box(0, 0, 0, 8.5, 5.5, 5, PALE)}{g.box(0, 0, 5, 8.5, 5.5, 0.6, DEEP)}{g.onTop(5.6, 0.5, 0.5, 7.5, 4.5, VIOLET[2])}
        {g.box(1.2, 1.2, 5.6, 1.6, 1.6, 0.9, PALE)}
        {g.onLeft(5.5, 0.8, 0.9, 4, 2.6, DEEP[1])}{g.onLeft(5.5, 2.7, 0.9, 0.18, 2.6, PALE[1])}{g.onLeft(5.5, 5.7, 0, 1.8, 3.5, VIOLET[1])}
        {g.onRight(8.5, 0.8, 1, 1.6, 2.4, DEEP[2])}{g.onRight(8.5, 3, 1, 1.6, 2.4, DEEP[2])}
      </In>
      <In i={3}>{range(8).map((k) => g.poly([[0.2 + k, 5.5, 4.6], [1.2 + k, 5.5, 4.6], [1.2 + k, 7.1, 3.7], [0.2 + k, 7.1, 3.7]], k % 2 ? PALE[0] : AMBER[1], k))}{g.onLeft(7.1, 0.2, 3.35, 8, 0.35, AMBER[2])}</In>
      <In i={4}>{[[2, 8.3], [5, 8.3], [10, 2], [10, 5]].map(([x, y]) => <g key={`${x}${y}`}>{g.drum(x, y, 0, 0.16, 1, DEEP)}{g.drum(x, y, 1, 0.75, 0.16, VIOLET)}</g>)}</In>
    </>
  );
})();

const ai = (() => {
  const g = iso(180, 94, 9.6);
  const posts = (z: number) => [[0.4, 7.6], [7.6, 0.4], [7.6, 7.6]].map(([x, y]) => <path key={`${x}${y}`} d={g.line([[x, y, z], [x, y, z + 2]])} stroke={GLASS[1]} strokeWidth="1.5" strokeDasharray="3 3" />);
  return (
    <>
      <rect width="360" height="200" fill={NIGHT} />
      <In i={0}>{g.box(0, 0, -1, 8, 8, 0.7, VIOLET)}</In>
      {posts(-0.3)}
      <In i={2}>{g.box(0, 0, 1.7, 8, 8, 0.7, GLASS)}</In>
      {posts(2.4)}
      <In i={4}>
        {g.box(0, 0, 4.4, 8, 8, 0.7, PALE)}
        {range(4).map((k) => <g key={k}>{g.onTop(5.1, 1.5 + k * 1.5, 0.5, 0.2, 7, GLASS[0])}{g.onTop(5.1, 0.5, 1.5 + k * 1.5, 7, 0.2, GLASS[0])}</g>)}
      </In>
      <g className="l-float"><In i={6}>{g.box(2.4, 2.4, 5.1, 3.2, 3.2, 0.8, AMBER)}{g.onTop(5.9, 3.2, 3.2, 1.6, 1.6, AMBER[2])}</In></g>
    </>
  );
})();

const beauty = (() => {
  const g = iso(188, 100, 9);
  return (
    <>
      <rect width="360" height="200" fill={BG} />
      <In i={0}>{g.box(-3, -3, -0.6, 12, 12, 0.6, PALE)}</In>
      <In i={1}>{g.box(-1, -1, 0, 3.6, 3.6, 3, GLASS)}</In>
      <In i={2}>{g.drum(0.8, 0.8, 3, 1, 2.9, DEEP)}{g.drum(0.8, 0.8, 5.9, 0.45, 0.9, AMBER)}</In>
      <In i={3}>{g.box(4, -1.6, 0, 3.4, 3.4, 1.5, VIOLET)}{g.box(4.9, -0.8, 1.5, 1.7, 1.7, 2.6, PALE)}{g.onLeft(0.9, 5.25, 2.2, 1, 1.2, VIOLET[1])}</In>
      <In i={4}>{g.box(-2, 4.2, 0, 3.4, 3.4, 1, DEEP)}{g.drum(-0.3, 5.9, 1, 1.15, 1, PALE)}{g.drum(-0.3, 5.9, 2, 1.2, 0.5, VIOLET)}</In>
      <In i={5}>{g.drum(5.2, 5.2, 0, 1.3, 0.9, GLASS)}{g.drum(5.2, 5.2, 0.9, 1.35, 0.45, DEEP)}</In>
    </>
  );
})();

const property = (() => {
  const g = iso(184, 112, 7.5);
  const tower = (x: number, y: number, w: number, d: number, h: number, t: Tone, win: string, i: number) => (
    <In i={i}>
      {g.box(x, y, 0, w, d, h, t)}{g.onTop(h, x + 0.5, y + 0.5, w - 1, d - 1, t[1])}
      {range(Math.floor(h - 0.6)).map((k) => <g key={k}>{g.onLeft(y + d, x + 0.4, 0.6 + k, w - 0.8, 0.45, win)}{g.onRight(x + w, y + 0.4, 0.6 + k, d - 0.8, 0.45, win)}</g>)}
    </In>
  );
  return (
    <>
      <rect width="360" height="200" fill={BG} />
      <In i={0}>{g.box(-2, -2, -0.5, 13, 13, 0.5, PALE)}{g.onTop(0, 4.2, -2, 0.9, 13, GLASS[0])}{g.onTop(0, -2, 4.2, 13, 0.9, GLASS[0])}</In>
      {tower(0, 0, 3.6, 3.6, 11, DEEP, GLASS[1], 1)}
      {tower(5.8, -0.6, 3.6, 3.6, 7, VIOLET, PALE[1], 2)}
      {tower(-0.8, 5.8, 3.8, 3.6, 5, GLASS, DEEP[1], 3)}
      {tower(5.8, 5.8, 3.6, 3.6, 3, AMBER, DEEP[1], 4)}
    </>
  );
})();

const health = (() => {
  const g = iso(186, 82, 8.8);
  const win = (y: number, x: number, c: number) => range(c).map((k) => g.onLeft(y, x + 0.4 + k * 1.1, 0.9, 0.65, 1.3, DEEP[1], k));
  return (
    <>
      <rect width="360" height="200" fill={BG} />
      <In i={0}>{g.box(-1, -1, -0.5, 12, 12, 0.5, PALE)}</In>
      <In i={1}>{g.box(3.3, 0.2, 0, 3.4, 3.1, 3, VIOLET)}</In>
      <In i={2}>{g.box(0.2, 3.3, 0, 9.6, 3.4, 3, VIOLET)}{win(6.7, 0.1, 3)}{win(6.7, 6.6, 3)}{range(3).map((k) => g.onRight(9.8, 3.6 + k * 1.1, 0.9, 0.65, 1.3, GLASS[0], k))}</In>
      <In i={3}>{g.box(3.3, 6.7, 0, 3.4, 3.1, 3, VIOLET)}{g.onRight(6.7, 7.1, 0.9, 0.7, 1.3, GLASS[0])}{g.onRight(6.7, 8.4, 0.9, 0.7, 1.3, GLASS[0])}{g.onLeft(9.8, 4.2, 0, 1.6, 2.1, PALE[0])}</In>
      <In i={4}>{g.poly([[3.9, 0.8, 3], [6.1, 0.8, 3], [6.1, 3.9, 3], [9.2, 3.9, 3], [9.2, 6.1, 3], [6.1, 6.1, 3], [6.1, 9.2, 3], [3.9, 9.2, 3], [3.9, 6.1, 3], [0.8, 6.1, 3], [0.8, 3.9, 3], [3.9, 3.9, 3]], PALE[0])}</In>
      <In i={5}>{g.box(3.7, 9.8, 2.2, 2.6, 1, 0.3, AMBER)}</In>
    </>
  );
})();

const logistics = (() => {
  const g = iso(176, 100, 8.8);
  const crate = (x: number, y: number, z: number, t: Tone, i: number) => (
    <In key={`${x}${y}${z}`} i={i}>{g.box(x, y, z, 8.4, 2.5, 2.5, t)}{range(10).map((k) => g.onLeft(y + 2.5, x + 0.45 + k * 0.78, z + 0.3, 0.2, 1.9, t[2], k))}{g.onRight(x + 8.4, y + 0.3, z + 0.3, 0.85, 1.9, t[1])}{g.onRight(x + 8.4, y + 1.35, z + 0.3, 0.85, 1.9, t[1])}</In>
  );
  return (
    <>
      <rect width="360" height="200" fill={NIGHT} />
      <In i={0}>{g.box(-1.2, -1.2, -0.5, 11, 11.2, 0.5, DEEP)}</In>
      {crate(0, 0, 0, VIOLET, 1)}{crate(0, 0, 2.6, PALE, 2)}{crate(0, 0, 5.2, GLASS, 3)}
      {crate(0, 3.1, 0, GLASS, 3)}{crate(0, 3.1, 2.6, AMBER, 4)}
      {crate(0, 6.2, 0, PALE, 5)}
    </>
  );
})();

const marketing = (() => {
  const g = iso(176, 86, 9);
  const board = (x: number, y: number, h: number, t: Tone, ink: string, i: number) => (
    <In i={i}>{g.box(x + 1.3, y + 0.1, 0, 0.4, 0.4, 2.2, DEEP)}{g.box(x, y, 2.2, 3, 0.6, h, t)}{g.onLeft(y + 0.6, x + 0.4, 2.6 + h * 0.45, 2.2, h * 0.3, ink)}{g.onLeft(y + 0.6, x + 0.4, 2.6, 1.4, 0.35, ink)}</In>
  );
  return (
    <>
      <rect width="360" height="200" fill={BG} />
      <In i={0}>{g.box(-2, -2, -0.5, 12, 12, 0.5, PALE)}</In>
      {board(-0.6, 4, 3.4, DEEP, GLASS[0], 1)}{board(3.2, 4, 5.2, VIOLET, PALE[0], 2)}{board(7, 4, 2.6, GLASS, DEEP[1], 3)}
      <g className="l-float"><In i={5}>{g.drum(4.7, 7.6, 0, 1.1, 0.5, AMBER)}</In></g>
    </>
  );
})();

const studio = (() => {
  const g = iso(182, 100, 9.4);
  return (
    <>
      <rect width="360" height="200" fill={NIGHT} />
      <In i={0}>{g.box(-1.5, -1.5, -0.5, 12, 12, 0.5, DEEP)}</In>
      <In i={1}>{g.box(2.6, 4.3, 0, 2.6, 1.4, 0.3, GLASS)}{g.box(3.6, 4.8, 0.3, 0.6, 0.5, 1.5, GLASS)}{g.box(0.4, 4.7, 1.8, 7, 0.5, 4.6, PALE)}{g.onLeft(5.2, 0.8, 2.3, 6.2, 3.7, VIOLET[1])}{g.onLeft(5.2, 1.3, 4.9, 3.2, 0.5, PALE[0])}{g.onLeft(5.2, 1.3, 4, 2, 0.35, GLASS[0])}{g.onLeft(5.2, 4.6, 2.8, 2, 1.6, AMBER[1])}</In>
      <In i={3}>{g.box(8.2, 6.6, 0, 1.9, 0.4, 3.6, PALE)}{g.onLeft(7, 8.45, 0.5, 1.4, 2.7, DEEP[1])}{g.onLeft(7, 8.7, 2.3, 0.9, 0.3, GLASS[0])}</In>
      <In i={4}>{g.box(-0.4, 7.6, 0, 3.4, 2.4, 0.25, GLASS)}{g.onTop(0.25, 0, 8, 2.6, 0.3, DEEP[1])}{g.onTop(0.25, 0, 8.7, 1.6, 0.3, DEEP[1])}</In>
    </>
  );
})();

const recurring = (() => {
  const g = iso(98, 160, 12);
  return (
    <>
      <rect width="560" height="230" fill={NIGHT} />
      {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, k) => {
        const o = k * 3.5;
        return (
          <g key={m}>
            <In i={k}>{g.box(o - 1.5, -o - 1.5, 0, 3, 3, 7.6, VIOLET)}</In>
            <g className="a-fall" style={at(k + 3)}>{g.drum(o, -o, 7.6, 1.1, 0.45, AMBER)}{g.drum(o, -o, 8.05, 0.8, 0, [AMBER[1], AMBER[1], AMBER[1]])}</g>
            <text className="a-rise" style={at(k + 1)} x={98 + o * 2 * 0.866 * 12} y="210" textAnchor="middle" fontSize="15" fontWeight="700" fill={PALE[1]}>{m}</text>
          </g>
        );
      })}
    </>
  );
})();

const equity = (() => {
  const g = iso(176, 70, 16), d = iso(420, 84, 11.5);
  const cubes = range(3).flatMap((z) => range(3).flatMap((y) => range(3).map((x) => [x, y, z] as const))).filter(([x, y, z]) => !(x === 2 && y === 2 && z === 2));
  return (
    <>
      <rect width="560" height="230" fill={NIGHT} />
      <In i={0}><g>{cubes.map(([x, y, z]) => g.box(x * 2 + 0.06, y * 2 + 0.06, z * 2 - 1.9, 1.88, 1.88, 1.88, (x + y + z) % 2 ? VIOLET : GLASS, `${x}${y}${z}`))}</g></In>
      <path d={g.line([[6, 6, 4], [8.4, 6, 4]]) + g.line([[6, 6, 2.1], [8.4, 6, 2.1]])} stroke={AMBER[0]} strokeWidth="1.5" strokeDasharray="3 3" />
      <g className="l-float"><g className="a-fall" style={at(4)}>{g.box(8.4, 4.06, 2.1, 1.88, 1.88, 1.88, AMBER)}</g></g>
      <In i={5}>{d.box(0, 0, 0, 7, 9, 0.4, GLASS)}</In>
      <In i={6}>{d.box(0, 0, 1.1, 7, 9, 0.3, PALE)}{d.onTop(1.4, 0.8, 0.9, 5.4, 0.7, DEEP[1])}{[2.4, 3.5, 4.6].map((y, k) => d.onTop(1.4, 0.8, y, k === 2 ? 3 : 5.4, 0.4, PALE[2], k))}{d.drum(5.2, 7.2, 1.4, 0.75, 0.15, AMBER)}{d.onTop(1.4, 0.8, 7, 2.8, 0.22, VIOLET[1])}</In>
    </>
  );
})();

const checks = (() => {
  const g = iso(240, 184, 17);
  const sheet = (z: number, t: Tone, ink: string, rows: number, i: number) => (
    <In key={z} i={i}>
      {g.box(0, 0, z, 10, 10, 0.35, t)}
      {g.onTop(z + 0.35, 1, 1, 4.6, 0.8, ink)}
      {range(rows).map((k) => g.onTop(z + 0.35, 1, 3 + k * 1.3, k % 2 ? 5 : 7.6, 0.4, t[2], k))}
    </In>
  );
  const z = 8.6, top = z + 0.35;
  return (
    <>
      <rect width="480" height="460" fill={NIGHT} />
      {sheet(-4, DEEP, VIOLET[1], 4, 0)}{sheet(0.2, VIOLET, PALE[0], 4, 2)}{sheet(4.4, GLASS, DEEP[1], 4, 4)}
      <g className="l-float">
        <In i={6}>
          {g.box(0, 0, z, 10, 10, 0.35, PALE)}{g.onTop(top, 1, 1, 8, 1, DEEP[1])}
          {range(4).map((k) => <g key={k}>{g.onTop(top, 1, 2.9 + k * 1.65, 1, 1, VIOLET[1])}{g.onTop(top, 2.7, 3.2 + k * 1.65, k === 0 ? 6.3 : k % 2 ? 2.6 : 3.3, 0.4, PALE[2])}</g>)}
        </In>
        <path className="a-draw" pathLength="1" style={at(11)} d={g.line([[6.4, 7, top], [7.3, 8.4, top], [9.2, 4.6, top]])} fill="none" stroke={AMBER[1]} strokeWidth="11" strokeLinejoin="round" />
      </g>
    </>
  );
})();

const ART: Record<ArtName, [number, number, ReactNode]> = {
  food: [360, 200, food], ai: [360, 200, ai], beauty: [360, 200, beauty], property: [360, 200, property], health: [360, 200, health], logistics: [360, 200, logistics], marketing: [360, 200, marketing], studio: [360, 200, studio],
  recurring: [560, 230, recurring], equity: [560, 230, equity], checks: [480, 460, checks],
};

export function Art({ name }: { name: ArtName }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    el.dataset.play = 'wait';
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.dataset.play = 'on';
      else if (el.dataset.play === 'on') el.dataset.play = 'rest';
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [w, h, body] = ART[name];
  return <svg ref={ref} className="syn-art" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">{body}</svg>;
}
