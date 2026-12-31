export const POSITION_FRAGMENT = `
  fragment PositionFields on Position {
    title
    startDate
    endDate
  }
`;

export type Position = {
  title: string;
  startDate: string;
  endDate: string | null;
};
