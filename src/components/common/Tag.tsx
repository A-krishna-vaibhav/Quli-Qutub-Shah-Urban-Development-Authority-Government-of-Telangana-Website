import clsx from 'clsx';
import Dome from '../ornament/Dome';
import styles from './Tag.module.css';

export type TagStatus =
  | 'Completed'
  | 'Ongoing'
  | 'Proposed'
  | 'Heritage Landmark';

interface TagProps {
  status: TagStatus;
  className?: string;
}

const MODIFIER: Record<TagStatus, string> = {
  Completed: styles.completed,
  Ongoing: styles.ongoing,
  Proposed: styles.proposed,
  'Heritage Landmark': styles.landmark,
};

/**
 * Status pill (Design Plan §8.3): Completed = olive, Ongoing = burnt-clay,
 * Proposed = lapis outline. A small museum-label chip with a dome marker.
 */
export default function Tag({ status, className }: TagProps) {
  return (
    <span className={clsx(styles.tag, MODIFIER[status], className)}>
      <Dome className={styles.dot} size={11} />
      {status}
    </span>
  );
}
