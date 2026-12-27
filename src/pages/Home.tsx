import { useEffect, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useSeen } from '../lib/seen';
import { CaseCover } from '../components/CaseCover';
import { Icon } from '../components/Icon';
import { PaymentStage } from '../components/PaymentStage';
import { SectionHead } from '../components/SectionHead';
import newman from '../assets/lab/newman.jpg';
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
          <span>{t(ui.hero.role)}</span>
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

/**
 * One checklist, four moments: a requirement with a question, planned checks (dashed: not run yet),
 * the run that finds a failure, and the retest where everything passes. Decorative: the text says it.
 */
function StageArt({ stage }: { stage: string }) {
  const rows = [66, 106, 146];
  return (
    <svg className="stage-art" viewBox="28 14 144 176" aria-hidden="true" focusable="false">
      <rect className="stage-page" x="30" y="16" width="140" height="172" rx="12" />
      <path className="stage-title" d="M50 40h56" />
      {rows.map((y, i) => (
        <g key={y}>
          {stage === 'understand' ? (
            <path className={`stage-line${i === 1 ? ' is-marked' : ''}`} d={`M50 ${y}h${[98, 58, 84][i]}`} />
          ) : (
            <>
              <rect className={`stage-box is-${stage === 'design' ? 'planned' : stage === 'investigate' && i === 1 ? 'failed' : 'passed'}`} x="48" y={y - 13} width="26" height="26" rx="6" />
              {stage !== 'design' && <path className="stage-sign" d={stage === 'investigate' && i === 1 ? `M55 ${y - 6}l12 12M67 ${y - 6}l-12 12` : `M54 ${y}l5 5 9-10`} />}
              <path className="stage-line" d={`M88 ${y}h${[62, 48, 56][i]}`} />
            </>
          )}
        </g>
      ))}
      {stage === 'understand' && (
        <>
          <circle className="stage-ask" cx="146" cy="106" r="21" />
          <path className="stage-sign" d="M139.5 101.5a6.5 6.5 0 1 1 9.5 5.800c-2 1.1-3 2-3 4.200M146 117.5v.2" />
        </>
      )}
    </svg>
  );
}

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
              <StageArt stage={s.id} />
              <div>
                <h3>{t(s.title)}</h3>
                <p>{t(s.does)}</p>
                <p className="stage-why">{t(s.why)}</p>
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
