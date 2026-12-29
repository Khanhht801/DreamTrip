import { useState } from 'react';
import type { DestinationPhoto } from '../lib/destinationImages';

export default function TourPhotoGallery({ photos }: { photos: DestinationPhoto[] }) {
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  return (
    <section className="mt-5 border-t border-white/15 pt-4" aria-label="Ảnh các điểm đến trong hành trình">
      <h4 className="text-xs font-body font-medium text-white/80">Ảnh các điểm đến trong hành trình</h4>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {photos.map((photo) => (
          <figure key={photo.src} className="min-w-0">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-sky-900/30">
              {failedPhotos[photo.src] ? (
                <div className="flex h-full items-center justify-center p-3 text-center text-xs font-body text-white/75">
                  {photo.destination}
                </div>
              ) : (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailedPhotos((previous) => ({ ...previous, [photo.src]: true }))}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <figcaption className="mt-1.5 text-xs font-body text-white/70">{photo.destination}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
