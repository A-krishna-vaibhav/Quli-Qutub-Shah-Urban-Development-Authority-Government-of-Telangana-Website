// An image slot for the editors: shows the current image with remove, and a button
// to pick a different one from the asset library (src/assets). No uploads — the
// static site has no storage; new photos are added to src/assets in the project.
import { useState } from 'react';
import { ImagePlus, X } from 'lucide-react';

import AssetPicker from './AssetPicker';
import styles from '../admin.module.css';

export default function ImageField({
  label,
  value,
  onChange,
  variant = 'photo',
}: {
  label?: string;
  value?: string;
  onChange: (url: string | undefined) => void;
  variant?: 'photo' | 'logo';
}) {
  const [picking, setPicking] = useState(false);
  const thumbClass = variant === 'logo' ? styles.logoThumb : styles.thumb;
  return (
    <div className={styles.field}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.imageFieldRow}>
        {value && (
          <div className={thumbClass}>
            <img src={value} alt="" />
            <button
              type="button"
              className={styles.thumbRemove}
              aria-label="Remove image"
              onClick={() => onChange(undefined)}
            >
              <X size={14} />
            </button>
          </div>
        )}
        <button type="button" className={styles.secondaryBtn} onClick={() => setPicking(true)}>
          <ImagePlus size={16} aria-hidden="true" /> {value ? 'Change image' : 'Choose image'}
        </button>
      </div>
      {picking && (
        <AssetPicker
          value={value}
          onChange={(url) => onChange(url)}
          onClose={() => setPicking(false)}
        />
      )}
    </div>
  );
}
