import type { ReactNode } from 'react';
import { useLang } from '../lib/i18n';
import { caseFigures as F, storyLabels as S, type L } from '../data/portfolio';
import { Coin } from './CoverArt';
import { Icon, type IconName } from './Icon';

/**
 * The problem picture of each case study (V3-R-22), one form per kind of problem. All of it is HTML
 * text, so it reads the same to a screen reader and mirrors in Arabic. Dashed is what should happen,
 * red is what went wrong, green is a passed retest.
 */

type Side = 'should' | 'found' | 'fixed';

function Panel({ side, title, children }: { side: Side; title: L; children: ReactNode }) {
  const { t } = useLang();
  return (
    <div className={`fig-panel is-${side}`}>
      <h3>{t(title)}</h3>
      {children}
    </div>
  );
}

const Note = ({ children }: { children: string }) => <p className="fig-note">{children}</p>;

function Bad({ children }: { children: ReactNode }) {
  return (
    <strong className="fig-bad">
      <Icon name="cross" />
      {children}
    </strong>
  );
}
function Good({ children }: { children: ReactNode }) {
  return (
    <strong className="fig-good">
      <Icon name="check" />
      {children}
    </strong>
  );
}

/** Two coins were there before the payment. The other three are what it adds, or the empty places where they are missing. */
function CoinStack({ side }: { side: Side }) {
  return (
    <svg className="stack" viewBox="10 68 220 192" aria-hidden="true" focusable="false">
      {[200, 176, 152, 128, 104].map((y, i) => (
        <Coin key={y} x={120} y={y} rx={100} ry={32} depth={24} className={i < 2 ? 'stack-have' : side === 'found' ? 'stack-missing' : 'stack-added'} />
      ))}
    </svg>
  );
}

