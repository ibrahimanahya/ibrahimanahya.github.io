import { useLang } from '../lib/i18n';
import {
  certificates,
  education,
  experience,
  languages,
  pages,
  sections,
  skillGroups,
  visibility,
} from '../data/portfolio';

/*
 * Holding page (Phase 04C, D-040). The experience, education, certificates, languages and
 * skills sections were on the home page; they moved here unchanged (same markup, same text)
 * so the home page can show a short preview. Phase 07A rebuilds this page.
 */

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
      </div>
    </section>
  );
}

export function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <header className="container page-title">
        <h1>{t(pages.about.title)}</h1>
      </header>
      <Experience />
      <Skills />
    </>
  );
}
