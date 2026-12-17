import { useEffect, useId, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { docutrail, findCase } from '../data/docutrail';
import { CaseDiagram } from '../components/CaseDiagram';
import {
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
/* Portfolio 3.0 home, direction A "Trace" (docs/portfolio-v3).         */
/* Meet Ibrahim → My approach → Case studies → QA Lab → Contact,        */
/* joined by one trace line that draws as the visitor scrolls.          */
/* ------------------------------------------------------------------ */

function Portrait() {
  const p = assets.portrait;
  if (!p) return null;
  return (
    <picture className="hero-photo">
      <source srcSet={p.webp} type="image/webp" />
      {/* Decorative: the name is right next to it. */}
      <img src={p.jpg} alt="" width={p.size} height={p.size} decoding="async" fetchPriority="high" />
    </picture>
  );
}

function Hero() {
  const { t, href } = useLang();
  const h = ui.hero.headline;
  return (
    <section id="about" className="v3-hero" aria-labelledby="hero-title">
      <div className="container v3-hero-grid">
        <div className="v3-hero-text">
          <p className="hero-kicker">
            <span className="kicker-dot" aria-hidden="true" />
            <span className="hero-name">{t(site.name)}</span>
            <span className="hero-sep"> · </span>
            <span className="hero-role">{t(ui.hero.role)}</span>
          </p>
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
            {visibility.cvDownload && (
              <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-secondary" data-testid="cv-download">
                {t(ui.hero.cvPdf)}
              </a>
            )}
          </div>
        </div>
        <figure className="v3-hero-figure">
          <Portrait />
          <ul className="hero-notes" data-testid="hero-notes">
            {ui.hero.notes.map((n, i) => (
              <li key={i} className={`hero-note hero-note-${i + 1}`}>
                <span className="note-k">{t(n.k)}</span> {t(n.v)}
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
}

/** Four stages as tabs (WAI-ARIA tabs pattern, arrow keys move between them). */
function Approach() {
  const { t, href } = useLang();
  const a = home.approach;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = document.documentElement.dir === 'rtl';
    const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    let to: number | null = null;
    if (next) to = (i + next + a.stages.length) % a.stages.length;
    if (e.key === 'Home') to = 0;
    if (e.key === 'End') to = a.stages.length - 1;
    if (to === null) return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };
  const stage = a.stages[active];
  return (
    <section id="approach" className="v3-section trace-stop" aria-labelledby="approach-title">
      <span className="trace-node" aria-hidden="true" />
      <h2 id="approach-title">{t(a.title)}</h2>
      <p className="v3-lede">{t(a.intro)}</p>
      <div className="stages" role="tablist" aria-labelledby="approach-title" data-testid="approach-tabs" style={{ ['--active' as string]: active }}>
        {a.stages.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className="stage"
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="stage-pin" aria-hidden="true" />
            <span className="stage-title">{t(s.title)}</span>
            <span className="stage-short">{t(s.short)}</span>
          </button>
        ))}
      </div>
      <div className="stage-example" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} key={stage.id}>
        <span className="tag">{t(a.exampleLabel)}</span>
        <p>
          <strong>{t(stage.lead)}</strong> {t(stage.body)}{' '}
          <Link to={href(stage.link.to)} className="text-link">
            {t(stage.link.label)}
          </Link>
        </p>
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
    <section id="case-studies" className="v3-section trace-stop" aria-labelledby="cases-title">
      <span id="work" className="anchor-alias" aria-hidden="true" />
      <span className="trace-node" aria-hidden="true" />
      <h2 id="cases-title">{t(c.title)}</h2>
      <p className="v3-lede">{t(c.intro)}</p>
      <div className="lead-case" data-testid="lead-case">
        <div className="lead-case-text">
          <p className="label label-anon">{t(ui.status.anonymized)}</p>
          <h3>
            <Link to={href(caseStudyPath('payment-disabled-service'))}>{t(c.lead.title)}</Link>
          </h3>
          <p className="meta">{t(c.lead.area)}</p>
          <p>{t(c.lead.body)}</p>
        </div>
        <PaymentSimulator />
      </div>
      <ul className="case-cards" data-testid="case-cards">
        {more.map((s) => (
          <li key={s.slug} className="case-card">
            <p className="meta">{t(s.area)}</p>
            <h3>
              <Link to={href(caseStudyPath(s.slug))} className="stretched">
                {t(s.title)}
              </Link>
            </h3>
            {s.diagram && <CaseDiagram diagram={s.diagram} compact />}
            <p className="case-card-out">{t(s.summary!.outcome)}</p>
          </li>
        ))}
      </ul>
      <p className="section-more">
        <Link to={href('work')} className="arrow" data-testid="all-case-studies">
          {t(c.all)}
        </Link>
      </p>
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
  const projects = (visibility.futureProjects ? futureProjects.filter((p) => p.visible && p.href) : []).slice(0, 2);
  return (
    <section id="lab" className="v3-section trace-stop" aria-labelledby="lab-title">
      <span className="trace-node" aria-hidden="true" />
      <h2 id="lab-title">{t(L.title)}</h2>
      <p className="v3-lede">{t(L.intro)}</p>
      <div className="lab-board">
        <div className="lab-board-text">
          <p className="label label-fictional">{t(ui.status.fictional)}</p>
          <h3>DocuTrail</h3>
          <p>{t(L.docutrail)}</p>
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
      {projects.length > 0 && (
        <div className="lab-also">
          <p className="lab-also-title">{t(L.projectsTitle)}</p>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <a href={p.href ?? undefined} target="_blank" rel="noopener noreferrer">
                  {t(p.title)}
                </a>
                <span className="meta"> {p.tools.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="section-more">
        <Link to={href('lab')} className="arrow" data-testid="enter-lab">
          {t(L.enter)}
        </Link>
      </p>
    </section>
  );
}

function ContactBlock() {
  const { t } = useLang();
  const c = home.contact;
  const email = contact.links.find((x) => x.id === 'email')!;
  const others = ['linkedin', 'github'].map((id) => contact.links.find((x) => x.id === id)).filter(Boolean) as typeof contact.links;
  return (
    <section id="contact" className="v3-section trace-stop v3-contact" aria-labelledby="contact-title">
      <span className="trace-node" aria-hidden="true" />
      <div>
        <h2 id="contact-title">{t(c.title)}</h2>
        <p className="v3-lede">{t(c.intro)}</p>
        <p className="contact-direct">
          <bdi dir="ltr">{email.value}</bdi>
        </p>
      </div>
      <div className="hero-actions">
        <a href={email.href} className="btn btn-primary" data-contact="email">
          {t(c.email)}
        </a>
        {others.map((o) => (
          <a key={o.id} href={o.href} className="btn btn-secondary" target="_blank" rel="noopener noreferrer" data-contact={o.id}>
            {t(o.label)}
          </a>
        ))}
        {visibility.cvDownload && (
          <a href={assets.cv.path} download={assets.cv.fileName} className="btn btn-secondary" data-testid="contact-cv">
            {t(ui.nav.cv)}
          </a>
        )}
      </div>
    </section>
  );
}

/** The trace line draws with the scroll; each node fills when its section's heading is reached. */
function useTrace(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.style.setProperty('--trace', '1');
      el.querySelectorAll('.trace-stop').forEach((s) => s.classList.add('is-reached'));
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty('--trace', progress.toFixed(4));
      el.querySelectorAll<HTMLElement>('.trace-stop').forEach((s) => {
        s.classList.toggle('is-reached', s.getBoundingClientRect().top < window.innerHeight * 0.6);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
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
  const trace = useRef<HTMLDivElement>(null);
  useTrace(trace);
  return (
    <div className="v3-home">
      <Hero />
      <div className="container">
        <div className="trace" ref={trace} data-testid="trace">
          <span className="trace-line" aria-hidden="true" />
          <Approach />
          <CaseStudies />
          <LabPreview />
          <ContactBlock />
        </div>
      </div>
    </div>
  );
}
