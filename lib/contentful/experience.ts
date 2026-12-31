import { Company } from './company';
import { Position } from './position';

export type Experience = {
  title: string;
  company: Company;
  startDate: string;
  endDate: string | null;
  positions: Position[];
  achievements: string[];
};
