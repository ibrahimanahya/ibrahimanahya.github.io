import { useId, useState } from 'react';
import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useTabs } from '../lib/tabs';
import { Icon } from '../components/Icon';
import newman from '../assets/lab/newman.jpg';
import { futureProjects, home, pages, sections, tracedTests, visibility } from '../data/portfolio';

/*
 * QA Lab (V3-R-21): a test traced down to the line it uses, a defect to find, a recorded run, and the
 * public repositories they come from.
 */

const REPO = Object.fromEntries(futureProjects.map((p) => [p.id, p.href!]));
const NEW_TAB = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Tracer() {
  const { t, fmt, dir } = useLang();
  const L = pages.lab.trace;
  const id = useId();
  // Code reads left to right in both languages, so the arrow keys do too.
  const { active, tab } = useTabs(tracedTests.length, 2, true);
  /** The test whose last selector is broken. Choosing another test puts it back. */
  const [brokenTest, setBrokenTest] = useState(-1);
  const broken = brokenTest === active;
  const test = tracedTests[active];
  return (
    <section className="lab-part" aria-labelledby="lab-trace">
      <div className="container">
        <h2 id="lab-trace">{t(L.title)}</h2>
        <p className="band-intro">{t(L.intro)}</p>
        <div className="tracer-tests" role="tablist" aria-label={t(L.tests)} dir="ltr">
          {tracedTests.map((x, i) => (
            <button key={x.name} {...tab(i, id)}>
              {x.name}
            </button>
          ))}
        </div>
        <div className="tracer" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} dir="ltr" data-testid="tracer">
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
        <p>
          <a href={REPO['automationexercise-pom']} className="go" {...NEW_TAB}>
            {t(L.code)}
          </a>
        </p>
      </div>
    </section>
  );
}

/** A real report (CH-05) as a screen: the visitor finds the icon that says the opposite of the message. */
function FindDefect() {
  const { t } = useLang();
  const D = pages.lab.defect;
  const [answer, setAnswer] = useState<'none' | 'wrong' | 'right'>('none');
  const found = answer === 'right';
  return (
    <section className="lab-part is-tinted" aria-labelledby="lab-defect">
      <div className="container">
        <h2 id="lab-defect">{t(D.title)}</h2>
        <p className="band-intro">{t(D.intro)}</p>
        <div className="defect" data-found={found} data-testid="find-defect">
          <div className="phone">
            <div className="phone-screen">
              <i className="bubble" />
              <i className="bubble is-mine" />
              <i className="bubble is-short" />
              <div className="toast">
                <button type="button" className="toast-icon" aria-label={t(D.icon)} onClick={() => setAnswer('right')}>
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
            <h3 aria-live="polite">{t(found ? D.right : answer === 'wrong' ? D.wrong : D.ask)}</h3>
            <div className="report-body">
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
              <p>
                <a href={REPO['bug-reports']} className="go" {...NEW_TAB}>
                  {t(D.open)}
                </a>
              </p>
            </div>
            <p className="report-note">{t(D.note)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function RunReport() {
  const { t } = useLang();
  const R = pages.lab.run;
  return (
    <section className="lab-part" aria-labelledby="lab-run">
      <div className="container run-report">
        <img src={newman} alt={t(R.alt)} width="1442" height="901" loading="lazy" decoding="async" />
        <div>
          <h2 id="lab-run">{t(R.title)}</h2>
          <p className="band-intro">{t(R.intro)}</p>
          <p>
            <a href={REPO['postman-api']} className="go" {...NEW_TAB}>
              {t(R.open)}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const { t, href } = useLang();
  const lab = pages.lab;
  const projects = futureProjects.filter((p) => p.visible && p.href);
  return (
    <section className="lab-part is-tinted" aria-labelledby="lab-practice">
      <div className="container">
        <h2 id="lab-practice">{t(lab.projects)}</h2>
        <ul className="repos" role="list" data-testid="lab-projects">
          {projects.map((p) => (
            <li key={p.id}>
              <h3>{t(p.title)}</h3>
              <p>{t(p.summary)}</p>
              <p className="repos-tools" dir="ltr">
                {p.tools.join(', ')}
              </p>
              <a href={p.href!} className="go" {...NEW_TAB}>
                {t(lab.viewRepo)}{' '}
                <span className="sr-only">
                  ({t(p.title)}, {t(lab.onGithub)})
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="lab-ai" data-testid="lab-ai">
          <span>{t(home.ai.intro)}</span>{' '}
          <Link to={href('lab/ai-workflow')} className="go">
            {t(sections.ai.title)}
          </Link>
        </p>
      </div>
    </section>
  );
}

export function LabPage() {
  const { t } = useLang();
  return (
    <div className="v4">
      <header className="container page-top">
        <h1>{t(pages.lab.title)}</h1>
        <p className="page-top-intro">{t(pages.lab.intro)}</p>
      </header>
      <Tracer />
      <FindDefect />
      <RunReport />
      {visibility.futureProjects && <Projects />}
    </div>
  );
}
