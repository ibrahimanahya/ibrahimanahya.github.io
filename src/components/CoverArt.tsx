import type { ReactNode } from 'react';
import { useLang } from '../lib/i18n';
import { caseFigures as F } from '../data/portfolio';

/**
 * Cover drawings of the eight case studies (V3-R-21), one per slug. Decorative: the title and text
 * beside each one say the same. A dashed line is what should be there, a solid line what is.
 */

/** A coin: a short cylinder with its top at `y`. */
export function Coin({ x, y, rx, ry, depth, className }: { x: number; y: number; rx: number; ry: number; depth: number; className: string }) {
  return (
    <g className={className}>
      <path d={`M${x - rx} ${y}v${depth}a${rx} ${ry} 0 0 0 ${rx * 2} 0v-${depth}`} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} />
    </g>
  );
}

const Page = ({ x, className = 'art-card' }: { x: number; className?: string }) => <rect className={className} x={x} y="110" width="58" height="78" rx="7" />;
/** Three payments that arrive at the same moment (the dashed line). The second one opens two orders. */
const together = (
  <>
    {[8, 116, 224].map((y, i) => (
      <g key={y}>
        <path className="art-flow art-run" style={{ ['--k' as string]: i * 8 }} pathLength={1} d={i === 1 ? 'M190 150H292V116Q292 114 294 114H380' : `M190 ${y + 34}H380`} />
        <rect className="art-card" x="50" y={y} width="140" height="68" rx="10" />
        <path className="art-stripe" d={`M52 ${y + 22}h136`} />
      </g>
    ))}
    <path className="art-wrong is-solid" d="M292 152V184Q292 186 294 186H380" />
    {[8, 80, 152, 224].map((y, i) => (
      <g key={y}>
        <rect className={i === 2 ? 'art-copy' : 'art-card'} x="380" y={y + 2} width="140" height="64" rx="10" />
        <path className={`art-text${i === 2 ? ' is-wrong' : ''}`} d={`M404 ${y + 24}h84M404 ${y + 44}h54`} />
      </g>
    ))}
    <path className="art-should" d="M240 6V294" />
    <circle className="art-badge is-wrong" cx="520" cy="186" r="20" />
    <path className="art-sign" d="M512 178l16 16M528 178l-16 16" />
  </>
);

const ART: Record<string, ReactNode> = {
  'concurrent-payments': together,
  'payment-disabled-service': (
    <>
      <rect className="art-card" x="44" y="76" width="196" height="136" rx="14" />
      <path className="art-stripe" d="M44 116h196" />
      <circle className="art-badge is-right" cx="240" cy="212" r="26" />
      <path className="art-sign" d="M229 212l8 8 14-16" />
      <path className="art-should" d="M276 150H380" />
      {[212, 188].map((y) => (
        <Coin key={y} x={468} y={y} rx={72} ry={25} depth={24} className="art-coin" />
      ))}
      {[164, 140, 116, 92].map((y) => (
        <Coin key={y} x={468} y={y} rx={72} ry={25} depth={24} className="art-coin-missing" />
      ))}
    </>
  ),
  'government-integration': (
    <>
      <rect className="art-card" x="40" y="56" width="176" height="188" rx="14" />
      <path className="art-stripe" d="M42 78h172" />
      <path className="art-solid" d="M368 118L464 52L560 118Z" />
      <path className="art-card" d="M376 118H552V140H376ZM392 140H420V214H392ZM450 140H478V214H450ZM508 140H536V214H508ZM368 214H560V244H368Z" />
      {[126, 166, 206].map((y, i) => (
        <g key={y}>
          <path className="art-text" d={`M68 ${y}h84`} />
          <path className={i === 1 ? 'art-wrong' : 'art-link'} d={`M216 ${y}H${i ? 390 : 374}`} />
        </g>
      ))}
      <circle className="art-badge is-wrong" cx="296" cy="166" r="20" />
      <path className="art-sign" d="M288 158l16 16M304 158l-16 16" />
    </>
  ),
  'bulk-splitting-ownership': (
    <>
      <Page x={40} />
      <Page x={112} />
      <Page x={184} className="art-mine" />
      <path className="art-should" d="M300 40V260" />
      <Page x={358} className="art-mine" />
      <Page x={430} />
      <Page x={502} />
      <path className="art-wrong" d="M213 100C230 40 370 40 387 100" />
    </>
  ),
  'tenant-validation': (
    <>
      {[40, 340].map((x) => (
        <g key={x}>
          <rect className="art-card" x={x} y="44" width="220" height="212" rx="16" />
          <circle className="art-solid" cx={x + 110} cy="100" r="26" />
          <path className="art-text" d={`M${x + 70} 154h80`} />
        </g>
      ))}
      <rect className="art-mine" x="62" y="184" width="176" height="46" rx="10" />
      <rect className="art-field-wrong" x="362" y="184" width="176" height="46" rx="10" />
      <text className="art-at" x="150" y="216" textAnchor="middle">
        user@…
      </text>
      <text className="art-at is-on-wrong" x="450" y="216" textAnchor="middle">
        user@…
      </text>
    </>
  ),
};

