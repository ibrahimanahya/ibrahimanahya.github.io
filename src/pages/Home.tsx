import { useEffect, useState, type ReactNode } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useSeen } from '../lib/seen';
import { CaseCover } from '../components/CaseCover';
import { Icon } from '../components/Icon';
import { PaymentStage } from '../components/PaymentStage';
import { SectionHead } from '../components/SectionHead';
import newman from '../assets/lab/newman.webp';
import { assets, home, homeHashMap, pages, site, stories, tracedTests, ui, visibility, type L } from '../data/portfolio';

/* ------------------------------------------------------------------ */
/* Home (V3-R-21, V3-R-22): the payment case as a drawing → case covers  */
/* → how I test → AI and automation → QA Lab → contact. Each section      */
/* answers one question, with at most one action beside its heading.     */
/* ------------------------------------------------------------------ */

function Hero() {
  const { t, href } = useLang();
  const h = ui.hero.headline;
  return (
    <section id="about" className="intro" aria-labelledby="hero-title">
      <div className="intro-text">
        <p className="intro-who">
          <strong data-testid="hero-name">{t(site.name)}</strong>
          <span>{t(ui.hero.role)}</span> <span className="intro-cert">{t(ui.hero.certified)}</span>
        </p>
        <h1 id="hero-title" className="intro-title">
          {t(h.before)}
          <span className="should">{t(h.should)}</span>
          {t(h.between)}
          <span className="does">{t(h.does)}</span>
          {t(h.after)}
        </h1>
        <p className="intro-lead" data-testid="hero-summary">
          {t(ui.hero.intro)}
        </p>
        <div className="intro-actions">
          <Link to={href('work')} className="btn btn-primary" data-testid="hero-cases">
            {t(ui.hero.viewCases)}
            <Icon name="arrow" />
          </Link>
          {visibility.cvDownload && (
            <a href={assets.cv.path} download={assets.cv.fileName} type="application/pdf" className="btn btn-secondary" aria-label={t(ui.hero.downloadCv)} data-testid="hero-cv">
              <Icon name="download" />
              {t(ui.hero.getCv)}
            </a>
          )}
        </div>
      </div>
      <PaymentStage />
    </section>
  );
}

