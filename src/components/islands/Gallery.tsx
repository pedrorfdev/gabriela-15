import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { galleryPhotos } from '@/data/photos';
import GalleryPlaceholder from './GalleryPlaceholder';

const layoutClasses = {
  featured: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  regular: '',
} as const;

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState(-1);

  if (galleryPhotos.length === 0) {
    return <GalleryPlaceholder />;
  }

  return (
    <>
      <div className="grid auto-rows-22 grid-flow-dense grid-cols-3 gap-2 sm:auto-rows-37.5 sm:gap-3 lg:auto-rows-52.5">
        {galleryPhotos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Abrir foto: ${photo.alt}`}
            onClick={() => setOpenIndex(index)}
            className={`group overflow-hidden rounded-tile ${layoutClasses[photo.layout]}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="size-full object-cover transition-transform group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={openIndex >= 0}
        index={openIndex}
        close={() => setOpenIndex(-1)}
        slides={galleryPhotos}
      />
    </>
  );
}
