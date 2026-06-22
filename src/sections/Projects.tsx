import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import clsx from 'clsx';

import {
  projectStatuses,
  projectTypes,
  useProjects,
  useSiteContent,
} from '../content';
import type { Project, ProjectType, Status } from '../content';
import ImagePlate from '../components/common/ImagePlate';
import Tag from '../components/common/Tag';
import SectionHeading from '../components/common/SectionHeading';
import Dome from '../components/ornament/Dome';
import ProjectDetail from './ProjectDetail';
import { gsap } from '../lib/gsap';
import { useReveal } from '../lib/useReveal';
import { useTilt } from '../lib/useTilt';
import { prefersReducedMotion } from '../lib/motion';
import styles from './Projects.module.css';

type StatusFilter = Status | 'All';
type TypeFilter = ProjectType | 'All';

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const tilt = useTilt<HTMLButtonElement>(4);
  return (
    <li className={styles.cell} data-card id={`project-${project.id}`}>
      <button ref={tilt} type="button" className={styles.card} onClick={onOpen}>
        {project.images[0] ? (
          <ImagePlate
            className={styles.plate}
            src={project.images[0]}
            alt={project.name}
            ratio="4/5"
            masked
          />
        ) : (
          <div className={clsx(styles.plate, styles.platePlaceholder, 'arch-clip')}>
            <Dome size={28} color="var(--on-dark-soft)" />
            <span>Photograph to come</span>
          </div>
        )}
        <div className={styles.cardBody}>
          <div className={styles.cardTop}>
            <span className={styles.cardPlace}>{project.neighbourhood}</span>
            <Tag status={project.status} />
          </div>
          <h3 className={styles.cardName}>{project.name}</h3>
          <p className={styles.cardBlurb}>{project.blurb}</p>
        </div>
      </button>
    </li>
  );
}

export default function Projects() {
  const allProjects = useProjects();
  const copy = useSiteContent().projects;
  const root = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  const [status, setStatus] = useState<StatusFilter>('All');
  const [type, setType] = useState<TypeFilter>('All');
  const [open, setOpen] = useState<Project | null>(null);

  const statuses = useMemo(() => projectStatuses(allProjects), [allProjects]);
  const types = useMemo(() => projectTypes(allProjects), [allProjects]);

  const filtered = useMemo(
    () =>
      allProjects.filter(
        (p) => (status === 'All' || p.status === status) && (type === 'All' || p.type === type),
      ),
    [allProjects, status, type],
  );

  const filterKey = `${status}|${type}`;

  // Stagger the (re)filtered cards in — ScrollTrigger waits on first scroll-in,
  // then fires immediately on later filter changes (the grid is already in view).
  useLayoutEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('[data-card]');
    if (!cards.length) return;
    if (prefersReducedMotion()) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    }, gridRef);
    return () => ctx.revert();
  }, [filterKey]);

  return (
    <section id="projects" className={styles.projects} ref={root} aria-label="Projects">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow={copy.eyebrow}
              title={
                <>
                  {copy.title.pre}
                  <em>{copy.title.em}</em>
                  {copy.title.post}
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            {copy.intro}
          </p>
        </header>

        <div className={styles.filters} data-reveal>
          <div className={styles.filterRow} role="group" aria-label="Filter by status">
            <span className={styles.filterLabel}>Status</span>
            <Chip active={status === 'All'} onClick={() => setStatus('All')}>
              All
            </Chip>
            {statuses.map((s) => (
              <Chip key={s} active={status === s} onClick={() => setStatus(s)}>
                {s}
              </Chip>
            ))}
          </div>
          <div className={styles.filterRow} role="group" aria-label="Filter by type">
            <span className={styles.filterLabel}>Type</span>
            <Chip active={type === 'All'} onClick={() => setType('All')}>
              All
            </Chip>
            {types.map((t) => (
              <Chip key={t} active={type === t} onClick={() => setType(t)}>
                {t}
              </Chip>
            ))}
          </div>
        </div>

        <ul className={styles.grid} ref={gridRef} key={filterKey}>
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p)} />
          ))}
        </ul>
        {filtered.length === 0 && <p className={styles.empty}>{copy.emptyLabel}</p>}
      </div>

      {open && <ProjectDetail project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={clsx(styles.chip, active && styles.chipActive)}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
