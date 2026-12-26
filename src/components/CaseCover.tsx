import type { ReactNode } from 'react';
import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { caseStudyPath, type Story } from '../data/portfolio';
import { CoverArt } from './CoverArt';

/** Cover colour per case: navy, mint or slate (tokens --cover-*). */
const TONE: Record<string, 'navy' | 'mint' | 'slate'> = {
  'print-hang': 'navy',
  'bulk-splitting-ownership': 'navy',
  'concurrent-payments': 'mint',
  'government-integration': 'mint',
  'localization-name-parsing': 'mint',
};

/** A case study as a cover: one drawing, the title and what happened. The whole cover is the link. */
export function CaseCover({ story, heading: Heading, large = false, children }: { story: Story; heading: 'h2' | 'h3'; large?: boolean; children: ReactNode }) {
  const { t, href } = useLang();
  return (
    <article className={`cover is-${TONE[story.slug] ?? 'slate'}${large ? ' is-large' : ''}`}>
      <div className="cover-text">
        <Heading>
          <Link to={href(caseStudyPath(story.slug))} className="cover-link">
            {t(story.title)}
          </Link>
        </Heading>
        {children}
      </div>
      <div className="cover-art">
        <CoverArt slug={story.slug} tall={large} />
      </div>
    </article>
  );
}
