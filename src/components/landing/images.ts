/**
 * Landing Page Image & Scene Configuration
 *
 * When real approved JBLCF-Bacolod photographs are added to public/images/landing/,
 * set `src` to the `.webp` asset path. Otherwise PhotoFrame renders the coded
 * product scene (`scene`) built from ChronoAttendis UI tokens.
 */

export type ImageSlot =
  | 'hero-campus'
  | 'howitworks-scanner'
  | 'roles-teacher'
  | 'roles-student'
  | 'feature-roster';

export interface ImageConfig {
  src: string | null;
  alt: string;
  objectPosition?: string;
  priority?: boolean;
}

export const LANDING_IMAGES: Record<ImageSlot, ImageConfig> = {
  'hero-campus': {
    src: null,
    alt: 'ChronoAttendis morning muster attendance roster and live scan preview',
    objectPosition: 'center',
    priority: true,
  },
  'howitworks-scanner': {
    src: null,
    alt: 'ChronoAttendis section log filtering and CSV or print export controls',
    objectPosition: 'center',
  },
  'roles-teacher': {
    src: null,
    alt: 'ChronoAttendis open and close class session control panel',
    objectPosition: 'center',
  },
  'roles-student': {
    src: null,
    alt: 'ChronoAttendis offline scan queue with automatic sync status',
    objectPosition: 'center',
  },
  'feature-roster': {
    src: null,
    alt: 'ChronoAttendis printable class attendance sheet with signatory lines',
    objectPosition: 'center',
  },
};
