import Image from 'next/image';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

import { latoBold, PERSON_ID } from '@/constants';
import { fetchPerson } from '@/lib/contentful/person';

import clsx from 'clsx';
import {
  CertificateSection,
  ExperienceSection,
  ResumeSection,
  SocialMediaLink,
} from '@/components';

export default async function Home() {
  const person = await fetchPerson(PERSON_ID);

  console.log('Person', person);

  return (
    <div
      className={clsx(
        'flex items-center justify-center',
        'min-h-screen font-sans bg-neutral-900/90',
      )}
    >
      <main
        className={clsx(
          'grid grid-cols-6 gap-3',
          'min-h-screen w-full max-w-6xl',
          'text-slate-900',
          'bg-white shadow-xl/90 shadow-current/90',
        )}
      >
        <div className={clsx('col-span-2', 'flex flex-col')}>
          {person.photo && (
            <div
              style={{
                clipPath:
                  'polygon(0 0, 100% 0, 100% calc(100% - 2rem), 0 100%)',
              }}
            >
              <Image
                src={person.photo.url}
                alt={person.photo.title ?? person.fullName}
                width={person.photo.width}
                height={person.photo.height}
              />
            </div>
          )}

          <div
            className={clsx(
              'flex-1',
              'bg-red-900 text-white',
              '-mt-3 pt-11 px-6 pb-6',
            )}
            style={{
              clipPath: 'polygon(0 2rem, 100% 0, 100% 100%, 0 100%)',
            }}
          >
            <section>
              <h1 className={clsx(latoBold.className, 'text-4xl')}>
                {person.fullName}
              </h1>

              {person.tagline && <p>{person.tagline}</p>}

              <ul className={clsx('mt-3')}>
                {person.socialMedia &&
                  person.socialMedia?.map((link) => (
                    <li key={link} className={clsx('flex items-center gap-2')}>
                      <SocialMediaLink link={link} />
                    </li>
                  ))}
                <li className={clsx('flex items-center gap-2')}>
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className={clsx('size-4 shrink-0')}
                  />
                  <span>{person.email}</span>
                </li>
                <li className={clsx('flex items-center gap-2')}>
                  <FontAwesomeIcon
                    icon={faPhone}
                    className={clsx('size-4 shrink-0')}
                  />
                  <span>{person.phone}</span>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <div className={clsx('col-span-4', '-ml-3 p-6', 'flex flex-col gap-6')}>
          <ResumeSection title={'Summary'}>
            <p>{person.summary}</p>
          </ResumeSection>

          {person.experience.length > 0 && (
            <ResumeSection title={'Experience'} collapsible={true}>
              {person.experience.map((experience) => (
                <ExperienceSection key={experience.id} {...experience} />
              ))}
            </ResumeSection>
          )}

          {person.certificate.length > 0 && (
            <ResumeSection title={'Certificates'} collapsible={true}>
              {person.certificate.map((certificate) => (
                <CertificateSection key={certificate.id} {...certificate} />
              ))}
            </ResumeSection>
          )}
        </div>
      </main>
    </div>
  );
}
