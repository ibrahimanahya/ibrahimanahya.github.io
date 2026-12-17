import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import {
  assets,
  certificates,
  education,
  experience,
  languages,
  pages,
  sections,
  site,
  skillGroups,
  skillsText,
  ui,
  visibility,
} from '../data/portfolio';

/*
 * About (Phase 07A, IA §11): portrait and short story, at a glance, experience (#experience),
 * education, certificates, languages, skills (#skills, rebuilt in 07B), how I work, CV.
 * Experience bullets, education, certificates and languages keep their text (COPY_DECK §7).
 */

function Block({
  id,
  title,
  children,
  testId,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  testId?: string;
}) {
  return (
    <section className="page-block" id={id} aria-labelledby={`${id}-title`} data-testid={testId}>
      <div className="page-block-head">
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      <div className="page-block-body">{children}</div>
    </section>
  );
}

function Glance() {
  const { t } = useLang();
  const g = ui.glance;
  const rows = [
    [g.role, g.roleValue],
    [g.focus, g.focusValue],
    [g.cert, g.certValue],
    [g.tools, g.toolsValue],
    [g.practice, g.practiceValue],
    [g.languages, g.languagesValue],
  ] as const;
  return (
    <Block id="glance" title={t(g.title)} testId="about-glance">
      <dl className="about-facts">
        {rows.map(([k, v]) => (
          <div key={k.en}>
            <dt>{t(k)}</dt>
            <dd>{t(v)}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

function Experience() {
  const { t } = useLang();
  return (
    <Block id="experience" title={t(sections.experience.title)}>
      <ol className="about-timeline">
        {experience.map((e) => (
          <li key={e.id} data-experience={e.id}>
            <h3>{t(e.title)}</h3>
            <p className="about-org">
              {t(e.org)} · {t(e.location)}
            </p>
            <p className="about-dates">{t(e.dates)}</p>
            <ul className="about-bullets">
              {e.bullets.map((b, i) => (
                <li key={i}>{t(b)}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Block>
  );
}

/** Skills (Phase 07B): grouped plain text, no bars or chips; each group links to where it is shown. */
function Skills() {
  const { t, href } = useLang();
  return (
    <Block id="skills" title={t(sections.skills.title)}>
      <div className="skill-groups">
        {skillGroups.map((g) => (
          <div key={g.id} className="skill-group" data-skill-group={g.id}>
            <h3>{t(g.title)}</h3>
            {g.note && <p className="skill-note">{t(g.note)}</p>}
            <p className="skill-items">{g.items.map((it) => t(it)).join(t({ en: ', ', ar: '، ' }))}</p>
            {g.detail && <p className="skill-detail">{t(g.detail)}</p>}
            {g.evidence && (
              <p className="skill-evidence">
                <span>{t(skillsText.seeIt)}</span>{' '}
                {g.evidence.map((e, i) => (
                  <span key={e.to}>
                    {i > 0 && <span aria-hidden="true"> · </span>}
                    <Link to={href(e.to)}>{t(e.label)}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </Block>
  );
}

export function AboutPage() {
  const { t, href } = useLang();
  const a = pages.about;
  const p = assets.portrait;
  return (
    <>
      <header className="container page-head about-head">
        <div className="about-intro">
          <h1>{t(a.title)}</h1>
          <p className="page-intro">{t(a.intro[0])}</p>
          <p className="about-intro-2">{t(a.intro[1])}</p>
        </div>
        {p && (
          <picture className="about-portrait">
            <source srcSet={p.webp} type="image/webp" />
            <img src={p.jpg} alt={t(site.name)} width={p.size} height={p.size} decoding="async" />
          </picture>
        )}
      </header>
      <div className="container page-body">
        <Glance />
        <Experience />
        {visibility.education && (
          <Block id="education" title={t(sections.education.title)}>
            <ul className="about-list">
              {education.map((ed) => (
                <li key={ed.id}>
                  <strong>{t(ed.degree)}</strong>
                  <span>
                    {t(ed.school)} · {t(ed.dates)}
                  </span>
                </li>
              ))}
            </ul>
          </Block>
        )}
        {visibility.certificates && (
          <Block id="certificates" title={t(sections.certificates.title)}>
            <ul className="about-list">
              {certificates.map((c) => (
                <li key={c.id} data-certificate={c.id}>
                  <strong>{t(c.title)}</strong>
                  <span>{t(c.date)}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}
        <Block id="languages" title={t(sections.languages.title)}>
          <ul className="about-list">
            {languages.map((lg) => (
              <li key={lg.id}>
                <strong>{t(lg.name)}</strong>
                <span>{t(lg.level)}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Skills />
        <Block id="how" title={t(a.howTitle)}>
          <p className="about-how">{t(a.how)}</p>
          <p>
            <Link to={href('lab/ai-workflow')} className="arrow lab-link">
              {t(sections.ai.title)}
            </Link>
          </p>
        </Block>
        <Block id="cv" title={t(a.cvTitle)}>
          <p>
            <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-primary" data-testid="about-cv">
              {t(ui.hero.downloadCv)}
            </a>
          </p>
          <p className="about-note">{t(a.cvNote)}</p>
        </Block>
      </div>
    </>
  );
}
