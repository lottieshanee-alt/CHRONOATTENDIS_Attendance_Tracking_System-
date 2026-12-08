/**
 * Landing Page Image Configuration
 *
 * TODO: Replace _placeholder-*.png assets with approved JBLCF-Bacolod photographs
 * once cleared by the institutional media office (Data Privacy Act of 2012).
 */

export type ImageSlot =
  | 'hero-campus'
  | 'howitworks-scanner'
  | 'roles-teacher'
  | 'roles-student'
  | 'feature-roster'
  | 'final-cta-bg';

export interface ImageConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  objectPosition?: string;
  priority?: boolean;
}

export const LANDING_IMAGES: Record<ImageSlot, ImageConfig> = {
  'hero-campus': {
    src: '/images/landing/_placeholder-campus.png',
    alt: 'John B. Lacson Colleges Foundation Bacolod campus grounds placeholder',
    width: 1200,
    height: 960,
    label: 'JBLCF-Bacolod Campus',
    objectPosition: 'center',
    priority: true,
  },
  'howitworks-scanner': {
    src: '/images/landing/_placeholder-scanner.png',
    alt: 'Classroom desk barcode scanner terminal placeholder',
    width: 800,
    height: 600,
    label: 'USB Barcode Terminal',
    objectPosition: 'center',
  },
  'roles-teacher': {
    src: '/images/landing/_placeholder-classroom.png',
    alt: 'Classroom instructor station placeholder',
    width: 800,
    height: 600,
    label: 'Classroom Muster',
    objectPosition: 'center',
  },
  'roles-student': {
    src: '/images/landing/_placeholder-cadets.png',
    alt: 'Student ID card check-in station placeholder',
    width: 800,
    height: 600,
    label: 'ID Check-In',
    objectPosition: 'center',
  },
  'feature-roster': {
    src: '/images/landing/_placeholder-registrar.png',
    alt: 'Registrar attendance report desk placeholder',
    width: 800,
    height: 600,
    label: 'Printable Rosters',
    objectPosition: 'center',
  },
  'final-cta-bg': {
    src: '/images/landing/_placeholder-cta.png',
    alt: '',
    width: 1600,
    height: 500,
    label: 'JBLCF-Bacolod Grounds',
    objectPosition: 'center',
  },
};
