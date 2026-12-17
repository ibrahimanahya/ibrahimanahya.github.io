import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { assets, contact, home, pages, sections, services, ui, visibility } from '../data/portfolio';

/*
 * Contact (Portfolio 3.0, Phase 09E, IA v3): the four ways recruiters use first (email, LinkedIn,
 * GitHub, CV) as large targets; phone and WhatsApp on a quieter line; then freelance testing in
 * one block. No form: GitHub Pages has no backend, and a form would collect data.
 */
const PRIMARY = ['email', 'linkedin', 'github'];

export function ContactPage() {
  const { t, href } = useLang();
  const c = pages.contact;
  const primary = contact.links.filter((l) => PRIMARY.includes(l.id));
  const secondary = contact.links.filter((l) => !PRIMARY.includes(l.id));
  const email = contact.links.find((l) => l.id === 'email')!;
  return (
    <>
      <header className="container page-head contact-head">
        <h1>{t(c.title)}</h1>
        <p className="page-intro">{t(home.contact.intro)}</p>
      </header>
      <div className="container contact-page">
        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="sr-only">
            {t(sections.contact.hiringTitle)}
          </h2>
          <ul className="contact-cards">
            {primary.map((l) => {
              const external = l.href.startsWith('http');
              return (
                <li key={l.id}>
                  <a
                    href={l.href}
                    data-contact={l.id}
                    className="contact-card"
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="contact-card-label">{t(l.label)}</span>
                    <bdi dir="ltr" className="contact-card-value">
                      {l.value}
                    </bdi>
                  </a>
                </li>
              );
            })}
            {visibility.cvDownload && (
              <li>
                <a href={assets.cv.path} download={assets.cv.fileName} className="contact-card contact-card-cv">
                  <span className="contact-card-label">{t(ui.nav.cv)}</span>
                  <span className="contact-card-value">{t(ui.hero.downloadCv)}</span>
                </a>
              </li>
            )}
          </ul>
          <p className="contact-secondary">
            {secondary.map((l, i) => (
              <span key={l.id}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {t(l.label)}:{' '}
                <a
                  href={l.href}
                  data-contact={l.id}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <bdi dir="ltr">{l.value}</bdi>
                </a>
              </span>
            ))}
          </p>
        </section>

        {visibility.services && (
          <section id="services" className="contact-services" aria-labelledby="services-title">
            <h2 id="services-title">{t(c.servicesTitle)}</h2>
            <p className="v3-lede">{t(sections.services.intro)}</p>
            <ul className="service-list">
              {services.map((s) => (
                <li key={s.id} data-service={s.id}>
                  <h3>{t(s.title)}</h3>
                  <p>{t(s.body)}</p>
                </li>
              ))}
            </ul>
            <p>{t(c.start)}</p>
            <p className="contact-actions">
              <a href={email.href} className="btn btn-primary">
                {t(sections.contactBlock.email)}
              </a>
              <Link to={href('work')} className="arrow">
                {t(c.examples)} {t(pages.work.title)}
              </Link>
            </p>
          </section>
        )}
      </div>
    </>
  );
}
