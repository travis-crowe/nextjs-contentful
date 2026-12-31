'use client';

import type { ReactNode } from 'react';
import { use, useState } from 'react';

import { latoBlack } from '@/constants';

import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown, faCaretUp } from '@fortawesome/free-solid-svg-icons';

export const ResumeSection = ({
  title,
  collapsible = false,
  children,
}: {
  title: string;
  collapsible?: boolean;
  children?: ReactNode;
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <section className={clsx('flex flex-col gap-2')}>
      <header className={clsx('flex items-center gap-3')}>
        <h2
          className={clsx(
            latoBlack.className,
            'text-2xl',
            'flex-1 flex items-center gap-3',
            'after:h-0.5 after:flex-1 after:bg-current',
          )}
        >
          {title}
        </h2>

        {collapsible && (
          <button
            type={'button'}
            onClick={() => {
              setCollapsed((prev) => !prev);
            }}
            className={clsx(
              'flex flex-col items-center justify-center',
              'size-9 cursor-pointer',
              'rounded-md',
              'hover:bg-gray-100',
              'transition-colors duration-300 ease-in-out',
            )}
          >
            <FontAwesomeIcon icon={collapsed ? faCaretDown : faCaretUp} />
          </button>
        )}
      </header>

      <div
        className={clsx(
          'grid transition-[grid-template-rows] duration-300 ease-in-out',
          collapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]',
        )}
        inert={collapsed}
      >
        <div className={clsx('flex flex-col gap-3', 'overflow-hidden')}>
          {children}
        </div>
      </div>
    </section>
  );
};
