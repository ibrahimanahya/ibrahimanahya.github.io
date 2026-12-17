import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { DOCUTRAIL, assets, contact, pages, sections, services, ui, visibility } from '../data/portfolio';

/*
 * Contact (Phase 07C, IA §11): two blocks. "Hiring for a QA role" (every contact link, the CV,
 * where I can work) and #services "Testing for your product" (services, examples, how to start).
 * No form: GitHub Pages has no backend, and a form would collect data (IA §11).
 */

function Hiring() {
  const { t } = useLang();
  const c = pages.contact;
  return (
    <section id="contact" className="page-block" aria-labelledby="contact-title">
      <div className="page-block-head">
        <h2 id="contact-title">{t(sections.contact.hiringTitle)}</h2>
      </div>
      <div className="page-block-body">
        <p>{t(c.hiringText)}</p>
        <p className="contact-where">{t(ui.hero.availability)}</p>
        <ul className="contact-rows">
          {contact.links.map((l) => {
            const external = l.href.startsWith('http');
            return (
              <li key={l.id}>
                <span className="contact-label">{t(l.label)}</span>
                <a
                  href={l.href}
                  data-contact={l.id}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <bdi dir="ltr">{l.value}</bdi>
                </a>
              </li>
            );
          })}
        </ul>
        {visibility.cvDownload && (
          <p className="contact-cv">
            <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-primary">
              {t(ui.hero.downloadCv)}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

function Services() {
  const { t, href } = useLang();
  if (!visibility.services) return null;
  const c = pages.contact;
  const email = contact.links.find((l) => l.id === 'email')!;
  const whatsapp = contact.links.find((l) => l.id === 'whatsapp')!;
  return (
    <section id="services" className="page-block" aria-labelledby="services-title">
      <div className="page-block-head">
        <h2 id="services-title">{t(c.servicesTitle)}</h2>
      </div>
      <div className="page-block-body">
        <p>{t(sections.services.intro)}</p>
        <ul className="service-list">
          {services.map((s) => (
            <li key={s.id} data-service={s.id}>
              <h3>{t(s.title)}</h3>
              <p>{t(s.body)}</p>
            </li>
          ))}
        </ul>
        <p className="contact-examples">
          <span>{t(c.examples)}</span> <Link to={href('work')}>{t(pages.work.listLabel)}</Link>
          <span aria-hidden="true"> · </span>
          <Link to={href(DOCUTRAIL)}>DocuTrail</Link>
        </p>
        <h3 className="contact-start-title">{t(c.startTitle)}</h3>
        <p>{t(c.start)}</p>
        <p className="contact-actions">
          <a href={email.href} className="btn btn-primary">
            {t(sections.contactBlock.email)}
          </a>
          <a href={whatsapp.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
            {t(whatsapp.label)}
          </a>
        </p>
      </div>
    </section>
  );
}

export function ContactPage() {
  const { t } = useLang();
  return (
    <>
      <header className="container page-head">
        <h1>{t(pages.contact.title)}</h1>
        <p className="page-intro">{t(sections.contactBlock.intro)}</p>
      </header>
      <div className="container page-body">
        <Hiring />
        <Services />
      </div>
    </>
  );
}
