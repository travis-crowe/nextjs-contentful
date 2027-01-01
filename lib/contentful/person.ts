import { contentfulFetch } from './client';
import {
  EXPERIENCE_FRAGMENT,
  Experience,
  ExperienceResponse,
  toExperience,
} from './experience';
import { CERTIFICATE_FRAGMENT, Certificate } from './certificate';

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
      certificatesCollection(limit: 5) {
        items {
          ...CertificateFields
        }
      }
    }
  }
  ${EXPERIENCE_FRAGMENT}
  ${CERTIFICATE_FRAGMENT}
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
  certificate: Certificate[];
};

type PersonResponse = Omit<Person, 'experience' | 'certificate'> & {
  experienceCollection: { items: (ExperienceResponse | null)[] };
  certificatesCollection: { items: (Certificate | null)[] };
};

export async function fetchPerson(id: string): Promise<Person> {
  const data = await contentfulFetch<{ person: PersonResponse | null }>(
    PERSON_QUERY,
    { id },
  );

  if (!data.person) {
    throw new Error(`Contentful person not found: ${id}`);
  }

  const { experienceCollection, certificatesCollection, ...person } =
    data.person;

  return {
    ...person,
    experience: experienceCollection.items
      .filter((item) => item !== null)
      .map(toExperience),
    certificate: certificatesCollection.items.filter((item) => item !== null),
  };
}
