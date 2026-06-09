import clsx from 'clsx';
import styles from './ImagePlate.module.css';

type Ratio = '3/2' | '4/5' | '1/1' | '16/9';
type Fit = 'cover' | 'natural';

interface ImagePlateProps {
  src: string;
  alt: string;
  caption?: string;
  ratio?: Ratio;
  /** 'cover' crops to `ratio`; 'natural' shows the whole artwork uncropped. */
  fit?: Fit;
  /** Top the image with the Qutb Shahi arch (default). */
  masked?: boolean;
  /** "Archival plate" frame for period miniatures/watercolours (§3.5). */
  framed?: boolean;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Captioned image with the warm grade + optional arch mask / archival frame
 * (Design Plan §3.5). The single way photos enter the page so they stay
 * harmonised.
 */
export default function ImagePlate({
  src,
  alt,
  caption,
  ratio = '3/2',
  fit = 'cover',
  masked = true,
  framed = false,
  className,
  loading = 'lazy',
}: ImagePlateProps) {
  const natural = fit === 'natural';
  return (
    <figure className={clsx(styles.plate, framed && styles.framed, className)}>
      <div
        className={clsx(styles.media, masked && 'arch-clip', natural && styles.natural)}
        /* Always size the frame to `ratio` so a row of plates has uniform
           dimensions; 'natural' just letterboxes (contains) the art inside it. */
        style={{ aspectRatio: ratio.replace('/', ' / ') }}
      >
        <img className={styles.img} src={src} alt={alt} loading={loading} decoding="async" />
        {/* Warm duotone wash to harmonise mixed source photos. */}
        <span className={styles.grade} aria-hidden="true" />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
