import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { smoothScrollTo } from '../lib/smoothScroll';
import { IMAGE_NOTICE } from '../lib/tours';

interface ClosingSectionProps {
  onClaimSpot: () => void;
}

const PREFOOTER_IMAGE =
  '/src/assets/images/prefooter_lake_horizon_1796532468557.jpg';

const FOOTER_LINKS: Array<{ href: string; label: string }> = [
  { href: '#home', label: 'Trang chủ' },
  { href: '#worlds', label: 'Điểm đến' },
  { href: '#atlas', label: 'Lưu trú' },
  { href: '#seasons', label: 'Cảm hứng' },
  { href: '#tours', label: 'Tour' },
  { href: '#departures', label: 'Lịch trình' },
  { href: '#consultation', label: 'Tư vấn' },
];

export default function ClosingSection({ onClaimSpot }: ClosingSectionProps) {
  const [backdropError, setBackdropError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleScrollTo = (href: string) => {
    const id = href.replace('#', '');
    if (id === 'home') {
      smoothScrollTo(0);
      return;
    }
    smoothScrollTo(`#${id}`);
  };

  return (
    <section
      id="reserve"
      className="scroll-section relative z-10 bg-background text-foreground pt-12 pb-10 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        {/* Pre-Footer Full-Bleed Landscape Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative rounded-[32px] overflow-hidden shadow-2xl min-h-[340px] md:min-h-[420px] flex items-center justify-center text-center p-8 sm:p-12 md:p-16 bg-sky-900/30"
        >
          {!backdropError ? (
            <img
              src={PREFOOTER_IMAGE}
              alt="Ảnh phong cảnh minh họa, không đại diện cho điểm đến Việt Nam cụ thể"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setBackdropError(true)}
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-sky-400/50 via-sky-600/40 to-slate-800/60 z-0"
            />
          )}

          {/* Measured scrim for crisp contrast over clouds & lake reflections */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/30 to-black/20 z-0"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.9, delay: 0.08, ease: LUXURY_EASE }}
            className="relative z-10 max-w-2xl mx-auto flex flex-col items-center"
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body tabular-nums">
              Hành trình Việt Nam
            </div>

            <h2 className="mt-4 font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.6rem] text-white leading-[1.12] tracking-[-0.02em] text-balance">
              Bắt đầu từ miền đất bạn muốn đến
            </h2>

            <p className="mt-3 text-sm md:text-base text-white/90 font-body font-light max-w-lg leading-relaxed">
              Tham khảo các lịch trình ngắn ngày và dài ngày, rồi lựa chọn
              điểm đến, thời gian và trải nghiệm phù hợp với nhóm của bạn.
            </p>

            <button
              type="button"
              onClick={onClaimSpot}
              className="mt-6 bg-white text-black rounded-full px-6 py-3 text-sm font-medium font-body inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Tìm hiểu tour</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>

        {/* Floating Liquid-Glass Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="mt-10"
        >
          <div className="liquid-glass rounded-3xl md:rounded-full px-5 py-4 md:px-6 md:py-3 flex flex-col md:flex-row items-center justify-between gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo('#home');
              }}
              className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full"
            >
              <span className="h-9 w-9 rounded-full overflow-hidden flex items-center justify-center bg-[#32597a]">
                {!logoError ? (
                  <img
                    src="/images/logo.jpeg"
                    alt="Biểu tượng DreamTrip"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-9 w-9 object-cover scale-[1.35]"
                  />
                ) : (
                  <svg
                    viewBox="0 0 40 40"
                    className="h-5 w-5 text-white"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="20"
                      cy="20"
                      r="14"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      opacity="0.7"
                    />
                    <path d="M20 7L27 29L20 24.5L13 29L20 7Z" fill="currentColor" />
                  </svg>
                )}
              </span>
              <span className="font-heading italic font-medium text-2xl text-white leading-none">
                DreamTrip
              </span>
            </a>

            <nav
              aria-label="Điều hướng cuối trang"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-5"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(link.href);
                  }}
                  className="px-2 py-1 text-xs sm:text-sm font-medium text-white/85 hover:text-white font-body whitespace-nowrap shrink-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => handleScrollTo('#home')}
              className="liquid-glass-strong rounded-full px-4 py-1.5 text-xs font-medium text-white font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Lên đầu trang</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-body font-light text-white/75 px-3 tabular-nums">
            <span>© {new Date().getFullYear()} DreamTrip · Khám phá Việt Nam</span>
            <span>Lịch trình gợi ý · Chưa mở bán</span>
          </div>
          <p className="mt-4 text-center text-xs text-white/75 font-body">{IMAGE_NOTICE}</p>
        </motion.footer>
      </div>
    </section>
  );
}
