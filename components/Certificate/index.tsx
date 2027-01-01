import { Certificate } from '@/lib/contentful/certificate';

import { formatMonthYear } from '@/util/dates';

import { faCalendar, faDiamond } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { latoBold } from '@/constants';

import { clsx } from 'clsx';

export const CertificateSection = ({
  provider,
  title,
  dateIssued,
  expirationDate,
}: Certificate) => {
  const today = new Date();

  if (expirationDate && new Date(expirationDate) < today) {
    return null;
  }

  return (
    <div className={clsx('flex justify-between gap-3', latoBold.className)}>
      <div className={clsx('flex-1 flex items-center gap-2', 'min-w-0')}>
        <span className={clsx('shrink-0 text-red-900')}>{provider}</span>
        <FontAwesomeIcon
          icon={faDiamond}
          className={clsx('!size-1.5 shrink-0 text-red-900')}
        />
        <span className={clsx('min-w-0 truncate')} title={title}>
          {title}
        </span>
      </div>

      <div className={clsx('flex items-center gap-1', 'w-30')}>
        <FontAwesomeIcon
          icon={faCalendar}
          className={clsx('size-6 shrink-0')}
        />
        <span>{formatMonthYear(dateIssued)}</span>
      </div>
    </div>
  );
};
