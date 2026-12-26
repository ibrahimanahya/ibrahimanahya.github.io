import { useEffect, useId, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useSeen } from '../lib/seen';
import { useTabs } from '../lib/tabs';
import { CaseCover } from '../components/CaseCover';
import { Icon } from '../components/Icon';
import { PaymentStage } from '../components/PaymentStage';
import { SectionHead } from '../components/SectionHead';
import { assets, home, homeHashMap, site, stories, tracedTests, ui, visibility } from '../data/portfolio';

/* ------------------------------------------------------------------ */
/* Home (V3-R-21): the payment case as a drawing → case covers → how I   */
/* test → AI and automation → QA Lab → contact. Each section has one     */
/* drawing and at most one action beside its heading. No footer.         */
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
          {c.picks.map((pick, i) => (
            <li key={pick.slug}>
              <CaseCover story={stories.find((s) => s.slug === pick.slug)!} heading="h3" large={i === 0}>
                <p>{t(pick.body)}</p>
                <p className="cover-result">
                  <Icon name="check" />
                  {t(pick.result)}
                </p>
              </CaseCover>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PAGE_WIDTH = 86;

/** A page in the drawing; `role` marks the two pages that belong to one person. */
function BenchPage({ x, role = '' }: { x: number; role?: string }) {
  return (
    <g className={`bench-page ${role}`}>
      <rect x={x} y="120" width={PAGE_WIDTH} height="116" rx="9" />
      <path d={`M${x + 18} 150h50M${x + 18} 172h34`} />
    </g>
  );
}

/** How I test: four questions as tabs, and one drawing of the bulk-splitting case that answers each. */
function Approach() {
  const { t } = useLang();
  const a = home.approach;
  const id = useId();
  const { active, tab } = useTabs(a.stages.length);
  const stage = a.stages[active];
  return (
    <section id="approach" className="band is-tinted" aria-labelledby="approach-title">
      <div className="container">
        <SectionHead id="approach-title" title={t(a.title)} intro={t(a.intro)} />
        <div className="questions" role="tablist" aria-labelledby="approach-title" data-testid="approach-tabs">
          {a.stages.map((s, i) => (
            <button key={s.id} {...tab(i, id)} className={`question${i <= active ? ' is-done' : ''}`}>
              <strong>{t(s.title)}</strong>
              <span>{t(s.q)}</span>
            </button>
          ))}
        </div>
        <div className="bench" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} data-stage={stage.id} data-testid="bench">
          <svg viewBox="0 0 1160 330" role="img" aria-labelledby={`${id}-drawing`}>
            <title id={`${id}-drawing`}>{t(a.drawing)}</title>
            <path className="bench-limit" d="M580 40V300" />
            {a.groups.map((g, i) => (
              <text key={i} className="bench-group" x={i ? 870 : 290} y="318" textAnchor="middle">
                {t(g)}
              </text>
            ))}
            {[40, 146, 252, 918, 1024].map((x) => (
              <BenchPage key={x} x={x} />
            ))}
            <path className="bench-tie is-together" d="M401 108C401 62 507 62 507 108" />
            <path className="bench-tie is-apart" d="M401 108C401 20 855 20 855 108" />
            <BenchPage x={358} role="is-second" />
            <BenchPage x={464} role="is-first" />
            {[401, 507, 655, 1067].map((x, i) => (
              <circle key={x} className="bench-probe" style={{ ['--k' as string]: i }} cx={x} cy="272" r="11" />
            ))}
          </svg>
          <p className="bench-say" aria-live="polite">
            {t(stage.say)}
            {stage.more && <small>{t(stage.more)}</small>}
          </p>
        </div>
      </div>
    </section>
  );
}

/** The assistant's drafts, reviewed on request: kept, removed, or added by me. */
function DraftReview() {
  const { t } = useLang();
  const r = home.ai.review;
  const [done, setDone] = useState(false);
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
          {t(done ? r.again : r.start)}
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
        {r.requests.map(([method, path, status], i) => (
          <li key={i} dir="ltr" style={{ ['--k' as string]: i }}>
            <b>{method}</b>
            <span>{path}</span>
            <i>
              {status} <Icon name="check" />
              <span className="sr-only">{t(r.passed)}</span>
            </i>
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

/** Who does what, then one review done by hand and one run done by a machine. */
function AiAutomation() {
  const { t, href } = useLang();
  const A = home.ai;
  return (
    <section id="ai" className="band" aria-labelledby="ai-title">
      <div className="container">
        <SectionHead id="ai-title" title={t(A.title)} intro={t(A.intro)} action={{ to: href('lab/ai-workflow'), label: t(A.more), testId: 'ai-more' }} />
        <ol className="rail" role="list" data-testid="ai-steps">
          {A.steps.map((s, i) => (
            <li key={i} className={`is-${s.by}`}>
              {t(s.title)}
              <small>{t(s.who)}</small>
            </li>
          ))}
        </ol>
        <div className="ai-pair">
          <DraftReview />
          <RecordedRun />
        </div>
      </div>
    </section>
  );
}

function LabPreview() {
  const { t, href } = useLang();
  const L = home.lab;
  const [ref, seen] = useSeen<SVGSVGElement>();
  const box = (kind: string, label: string, x: number, y: number, width: number) => (
    <g key={label} className={`map-box is-${kind}`}>
      <rect x={x} y={y} width={width} height="56" rx="10" />
      <text x={x + width / 2} y={y + 35} textAnchor="middle">
        {label}
      </text>
    </g>
  );
  return (
    <section id="lab" className="band is-navy" aria-labelledby="lab-title">
      <div className="container">
        <SectionHead id="lab-title" title={t(L.title)} intro={t(L.intro)} action={{ to: href('lab'), label: t(L.enter), testId: 'enter-lab' }} />
        <svg className={`map${seen ? ' is-seen' : ''}`} ref={ref} viewBox="0 0 1000 390" role="img" aria-label={t(L.map)} data-testid="lab-map">
          {[105, 285, 285, 285].map((to, i) => (
            <path key={i} className="map-line" pathLength={1} style={{ ['--k' as string]: i }} d={`M250 ${60 + i * 90}C360 ${60 + i * 90} 380 ${to} 470 ${to}`} />
          ))}
          <path className="map-line is-base" d="M690 105C750 105 750 195 800 195M690 285C750 285 750 195 800 195" />
          {tracedTests.map((x, i) => box('test', x.name, 20, 32 + i * 90, 230))}
          {box('page', 'SignupPage', 470, 77, 220)}
          {box('page', 'LoginPage', 470, 257, 220)}
          {box('base', 'BasePage', 800, 167, 180)}
        </svg>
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
