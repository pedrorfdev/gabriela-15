// ============================================================
// src/data/photos.ts
//
// Photos shown on the site. Drop the image files into
// src/assets/photos/ and import them here, e.g.:
//
//   import shoot1 from '@/assets/photos/shoot-1.jpg';
//   { image: shoot1, alt: 'Gabriela no ensaio de 15 anos' }
// ============================================================

import type { ImageMetadata } from 'astro';
import ensaio1 from '@/assets/photos/ensaio1.jpeg';
import ensaio2 from '@/assets/photos/ensaio2.jpeg';
import ensaio3 from '@/assets/photos/ensaio3.jpeg';
import ensaio4 from '@/assets/photos/ensaio4.jpeg';
import ensaio5 from '@/assets/photos/ensaio5.jpeg';

export interface HeroPhoto {
  image: ImageMetadata;
  alt: string;
}

export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
  layout: 'featured' | 'wide' | 'regular';
}

/** Slides inside the entrance ticket stub. */
export const heroPhotos: HeroPhoto[] = [
  { image: ensaio1, alt: 'Foto do ensaio de 15 anos 1' },
  { image: ensaio2, alt: 'Foto do ensaio de 15 anos 2' },
  { image: ensaio3, alt: 'Foto do ensaio de 15 anos 3' },
  { image: ensaio4, alt: 'Foto do ensaio de 15 anos 4' },
  { image: ensaio5, alt: 'Foto do ensaio de 15 anos 5' },
];

/** Fixed, curated photos of the gallery section. */
export const galleryPhotos: GalleryPhoto[] = [
  {
    src: ensaio2.src,
    width: ensaio2.width,
    height: ensaio2.height,
    alt: 'Gabriela posa em frente ao escudo do Grêmio no estádio',
    layout: 'featured',
  },
  {
    src: ensaio1.src,
    width: ensaio1.width,
    height: ensaio1.height,
    alt: 'Gabriela no ensaio com a camisa do Grêmio',
    layout: 'regular',
  },
  {
    src: ensaio3.src,
    width: ensaio3.width,
    height: ensaio3.height,
    alt: 'Gabriela com faixa de aniversário nas arquibancadas',
    layout: 'regular',
  },
  {
    src: ensaio4.src,
    width: ensaio4.width,
    height: ensaio4.height,
    alt: 'Gabriela posando de perfil nas arquibancadas',
    layout: 'wide',
  },
  {
    src: ensaio5.src,
    width: ensaio5.width,
    height: ensaio5.height,
    alt: 'Gabriela sentada diante do campo no estádio',
    layout: 'regular',
  },
];