/** Longest hang before and after, to scale. */
function Hang({ minutes }: { minutes: string }) {
  return (
    <>
      <path className="art-axis" d="M50 40V260" />
      <rect className="art-long" x="50" y="60" width="500" height="72" rx="8" />
      <rect className="art-short" x="50" y="168" width="83.3" height="72" rx="8" />
      <text className="art-n" x="74" y="110">
        30 {minutes}
      </text>
      <text className="art-n" x="154" y="218">
        5 {minutes}
      </text>
    </>
  );
}

/** One record after a manual sync: the status arrived, the invoice did not. */
function HalfSynced({ status, invoice }: { status: string; invoice: string }) {
  return (
    <>
      <rect className="art-card" x="90" y="30" width="420" height="240" rx="16" />
      <path className="art-text" d="M122 66h120" />
      <rect className="art-mine" x="118" y="94" width="364" height="66" rx="10" />
      <rect className="art-gap" x="118" y="180" width="364" height="66" rx="10" />
      <text className="art-label" x="142" y="136">
        {status}
      </text>
      <text className="art-label" x="142" y="222">
        {invoice}
      </text>
      <circle className="art-badge is-right" cx="446" cy="127" r="19" />
      <path className="art-sign" d="M437 127l6 6 11-12" />
      <circle className="art-badge is-wrong" cx="446" cy="213" r="19" />
      <path className="art-sign" d="M439 206l14 14M453 206l-14 14" />
    </>
  );
}

/** Three name fields: the middle one is empty, and its value sits in the last one. */
function NameFields({ fields }: { fields: string[] }) {
  return (
    <>
      {fields.map((f, i) => (
        <g key={i}>
          <text className="art-caption" x={40 + i * 180} y="96">
            {f}
          </text>
          <rect className={['art-mine', 'art-gap', 'art-field-wrong'][i]} x={40 + i * 180} y="112" width="160" height="70" rx="10" />
        </g>
      ))}
      <path className="art-text is-on-mine" d="M66 147h84" />
      <path className="art-text is-on-wrong" d="M426 147h40M484 147h50" />
      <path className="art-wrong" d="M300 200C320 246 440 246 460 206" />
      <path className="art-wrong is-solid" d="M445 212L461 200L470 218" />
    </>
  );
}

/** In Arabic v4.css mirrors the whole drawing, so it also reads from the right, and turns its words and signs back. */
export function CoverArt({ slug }: { slug: string }) {
  const { t } = useLang();
  const [status, invoice] = F.sync.rows.map((r) => t(r.label));
  return (
    <svg className="art" viewBox="0 0 600 300" aria-hidden="true" focusable="false">
      {slug === 'print-hang' ? (
        <Hang minutes={t(F.print.unitShort)} />
      ) : slug === 'partial-external-sync' ? (
        <HalfSynced status={status} invoice={invoice} />
      ) : slug === 'localization-name-parsing' ? (
        <NameFields fields={F.names.fields.map((f) => t(f))} />
      ) : (
        ART[slug]
      )}
    </svg>
  );
}