function CaseStudies() {
  const { t, href } = useLang();
  const c = home.cases;
  const [ref, seen] = useSeen<HTMLUListElement>(0.2);
  return (
    <section id="case-studies" className="band" aria-labelledby="cases-title">
      <span id="work" className="anchor-alias" aria-hidden="true" />
      <div className="container">
        <SectionHead id="cases-title" title={t(c.title)} intro={t(c.intro)} action={{ to: href('work'), label: t(c.all), testId: 'all-case-studies' }} />
        <ul className={`covers has-large${seen ? ' is-seen' : ''}`} role="list" ref={ref} data-testid="case-cards">
          {c.picks.map((slug, i) => (
            <li key={slug}>
              <CaseCover story={stories.find((s) => s.slug === slug)!} heading="h3" large={i === 0} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** One picture per stage: a requirement with a question, the ways through a feature, the step that broke, the test run again. */
const STAGE_ART: Record<string, ReactNode> = {
  understand: (
    <>
      <path className="stage-page" d="M34 8H96L122 34V124H34Z" />
      <path className="stage-page" d="M96 8V34H122" />
      <path className="stage-line" d="M52 50H100M52 72H84M52 94H76" />
      <circle className="stage-ask" cx="112" cy="92" r="26" />
      <path className="stage-sign" d="M104 87a8 8 0 1 1 11.700 7.100c-2.500 1.300-3.700 2.500-3.700 5.200M112 106v.2" />
    </>
  ),
  design: (
    <>
      <path className="stage-way" d="M22 66H138" />
      <path className="stage-way is-other" d="M46 66C66 66 62 20 84 20H138M46 66C66 66 62 112 84 112H138" />
      <circle className="stage-dot" cx="22" cy="66" r="10" />
      {[20, 66, 112].map((y) => (
        <circle key={y} className={`stage-end${y === 66 ? '' : ' is-other'}`} cx="138" cy={y} r="11" />
      ))}
    </>
  ),
  investigate: (
    <>
      <path className="stage-way" d="M12 58H52M96 58H150" />
      <circle className="stage-dot" cx="16" cy="58" r="9" />
      <circle className="stage-dot" cx="146" cy="58" r="9" />
      <path className="stage-handle" d="M102 88L128 114" />
      <circle className="stage-page" cx="74" cy="58" r="40" />
      <circle className="stage-box is-failed" cx="74" cy="58" r="20" />
      <path className="stage-sign" d="M66 50l16 16M82 50l-16 16" />
    </>
  ),
  verify: (
    <>
      <path className="stage-way" d="M124 40A50 50 0 1 0 130 74" />
      <path className="stage-way" d="M128 16V42H102" />
      <circle className="stage-box is-passed" cx="80" cy="66" r="26" />
      <path className="stage-sign" d="M69 67l8 8 15-17" />
    </>
  ),
};

/** How I test (V3-R-22): four stages side by side, all readable at once. */
function Approach() {
  const { t } = useLang();
  const a = home.approach;
  return (
    <section id="approach" className="band is-tinted" aria-labelledby="approach-title">
      <div className="container">
        <SectionHead id="approach-title" title={t(a.title)} intro={t(a.intro)} />
        <ol className="how" role="list" data-testid="approach">
          {a.stages.map((s) => (
            <li key={s.id} className={`stage is-${s.id}`}>
              <svg className="stage-art" viewBox="0 0 160 132" aria-hidden="true" focusable="false">
                {STAGE_ART[s.id]}
              </svg>
              <div>
                <h3>{t(s.title)}</h3>
                <p>{t(s.does)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** The assistant's drafts after my review: kept, removed, or added by me. The button shows them as they came. */
function DraftReview() {
  const { t } = useLang();
  const r = home.ai.review;
  const [done, setDone] = useState(true);
  return (
    <div className={`drafts${done ? ' is-reviewed' : ''}`} data-testid="draft-review">
      <h3>{t(r.title)}</h3>
      <p>{t(r.rule)}</p>
      <ul role="list" aria-live="polite">
        {r.drafts
          .filter((d) => done || d.kind !== 'mine')
          .map((d, i) => (
            <li key={i} className={`draft is-${d.kind}`}>
              {done && d.kind === 'cut' ? <s>{t(d.text)}</s> : <span>{t(d.text)}</span>}
              {done && (
                <em>
                  {d.kind !== 'mine' && <Icon name={d.kind === 'keep' ? 'check' : 'cross'} />}
                  {t(d.verdict)}
                </em>
              )}
            </li>
          ))}
      </ul>
      <div className="drafts-end">
        <button type="button" className="btn btn-ink" onClick={() => setDone(!done)}>
          {t(done ? r.before : r.after)}
        </button>
        <p>{t(r.note)}</p>
      </div>
    </div>
  );
}

function RecordedRun() {
  const { t } = useLang();
  const r = home.ai.run;
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div className={`run${seen ? ' is-seen' : ''}`} ref={ref} data-testid="recorded-run">
      <h3>{t(r.title)}</h3>
      <p>{t(r.intro)}</p>
      <ol role="list">
        {r.steps.map((step, i) => (
          <li key={i} style={{ ['--k' as string]: i }}>
            <span>{t(step)}</span>
            <Icon name="check" />
            <span className="sr-only">{t(r.passed)}</span>
          </li>
        ))}
      </ol>
      <p className="run-sum">
        {t(r.sum)}
        <small>{t(r.when)}</small>
      </p>
    </div>
  );
}

/** One review done by hand, and one run done by a machine. */
function AiAutomation() {
  const { t, href } = useLang();
  const A = home.ai;
  return (
    <section id="ai" className="band" aria-labelledby="ai-title">
      <div className="container">
        <SectionHead id="ai-title" title={t(A.title)} intro={t(A.intro)} action={{ to: href('lab/ai-workflow'), label: t(A.more), testId: 'ai-more' }} />
        <div className="ai-pair">
          <DraftReview />
          <RecordedRun />
        </div>
      </div>
    </section>
  );
}

/** Three things to do in the Lab, each shown as it looks there. The whole item is the link. */
function LabPreview() {
  const { t, href } = useLang();
  const lab = home.lab;
  const D = pages.lab.defect;
  const login = tracedTests.find((x) => x.name === 'Login')!;
  const text = (item: { title: L; text: L }, anchor: string) => (
    <div className="try-text">
      <h3>
        <Link to={`${href('lab')}#${anchor}`} className="try-link">
          {t(item.title)}
          <Icon name="arrow" />
        </Link>
      </h3>
      <p>{t(item.text)}</p>
    </div>
  );
  return (
    <section id="lab" className="band is-navy" aria-labelledby="lab-title">
      <div className="container">
        <SectionHead id="lab-title" title={t(lab.title)} intro={t(lab.intro)} action={{ to: href('lab'), label: t(lab.enter), testId: 'enter-lab' }} />
        <ul className="tries" role="list" data-testid="lab-preview">
          <li className="try is-defect">
            <div className="try-art" aria-hidden="true">
              <i className="bubble" />
              <i className="bubble is-mine" />
              <p className="try-toast">
                <span>
                  <Icon name="check" />
                </span>
                {t(D.message)}
              </p>
            </div>
            {text(lab.defect, 'lab-defect')}
          </li>
          <li className="try">
            <div className="try-art is-steps" aria-hidden="true">
              {login.steps.map((s, i) => (
                <span key={i}>
                  <Icon name={s.act} />
                  {t(s.text)}
                </span>
              ))}
              <span className="is-check">
                <Icon name="check" />
                {t(login.result)}
              </span>
            </div>
            {text(lab.browser, 'lab-trace')}
          </li>
          <li className="try">
            <div className="try-art is-report" aria-hidden="true">
              <img src={newman} alt="" width="1442" height="901" loading="lazy" decoding="async" />
            </div>
            {text(lab.report, 'lab-run')}
          </li>
        </ul>
      </div>
    </section>
  );
}

function End() {
  const { t, href } = useLang();
  return (
    <section id="contact" className="band" aria-labelledby="contact-title">
      <div className="container band-end">
        <h2 id="contact-title">{t(home.end.title)}</h2>
        <Link to={href('contact')} className="btn btn-primary" data-testid="home-contact">
          {t(home.end.action)}
          <Icon name="arrow" />
        </Link>
      </div>
    </section>
  );
}

/** Old links to sections that moved off the home page (B-24, IA v3 §2) go to their new place. */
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
    <div className="v4 home">
      <Hero />
      <CaseStudies />
      <Approach />
      <AiAutomation />
      <LabPreview />
      <End />
    </div>
  );
}
