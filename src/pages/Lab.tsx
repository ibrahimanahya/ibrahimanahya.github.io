import { useId, useState } from 'react';
import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useSeen } from '../lib/seen';
import { useTabs } from '../lib/tabs';
import { Icon } from '../components/Icon';
import newman from '../assets/lab/newman.webp';
import { futureProjects, home, pages, sections, tracedTests } from '../data/portfolio';

/*
 * QA Lab (V3-R-22), from the easiest to the most technical: a defect to find, a browser test and an API
 * test. Each one keeps its code, structure, report and repository with it (V3-R-23).
 */

const REPO = Object.fromEntries(futureProjects.map((p) => [p.id, p.href!]));
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** A public practice project, beside the part of the page it belongs to. */
function Repo({ id }: { id: string }) {
  const { t } = useLang();
  const p = futureProjects.find((x) => x.id === id)!;
  return (
    <div className="repo" data-testid="repo">
      <h4>{t(p.title)}</h4>
      <p>{t(p.summary)}</p>
      <p className="repo-tools" dir="ltr">
        {p.tools.join(', ')}
      </p>
      <a href={p.href!} className="go" {...NEW_TAB}>
        {t(pages.lab.viewRepo)}{' '}
        <span className="sr-only">
          ({t(p.title)}, {t(pages.lab.onGithub)})
        </span>
      </a>
    </div>
  );
}

/** The four tests, the two page files and the base file they share. */
function HowItIsBuilt() {
  const { t } = useLang();
  const B = pages.lab.build;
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
    <details className="deeper" id="lab-build" data-testid="tests-built">
      <summary>
        <Icon name="plus" />
        {t(B.title)}
      </summary>
      <p>{t(B.intro)}</p>
      <div className="built">
        <ol className="built-parts" role="list" dir="ltr">
          {B.parts.map((p, i) => (
            <li key={i} dir="auto">
              <b>{t(p.name)}</b> {t(p.text)}
            </li>
          ))}
        </ol>
        <svg className={`map${seen ? ' is-seen' : ''}`} ref={ref} viewBox="0 0 1000 390" role="img" aria-label={t(B.map)} data-testid="lab-map">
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
    </details>
  );
}

