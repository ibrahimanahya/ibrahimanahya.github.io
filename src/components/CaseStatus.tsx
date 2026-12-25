import { useLang } from '../lib/i18n';
import { Icon, type IconName } from './Icon';
import { caseStatusLabels, type CaseStatus as Status } from '../data/portfolio';

const ICONS: Record<Status, IconName> = {
  reported: 'flag',
  fixed: 'check',
  verified: 'check',
  partlyFixed: 'dash',
  retestPlanned: 'clock',
  retestProposed: 'clock',
};

/** Where a case stands. Each status has its own icon, words and colour; Fixed and Verified are never merged. */
export function CaseStatus({ status }: { status: Status[] }) {
  const { t } = useLang();
  return (
    <ul className="case-status" role="list" data-testid="case-status">
      {status.map((s) => (
        <li key={s} className={`st st-${s}`} data-status={s}>
          <Icon name={ICONS[s]} />
          {t(caseStatusLabels[s])}
        </li>
      ))}
    </ul>
  );
}
