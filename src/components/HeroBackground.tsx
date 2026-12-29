import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type VideoState = 'loading' | 'ready' | 'fallback';

export default function HeroBackground({ videoUrl, mobileVideoUrl }: {
  videoUrl: string;
  mobileVideoUrl: string;
}) {
  const [state, setState] = useState<VideoState>('loading');
  const [visible, setVisible] = useState(true);
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = !reducedMotion && state !== 'fallback';

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.01 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!showVideo || !video) return;
    if (!visible) {
      video.pause();
      return;
    }
    void video.play().catch((error: unknown) => {
      // A visibility change can interrupt play(); that is not a media failure.
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setState('fallback');
    });
  }, [showVideo, visible]);

  useEffect(() => {
    if (!showVideo || !visible || state !== 'loading') return;
    const timeout = window.setTimeout(() => setState('fallback'), 12000);
    return () => window.clearTimeout(timeout);
  }, [showVideo, visible, state]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hero-background"
      data-state={reducedMotion ? 'fallback' : state}
      data-visible={visible}
    >
      <div className="hero-background-skeleton" />
      {showVideo && (
        <video
          ref={videoRef}
          className="hero-background-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          onLoadedData={() => setState('ready')}
          onPlaying={() => setState('ready')}
          onError={() => setState('fallback')}
        >
          <source src={mobileVideoUrl} media="(max-width: 767px)" type="video/mp4" />
          <source src={videoUrl} type="video/mp4" onError={() => setState('fallback')} />
        </video>
      )}
    </div>
  );
}
