import Image from 'next/image';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

import { latoBold } from '@/constants';

import clsx from 'clsx';
import { SocialMediaLink } from '@/components';

const url = `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}`;
const query = `
query {
  person(id: "4gARO46Sm5xCk6lMVowbYb") {
    fullName
    tagline
    socialMedia
    phone
    email
    photo {
      url
      title
      width
      height
    }
  }
}
`;

export type Person = {
  photo?: {
    url: string;
    title: string | null;
    width: number;
    height: number;
  } | null;
  fullName: string;
  tagline?: string;
  socialMedia?: string[];
  email: string;
  phone: string;
};

async function fetchPerson(): Promise<Person> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.CONTENTFUL_DELIVERY_TOKEN}`,
    },
    body: JSON.stringify({ query }),
  });

  const data = await response.json();
  return data.data.person as Person;
}

export default async function Home() {
  const person = await fetchPerson();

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
                  person.socialMedia.length &&
                  person.socialMedia.map((link) => (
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

        <div className={clsx('col-span-4')}>right column</div>
      </main>
    </div>
  );
}
