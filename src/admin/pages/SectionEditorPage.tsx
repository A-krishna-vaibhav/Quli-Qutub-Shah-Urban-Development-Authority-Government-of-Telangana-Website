// Router target for /admin/sections/:key — dispatches to the matching section
// editor. Each editor is self-contained (loads, autosaves and publishes its own
// siteContent singleton via the ContentRepository).
import type { ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';

import type { SiteSection } from '../../content';
import { sectionLabel } from '../sections';
import styles from '../admin.module.css';
import HeroEditor from './sections/HeroEditor';
import StatsEditor from './sections/StatsEditor';
import AboutEditor from './sections/AboutEditor';
import HeritageEditor from './sections/HeritageEditor';
import TouristEditor from './sections/TouristEditor';
import PropertiesEditor from './sections/PropertiesEditor';
import ContactEditor from './sections/ContactEditor';
import SocialEditor from './sections/SocialEditor';
import PartnersEditor from './sections/PartnersEditor';
import FooterEditor from './sections/FooterEditor';

// Only siteContent singletons land here — Projects has its own manager.
const EDITORS: Partial<Record<SiteSection, ComponentType>> = {
  hero: HeroEditor,
  stats: StatsEditor,
  about: AboutEditor,
  heritage: HeritageEditor,
  tourist: TouristEditor,
  properties: PropertiesEditor,
  contact: ContactEditor,
  social: SocialEditor,
  partners: PartnersEditor,
  footer: FooterEditor,
};

export default function SectionEditorPage() {
  const { key = '' } = useParams();
  const Editor = EDITORS[key as SiteSection];

  if (!Editor) {
    return (
      <main className={styles.page}>
        <h1 className={styles.h1}>{sectionLabel(key)}</h1>
        <p className={styles.lede}>There’s no editor for this area.</p>
        <Link className={styles.backLink} to="/">
          ← Back to dashboard
        </Link>
      </main>
    );
  }

  return <Editor />;
}
