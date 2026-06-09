import { useRef } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';

import SectionHeading from '../components/common/SectionHeading';
import { useReveal } from '../lib/useReveal';
import styles from './Contact.module.css';

// VERIFY: placeholder inbox — replace with the Authority's real address before publishing.
const EMAIL = 'heritage@qqsuda.telangana.gov.in';

const departments = [
  { label: 'GHMC', href: 'https://www.ghmc.gov.in' },
  { label: 'HMDA', href: 'https://www.hmda.gov.in' },
  { label: 'MA&UD', href: '#' },
];

const social = ['Facebook', 'Instagram', 'X', 'YouTube'];

export default function Contact() {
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
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={styles.contact} ref={root} aria-label="Contact">
      <div className={styles.inner}>
        <header className={styles.head}>
          <div data-reveal>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Start a <em>conversation</em>.
                </>
              }
            />
          </div>
          <p className={styles.intro} data-reveal>
            For enquiries on conservation, partnerships or visiting the monuments, write
            to the Heritage and Urban Renewal Team.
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
                Heritage and Urban Renewal Team, NIUM
                <br />
                3rd Floor, ENC (PH) Building, MA&amp;UD Campus
                <br />
                Opp. PTI Building, AC Guards, Masab Tank
                <br />
                Hyderabad – 500004
              </address>
            </div>

            <div className={styles.mapFrame}>
              <iframe
                className={styles.map}
                title="Approximate office location — AC Guards, Masab Tank"
                src="https://www.openstreetmap.org/export/embed.html?bbox=78.448%2C17.394%2C78.470%2C17.411&layer=mapnik&marker=17.4025%2C78.459"
                loading="lazy"
              />
              <span className={styles.mapNote}>Approximate location · AC Guards, Masab Tank</span>
            </div>

            <div className={styles.connect}>
              <h4 className={styles.metaHead}>Connect</h4>
              <div className={styles.connectGrid}>
                <div className={styles.connectGroup}>
                  <span className={styles.connectLabel}>Departments</span>
                  <ul className={styles.chipList}>
                    {departments.map((d) => {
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
                    {social.map((s) => (
                      <li key={s}>
                        <a
                          className={styles.chip}
                          href="#"
                          aria-label={`${s} (coming soon)`}
                          title="Coming soon"
                          onClick={(e) => e.preventDefault()}
                        >
                          {s}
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
