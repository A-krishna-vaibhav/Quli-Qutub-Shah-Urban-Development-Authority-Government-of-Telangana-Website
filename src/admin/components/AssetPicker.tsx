// Pick an image from the project's asset library (src/assets). The static site has
// no upload storage — to ADD a new photo you drop the file into src/assets and
// rebuild; it then appears here automatically (the library is a glob over the folder).
import { assetLibrary } from '../../content/assets';
import styles from '../admin.module.css';

export default function AssetPicker({
  value,
  onChange,
  onClose,
}: {
  value?: string;
  onChange: (url: string) => void;
  onClose: () => void;
}) {
  const library = assetLibrary();
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.assetModal}
        role="dialog"
        aria-modal="true"
        aria-label="Choose an image"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className={styles.modalTitle}>Choose an image</h2>
        <p className={styles.help}>
          From <code>src/assets</code>. To add a new photo, put the file there and rebuild.
        </p>
        <ul className={styles.assetGrid}>
          {library.map(({ filename, url }) => (
            <li key={filename}>
              <button
                type="button"
                className={url === value ? `${styles.assetItem} ${styles.assetItemActive}` : styles.assetItem}
                onClick={() => {
                  onChange(url);
                  onClose();
                }}
                title={filename}
              >
                <img src={url} alt={filename} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.modalActions}>
          <button type="button" className={styles.secondaryBtn} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
