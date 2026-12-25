import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { CaseDiagram } from '../components/CaseDiagram';
import { CaseStatus } from '../components/CaseStatus';
import { Code } from '../components/Code';
import { Icon } from '../components/Icon';
import { Investigation } from '../components/Investigation';
import {
  aiWorkflow,
  assets,
  caseStudyPath,
  contact,
  futureProjects,
  home,
  homeHashMap,
  site,
  stories,
  ui,
  visibility,
  type WorkDiagram,
} from '../data/portfolio';

/* ------------------------------------------------------------------ */
/* Home, Refinement R2–R5 (docs/portfolio-v3/refinement).               */
/* Meet Ibrahim and one investigation → Case studies → How I test →     */
/* AI and automation → Tools → QA Lab → Let's talk (V3-R-17). Each section has one job and, where it leads    */
/* somewhere bigger, one action beside its heading. No footer.          */
/* ------------------------------------------------------------------ */

function Hero() {
  const { t, href } = useLang();
  const h = ui.hero.headline;
  return (
    <section id="about" className="r-hero" aria-labelledby="hero-title">
      <div className="container r-hero-grid">
        <div className="r-hero-text">
          <div className="hero-id">
            <p className="hero-name">{t(site.name)}</p>
            <p className="hero-kicker">{t(ui.hero.role)}</p>
          </div>
          <h1 id="hero-title" className="hero-title">
            {t(h.before)}
            <mark className="hero-mark">{t(h.mark)}</mark>
            {t(h.after)}
          </h1>
          <p className="hero-intro" data-testid="hero-summary">
            {t(ui.hero.intro)}
          </p>
          <p className="hero-own" data-testid="hero-own">
            {t(ui.hero.ownLine)}
          </p>
          <div className="hero-actions">
            <Link to={href('work')} className="btn btn-primary" data-testid="hero-cases">
              {t(ui.hero.viewCases)}
              <Icon name="arrow" />
            </Link>
            {visibility.cvDownload && (
              <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-secondary" aria-label={t(ui.hero.downloadCv)} data-testid="hero-cv">
                <Icon name="download" />
                {t(ui.hero.getCv)}
              </a>
            )}
            <Link to={href('contact')} className="hero-link" data-testid="hero-contact">
              {t(ui.hero.contactMe)}
            </Link>
          </div>
          <div className="hero-foot">
            <p className="status-line" data-testid="hero-status">
              <span className="status-dot" aria-hidden="true" />
              {t(ui.hero.status)}
            </p>
            <Link to={href('#approach')} className="hero-link hero-how" data-testid="hero-approach">
              {t(ui.hero.investigate)}
              <Icon name="arrowDown" />
            </Link>
          </div>
        </div>
        <Investigation inHero />
      </div>
    </section>
  );
}

/** Section heading with its one action beside it (owner decision 19). */
function SectionHead({ id, title, lede, action }: { id: string; title: string; lede?: string; action?: { to: string; label: string; testId?: string } }) {
  return (
    <div className="r-head">
      <div className="r-head-text">
        <h2 id={id}>{title}</h2>
        {lede && <p className="r-lede">{lede}</p>}
      </div>
      {action && (
        <Link to={action.to} className="btn btn-primary r-head-action" data-testid={action.testId}>
          {action.label}
          <Icon name="arrow" />
        </Link>
      )}
    </div>
  );
}

/** Tabs helper: arrow keys follow the reading direction (WAI-ARIA tabs pattern). */
function useTabs(count: number) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    let to: number | null = null;
    if (step) to = (i + step + count) % count;
    if (e.key === 'Home') to = 0;
    if (e.key === 'End') to = count - 1;
    if (to === null) return;
    e.preventDefault();
    setActive(to);
    refs.current[to]?.focus();
  };
  return { active, setActive, refs, onKey };
}

/**
 * How I test: four stages on one connected line, and one real case (S-01) that changes with the
 * stage. The line fills up to the chosen stage: the trace now follows the investigation, not the scroll.
 */
