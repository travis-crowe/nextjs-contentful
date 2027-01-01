export const CERTIFICATE_FRAGMENT = `
  fragment CertificateFields on Certification {
    id: _id
    title
    dateIssued
    expirationDate
    certificate {
      title
      url
    }
  }
`;

export type Certificate = {
  id: string;
  title: string;
  dateIssued: string;
  expirationDate: string;
  certificate: {
    title: string;
    url: string;
  };
};
