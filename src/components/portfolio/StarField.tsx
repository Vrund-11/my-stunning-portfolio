import { useMemo } from "react";

/** Decorative starfield + grid backdrop, echoing the 3D-portfolio space canvas. */
export function StarField({ count = 90 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r = seed / 233280;
        const r2 = ((i * 4517 + 7919) % 104729) / 104729;
        return {
          left: `${(r * 100).toFixed(2)}%`,
          top: `${(r2 * 100).toFixed(2)}%`,
          size: r2 > 0.85 ? 2.5 : 1.5,
          delay: `${(r * 4).toFixed(2)}s`,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 grid-backdrop" />
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-foreground/70 twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