function Payment() {
  const { t } = useLang();
  const f = F.payment;
  const sides: [Side, L][] = [
    ['should', S.should],
    ['found', S.did],
    ['fixed', S.fixed],
  ];
  return (
    <>
      <div className="fig-panels is-three">
        {sides.map(([side, title], i) => (
          <Panel key={side} side={side} title={title}>
            <CoinStack side={side} />
            <dl className="fig-states">
              {f.rows.map((r, k) => (
                <div key={k}>
                  <dt>{t(r.label)}</dt>
                  <dd>{k !== 1 || side === 'should' ? t(r.values[i]) : side === 'found' ? <Bad>{t(r.values[i])}</Bad> : <Good>{t(r.values[i])}</Good>}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        ))}
      </div>
      <Note>{t(f.note)}</Note>
    </>
  );
}

function Payments() {
  const { t } = useLang();
  const f = F.payments;
  const lanes = (side: Side) => (
    <Panel side={side} title={side === 'should' ? S.should : S.did}>
      <p>{t(side === 'should' ? f.should : f.did)}</p>
      <div className="lanes">
        <span className="lanes-moment">{t(f.moment)}</span>
        {f.payment.map((p, i) => (
          <div key={i} className="lane">
            <span className="lane-pay">{t(p)}</span>
            <span className={`lane-orders${side === 'found' && i === 1 ? ' is-two' : ''}`}>
              <span className="lane-order">{t(f.order[i])}</span>
              {side === 'found' && i === 1 && (
                <span className="lane-order is-bad">
                  <Icon name="cross" />
                  {t(f.duplicate)}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
  return (
    <>
      <div className="fig-panels">
        {lanes('should')}
        {lanes('found')}
      </div>
      <Note>{t(f.note)}</Note>
    </>
  );
}

function Print() {
  const { t } = useLang();
  const f = F.print;
  const max = f.bars[0].minutes;
  return (
    <div className="fig-panels is-wide-first">
      <div className="hang">
        <h3>{t(f.title)}</h3>
        <dl>
          {f.bars.map((b, i) => (
            <div key={i} className={i ? 'is-after' : 'is-before'}>
              <dt>{t(b.label)}</dt>
              <dd>
                <span className="hang-bar" style={{ ['--w' as string]: `${(b.minutes / max) * 100}%` }} />
                <span className="hang-n">
                  <b>{b.minutes}</b> {t(b.minutes > 10 ? f.unit : f.unitFew)}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <Note>{t(f.note)}</Note>
      </div>
      <div className="hang-crash">
        <h3>{t(f.togetherTitle)}</h3>
        <dl>
          <div>
            <dt>{t(f.bars[0].label)}</dt>
            <dd>
              <Bad>{t(f.together[0])}</Bad>
            </dd>
          </div>
          <div>
            <dt>{t(f.bars[1].label)}</dt>
            <dd>
              <Good>{t(f.together[1])}</Good>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Government() {
  const { t } = useLang();
  const f = F.government;
  return (
    <div className="fig-panels is-wide-first">
      <table className="twin">
        <thead>
          <tr>
            <th scope="col">{t(f.sides[0])}</th>
            <td />
            <th scope="col">{t(f.sides[1])}</th>
          </tr>
        </thead>
        <tbody>
          {f.rows.map((r) => {
            const card = (
              <span className="twin-card">
                <Icon name={r.icon as IconName} />
                <span>
                  <b>{t(r.label)}</b>
                  <small>{t(r.note)}</small>
                </span>
              </span>
            );
            return (
              <tr key={r.icon}>
                <td data-label={t(f.sides[0])}>{card}</td>
                <td className="twin-same">
                  <span>{t(f.same)}</span>
                </td>
                <td data-label={t(f.sides[1])}>{card}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="twin-found">
        <bdi dir="ltr">{f.count}</bdi>
        {t(f.finding)}
      </p>
    </div>
  );
}

function Splitting() {
  const { t } = useLang();
  const f = F.splitting;
  const page = (k: number, bad = false) => (
    <span className={`leaf is-mine${bad ? ' is-bad' : ''}`}>
      {bad && <Icon name="cross" />}
      {t(f.pages[k])}
    </span>
  );
  const other = <span className="leaf">{t(f.other)}</span>;
  const groups = (side: Side) => (
    <Panel side={side} title={side === 'should' ? S.should : S.did}>
      <p>{t(side === 'should' ? f.should : f.did)}</p>
      <div className="groups">
        <div>
          <b>{t(f.groups[0])}</b>
          {other}
          {side === 'found' ? page(1, true) : other}
        </div>
        <div>
          <b>{t(f.groups[1])}</b>
          {page(0)}
          {side === 'should' ? page(1) : other}
        </div>
      </div>
    </Panel>
  );
  return (
    <>
      <p className="fig-rule">{t(f.rule)}</p>
      <div className="fig-panels">
        {groups('should')}
        {groups('found')}
      </div>
    </>
  );
}

function Sync() {
  const { t } = useLang();
  const f = F.sync;
  return (
    <table className="fields">
      <thead>
        <tr>
          <th scope="col">{t(f.record)}</th>
          {f.heads.map((h, i) => (
            <th key={i} scope="col" className={['is-should', 'is-found', 'is-later'][i]}>
              {t(h)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {f.rows.map((r, k) => (
          <tr key={k}>
            <th scope="row">{t(r.label)}</th>
            {r.values.map((v, i) => (
              <td key={i} data-label={t(f.shortHeads[i])}>
                {i === 1 && r.bad ? <Bad>{t(v)}</Bad> : t(v)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Tenant() {
  const { t } = useLang();
  const f = F.tenant;
  return (
    <>
      <div className="accounts">
        {f.accounts.map((a, i) => (
          <div key={i} className="account">
            <b>{t(a)}</b>
            <span>{t(f.user[i])}</span>
            <bdi dir="ltr" className={i ? 'is-bad' : undefined}>
              {f.email}
            </bdi>
          </div>
        ))}
      </div>
      <Note>{t(f.note)}</Note>
      <table className="fields">
        <thead>
          <tr>
            {f.heads.map((h, i) => (
              <th key={i} scope="col" className={['', 'is-should', 'is-found'][i] || undefined}>
                {t(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {f.rows.map(([entered, expected, did], k) => (
            <tr key={k}>
              <th scope="row">{t(entered)}</th>
              <td data-label={t(f.heads[1])}>{t(expected)}</td>
              <td data-label={t(f.heads[2])}>
                <Bad>{t(did)}</Bad>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Names() {
  const { t } = useLang();
  const f = F.names;
  const form = (side: Side, values: (L | null)[]) => (
    <Panel side={side} title={side === 'should' ? S.should : S.did}>
      <dl className="name-form">
        {f.fields.map((label, i) => (
          <div key={i} className={side === 'found' && i > 0 ? 'is-bad' : undefined}>
            <dt>{t(label)}</dt>
            <dd>{values[i] ? t(values[i]!) : <i>{t(f.empty)}</i>}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
  return (
    <>
      <p className="name-source">
        <span>{t(f.source)}</span>
        <b>{t(f.name)}</b>
      </p>
      <div className="fig-panels">
        {form('should', f.should)}
        {form('found', f.did)}
      </div>
      <Note>{t(f.note)}</Note>
    </>
  );
}

const FIGURES: Record<string, () => ReactNode> = {
  'payment-disabled-service': Payment,
  'concurrent-payments': Payments,
  'print-hang': Print,
  'government-integration': Government,
  'bulk-splitting-ownership': Splitting,
  'partial-external-sync': Sync,
  'tenant-validation': Tenant,
  'localization-name-parsing': Names,
};

export function CaseFigure({ slug }: { slug: string }) {
  const Figure = FIGURES[slug];
  return (
    <div className="fig" data-testid="case-figure">
      <Figure />
    </div>
  );
}
