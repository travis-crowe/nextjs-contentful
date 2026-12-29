import Image from 'next/image';
import clsx from 'clsx';

const url = `https://graphql.contentful.com/content/v1/spaces/${process.env.CONTENTFUL_SPACE_ID}`;
const query = `
query {
  person(id: "4gARO46Sm5xCk6lMVowbYb") {
    fullName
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
  fullName: string;
  phone: string;
  email: string;
  photo: {
    url: string;
    title: string | null;
    width: number;
    height: number;
  } | null;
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
            className={clsx('flex-1', 'bg-red-50', '-mt-3 pt-11 px-6 pb-6')}
            style={{
              clipPath: 'polygon(0 2rem, 100% 0, 100% 100%, 0 100%)',
            }}
          >
            left column
          </div>
        </div>

        <div className={clsx('col-span-4')}>right column</div>
      </main>
    </div>
  );

  return (
    <div className="flex min-h-screen items-center justify-center font-sans bg-white/60">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <h2 className="max-w-xs text-2xl font-semibold leading-9 tracking-tight text-black dark:text-zinc-50">
            Contentful says hello to {person?.fullName}!
          </h2>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{' '}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{' '}
            or the{' '}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{' '}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
