import { Company } from './company';
import { Position, POSITION_FRAGMENT } from './position';

export const EXPERIENCE_FRAGMENT = `
  fragment ExperienceFields on Experience {
    id: _id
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

export type Experience = {
  id: string;
  company: Pick<Company, 'name' | 'city' | 'state'> | null;
  startDate: string;
  endDate: string | null;
  positions: Position[];
  achievements: string[];
};

export type ExperienceResponse = Omit<Experience, 'positions'> & {
  positionsCollection: { items: (Position | null)[] };
};

export function toExperience({
  positionsCollection,
  ...experience
}: ExperienceResponse): Experience {
  return {
    ...experience,
    positions: positionsCollection.items.filter(
      (position) => position !== null,
    ),
  };
}
