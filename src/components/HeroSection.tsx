import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { getLenisInstance, smoothScrollTo } from '../lib/smoothScroll';
import ClosingSection from './ClosingSection';
import ComposeCrossingSection from './ComposeCrossingSection';
import ConsultationSection from './ConsultationSection';
import DepartureLedgerSection from './DepartureLedgerSection';
import ElevationAtlasSection from './ElevationAtlasSection';
import ExperiencesSection from './ExperiencesSection';
import JourneySection from './JourneySection';
import MissionModals, { type ActiveModal } from './MissionModals';
import Navbar, { type NavSection } from './Navbar';
import SanctuarySection from './SanctuarySection';
import SeasonalCompassSection from './SeasonalCompassSection';
import StoriesSection from './StoriesSection';
import TourCollectionSection from './TourCollectionSection';
import WorldsSection from './WorldsSection';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4';
const HERO_POSTER_URL = '/images/hero_bg.jpeg';

const PARTNERS = ['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'] as const;

export default function HeroSection() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [modal, setModal] = useState<ActiveModal>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const showVideo = !videoFailed && !prefersReducedMotion;

  const heroSectionRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const videoStartedRef = useRef(false);

  // An unreachable media host must not leave the browser loading indefinitely.
  useEffect(() => {
    if (!showVideo) return;
    const timeout = window.setTimeout(() => {
      if (!videoStartedRef.current) setVideoFailed(true);
    }, 8000);
    return () => window.clearTimeout(timeout);
  }, [showVideo]);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroContentY = useTransform(heroScrollProgress, [0, 1], [0, 64]);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.78], [1, 0]);

  // Pause background video decoding once Hero is scrolled offscreen for silky scrolling below
  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = heroVideoRef.current;
        if (!video) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            /* ignore autoplay interruption */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [showVideo]);

  // Freeze smooth page scroll while a modal dialog is open
  useEffect(() => {
    const lenis = getLenisInstance();
    if (!lenis) return;
    if (modal) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [modal]);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    if (section === 'home') {
      setModal(null);
      smoothScrollTo(0);
      return;
    }
    if (section === 'worlds') {
      setModal(null);
      smoothScrollTo('#worlds');
      return;
    }
    if (section === 'plan-launch') {
      setModal(null);
      smoothScrollTo('#journey');
      return;
    }
    setModal({ type: 'info', section });
  };

  const handleClaimSpot = (preselectedVoyage?: string) => {
    setModal({ type: 'claim', preselectedVoyage });
  };

  const handleCloseModal = () => {
    setModal(null);
    setActiveSection('home');
  };

  return (
    <div className="bg-background min-h-screen w-full overflow-x-clip">
      {/* Ultra-thin GPU-composited scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-white/70 z-[60] pointer-events-none"
      />

      <section
        ref={heroSectionRef}
        id="home"
        className="relative min-h-screen w-full overflow-hidden bg-background flex flex-col"
      >
        {/* Background video and resilient poster fallback (z-0) */}
        <img
          src={HERO_POSTER_URL}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {showVideo && (
          <video
            ref={heroVideoRef}
            className={`absolute inset-0 w-full h-full object-cover z-0 transform-gpu ${videoReady ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={HERO_POSTER_URL}
            onError={() => setVideoFailed(true)}
            onPlaying={() => {
              videoStartedRef.current = true;
              setVideoReady(true);
            }}
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" onError={() => setVideoFailed(true)} />
          </video>
        )}

        {/* Subtle overlay on top of video + gentle bottom scrim for partner readability */}
        <div className="absolute inset-0 bg-black/5 z-0" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 z-0 pointer-events-none"
          aria-hidden="true"
        />

        {/* Content wrapper (z-10) */}
        <div className="relative z-10 flex-1 flex flex-col min-h-screen">
          {/* Navbar (z-50) */}
          <Navbar
            activeSection={activeSection}
            onSelectSection={handleSelectSection}
            onClaimSpot={() => handleClaimSpot()}
          />

          {/* Hero Content (centered) with gentle GPU scroll glide */}
          <motion.main
            style={{ y: heroContentY, opacity: heroContentOpacity }}
            className="hero-content-enter flex-1 flex flex-col items-center justify-center text-center px-4 pt-24 will-change-transform"
          >
            {/* a) Nhãn nhỏ */}
            <motion.div
              initial={false}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.08, ease: 'easeOut' }}
              className="liquid-glass rounded-full px-1 py-1 mb-4 inline-flex items-center gap-2.5"
            >
              <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body whitespace-nowrap shrink-0">
                Mới
              </span>
              <span className="text-xs sm:text-sm text-foreground/95 pr-3 font-body">
                Mùa Hoa Anh Đào &amp; Hồ Gương 2026 Đã Mở Đặt Chỗ
              </span>
            </motion.div>

            {/* b) Tiêu đề chính (Playfair Display — nới leading và tracking để dấu tiếng Việt thanh thoát) */}
            <h1
              className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.65rem] font-heading italic font-medium text-foreground leading-[1.12] max-w-4xl justify-center tracking-[-0.02em]"
            >
              Vượt Qua Tầng Mây Chạm Tới Những Miền Bình Yên
            </h1>

            {/* c) Mô tả ngắn */}
            <motion.p
              initial={false}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.55, ease: 'easeOut' }}
              className="mt-4 text-sm md:text-base text-white/95 max-w-2xl font-body font-light leading-relaxed"
            >
              Khám phá những thung lũng ngập tràn hoa anh đào, hồ nước phản chiếu
              mây trời và các hành trình nghỉ dưỡng ngắn ngày, dài ngày được thiết
              kế riêng cho những tâm hồn yêu thiên nhiên.
            </motion.p>

            {/* d) 2 nút hành động chính */}
            <motion.div
              initial={false}
              animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.75, ease: 'easeOut' }}
              className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-5 mt-6"
            >
              <button
                type="button"
                onClick={() => handleClaimSpot()}
                className="liquid-glass-strong rounded-full px-6 py-2.5 text-sm font-medium text-foreground font-body inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Bắt đầu hành trình</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => smoothScrollTo('#consultation')}
                className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground font-body inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Nhận tư vấn</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.main>

          {/* Thanh đối tác ở cuối Hero */}
          <footer className="flex flex-col items-center gap-4 pb-8 px-4">
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85, ease: 'easeOut' }}
              className="liquid-glass rounded-full px-4 py-1 text-xs font-medium text-white font-body"
            >
              Đồng hành cùng những thương hiệu lưu trú và lữ hành tinh tuyển
            </motion.div>

            <ul
              aria-label="Đối tác đồng hành"
              className="flex flex-wrap items-center justify-center gap-10 md:gap-16"
            >
              {PARTNERS.map((partner, idx) => (
                <motion.li
                  key={partner}
                  initial={false}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.85,
                    delay: 0.9 + idx * 0.09,
                    ease: 'easeOut',
                  }}
                  className="text-xl md:text-2xl font-heading italic text-white tracking-tight"
                >
                  {partner}
                </motion.li>
              ))}
            </ul>
          </footer>
        </div>
      </section>

      {/* Section 1: The Sanctuary (Airy Editorial Canvas) */}
      <SanctuarySection onClaimSpot={() => handleClaimSpot()} />

      {/* Section 2: Worlds & Horizons (Full-Bleed Image Cards) */}
      <WorldsSection onClaimSpot={() => handleClaimSpot()} />

      {/* Elevation & Stay Atlas: Topographic Route, Sanctuaries & Regional Table */}
      <ElevationAtlasSection onSelectTour={(tourName) => handleClaimSpot(tourName)} />

      {/* Seasonal Compass: Travel Windows & Short/Long Tour Recommendations */}
      <SeasonalCompassSection onSelectTour={(tourName) => handleClaimSpot(tourName)} />

      {/* Section 3: Experiences (Interactive Glass Switcher) */}
      <ExperiencesSection onClaimSpot={() => handleClaimSpot()} />

      {/* Curated Tours: Short Escapes & Grand Journeys with Day-by-Day Chronicles */}
      <TourCollectionSection onSelectTour={(tourName) => handleClaimSpot(tourName)} />

      {/* Bespoke Crossing Composer: Custom Trip Length, Season, Focus & Guest Estimator */}
      <ComposeCrossingSection onSelectTour={(tourName) => handleClaimSpot(tourName)} />

      {/* 2026 Departure Calendar & Seat Availability Ledger */}
      <DepartureLedgerSection onSelectTour={(tourName) => handleClaimSpot(tourName)} />

      {/* Section 4: The Journey (Minimal Numbered Editorial) */}
      <JourneySection onClaimSpot={() => handleClaimSpot()} />

      {/* Section 5: Stories & Reflections (Sunlit Glass Quote) */}
      <StoriesSection />

      {/* Private Consultation Request Form */}
      <ConsultationSection />

      {/* Section 6: Pre-Footer CTA & Floating Glass Footer */}
      <ClosingSection onClaimSpot={() => handleClaimSpot()} />

      {/* Interactive Modals triggered by user clicks */}
      <MissionModals
        modal={modal}
        videoUrl={HERO_VIDEO_URL}
        posterUrl={HERO_POSTER_URL}
        onClose={handleCloseModal}
        onOpenClaim={() => handleClaimSpot()}
      />
    </div>
  );
}
