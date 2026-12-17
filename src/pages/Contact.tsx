import { useLang } from '../lib/i18n';
import { assets, contact, pages, sections, services, ui, visibility } from '../data/portfolio';

/*
 * Holding page (Phase 04C, D-040). The full contact list (email, LinkedIn, GitHub, WhatsApp,
 * phone) and the freelance services were on the home page; they moved here unchanged so the
 * home page can show a short contact block. Phase 07C rebuilds this page.
 */

function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">{t(sections.contact.hiringTitle)}</h2>
        <p className="lead">{t(sections.contact.intro)}</p>
        <ul className="contact-list">
          {contact.links.map((c) => {
            const external = c.href.startsWith('http');
            return (
              <li key={c.id}>
                <a
                  href={c.href}
                  data-contact={c.id}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="contact-label">{t(c.label)}</span>
                  <bdi dir="ltr" className="contact-value">
                    {c.value}
                  </bdi>
                </a>
              </li>
            );
          })}
        </ul>
        {visibility.cvDownload && (
          <p>
            <a href={assets.cv.path} download={assets.cv.fileName} className="button">
              {t(ui.hero.downloadCv)}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

function Services() {
  const { t } = useLang();
  if (!visibility.services) return null;
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <h2 id="services-title">{t(sections.services.title)}</h2>
        <p className="muted">{t(sections.services.intro)}</p>
        <ul className="service-grid">
          {services.map((s) => (
            <li key={s.id} className="card">
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContactPage() {
  const { t } = useLang();
  return (
    <>
      <header className="container page-title">
        <h1>{t(pages.contact.title)}</h1>
      </header>
      <Contact />
      <Services />
    </>
  );
}
