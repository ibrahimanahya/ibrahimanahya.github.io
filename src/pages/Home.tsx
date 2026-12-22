import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { docutrail, findCase } from '../data/docutrail';
import { CaseDiagram } from '../components/CaseDiagram';
import {
  aiWorkflow,
  assets,
  caseStudyPath,
  contact,
  DOCUTRAIL,
  futureProjects,
  home,
  homeHashMap,
  riskMatrix,
  site,
  stories,
  ui,
  visibility,
} from '../data/portfolio';

/* ------------------------------------------------------------------ */
/* Home, Refinement R2–R5 (docs/portfolio-v3/refinement).               */
/* Meet Ibrahim → How I test → AI and automation → Case studies →       */
/* QA Lab → Let's talk. Each section has one job and, where it leads    */
/* somewhere bigger, one action beside its heading. No footer.          */
/* ------------------------------------------------------------------ */

function Portrait() {
  const p = assets.portrait;
  if (!p) return null;
  return (
    <picture className="hero-photo">
      <source srcSet={p.webp} type="image/webp" />
      {/* Decorative: the name is in the header and the heading sits beside it. */}
      <img src={p.jpg} alt="" width={p.size} height={p.size} decoding="async" fetchPriority="high" />
    </picture>
  );
}

function Hero() {
  const { t, href } = useLang();
  const h = ui.hero.headline;
  return (
    <section id="about" className="r-hero" aria-labelledby="hero-title">
      <div className="container r-hero-grid">
        <div className="r-hero-text">
          <p className="hero-kicker r-pill">{t(ui.hero.role)}</p>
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
            <Link to={href('#approach')} className="btn btn-primary">
              {t(ui.hero.investigate)}
              <span aria-hidden="true" className="btn-arrow-down" />
            </Link>
            <Link to={href('contact')} className="btn btn-secondary">
              {t(ui.hero.contactMe)}
            </Link>
          </div>
          <p className="status-line" data-testid="hero-status">
            <span className="status-dot" aria-hidden="true" />
            {t(ui.hero.status)}
          </p>
        </div>
        <div className="r-hero-figure">
          <Portrait />
        </div>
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
          <span aria-hidden="true" className="btn-arrow" />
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
            {t(home.cases.lead.title)}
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
                  {Array.from({ length: 20 }, (_, i) => (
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
                  <code>{proj.excerpt.code}</code>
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

/** S-01 simulator: expected vs what Ibrahim saw, per service state (rule corrected in D-039). */
export function PaymentSimulator() {
  const { t } = useLang();
  const m = home.cases.sim;
  const [off, setOff] = useState(true);
  const groupId = useId();
  const row = (label: string, value: string, cls?: string) => (
    <div className="sim-row">
      <dt>{label}</dt>
      <dd className={cls}>{value}</dd>
    </div>
  );
  return (
    <div className="sim" data-testid="payment-sim" data-state={off ? 'off' : 'on'}>
      <div className="sim-top">
        <span id={groupId} className="sim-label">
          {t(m.label)}
        </span>
        <div className="switch" role="radiogroup" aria-labelledby={groupId}>
          {[true, false].map((isOff) => (
            <button
              key={String(isOff)}
              type="button"
              role="radio"
              aria-checked={off === isOff}
              className="switch-opt"
              onClick={() => setOff(isOff)}
              onKeyDown={(e) => {
                if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
                  e.preventDefault();
                  setOff((o) => !o);
                  (e.currentTarget.parentElement?.querySelector('[aria-checked="false"]') as HTMLElement | null)?.focus();
                }
              }}
              tabIndex={off === isOff ? 0 : -1}
            >
              {t(isOff ? m.off : m.on)}
            </button>
          ))}
        </div>
      </div>
      <div className="sim-cols" aria-live="polite">
        <div className="sim-col">
          <p className="sim-col-head">{t(m.expected)}</p>
          <dl>
            {row(t(m.payment), t(m.accepted), 'ok')}
            {row(t(m.credits), t(m.added), 'ok')}
            {row(t(m.service), off ? t(m.staysOff) : t(m.usable))}
          </dl>
        </div>
        <div className="sim-col" key={off ? 'off' : 'on'}>
          <p className="sim-col-head">{t(m.observed)}</p>
          {off ? (
            <dl>
              {row(t(m.payment), t(m.accepted), 'ok')}
              {row(t(m.credits), t(m.notAdded), 'bad flash')}
              {row(t(m.service), t(m.off2))}
            </dl>
          ) : (
            <p className="sim-none">{t(m.noFinding)}</p>
          )}
        </div>
      </div>
      {off && <p className="finding">{t(m.finding)}</p>}
      <p className="sim-note">{t(m.simplified)}</p>
    </div>
  );
}

function CaseStudies() {
  const { t, href } = useLang();
  const c = home.cases;
  const more = c.more.map((slug) => stories.find((s) => s.slug === slug)).filter((s): s is (typeof stories)[number] => Boolean(s));
  return (
    <section id="case-studies" className="r-section r-cases" aria-labelledby="cases-title">
      <span id="work" className="anchor-alias" aria-hidden="true" />
      <SectionHead id="cases-title" title={t(c.title)} lede={t(c.intro)} action={{ to: href('work'), label: t(c.all), testId: 'all-case-studies' }} />
      <div className="lead-case" data-testid="lead-case">
        <div className="lead-case-text">
          <p className="meta">{t(c.lead.area)}</p>
          <h3>
            <Link to={href(caseStudyPath('payment-disabled-service'))}>{t(c.lead.title)}</Link>
          </h3>
          <p>{t(c.lead.body)}</p>
        </div>
        <PaymentSimulator />
      </div>
      <ul className="case-pair" data-testid="case-cards">
        {more.map((s) => (
          <li key={s.slug} className="case-tile">
            {s.diagram && <CaseDiagram diagram={s.diagram} compact />}
            <div className="case-tile-text">
              <p className="meta">{t(s.area)}</p>
              <h3>
                <Link to={href(caseStudyPath(s.slug))} className="stretched">
                  {t(s.title)}
                </Link>
              </h3>
              <p>{t(s.summary!.outcome)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** DocuTrail mini-explorer: pick a risk from the workbook's risk matrix, see its real cases (all Not Run). */
export function DocuTrailPreview({ dark = true }: { dark?: boolean }) {
  const { t, v, href } = useLang();
  const L = home.lab;
  const risks = [...riskMatrix].sort((a, b) => b.impact * b.likelihood - a.impact * a.likelihood).slice(0, 4);
  const [pick, setPick] = useState(0);
  const r = risks[pick];
  const cases = docutrail.cases.filter((c) => r.reqs.includes(c.requirementId)).slice(0, 4);
  const groupId = useId();
  return (
    <div className={`explorer-mini${dark ? ' is-dark' : ''}`} data-testid="docutrail-preview">
      <div className="ex-head">
        <span id={groupId} className="ex-label">
          {t(L.pick)}
        </span>
        <div className="ex-chips" role="group" aria-labelledby={groupId}>
          {risks.map((x, i) => (
            <button key={i} type="button" className="chip" aria-pressed={i === pick} onClick={() => setPick(i)}>
              {t(x.risk)}
            </button>
          ))}
        </div>
      </div>
      <p className="ex-meta">
        <bdi dir="ltr">{r.reqs.join(' · ')}</bdi> · {t(L.risk)} {r.impact * r.likelihood}
      </p>
      <ul className="ex-list" aria-live="polite" key={pick}>
        {cases.map((c, i) => (
          <li key={c.id} style={{ ['--i' as string]: i }}>
            <Link to={href(`${DOCUTRAIL}/cases/${c.id}`)} className="ex-row">
              <bdi dir="ltr" className="ex-id">
                {c.id}
              </bdi>
              <span className="ex-title" lang="en">
                {findCase(c.id)?.title}
              </span>
              <span className="ex-nr">{v(c.execution)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LabPreview() {
  const { t, href } = useLang();
  const L = home.lab;
  const s = docutrail.stats;
  return (
    <section id="lab" className="r-section r-lab" aria-labelledby="lab-title">
      <SectionHead id="lab-title" title={t(L.title)} lede={t(L.intro)} action={{ to: href('lab'), label: t(L.enter), testId: 'enter-lab' }} />
      <div className="lab-board">
        <div className="lab-board-text">
          <h3>
            DocuTrail <span className="lab-desc">{t(L.descriptor)}</span>
          </h3>
          <dl className="lab-counts" data-testid="lab-counts">
            <div>
              <dt>{t(L.designed)}</dt>
              <dd>{s.caseCount}</dd>
            </div>
            <div>
              <dt>{t(L.traced)}</dt>
              <dd>
                <bdi dir="ltr">
                  {s.linkedRequirementCount}/{s.requirementCount}
                </bdi>
              </dd>
            </div>
            <div>
              <dt>{t(L.executed)}</dt>
              <dd>{s.executedCount}</dd>
            </div>
          </dl>
          <p className="lab-links">
            <Link to={href(DOCUTRAIL)} className="arrow">
              {t(L.open)}
            </Link>
          </p>
        </div>
        <DocuTrailPreview />
      </div>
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
        <Approach />
        <AiAutomation />
        <Tools />
        <CaseStudies />
        <LabPreview />
        <ContactBlock />
      </div>
      <SignOff />
    </div>
  );
}
