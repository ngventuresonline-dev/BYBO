/** The moving network behind the hero: investors and businesses as nodes, with pulses travelling between them. */
const NODES: [number, number][] = [[120, 180], [340, 90], [560, 240], [300, 420], [80, 560], [520, 620], [760, 120], [980, 260], [1220, 140], [1360, 380], [1120, 520], [880, 680], [1300, 760], [680, 420]];
const EDGES: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 2], [3, 4], [4, 5], [5, 13], [2, 13], [1, 6], [6, 7], [7, 13], [7, 8], [8, 9], [9, 10], [10, 7], [10, 11], [11, 13], [11, 12], [12, 9], [5, 11]];
const PULSES = [[0, 1, 2, 13, 11, 12], [4, 3, 2, 6, 7, 8, 9], [5, 13, 7, 10, 11], [1, 6, 7, 10, 9, 12]];
const path = (ids: number[]) => ids.map((n, i) => `${i ? 'L' : 'M'}${NODES[n][0]} ${NODES[n][1]}`).join(' ');

export function Network() {
  return (
    <svg className="dc-net" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      {EDGES.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />)}
      {NODES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 5 : 3.5} className={i % 3 === 0 ? 'dc-hub' : ''} />)}
      {PULSES.map((p, i) => (
        <circle key={`p${i}`} r="3.5" className="dc-pulse">
          <animateMotion dur={`${9 + i * 2}s`} repeatCount="indefinite" path={path(p)} begin={`${i * 1.7}s`} />
        </circle>
      ))}
    </svg>
  );
}
