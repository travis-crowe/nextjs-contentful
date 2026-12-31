import { Company } from './company';
import { Position, POSITION_FRAGMENT } from './position';

export const EXPERIENCE_FRAGMENT = `
  fragment ExperienceFields on Experience {
    _id
    company {
      name
      city
      state
    }
    startDate
    endDate
    positionsCollection(limit: 10) {
      items {
        ...PositionFields
      }
    }
    achievements
  }
  ${POSITION_FRAGMENT}
`;

// Shape returned by ExperienceFields. Unresolved links come back as null.
export type ExperienceResponse = {
  _id: string;
  company: Pick<Company, 'name' | 'city' | 'state'> | null;
  startDate: string;
  endDate: string | null;
  positionsCollection: { items: (Position | null)[] };
  achievements: string[] | null;
};

export type Experience = {
  id: string;
  company: Pick<Company, 'name' | 'city' | 'state'> | null;
  startDate: string;
  endDate: string | null;
  positions: Position[];
  achievements: string[];
};

export function toExperience({
  _id,
  positionsCollection,
  achievements,
  ...experience
}: ExperienceResponse): Experience {
  return {
    ...experience,
    id: _id,
    positions: positionsCollection.items.filter(
      (position) => position !== null,
    ),
    achievements: achievements ?? [],
  };
}
