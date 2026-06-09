import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing the viewport's middle band.
 * A thin centre band (via rootMargin) means exactly one tiled section is
 * "intersecting" at a time, which reads naturally as the active nav item.
 *
 * Pass a STABLE `ids` array (module constant or memoised) so the observer isn't
 * torn down every render.
 */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -55% 0px', threshold: 0 },
    );

    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
