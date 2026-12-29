import { useState } from 'react';
import type { DestinationPhoto } from '../lib/destinationImages';

export default function HeroBackground({ image }: { image: DestinationPhoto }) {
  const [failed, setFailed] = useState(false);

  return (
    <div aria-hidden="true" className="hero-background" data-state={failed ? 'fallback' : 'ready'}>
      <div className="hero-background-skeleton" />
      {!failed && (
        <img
          src={image.src}
          alt=""
          className="hero-background-image"
          fetchPriority="high"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
