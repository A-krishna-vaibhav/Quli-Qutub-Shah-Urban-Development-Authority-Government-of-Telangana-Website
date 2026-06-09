import { useCallback, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';

import { monumentById } from '../data/monuments';
import type { Monument } from '../data/monuments';
import { MUSI, SILHOUETTE, VIEWBOX, zones } from './mapData';
import Tag from '../components/common/Tag';
import Dome from '../components/ornament/Dome';
import Jali from '../components/ornament/Jali';
import { scrollToId } from '../lib/lenis';
import styles from './HeritageMap.module.css';

// A small dome glyph centred on the origin (used as the zone marker).
const MARKER =
  'M0,-7 C0,-5.7 1,-4.8 1,-3.6 C3,-2.6 4.2,-0.8 4.2,1.2 C4.2,3.4 2.3,4.9 0,4.9 ' +
  'C-2.3,4.9 -4.2,3.4 -4.2,1.2 C-4.2,-0.8 -3,-2.6 -1,-3.6 C-1,-4.8 0,-5.7 0,-7 Z ' +
  'M-3,4.6 H3 V6.4 H-3 Z M-2,6.4 H2 V7.8 H-2 Z';

function viewProject(id: string) {
  // Stage 4 gives each project card id `project-<id>`; until then, fall back to
  // the Projects section.
  const target = document.getElementById(`project-${id}`) ? `project-${id}` : 'projects';
  scrollToId(target);
}

function Collage({ images, name }: { images: string[]; name: string }) {
  if (images.length === 0) {
    return (
      <div className={styles.placeholder}>
        <Dome size={30} color="var(--olive)" />
        <span>Imagery coming soon</span>
      </div>
    );
  }
  const shown = images.slice(0, 4);
  return (
    <div className={styles.collageFrame}>
      <div className={clsx(styles.collage, styles[`count${shown.length}` as keyof typeof styles])}>
        {shown.map((src, i) => (
          <img
            key={src}
            className={styles.shot}
            src={src}
            alt={`${name} — view ${i + 1}`}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

function Detail({ monument }: { monument: Monument }) {
  return (
    <div className={styles.detail} key={monument.id}>
      <Collage images={monument.images} name={monument.name} />
      <h3 className={styles.name}>{monument.name}</h3>
      <div className={styles.meta}>
        <span className={styles.place}>{monument.neighbourhood}</span>
        <Tag status={monument.status} />
      </div>
      <p className={styles.blurb}>{monument.blurb}</p>
      <button type="button" className={styles.view} onClick={() => viewProject(monument.id)}>
        View project
        <ArrowRight size={16} />
      </button>
    </div>
  );
}

export default function HeritageMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const zoneRefs = useRef<(SVGPathElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const active = activeId ? monumentById.get(activeId) ?? null : null;
  const activeZone = activeId ? zones.find((z) => z.id === activeId) : undefined;

  const select = useCallback((id: string) => {
    setActiveId(id);
    if (window.matchMedia('(max-width: 900px)').matches) {
      panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  const onKey = (e: KeyboardEvent<SVGPathElement>, i: number) => {
    const last = zones.length - 1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      zoneRefs.current[i === last ? 0 : i + 1]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      zoneRefs.current[i === 0 ? last : i - 1]?.focus();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      select(zones[i].id);
    }
  };

  return (
    <div className={styles.wrap}>
      <Jali className={styles.texture} opacity={0.05} />

      <div className={styles.split}>
        {/* ---- Detail panel ---- */}
        <div className={styles.panel} ref={panelRef} aria-live="polite">
          {active ? (
            <Detail monument={active} />
          ) : (
            <div className={styles.overview} key="overview">
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowRule} aria-hidden="true" />
                The Heritage Map
              </span>
              <h3 className={styles.overviewTitle}>Ten landmarks, one living city.</h3>
              <p className={styles.overviewText}>
                From the Golconda heights to the banks of the Musi, ten Qutb Shahi and
                Asaf Jahi landmarks trace four and a half centuries of Hyderabad.
              </p>
              <p className={styles.prompt}>Select a district to explore its monument.</p>
            </div>
          )}
        </div>

        {/* ---- Map ---- */}
        <div className={styles.mapWrap}>
          <svg
            className={styles.map}
            viewBox={VIEWBOX}
            role="group"
            aria-label="Map of Hyderabad's ten heritage districts"
          >
            <defs>
              <clipPath id="qq-silhouette">
                <path d={SILHOUETTE} />
              </clipPath>
            </defs>

            <g clipPath="url(#qq-silhouette)">
              <rect x="0" y="0" width="100%" height="100%" className={styles.land} />

              {zones.map((z, i) => {
                const isActive = activeId === z.id;
                const dim = activeId !== null && !isActive;
                const m = monumentById.get(z.id);
                return (
                  <path
                    key={z.id}
                    ref={(el) => {
                      zoneRefs.current[i] = el;
                    }}
                    d={z.d}
                    data-id={z.id}
                    className={clsx(
                      styles.zone,
                      styles[`tint${i % 4}` as keyof typeof styles],
                      dim && styles.zoneDim,
                    )}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isActive}
                    aria-label={m ? `${m.name}, ${m.neighbourhood}` : z.label}
                    onPointerEnter={() => setActiveId(z.id)}
                    onFocus={() => setActiveId(z.id)}
                    onClick={() => select(z.id)}
                    onKeyDown={(e) => onKey(e, i)}
                  />
                );
              })}

              {/* The Musi — single lapis accent, above the zone fills... */}
              <path d={MUSI} className={styles.river} />

              {/* ...and the active highlight on top, so its lapis stroke wins. */}
              {activeZone && (
                <path
                  d={activeZone.d}
                  className={styles.zoneActive}
                  style={{ transformOrigin: `${activeZone.x}px ${activeZone.y}px` }}
                  aria-hidden="true"
                />
              )}
            </g>

            {/* Coastline over the cells. */}
            <path d={SILHOUETTE} className={styles.coast} />

            {/* Dome markers + labels (decorative; zones carry the labels for AT). */}
            <g aria-hidden="true">
              {zones.map((z) => {
                const isActive = activeId === z.id;
                return (
                  <path
                    key={z.id}
                    d={MARKER}
                    transform={`translate(${z.x},${z.y - 1})`}
                    className={clsx(styles.marker, isActive && styles.markerActive)}
                  />
                );
              })}
              {zones.map((z) => {
                const isActive = activeId === z.id;
                const dim = activeId !== null && !isActive;
                return (
                  <text
                    key={z.id}
                    x={z.lx}
                    y={z.ly}
                    textAnchor="middle"
                    className={clsx(styles.label, isActive && styles.labelActive, dim && styles.labelDim)}
                  >
                    {z.label}
                  </text>
                );
              })}
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
