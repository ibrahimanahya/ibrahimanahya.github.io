import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Monogram } from '../components/Layout';
import { Badge, TestPanel } from '../components/Cases';
import { docutrail } from '../data/docutrail';
import {
  aiWorkflow,
  assets,
  certificates,
  contact,
  docutrailText,
  education,
  experience,
  featuredCaseId,
  futureProjects,
  languages,
  sections,
  services,
  site,
  skillGroups,
  stories,
  ui,
  visibility,
} from '../data/portfolio';

function Hero() {
  const { t, href } = useLang();
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Monogram size={72} />
          <h1 id="hero-name">{t(site.name)}</h1>
          <p className="hero-role">{t(site.headline)}</p>
          <ul className="hero-facts">
            <li>{t(site.location)}</li>
            <li>{t(site.certification)}</li>
          </ul>
          <p className="hero-line" data-testid="hero-summary">{t(site.summary)}</p>
          <div className="actions">
            <Link to={href('#work')} className="button button-primary">
              {t(ui.hero.viewWork)}
            </Link>
            <Link to={href('#contact')} className="button">
              {t(ui.hero.contact)}
            </Link>
            {visibility.cvDownload && (
              <a href={assets.cv.path} download={assets.cv.fileName} className="button button-ghost" data-testid="cv-download">
                {t(ui.hero.downloadCv)}
              </a>
            )}
          </div>
          <p className="muted small">{t(ui.hero.audience)}</p>
        </div>
        <aside className="glance" aria-labelledby="glance-title" data-testid="hero-glance">
          <h2 id="glance-title" className="eyebrow">{t(ui.glance.title)}</h2>
          <dl>
            {(['role', 'focus', 'cert', 'tools', 'languages'] as const).map((k) => (
              <div key={k}>
                <dt>{t(ui.glance[k])}</dt>
                <dd>{t(ui.glance[`${k}Value` as const])}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}

function Work() {
  const { t, href } = useLang();
  const featured = stories.filter((s) => s.featured);
  const more = stories.filter((s) => !s.featured);
  const s = docutrail.stats;
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <h2 id="work-title">{t(sections.work.title)}</h2>
        <p className="lead">{t(sections.work.intro)}</p>

        <div className="subsection">
          <div className="subhead">
            <h3>{t(sections.work.professional)}</h3>
            <Badge kind="anon">{t(ui.status.anonymized)}</Badge>
          </div>
          <p className="muted">{t(sections.work.professionalNote)}</p>
          <ol className="story-grid">
            {featured.map((st) => (
              <li key={st.slug} className="card story-card card-link">
                <p className="eyebrow">{t(st.area)}</p>
                <h4>{t(st.title)}</h4>
                <p>{t(st.risk)}</p>
                <Link to={href(`stories/${st.slug}`)} className="text-link">
                  {t(ui.readStory)}
                  <span className="sr-only">: {t(st.title)}</span>
                </Link>
              </li>
            ))}
          </ol>
          <h4 className="small-head">{t(sections.work.more)}</h4>
          <ul className="story-list">
            {more.map((st) => (
              <li key={st.slug}>
                <Link to={href(`stories/${st.slug}`)}>{t(st.title)}</Link>
                <span className="muted"> · {t(st.area)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="subsection">
          <div className="subhead">
            <h3>{t(sections.work.designProject)}</h3>
            <Badge kind="fictional">{t(ui.status.fictional)}</Badge>
          </div>
          <article className="card docutrail-card card-feature">
            <h4>{t(docutrailText.title)}</h4>
            <p>{t(docutrailText.tagline)}</p>
            <ul className="stat-row" aria-label="DocuTrail">
              <li>
                <strong>{s.caseCount}</strong> {t(docutrailText.stats.cases)}
              </li>
              <li>
                <strong>{s.requirementCount}</strong> {t(docutrailText.stats.requirements)}
              </li>
              <li>
                <strong>{s.executedCount}</strong> {t(docutrailText.stats.executed)}
              </li>
            </ul>
            <p className="muted small">{t(docutrailText.disclaimer)}</p>
            <TestPanel caseId={featuredCaseId} />
            <Link to={href('work/docutrail')} className="button button-primary">
              {t(ui.hero.viewWork)}
            </Link>
          </article>
        </div>

        {visibility.futureProjects && futureProjects.some((p) => p.visible && p.href) && (
          <div className="subsection">
            <h3>{t(sections.work.personalProjects)}</h3>
            <p className="muted">{t(sections.work.personalNote)}</p>
            <ul className="story-grid" data-testid="personal-projects">
              {futureProjects
                .filter((p) => p.visible && p.href)
                .map((p) => (
                  <li key={p.id} className="card story-card card-link">
                    <h4>{t(p.title)}</h4>
                    <p>{t(p.summary)}</p>
                    <ul className="chips">
                      {p.tools.map((tool) => (
                        <li key={tool} dir="ltr">
                          {tool}
                        </li>
                      ))}
                    </ul>
                    <p />
                    <a href={p.href!} target="_blank" rel="noopener noreferrer" className="text-link">
                      {t(sections.work.viewCode)}
                      <span className="sr-only">: {t(p.title)}</span>
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        )}

        <div className="subsection card ai-card">
          <h3>{t(sections.ai.title)}</h3>
          <p>{t(aiWorkflow.intro)}</p>
          <ol className="mini-steps">
            {aiWorkflow.steps.map((st, i) => (
              <li key={i}>{t(st.title)}</li>
            ))}
          </ol>
          <Link to={href('ai-workflow')} className="text-link">
            {t(sections.ai.more)}
          </Link>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const { t } = useLang();
  return (
    <section id="experience" className="section section-alt" aria-labelledby="exp-title">
      <div className="container">
        <h2 id="exp-title">{t(sections.experience.title)}</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.id} className="card">
              <div className="timeline-head">
                <h3>{t(e.title)}</h3>
                <p className="muted">
                  {t(e.org)} · {t(e.location)}
                </p>
                <p className="dates">{t(e.dates)}</p>
              </div>
              <ul className="bullets">
                {e.bullets.map((b, i) => (
                  <li key={i}>{t(b)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="two-col">
          {visibility.education && (
            <div>
              <h3>{t(sections.education.title)}</h3>
              <ul className="plain-list">
                {education.map((ed) => (
                  <li key={ed.id}>
                    <strong>{t(ed.degree)}</strong>
                    <br />
                    <span className="muted">
                      {t(ed.school)} · {t(ed.dates)}
                    </span>
                  </li>
                ))}
              </ul>
              <h3>{t(sections.languages.title)}</h3>
              <ul className="plain-list">
                {languages.map((lg) => (
                  <li key={lg.id}>
                    <strong>{t(lg.name)}</strong> · <span className="muted">{t(lg.level)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {visibility.certificates && (
            <div>
              <h3>{t(sections.certificates.title)}</h3>
              <ul className="plain-list">
                {certificates.map((c) => (
                  <li key={c.id}>
                    <strong>{t(c.title)}</strong>
                    <br />
                    <span className="muted">{t(c.date)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { t } = useLang();
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title">{t(sections.skills.title)}</h2>
        <div className="skill-grid">
          {skillGroups.map((g) => (
            <div key={g.id} className="card skill-card" data-skill-group={g.id}>
              <h3>{t(g.title)}</h3>
              {g.note && <p className="muted small">{t(g.note)}</p>}
              <ul className="chips">
                {g.items.map((it, i) => (
                  <li key={i}>{t(it)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {visibility.services && (
          <div className="subsection">
            <h2 className="h3-size">{t(sections.services.title)}</h2>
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
        )}
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title">{t(sections.contact.title)}</h2>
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
              {t(ui.hero.downloadCv)} (PDF)
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </>
  );
}
