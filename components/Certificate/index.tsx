import { Certificate } from '@/lib/contentful/certificate';

import { formatMonthYear } from '@/util/dates';

import { faCalendar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { clsx } from 'clsx';

export const CertificateSection = ({
  title,
  dateIssued,
  expirationDate,
}: Certificate) => {
  const today = new Date();

  if (expirationDate && new Date(expirationDate) < today) {
    return null;
  }

  return (
    <div className={clsx('flex justify-between gap-3')}>
      <span className={clsx('flex-1')}>{title}</span>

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