function Tracer() {
  const { t, fmt, dir } = useLang();
  const L = pages.lab.trace;
  const id = useId();
  const { active, tab } = useTabs(tracedTests.length, 2);
  /** The test whose last selector is broken. Choosing another test puts it back. */
  const [brokenTest, setBrokenTest] = useState(-1);
  const broken = brokenTest === active;
  const test = tracedTests[active];
  return (
    <section className="lab-part" aria-labelledby="lab-trace">
      <div className="container">
        <h2 id="lab-trace">{t(L.title)}</h2>
        <p className="band-intro">{t(L.intro)}</p>
        <div className="tracer-tests" role="tablist" aria-label={t(L.tests)}>
          {tracedTests.map((x, i) => (
            <button key={x.name} {...tab(i, id)}>
              {t(x.title)}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
          <ol className="acts" role="list" data-testid="test-steps">
            {test.steps.map((s, i) => (
              <li key={i}>
                <Icon name={s.act} />
                {t(s.text)}
              </li>
            ))}
            <li className="is-check">
              <Icon name="check" />
              <span>
                <small>{t(L.checks)}</small>
                {t(test.result)}
              </span>
            </li>
          </ol>
          <details className="deeper" data-testid="tracer-code">
            <summary>
              <Icon name="plus" />
              {t(L.codeTitle)}
            </summary>
            <p>{t(L.codeIntro)}</p>
            <div className="tracer" dir="ltr" data-testid="tracer">
              <div className="tracer-heads" aria-hidden="true">
                {L.heads.map((h, i) => (
                  <span key={i} dir={dir}>
                    {t(h)}
                    {i === 1 && <bdi> {test.file}</bdi>}
                  </span>
                ))}
              </div>
              <ol role="list">
                {test.calls.map(([call, locator, action], i) => (
                  <li key={call} className={broken && i === test.calls.length - 1 ? 'is-broken' : undefined}>
                    <code className="tracer-call">{call}</code>
                    <code className="tracer-where">{locator}</code>
                    <code className="tracer-act">{action}()</code>
                  </li>
                ))}
              </ol>
              <p className="tracer-expects">
                <span dir={dir}>
                  <b>{t(L.expects)}</b> {typeof test.expects === 'string' ? <code>{test.expects}</code> : t(test.expects)}
                </span>
              </p>
            </div>
            <div className="tracer-try">
              <button type="button" className="btn btn-ink" onClick={() => setBrokenTest(broken ? -1 : active)}>
                {t(broken ? L.restore : L.break)}
              </button>
              <p aria-live="polite">{broken ? fmt(L.broken, { file: test.file }) : t(test.note ?? L.whatIf)}</p>
            </div>
          </details>
        </div>
        <HowItIsBuilt />
        <h3 className="repos-title" id="lab-practice">
          {t(pages.lab.projects)}
        </h3>
        <div className="repos">
          <Repo id="automationexercise-pom" />
          <Repo id="selenium-testng" />
        </div>
      </div>
    </section>
  );
}

/** A real report (CH-05) as a screen: the visitor finds the icon that says the opposite of the message. */
function FindDefect() {
  const { t } = useLang();
  const D = pages.lab.defect;
  const [answer, setAnswer] = useState<'none' | 'wrong' | 'right' | 'shown'>('none');
  const found = answer === 'right' || answer === 'shown';
  const say = { none: D.ask, wrong: D.wrong, right: D.right, shown: D.shown }[answer];
  return (
    <section className="lab-part is-tinted" aria-labelledby="lab-defect">
      <div className="container">
        <div className="defect" data-found={found} data-testid="find-defect">
          <div className="phone">
            <div className="phone-screen">
              <i className="bubble" />
              <i className="bubble is-mine" />
              <i className="bubble is-short" />
              <div className="toast">
                <button type="button" className="toast-icon" aria-label={t(D.icon)} onClick={() => !found && setAnswer('right')}>
                  <span>
                    <Icon name="check" />
                  </span>
                </button>
                <button type="button" onClick={() => !found && setAnswer('wrong')}>
                  {t(D.message)}
                </button>
              </div>
              <i className="composer" />
            </div>
          </div>
          <div className="report">
            <h2 id="lab-defect">{t(D.title)}</h2>
            <p className="band-intro">{t(D.intro)}</p>
            <p className={`defect-say is-${answer}`} aria-live="polite">
              {answer !== 'none' && <Icon name={answer === 'wrong' ? 'cross' : 'check'} />}
              {t(say)}
            </p>
            <p>
              <button type="button" className="btn btn-secondary" onClick={() => setAnswer(found ? 'none' : 'shown')}>
                {t(found ? D.again : D.reveal)}
              </button>
            </p>
            {found && (
              <div className="report-body">
                <h3>{t(D.reported)}</h3>
                <dl>
                  <div>
                    <dt>{t(D.expected)}</dt>
                    <dd>{t(D.expectedText)}</dd>
                  </div>
                  <div className="is-actual">
                    <dt>{t(D.actual)}</dt>
                    <dd>{t(D.actualText)}</dd>
                  </div>
                </dl>
                <p className="report-note">{t(D.report)}</p>
              </div>
            )}
            <p className="report-note">
              {t(D.note)}{' '}
              <a href={REPO['bug-reports']} className="go" {...NEW_TAB}>
                {t(D.open)}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One account through six requests, then the report Newman wrote for that run. */
function ApiTest() {
  const { t } = useLang();
  const R = pages.lab.run;
  return (
    <section className="lab-part is-tinted" aria-labelledby="lab-run">
      <div className="container">
        <h2 id="lab-run">{t(R.title)}</h2>
        <p className="band-intro">{t(R.intro)}</p>
        <div className="api">
          <div>
          <ol className="api-steps" role="list" data-testid="api-steps">
            {R.steps.map((s, i) => (
              <li key={i} className={i === R.steps.length - 1 ? 'is-end' : undefined}>
                <b>{t(s.text)}</b>
                <code dir="ltr">
                  {s.request} <i>{s.status}</i>
                </code>
              </li>
            ))}
          </ol>
            <h3 className="repos-title">{t(pages.lab.project)}</h3>
            <Repo id="postman-api" />
          </div>
          <figure className="api-report">
            <a href={newman} {...NEW_TAB} aria-label={t(R.full)}>
              <img src={newman} alt={t(R.alt)} width="1442" height="901" loading="lazy" decoding="async" />
            </a>
            <figcaption>
              <h3>{t(R.reportTitle)}</h3>
              <p>{t(R.report)}</p>
              <p className="api-links">
                <a href={newman} className="go" {...NEW_TAB}>
                  {t(R.full)}
                </a>
              </p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function LabPage() {
  const { t, href } = useLang();
  return (
    <div className="v4">
      <header className="container page-top">
        <h1>{t(pages.lab.title)}</h1>
        <p className="page-top-intro">{t(pages.lab.intro)}</p>
      </header>
      <FindDefect />
      <Tracer />
      <ApiTest />
      <div className="container lab-ai" data-testid="lab-ai">
        <p>
          {t(home.ai.intro)}{' '}
          <Link to={href('lab/ai-workflow')} className="go">
            {t(sections.ai.title)}
          </Link>
        </p>
      </div>
    </div>
  );
}
