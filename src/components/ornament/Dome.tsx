interface DomeProps {
  className?: string;
  size?: number;
  /** Silhouette fill — `currentColor` so it inherits text colour by default. */
  color?: string;
}

/**
 * Qutb Shahi onion-dome + finial silhouette (Design Plan §3.4).
 * Used small: rail nav marker, list bullets, map markers, the scroll cue.
 */
export default function Dome({ className, size = 16, color = 'currentColor' }: DomeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 26"
      fill={color}
      aria-hidden="true"
      focusable="false"
    >
      {/* finial spike */}
      <path d="M11.5 4 L12 0 L12.5 4 Z" />
      {/* onion bulb rising to an ogee point */}
      <path
        d="M12 3
           C12 4.4 10.6 5.6 10.6 7.4
           C7.4 8.8 5.8 11.4 5.8 14.2
           C5.8 17.6 8.6 20 12 20
           C15.4 20 18.2 17.6 18.2 14.2
           C18.2 11.4 16.6 8.8 13.4 7.4
           C13.4 5.6 12 4.4 12 3 Z"
      />
      {/* drum + plinth */}
      <rect x="7" y="20" width="10" height="2.4" />
      <rect x="8.6" y="22.4" width="6.8" height="2.2" />
    </svg>
  );
}
