import { useId } from "react";
import { cn } from "@/lib/cn";

/** Fine architectural line grid for section backgrounds. Decorative. */
export function LineGrid({ className, size = 48 }: { className?: string; size?: number }) {
  // Strip characters React may put in ids that are unsafe inside url(#...).
  const id = `grid${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <path
            d={`M ${size} 0 L 0 0 0 ${size}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
          />
        </pattern>
        <radialGradient id={`${id}-fade`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} mask={`url(#${id}-mask)`} />
    </svg>
  );
}

/**
 * Abstract "connection map": arcs from global origins converging on a single
 * node, standing for India. Deliberately not geographic. The arcs draw in once,
 * then a dashed overlay drifts slowly; both stop under prefers-reduced-motion.
 */
export function ConnectionMap({
  className,
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  const hub = { x: 640, y: 330 };
  const origins = [
    { x: 80, y: 150 },
    { x: 170, y: 300 },
    { x: 300, y: 90 },
    { x: 420, y: 210 },
    { x: 980, y: 120 },
    { x: 1100, y: 260 },
    { x: 1040, y: 420 },
    { x: 860, y: 470 },
  ];
  const arc = (o: { x: number; y: number }) => {
    const mx = (o.x + hub.x) / 2;
    const my = Math.min(o.y, hub.y) - 120;
    return `M ${o.x} ${o.y} Q ${mx} ${my} ${hub.x} ${hub.y}`;
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 560"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      {/* dot field */}
      <g fill="currentColor" opacity="0.35">
        {Array.from({ length: 22 * 10 }, (_, i) => {
          const cx = 30 + (i % 22) * 55;
          const cy = 30 + Math.floor(i / 22) * 55;
          return <circle key={i} cx={cx} cy={cy} r="1" />;
        })}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round">
        {origins.map((o, i) => (
          <path
            key={`a${i}`}
            d={arc(o)}
            opacity="0.55"
            pathLength={1000}
            strokeDasharray="1000"
            style={{ ["--dash" as string]: 1000, animationDelay: `${i * 0.12}s` }}
            className={animated ? "animate-draw" : undefined}
          />
        ))}
      </g>
      <g fill="none" stroke="var(--accent-ink)" strokeWidth="1" strokeLinecap="round">
        {origins.map((o, i) => (
          <path
            key={`d${i}`}
            d={arc(o)}
            strokeDasharray="2 14"
            opacity="0.9"
            className={animated ? "animate-drift" : undefined}
          />
        ))}
      </g>
      {origins.map((o, i) => (
        <circle key={`o${i}`} cx={o.x} cy={o.y} r="3" fill="currentColor" opacity="0.6" />
      ))}
      <circle cx={hub.x} cy={hub.y} r="22" fill="none" stroke="var(--accent-ink)" opacity="0.35" />
      <circle cx={hub.x} cy={hub.y} r="11" fill="none" stroke="var(--accent-ink)" opacity="0.7" />
      <circle cx={hub.x} cy={hub.y} r="5" fill="var(--accent-ink)" />
    </svg>
  );
}