function Approach() {
  const { t, href } = useLang();
  const a = home.approach;
  const { active, setActive, refs, onKey } = useTabs(a.stages.length);
  const base = useId();
  const st = a.stages[active];
  return (
    <section id="approach" className="r-section r-approach" aria-labelledby="approach-title">
      <SectionHead id="approach-title" title={t(a.title)} />
      <div className="flow" role="tablist" aria-labelledby="approach-title" data-testid="approach-tabs" style={{ ['--step' as string]: active }}>
        <span className="flow-line" aria-hidden="true" />
        {a.stages.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={`flow-stage${i <= active ? ' is-done' : ''}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="flow-dot" aria-hidden="true" />
            <span className="flow-title">{t(s.title)}</span>
            <span className="flow-q">{t(s.q)}</span>
          </button>
        ))}
      </div>
      <div className="flow-panel" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`}>
        <p className="flow-case">
          <span>{t(a.scenario)}</span>
          <Link to={href(caseStudyPath('payment-disabled-service'))} className="text-link">
            {t(home.cases.leadTitle)}
          </Link>
        </p>
        <div className="flow-card" key={st.id} data-stage={st.id}>
          <p className="flow-k">{t(st.k)}</p>
          {'v' in st && st.v && <p className="flow-v">{t(st.v)}</p>}
          {'rows' in st && st.rows && (
            <dl className="flow-rows">
              {st.rows.map(([k, v], i) => (
                <div key={i} className={'bad' in st && st.bad === i ? 'is-bad' : undefined}>
                  <dt>{t(k)}</dt>
                  <dd>{t(v)}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  );
}

/** AI-assisted QA and test automation, kept apart (owner decision 17, brief §11.2). */
function AiAutomation() {
  const { t, href } = useLang();
  const A = home.ai;
  const tabs = useTabs(2);
  const base = useId();
  const [item, setItem] = useState(0);
  const it = A.autoItems[item];
  const proj = 'project' in it ? futureProjects.find((p) => p.id === it.project) : undefined;
  return (
    <section id="ai" className="r-section r-ai" aria-labelledby="ai-title">
      <SectionHead id="ai-title" title={t(A.title)} lede={t(A.lede)} action={{ to: href('lab/ai-workflow'), label: t(A.more), testId: 'ai-more' }} />
      <div className="ai-tabs" role="tablist" aria-labelledby="ai-title">
        {[A.aiTab, A.autoTab].map((label, i) => (
          <button
            key={i}
            ref={(el) => {
              tabs.refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={tabs.active === i}
            aria-controls={`${base}-p${i}`}
            tabIndex={tabs.active === i ? 0 : -1}
            className="ai-tab"
            onClick={() => tabs.setActive(i)}
            onKeyDown={(e) => tabs.onKey(e, i)}
          >
            {t(label)}
          </button>
        ))}
      </div>
      <div className="ai-board">
        <div role="tabpanel" id={`${base}-p0`} aria-labelledby={`${base}-t0`} hidden={tabs.active !== 0} className="ai-pipe">
          <ol className="pipe" data-testid="ai-pipe">
            {A.steps.map((n) => {
              const s = aiWorkflow.steps[n];
              return (
                <li key={n} className="pipe-step">
                  <p className="pipe-title">{t(s.title)}</p>
                  <p className="pipe-ai">
                    <span className="pipe-who">{t(A.assistant)}</span> {t(s.ai)}
                  </p>
                  <p className="pipe-me">
                    <span className="pipe-who">{t(A.me)}</span> {t(s.me)}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
        <div role="tabpanel" id={`${base}-p1`} aria-labelledby={`${base}-t1`} hidden={tabs.active !== 1} className="ai-auto">
          <ul className="auto-list" role="list">
            {A.autoItems.map((x, i) => (
              <li key={x.id}>
                <button type="button" className="auto-pick" aria-pressed={i === item} onClick={() => setItem(i)}>
                  <span className="auto-title">{t(x.title)}</span>
                  <span className="auto-where">{t(x.where)}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="auto-view" aria-live="polite" key={it.id}>
            {'body' in it && it.body ? (
              <>
                <div className="auto-race" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, i) => (
                    <span key={i} style={{ ['--i' as string]: i }} />
                  ))}
                </div>
                <p>{t(it.body)}</p>
                <Link to={href(it.link!)} className="arrow">
                  {t(it.linkLabel!)}
                </Link>
              </>
            ) : proj?.excerpt ? (
              <figure className="lab-code">
                <figcaption>
                  <code dir="ltr">{proj.excerpt.file}</code>
                </figcaption>
                <pre dir="ltr" tabIndex={0} aria-label={`${proj.excerpt.lang}: ${proj.excerpt.file}`}>
                  <Code source={proj.excerpt.code} />
                </pre>
                <p className="lab-code-note">{t(proj.excerpt.note)}</p>
                <a href={proj.href!} target="_blank" rel="noopener noreferrer" className="arrow">
                  GitHub <span className="sr-only">({t(proj.title)})</span>
                </a>
              </figure>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

const story = (slug: string) => stories.find((s) => s.slug === slug)!;

/**
 * Selected case studies (V3-R-17). Every row is an existing line of the case study; a case only shows
 * the rows it has material for. The payment case is not here because the hero already shows it.
 */
function selectedCases() {
  const hang = story('print-hang');
  const race = story('concurrent-payments');
  const sync = story('partial-external-sync');
  return [
    { s: hang, investigation: hang.role, finding: hang.observed[1], impact: hang.risk },
    { s: race, investigation: race.summary!.role, finding: null, impact: race.risk },
    { s: sync, investigation: sync.summary!.role, finding: null, impact: null },
  ];
}

/** A measured result, before and after, from the story's own figures. */
function Outcome({ diagram }: { diagram: Extract<WorkDiagram, { kind: 'bars' }> }) {
  const { t } = useLang();
  const c = home.cases;
  return (
    <figure className="outcome" data-testid="case-outcome-figure">
      <figcaption>{t(c.longestHang)}</figcaption>
      <dl>
        <div>
          <dt>{t(diagram.beforeLabel)}</dt>
          <dd>
            <bdi>{diagram.before}</bdi> <span>{t(c.minutesBefore)}</span>
          </dd>
        </div>
        <Icon name="arrow" />
        <div className="is-after">
          <dt>{t(diagram.afterLabel)}</dt>
          <dd>
            <bdi>{diagram.after}</bdi> <span>{t(c.minutesAfter)}</span>
          </dd>
        </div>
      </dl>
    </figure>
  );
}

function CaseStudies() {
  const { t, href } = useLang();
  const c = home.cases;
  const cases = selectedCases();
  return (
    <section id="case-studies" className="r-section r-cases" aria-labelledby="cases-title">
      <span id="work" className="anchor-alias" aria-hidden="true" />
      <SectionHead id="cases-title" title={t(c.title)} lede={t(c.intro)} action={{ to: href('work'), label: t(c.all), testId: 'all-case-studies' }} />
      <ul className="case-picks" role="list" data-testid="case-cards">
        {cases.map(({ s, investigation, finding, impact }, i) => (
          <li key={s.slug} className={`case-tile${i === 0 ? ' is-lead' : ''}`}>
            <div className="case-tile-top">
              <p className="meta">{t(s.area)}</p>
              <h3>
                <Link to={href(caseStudyPath(s.slug))} className="stretched">
                  {t(s.title)}
                </Link>
              </h3>
              {s.diagram?.kind === 'bars' && <Outcome diagram={s.diagram} />}
            </div>
            <dl className="case-facts">
              <div>
                <dt>{t(c.fields.problem)}</dt>
                <dd>{t(s.summary!.problem)}</dd>
              </div>
              <div>
                <dt>{t(c.fields.investigation)}</dt>
                <dd>{t(investigation)}</dd>
              </div>
              <div>
                <dt>{t(c.fields.finding)}</dt>
                <dd>{finding ? t(finding) : <CaseDiagram diagram={s.diagram!} compact />}</dd>
              </div>
              {impact && (
                <div>
                  <dt>{t(c.fields.impact)}</dt>
                  <dd>{t(impact)}</dd>
                </div>
              )}
              <div className="case-facts-status">
                <dt>{t(c.fields.status)}</dt>
                <dd>
                  <CaseStatus status={s.status} />
                  <p>{t(s.outcome?.[0] ?? s.summary!.outcome)}</p>
                </dd>
              </div>
            </dl>
            <span className="case-go" aria-hidden="true">
              {t(c.read)}
              <Icon name="arrow" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** QA Lab preview: the public practice projects, each linking to its code (V3-R-13). */
function LabPreview() {
  const { t, href } = useLang();
  const L = home.lab;
  const projects = futureProjects.filter((p) => p.visible && p.href);
  return (
    <section id="lab" className="r-section r-lab" aria-labelledby="lab-title">
      <SectionHead id="lab-title" title={t(L.title)} lede={t(L.intro)} action={{ to: href('lab'), label: t(L.enter), testId: 'enter-lab' }} />
      <ul className="lab-board lab-repos" data-testid="lab-repos">
        {projects.map((p) => (
          <li key={p.id} className="lab-repo">
            <h3>{t(p.title)}</h3>
            <p className="lab-repo-tools" dir="ltr">
              {p.tools.join(' · ')}
            </p>
            <a href={p.href!} target="_blank" rel="noopener noreferrer" className="arrow">
              {t(L.code)} <span className="sr-only">({t(p.title)}, GitHub)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Tools() {
  const { t } = useLang();
  const T = home.tools;
  return (
    <section id="tools" className="r-section r-tools" aria-labelledby="tools-title">
      <SectionHead id="tools-title" title={t(T.title)} lede={t(T.lede)} />
      <ul className="tool-grid" data-testid="tool-grid">
        {T.items.map((x) => (
          <li key={x.id} className="tool-tile">
            <span className="tool-mono" aria-hidden="true">{x.mono}</span>
            <span className="tool-text">
              <span className="tool-kind">{t(x.kind)}</span>
              <bdi className="tool-name" dir="ltr">{x.name}</bdi>
              <span className="tool-where">{t(x.where)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CopyEmail({ value }: { value: string }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 1800);
    return () => window.clearTimeout(id);
  }, [done]);
  return (
    <button
      type="button"
      className="copy-btn"
      data-testid="copy-email"
      aria-label={t(done ? home.contact.copied : home.contact.copy)}
      title={t(home.contact.copy)}
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => setDone(true), () => {});
      }}
    >
      <span aria-hidden="true" className={done ? 'copy-ico is-done' : 'copy-ico'} />
      <span className="sr-only" aria-live="polite">{done ? t(home.contact.copied) : ''}</span>
    </button>
  );
}

function ContactBlock() {
  const { t, href } = useLang();
  const c = home.contact;
  const email = contact.links.find((x) => x.id === 'email')!;
  const others = ['linkedin', 'github'].map((id) => contact.links.find((x) => x.id === id)).filter(Boolean) as typeof contact.links;
  return (
    <section id="contact" className="r-section r-contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{t(c.title)}</h2>
      <p className="r-lede">{t(c.intro)}</p>
      <p className="contact-direct">
        <a href={email.href} data-contact="email">
          <bdi dir="ltr">{email.value}</bdi>
        </a>
        <CopyEmail value={email.value} />
      </p>
      <p className="status-line">
        <span className="status-dot" aria-hidden="true" />
        {t(c.status)}
      </p>
      <div className="hero-actions">
        {visibility.cvDownload && (
          <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-primary" data-testid="contact-cv">
            {t(c.cv)}
          </a>
        )}
        {others.map((o) => (
          <a key={o.id} href={o.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-contact={o.id}>
            {t(o.label)}
          </a>
        ))}
        <Link to={href('contact')} className="arrow">
          {t(c.more)}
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

/** Closing signature: the name, large, as the last thing on the page (decorative; the name is in the header). */
function SignOff() {
  const { t } = useLang();
  return (
    <div className="r-signoff" aria-hidden="true">
      <span>{t(site.name)}</span>
    </div>
  );
}

export function Home() {
  useMovedSections();
  return (
    <div className="r-home">
      <Hero />
      <div className="container">
        <CaseStudies />
        <Approach />
        <AiAutomation />
        <Tools />
        <LabPreview />
        <ContactBlock />
      </div>
      <SignOff />
    </div>
  );
}
