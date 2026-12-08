import { useEffect, useId, useRef } from 'react';

type Props = { src: string; alt: string; points?: number; speed?: number };

const SIZE = 400;
const C = SIZE / 2;

// Closed smooth path through points (Catmull-Rom -> cubic Bezier).
function smoothPath(pts: [number, number][]) {
  const n = pts.length;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`;
  }
  return d + ' Z';
}

function blobAt(t: number, n: number) {
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    // Each point's radius drifts on its own pair of slow sine waves.
    const r =
      150 +
      22 * Math.sin(t * 0.9 + i * 1.7) +
      12 * Math.sin(t * 1.6 + i * 2.9);
    pts.push([C + Math.cos(a) * r, C + Math.sin(a) * r]);
  }
  return smoothPath(pts);
}

export default function Blob({ src, alt, points = 8, speed = 1 }: Props) {
  const id = useId().replace(/:/g, '');
  const clipRef = useRef<SVGPathElement>(null);
  const outlineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const apply = (t: number) => {
      const d = blobAt(t, points);
      clipRef.current?.setAttribute('d', d);
      outlineRef.current?.setAttribute('d', d);
    };
    apply(0);

    // Respect reduced-motion: keep a static blob.
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      apply(((now - start) / 1000) * speed);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [points, speed]);

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={alt} className="blob">
      <defs>
        <clipPath id={id}>
          <path ref={clipRef} />
        </clipPath>
      </defs>
      <image
        href={src}
        width={SIZE}
        height={SIZE}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${id})`}
      />
      <path ref={outlineRef} fill="none" stroke="var(--accent)" strokeWidth="4" />
    </svg>
  );
}
