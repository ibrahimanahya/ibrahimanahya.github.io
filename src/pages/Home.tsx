import { useEffect } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { WorkDiagram } from '../components/WorkDiagram';
import { docutrail } from '../data/docutrail';
import {
  assets,
  caseStudyPath,
  DOCUTRAIL,
  contact,
  docutrailText,
  experience,
  futureProjects,
  homeHashMap,
  pages,
  sections,
  site,
  stories,
  ui,
  visibility,
} from '../data/portfolio';

function Portrait() {
  const p = assets.portrait;
  if (!p) return null;
  return (
    <picture className="hero-portrait">
      <source srcSet={p.webp} type="image/webp" />
      {/* Decorative: the name is right next to it. */}
      <img src={p.jpg} alt="" width={p.size} height={p.size} decoding="async" />
    </picture>
  );
}

function Hero() {
  const { t, href } = useLang();
  const proof = ui.hero.proof.filter((item) => !item.figure || visibility.personalMetrics);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-main">
          <p className="hero-kicker">
            <span className="hero-name">{t(site.name)}</span>
            <span className="hero-sep"> · </span>
            <span className="hero-role">{t(ui.hero.role)}</span>
          </p>
          <h1 id="hero-title" className="hero-title">
            {t(ui.hero.headline)}
          </h1>
          <p className="hero-intro" data-testid="hero-summary">
            {t(ui.hero.intro)}
          </p>
          <div className="hero-actions">
            <Link to={href('#work')} className="btn btn-primary">
              {t(ui.hero.viewWork)}
            </Link>
            {visibility.cvDownload && (
              <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-secondary" data-testid="cv-download">
                {t(ui.hero.downloadCv)}
              </a>
            )}
          </div>
          <p className="hero-availability">{t(ui.hero.availability)}</p>
        </div>
        <div className="hero-side">
          <Portrait />
          <ul className="hero-proof" aria-label={t(ui.hero.proofLabel)} data-testid="hero-proof">
            {proof.map((item) => (
              <li key={item.id}>
                <strong>{t(item.strong)}</strong>
                {item.rest && <> {t(item.rest)}</>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  const { t, href } = useLang();
  const featured = stories.filter((s) => s.featured);
  const sw = sections.selectedWork;
  return (
    <section id="work" className="sw" aria-labelledby="work-title">
      <div className="container">
        <div className="sw-head">
          <h2 id="work-title">{t(sw.title)}</h2>
          <p className="sw-intro">{t(sw.intro)}</p>
          <p className="sw-label">
            <span className="label label-anon">{t(ui.status.anonymized)}</span>
            <span className="sw-note">{t(sw.diagramNote)}</span>
          </p>
        </div>
        <ol className="sw-list" data-testid="selected-work">
          {featured.map((st, i) => (
            <li key={st.slug} className={`sw-case${i === 0 ? ' sw-lead' : ''}`}>
              <article aria-labelledby={`sw-${st.slug}`}>
                <p className="sw-area">{t(st.area)}</p>
                <h3 id={`sw-${st.slug}`}>{t(st.title)}</h3>
                <p className="sw-teaser">{t(st.teaser ?? st.risk)}</p>
                {st.diagram && <WorkDiagram diagram={st.diagram} id={`sw-${st.slug}`} />}
                <Link to={href(caseStudyPath(st.slug))} className="arrow sw-link">
                  {t(sw.readCase)}
                  <span className="sr-only">: {t(st.title)}</span>
                </Link>
              </article>
            </li>
          ))}
        </ol>
        {/* Phase 05A: the other two case studies are listed on the Work page (IA §6). */}
        <p className="sw-all">
          <Link to={href('work')} className="arrow sw-link" data-testid="all-case-studies">
            {t(sw.all)}
          </Link>
        </p>
      </div>
    </section>
  );
}

/**
 * QA Lab preview (Phase 04C, IA §6 block 3): DocuTrail in a few lines with its label and
 * counts from the CSV, a compact list of the practice projects, and the AI workflow link.
 * The sample test case panel lives on its own case page (and returns to DocuTrail in 06B).
 */
function QaLabPreview() {
  const { t, href } = useLang();
  const s = docutrail.stats;
  const lp = sections.labPreview;
  const projects = visibility.futureProjects ? futureProjects.filter((p) => p.visible && p.href) : [];
  return (
    <section id="lab" className="hp hp-lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="hp-head">
          <h2 id="lab-title">{t(sections.lab.title)}</h2>
          <p className="hp-intro">{t(sections.lab.intro)}</p>
        </div>
        <div className="hp-lab-grid">
          <div className="hp-lab-main">
            <article className="hp-docutrail" aria-labelledby="lab-docutrail" data-testid="lab-docutrail">
              <p className="hp-labels">
                <span className="label label-fictional">{t(ui.status.fictional)}</span>
              </p>
              <h3 id="lab-docutrail">DocuTrail</h3>
              <p className="hp-counts">
                <span>
                  <strong>{s.caseCount}</strong> {t(lp.designed)}
                </span>
                <span aria-hidden="true"> · </span>
                <span>
                  <strong>{s.executedCount}</strong> {t(lp.executed)}
                </span>
              </p>
              <p>{t(docutrailText.tagline)}</p>
              <p className="hp-note">{t(docutrailText.disclaimer)}</p>
              <Link to={href(DOCUTRAIL)} className="arrow hp-link">
                {t(lp.open)}
              </Link>
            </article>
            <p className="hp-ai">
              <Link to={href('lab/ai-workflow')} className="arrow">
                {t(sections.ai.title)}
              </Link>
            </p>
          </div>
          {projects.length > 0 && (
            <div className="hp-practice">
              {/* One label for the group: every item here is a practice project (built to learn, outside paid work). */}
              <p className="hp-labels">
                <span className="label label-practice">{t(lp.practiceLabel)}</span>
              </p>
              <h3>{t(lp.practiceTitle)}</h3>
              <ul className="hp-projects" data-testid="personal-projects">
                {projects.map((p) => (
                  <li key={p.id}>
                    <p className="hp-project-title">
                      <a href={p.href!} target="_blank" rel="noopener noreferrer">
                        {t(p.title)}
                      </a>
                    </p>
                    <p className="hp-project-summary">{t(p.summary)}</p>
                    <p className="hp-tools" dir="ltr">
                      {p.tools.join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <p className="sw-all">
          <Link to={href('lab')} className="arrow sw-link" data-testid="all-lab">
            {t(pages.lab.homeLink)}
          </Link>
        </p>
      </div>
    </section>
  );
}

/** About preview (Phase 04C, IA §6 block 4). The full experience, skills and education are on /about/ (D-040). */
function AboutPreview() {
  const { t, href, lang } = useLang();
  const ap = sections.aboutPreview;
  const [now, before] = experience;
  return (
    <section id="about" className="hp hp-about" aria-labelledby="about-title">
      <div className="container hp-about-grid">
        <div>
          <h2 id="about-title">{t(ap.title)}</h2>
          <p className="hp-body">{t(ap.body)}</p>
          <Link to={href('about')} className="arrow hp-link">
            {t(ap.more)}
          </Link>
        </div>
        <dl className="hp-facts" data-testid="about-facts">
          <div>
            <dt>{t(ap.now)}</dt>
            <dd>
              {t(now.title)}
              {lang === 'ar' ? '، ' : ', '}
              {t(now.org)}
            </dd>
          </div>
          <div>
            <dt>{t(ap.before)}</dt>
            <dd>{t(before.title)}</dd>
          </div>
          <div>
            <dt>{t(ap.certificate)}</dt>
            <dd>ISTQB CTFL 4.0.1</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/** Contact block (Phase 04C, IA §5 "Home end": Email me, LinkedIn). Phone, WhatsApp and services are on /contact/. */
function ContactBlock() {
  const { t, href } = useLang();
  const cb = sections.contactBlock;
  const email = contact.links.find((c) => c.id === 'email')!;
  const linkedin = contact.links.find((c) => c.id === 'linkedin')!;
  return (
    <section id="contact" className="hp hp-contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">{t(cb.title)}</h2>
        <p className="hp-intro">{t(cb.intro)}</p>
        <div className="hp-actions">
          <a href={email.href} className="btn btn-primary" data-contact="email">
            {t(cb.email)}
          </a>
          <a
            href={linkedin.href}
            className="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            data-contact="linkedin"
          >
            {t(linkedin.label)}
          </a>
        </div>
        <p className="hp-direct">
          <bdi dir="ltr">{email.value}</bdi>
          {visibility.cvDownload && (
            <>
              <span aria-hidden="true"> · </span>
              <a href={assets.cv.path} download={assets.cv.fileName} data-testid="contact-cv">
                {t(ui.hero.downloadCv)}
              </a>
            </>
          )}
        </p>
        {visibility.services && (
          <p className="hp-freelance">
            <Link to={href('contact#services')} className="arrow">
              {t(cb.freelance)}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

/** Old links to sections that moved off the home page (B-24) go to their new place. */
function useMovedSections() {
  const { route, navigate } = useRouter();
  const { href } = useLang();
  const moved = route.hash && Object.prototype.hasOwnProperty.call(homeHashMap, route.hash) ? homeHashMap[route.hash].split('#') : null;
  const query = route.search.toString();
  const target = moved ? href(moved[0]) + (query ? `?${query}` : '') + `#${moved[1]}` : '';
  useEffect(() => {
    if (target) navigate(target, { replace: true });
  }, [target, navigate]);
}

export function Home() {
  useMovedSections();
  return (
    <>
      <Hero />
      <SelectedWork />
      <QaLabPreview />
      <AboutPreview />
      <ContactBlock />
    </>
  );
}
