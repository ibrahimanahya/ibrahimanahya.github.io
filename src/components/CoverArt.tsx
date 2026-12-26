import type { ReactNode } from 'react';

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
const Field = ({ x, y, className }: { x: number; y: number; className: string }) => <rect className={className} x={x} y={y} width="150" height="66" rx="10" />;

const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i * Math.PI) / 6;
  const at = (r: number) => `${(300 + r * Math.sin(a)).toFixed(1)} ${(300 - r * Math.cos(a)).toFixed(1)}`;
  return `M${at(230)}L${at(248)}`;
}).join('');

/** Half an hour as a dashed half circle, five minutes as a solid slice. */
const clock = (
  <>
    <circle className="art-face" cx="300" cy="300" r="214" />
    <path className="art-ticks" d={TICKS} />
    <path className="art-before" d="M300 300V86A214 214 0 0 1 300 514Z" />
    <path className="art-now" d="M300 300V86A214 214 0 0 1 407 114.7Z" />
    <circle className="art-pin" cx="300" cy="300" r="12" />
  </>
);

const ART: Record<string, ReactNode> = {
  'print-hang': clock,
  'concurrent-payments': (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const y = 24 + i * 23;
        return <path key={i} className="art-flow art-run" style={{ ['--k' as string]: i }} pathLength={1} d={`M0 ${y}C190 ${y} 200 150 330 150`} />;
      })}
      <rect className="art-copy" x="366" y="58" width="130" height="150" rx="12" />
      <rect className="art-copy" x="392" y="84" width="130" height="150" rx="12" />
      <rect className="art-card" x="336" y="76" width="130" height="150" rx="12" />
      <path className="art-text" d="M360 112h82M360 138h56" />
    </>
  ),
  'partial-external-sync': (
    <>
      <rect className="art-card" x="40" y="40" width="190" height="220" rx="14" />
      <path className="art-text" d="M68 82h134M68 118h96M68 172h134M68 214h110" />
      <rect className="art-card" x="370" y="40" width="190" height="220" rx="14" />
      <path className="art-text" d="M398 82h134M398 118h96M398 214h110" />
      <path className="art-text is-wrong" d="M398 172h70" />
      <path className="art-link" d="M230 82H370M230 214H370" />
      <path className="art-should" d="M230 172H370" />
      <circle className="art-badge is-wrong" cx="300" cy="172" r="21" />
      <path className="art-sign" d="M292 164l16 16M308 164l-16 16" />
    </>
  ),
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
      <path className="art-solid" d="M60 40H540V120H500V160H440V120H380V160H320V120H260V160H200V120H140V160H80V120H60Z" />
      <path className="art-card" d="M60 260H540V180H500V166H440V180H380V166H320V180H260V206H200V180H140V166H80V180H60Z" />
      <path className="art-wrong" d="M200 182v-14h60v14" />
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
      {[50, 350].map((x) => (
        <g key={x}>
          <rect className="art-card" x={x} y="60" width="200" height="180" rx="16" />
          <circle className="art-solid" cx={x + 100} cy="116" r="24" />
          <path className="art-text is-wrong" d={`M${x + 40} 164h120`} />
          <text className="art-at" x={x + 100} y="230" textAnchor="middle">
            @
          </text>
        </g>
      ))}
      <path className="art-should" d="M300 30V270" />
    </>
  ),
  'localization-name-parsing': (
    <>
      <Field x={40} y={60} className="art-mine" />
      <Field x={225} y={60} className="art-should" />
      <Field x={410} y={60} className="art-mine" />
      <Field x={410} y={156} className="art-field-wrong" />
      <path className="art-wrong" d="M405 189H300V134" />
      <path className="art-text" d="M66 93h98M436 93h98" />
      <path className="art-text is-on-wrong" d="M436 189h98" />
    </>
  ),
};

/** `tall`: the large cover, where the clock fills a square. */
export function CoverArt({ slug, tall = false }: { slug: string; tall?: boolean }) {
  const viewBox = slug !== 'print-hang' ? '0 0 600 300' : tall ? '0 0 600 600' : '-250 25 1100 550';
  return (
    <svg className="art" viewBox={viewBox} aria-hidden="true" focusable="false">
      {ART[slug]}
    </svg>
  );
}
