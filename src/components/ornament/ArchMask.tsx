/**
 * Qutb Shahi cusped / ogee pointed arch (Design Plan §3.4).
 *
 * Defines a single reusable clip-path (`#qq-arch`) in objectBoundingBox units so
 * any element can be "topped with an arch" by adding the `.arch-clip` class
 * (see global.css) regardless of its aspect ratio. Mount <ArchMask/> ONCE near
 * the app root. Bottom stays square (0–4px architectural radii); only the top
 * ~28% is arched (shallow, so it doesn't crop subjects' crowns), with two
 * shoulder cusps rising to a central point.
 */
export default function ArchMask() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute' }}
    >
      <defs>
        <clipPath id="qq-arch" clipPathUnits="objectBoundingBox">
          <path
            d="M0,1
               L0,0.28
               C0,0.12 0.17,0.04 0.34,0.10
               C0.42,0.13 0.47,0.075 0.50,0.012
               C0.53,0.075 0.58,0.13 0.66,0.10
               C0.83,0.04 1,0.12 1,0.28
               L1,1 Z"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
