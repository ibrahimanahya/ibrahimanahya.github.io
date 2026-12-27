import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { caseStudyPath, type Story } from '../data/portfolio';
import { CoverArt } from './CoverArt';
import { Icon } from './Icon';

/** Cover colour per case: navy, mint or slate (tokens --cover-*). */
const TONE: Record<string, 'navy' | 'mint' | 'slate'> = {
  'print-hang': 'navy',
  'bulk-splitting-ownership': 'navy',
  'concurrent-payments': 'mint',
  'government-integration': 'mint',
  'localization-name-parsing': 'mint',
};

/**
 * A case study as a cover: its drawing, what went wrong and how it ended. The same cover on every page; the whole cover is the link.
 * `large`: the first one on the home page. `wide`: the next case at the end of a case page.
 */
export function CaseCover({ story, heading: Heading, large = false, wide = false }: { story: Story; heading: 'h2' | 'h3'; large?: boolean; wide?: boolean }) {
  const { t, href } = useLang();
  return (
    <article className={`cover is-${TONE[story.slug] ?? 'slate'}${large ? ' is-large' : ''}${wide ? ' is-wide' : ''}`}>
      <div className="cover-text">
        <Heading>
          <Link to={href(caseStudyPath(story.slug))} className="cover-link">
            {t(story.title)}
          </Link>
        </Heading>
        <p>{t(story.summary.problem)}</p>
        <p className="cover-result">
          <Icon name="check" />
          {t(story.result)}
        </p>
      </div>
      <div className="cover-art">
        <CoverArt slug={story.slug} />
      </div>
    </article>
  );
}
