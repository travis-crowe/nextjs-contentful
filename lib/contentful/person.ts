import { contentfulFetch } from './client';
import { Experience } from './experience';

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
      experienceCollection {
        items {
          company {
            name
          }
          startDate
          endDate
          positionsCollection {
            items {
              title
              startDate
              endDate
            }
          }
          achievements
        }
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
  summary: string;
  experience: Experience[];
};

export async function fetchPerson(id: string): Promise<Person> {
  const data = await contentfulFetch<{ person: Person | null }>(PERSON_QUERY, {
    id,
  });

  if (!data.person) {
    throw new Error(`Contentful person not found: ${id}`);
  }

  return data.person;
}
