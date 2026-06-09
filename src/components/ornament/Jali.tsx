import { useId } from 'react';

interface JaliProps {
  className?: string;
  /** Stroke colour — the lapis "jewel inlay" by default (Design Plan §3.4). */
  color?: string;
  /** Keep faint: 6–10% over warm grounds. */
  opacity?: number;
  /** Tile size in px. */
  scale?: number;
}

/**
 * Jali lattice texture — an 8-fold octagon-and-jewel screen (Design Plan §3.4),
 * tiled as a faint background. Renders absolutely positioned to fill a
 * `position: relative; overflow: hidden` parent. Rendered in lapis at low
 * opacity for the "jewel inlay in sandstone" feel.
 */
export default function Jali({
  className,
  color = 'var(--lapis)',
  opacity = 0.07,
  scale = 44,
}: JaliProps) {
  const pid = `jali-${useId().replace(/:/g, '')}`;
  const s = scale;

  return (
    <svg
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity, pointerEvents: 'none' }}
    >
      <defs>
        <pattern id={pid} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={1}>
            {/* Octagon (vertices on edge thirds → seamless 4.8.8 tiling). */}
            <path
              d={`M${s * 0.3} 0 L${s * 0.7} 0 L${s} ${s * 0.3} L${s} ${s * 0.7}
                  L${s * 0.7} ${s} L${s * 0.3} ${s} L0 ${s * 0.7} L0 ${s * 0.3} Z`}
            />
            {/* Central jewel diamond. */}
            <path
              d={`M${s * 0.5} ${s * 0.36} L${s * 0.64} ${s * 0.5}
                  L${s * 0.5} ${s * 0.64} L${s * 0.36} ${s * 0.5} Z`}
            />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${pid})`} />
    </svg>
  );
}
