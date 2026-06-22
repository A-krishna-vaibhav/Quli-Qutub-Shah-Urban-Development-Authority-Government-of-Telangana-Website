// Inline preview of the public Projects card — reuses the real Projects styles +
// ImagePlate/Tag so the editor shows exactly what visitors will see. Static (no
// tilt/button). Mount <ArchMask/> on the page so the arch clip resolves.
import clsx from 'clsx';

import ImagePlate from '../../components/common/ImagePlate';
import Tag from '../../components/common/Tag';
import Dome from '../../components/ornament/Dome';
import type { Project } from '../../content';
import projectStyles from '../../sections/Projects.module.css';

export default function ProjectPreviewCard({ project }: { project: Project }) {
  return (
    <div className={projectStyles.cell}>
      <div className={projectStyles.card}>
        {project.images[0] ? (
          <ImagePlate
            className={projectStyles.plate}
            src={project.images[0]}
            alt={project.name || 'Project image'}
            ratio="4/5"
            masked
          />
        ) : (
          <div className={clsx(projectStyles.plate, projectStyles.platePlaceholder, 'arch-clip')}>
            <Dome size={28} color="var(--on-dark-soft)" />
            <span>Photograph to come</span>
          </div>
        )}
        <div className={projectStyles.cardBody}>
          <div className={projectStyles.cardTop}>
            <span className={projectStyles.cardPlace}>{project.neighbourhood || '—'}</span>
            <Tag status={project.status} />
          </div>
          <h3 className={projectStyles.cardName}>{project.name || 'Untitled project'}</h3>
          <p className={projectStyles.cardBlurb}>
            {project.blurb || 'The short blurb shown on the card will appear here.'}
          </p>
        </div>
      </div>
    </div>
  );
}
