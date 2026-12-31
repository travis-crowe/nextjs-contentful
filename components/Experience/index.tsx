import { Experience } from '@/lib/contentful/experience';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faDiamond } from '@fortawesome/free-solid-svg-icons';

import { US_STATES, latoBold } from '@/constants';

import { formatMonthYear } from '@/util';

import clsx from 'clsx';

export const ExperienceSection = ({
  company,
  startDate,
  endDate,
  positions,
  achievements,
}: Experience) => {
  const stateAbbreviation = US_STATES.find(
    ({ name }) => name === company?.state,
  )?.abbreviation;

  return (
    <div className={clsx('flex flex-col')}>
      <div className={clsx('flex justify-between gap-3', latoBold.className)}>
        <div className={clsx('flex gap-2', 'text-xl')}>
          <span className={clsx('text-red-900')}>{company?.name}</span>
          <span>&mdash;</span>
          <span>{`${company?.city}, ${stateAbbreviation ?? ''}`}</span>
        </div>

        <div className={clsx('flex items-center gap-2', 'w-52')}>
          <FontAwesomeIcon
            icon={faCalendar}
            className={clsx('size-6 shrink-0 text-red-900')}
          />
          <span>{formatMonthYear(startDate)}</span>
          <span>&ndash;</span>
          <span>{endDate ? formatMonthYear(endDate) : 'Current'}</span>
        </div>
      </div>

      {positions.length > 0 && (
        <ul className={clsx(latoBold.className)}>
          {positions.map((position) => {
            return (
              <li
                key={`${company?.name}_${position.title}`}
                className={clsx('flex jsutify-between gap-3')}
              >
                <span className={clsx('flex-1', 'text-lg')}>
                  {position.title}
                </span>

                <div className={clsx('flex items-center gap-2', 'w-52')}>
                  <FontAwesomeIcon
                    icon={faCalendar}
                    className={clsx('size-6 shrink-0')}
                  />
                  <span>{formatMonthYear(position.startDate)}</span>
                  <span>&ndash;</span>
                  <span>
                    {position.endDate
                      ? formatMonthYear(position.endDate)
                      : 'Current'}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {achievements.length > 0 && (
        <ul className={clsx('flex flex-col gap-2', 'mt-2')}>
          {achievements.map((achievement, index) => {
            return (
              <li
                key={`${company?.name}_achievment_${index}`}
                className={clsx('flex gap-2 items-baseline')}
              >
                <FontAwesomeIcon
                  icon={faDiamond}
                  className={clsx('!size-2.5 shrink-0 text-red-900')}
                />
                <span>{achievement}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
