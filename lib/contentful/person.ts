import { contentfulFetch } from './client';
import {
  EXPERIENCE_FRAGMENT,
  Experience,
  ExperienceResponse,
  toExperience,
} from './experience';

const PERSON_QUERY = `
  query Person($id: String!) {
    person(id: $id) {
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
      summary
      experienceCollection(limit: 5) {
        items {
          ...ExperienceFields
        }
      }
    }
  }
  ${EXPERIENCE_FRAGMENT}
`;

export type Person = {
  photo: {
    url: string;
    title: string | null;
    width: number;
    height: number;
  } | null;
  fullName: string;
  tagline: string | null;
  socialMedia: string[] | null;
  email: string;
  phone: string;
  summary: string;
  experience: Experience[];
};

type PersonResponse = Omit<Person, 'experience'> & {
  experienceCollection: { items: (ExperienceResponse | null)[] };
};

export async function fetchPerson(id: string): Promise<Person> {
  const data = await contentfulFetch<{ person: PersonResponse | null }>(
    PERSON_QUERY,
    { id },
  );

  if (!data.person) {
    throw new Error(`Contentful person not found: ${id}`);
  }

  const { experienceCollection, ...person } = data.person;

  return {
    ...person,
    experience: experienceCollection.items
      .filter((item) => item !== null)
      .map(toExperience),
  };
}
