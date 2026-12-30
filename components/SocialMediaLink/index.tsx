import { faLink } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { SOCIAL_ICONS } from '@/constants';

import { getDomain, removeProtocol } from '@/util';

import clsx from 'clsx';

export const SocialMediaLink = ({ link }: { link: string }) => {
  return (
    <>
      <FontAwesomeIcon
        icon={SOCIAL_ICONS[getDomain(link)] ?? faLink}
        className={clsx('size-4 shrink-0')}
      />
      <span>{removeProtocol(link)}</span>
    </>
  );
};
