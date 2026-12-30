import { Lato } from 'next/font/google';

export const latoThin = Lato({
  variable: '--font-lato-thin',
  weight: '100',
  style: 'normal',
  subsets: ['latin'],
  fallback: [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif',
  ],
});

export const latoLight = Lato({
  variable: '--font-lato-light',
  weight: '300',
  style: 'normal',
  subsets: ['latin'],
  fallback: [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif',
  ],
});

export const latoRegular = Lato({
  variable: '--font-lato-regular',
  weight: '400',
  style: 'normal',
  subsets: ['latin'],
  fallback: [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif',
  ],
});

export const latoBold = Lato({
  variable: '--font-lato-bold',
  weight: '700',
  style: 'normal',
  subsets: ['latin'],
  fallback: [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif',
  ],
});

export const latoBlack = Lato({
  variable: '--font-lato-black',
  weight: '900',
  style: 'normal',
  subsets: ['latin'],
  fallback: [
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'Arial',
    'sans-serif',
  ],
});
