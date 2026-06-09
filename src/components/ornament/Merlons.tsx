import { useId } from 'react';

interface MerlonsProps {
  className?: string;
  /** Fill colour of the battlement teeth. */
  color?: string;
  /** Strip height in px. */
  height?: number;
}

/**
 * Merlon / crenellation strip — the rampart silhouette from the seal
 * (Design Plan §3.4). A thin battlement border, tiled horizontally; use as a
 * top/bottom edge on dark sections. `currentColor` by default so it can be
 * tinted via CSS.
 */
export default function Merlons({
  className,
  color = 'currentColor',
  height = 12,
}: MerlonsProps) {
  const pid = `merlon-${useId().replace(/:/g, '')}`;

  return (
    <svg
      className={className}
      width="100%"
      height={height}
      viewBox={`0 0 20 ${height}`}
      preserveAspectRatio="xMinYMid"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      <defs>
        {/* One merlon per 20px: a raised tooth (x4–16) over a recessed base. */}
        <pattern id={pid} width="20" height={height} patternUnits="userSpaceOnUse">
          <path
            d={`M0 ${height} L0 ${height * 0.42} L4 ${height * 0.42} L4 0
                L16 0 L16 ${height * 0.42} L20 ${height * 0.42} L20 ${height} Z`}
            fill={color}
          />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${pid})`} />
    </svg>
  );
}
