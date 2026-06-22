import { Fragment, useRef } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

import SectionHeading from '../components/common/SectionHeading';
import { useSiteContent } from '../content';
import { useReveal } from '../lib/useReveal';
import styles from './Contact.module.css';

export default function Contact() {
  const { contact, social } = useSiteContent();
  const root = useRef<HTMLElement>(null);
  useReveal(root, { start: 'top 75%', stagger: 0.08 });

  // No backend: compose a mailto so nothing is stored on a server.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject') || 'Enquiry — QQSUDA'));
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`,
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={styles.contact} ref={root} aria-label="Contact">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow={contact.eyebrow}
              title={
                <>
                  {contact.title.pre}
                  <em>{contact.title.em}</em>
                  {contact.title.post}
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            {contact.intro}
          </p>
        </header>

        <div className={styles.grid}>
          {/* ---- Form ---- */}
          <form className={styles.form} onSubmit={onSubmit} data-reveal>
            <div className={styles.fieldRow}>
              <label className={styles.field}>
                <span className={styles.label}>Name</span>
                <input className={styles.input} type="text" name="name" required />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Email</span>
                <input className={styles.input} type="email" name="email" required />
              </label>
            </div>
            <label className={styles.field}>
              <span className={styles.label}>Subject</span>
              <input className={styles.input} type="text" name="subject" />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Message</span>
              <textarea className={styles.input} name="message" rows={5} required />
            </label>
            <button type="submit" className={styles.submit}>
              Send enquiry
            </button>
            <p className={styles.disclaimer}>
              This form opens your email app — no information is stored on a server.
            </p>
          </form>

          {/* ---- Office + map ---- */}
          <aside className={styles.aside} data-reveal>
            <div className={styles.office}>
              <h3 className={styles.officeHead}>
                <MapPin size={16} />
                Office
              </h3>
              <address className={styles.address}>
                {contact.addressLines.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </address>
            </div>

            <div className={styles.mapFrame}>
              <iframe
                className={styles.map}
                title={contact.mapTitle}
                src={contact.mapEmbedUrl}
                loading="lazy"
              />
              <span className={styles.mapNote}>{contact.mapNote}</span>
            </div>

            <div className={styles.connect}>
              <h4 className={styles.metaHead}>Connect</h4>
              <div className={styles.connectGrid}>
                <div className={styles.connectGroup}>
                  <span className={styles.connectLabel}>Departments</span>
                  <ul className={styles.chipList}>
                    {contact.departments.map((d) => {
                      const ext = d.href !== '#';
                      return (
                        <li key={d.label}>
                          <a
                            className={styles.chip}
                            href={d.href}
                            target={ext ? '_blank' : undefined}
                            rel={ext ? 'noreferrer noopener' : undefined}
                            onClick={ext ? undefined : (e) => e.preventDefault()}
                            title={ext ? undefined : 'Link coming soon'}
                          >
                            {d.label}
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className={styles.connectGroup}>
                  <span className={styles.connectLabel}>Follow</span>
                  <ul className={styles.chipList}>
                    {social.items.map((s) => (
                      <li key={s.label}>
                        <a
                          className={styles.chip}
                          href={s.href}
                          aria-label={`${s.label} (coming soon)`}
                          title="Coming soon"
                          onClick={(e) => e.preventDefault()}
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
