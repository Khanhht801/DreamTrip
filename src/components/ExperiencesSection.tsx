import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOURS } from '../lib/tours';
import { DESTINATION_IMAGES } from '../lib/destinationImages';

interface DayMoment {
  id: string;
  tabLabel: string;
  timeMeta: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const DAY_MOMENTS: DayMoment[] = [
  { id: 'heritage', tabLabel: 'Di sản', timeMeta: 'Ninh Bình · Lịch trình gợi ý', title: 'Giữa núi đá vôi và dấu tích cố đô', description: TOURS.ninhBinh.summary, imageSrc: DESTINATION_IMAGES.ninhBinh.detail.src, imageAlt: DESTINATION_IMAGES.ninhBinh.detail.alt },
  { id: 'highlands', tabLabel: 'Bản làng', timeMeta: 'Sa Pa · Lịch trình gợi ý', title: 'Tìm hiểu đời sống vùng cao', description: TOURS.saPa.summary, imageSrc: DESTINATION_IMAGES.saPa.detail.src, imageAlt: DESTINATION_IMAGES.saPa.detail.alt },
  { id: 'coffee', tabLabel: 'Cà phê', timeMeta: 'Đà Lạt · Lịch trình gợi ý', title: 'Một khoảng nghỉ trên cao nguyên', description: TOURS.daLat.summary, imageSrc: DESTINATION_IMAGES.daLat.detail.src, imageAlt: DESTINATION_IMAGES.daLat.detail.alt },
  { id: 'island', tabLabel: 'Biển đảo', timeMeta: 'Phú Quốc · Lịch trình gợi ý', title: 'Thư giãn theo nhịp sống đảo', description: TOURS.phuQuoc.summary, imageSrc: DESTINATION_IMAGES.phuQuoc.detail.src, imageAlt: DESTINATION_IMAGES.phuQuoc.detail.alt },
];

interface ExperiencesSectionProps {
  onClaimSpot: () => void;
}

export default function ExperiencesSection({
  onClaimSpot,
}: ExperiencesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeMoment = DAY_MOMENTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DAY_MOMENTS.length) % DAY_MOMENTS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DAY_MOMENTS.length);
  };

  return (
    <section
      id="experiences"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col items-center text-center"
        >
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-3">
            Trải Nghiệm
          </div>
          <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance max-w-2xl">
            Những trải nghiệm mang dấu ấn Việt Nam
          </h2>
          <p className="mt-3 text-sm md:text-base text-white/90 max-w-xl font-body font-light leading-relaxed">
            Chọn trải nghiệm gần với sở thích của bạn, từ di sản và bản làng
            đến văn hóa cà phê và những ngày nghỉ biển.
          </p>

          <div
            role="tablist"
            aria-label="Chọn trải nghiệm du lịch"
            className="liquid-glass rounded-full p-1.5 inline-flex flex-wrap items-center justify-center gap-1 mt-6 mb-6"
          >
            {DAY_MOMENTS.map((moment, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={moment.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'text-black'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="experiences-active-tab"
                      transition={{ duration: 0.26, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{moment.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="relative rounded-[28px] overflow-hidden shadow-xl aspect-[16/10] md:aspect-[16/8.5] bg-sky-900/20"
        >
          <div className="absolute inset-0">
            {DAY_MOMENTS.map((moment, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={moment.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transform-gpu transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 scale-100 z-[1]'
                      : 'opacity-0 scale-[1.015] pointer-events-none z-0'
                  }`}
                >
                  {!failedImages[moment.id] ? (
                    <img
                      src={moment.imageSrc}
                      alt={isActive ? moment.imageAlt : ''}
                      loading="lazy"
                      decoding="async"
                      fetchPriority={isActive ? 'auto' : 'low'}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [moment.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                      <span className="font-heading italic text-3xl text-white">
                        {moment.title}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20 z-[2] pointer-events-none"
            />
          </div>

          <div className="relative z-10 flex items-center justify-between gap-4 p-4 sm:p-6">
            <span className="text-xs sm:text-sm font-body font-medium text-white/95 tracking-wide tabular-nums">
              {activeMoment.timeMeta}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Trải nghiệm trước"
                className="liquid-glass h-9 w-9 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Trải nghiệm tiếp theo"
                className="liquid-glass h-9 w-9 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <motion.div
              key={`caption-${activeMoment.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              className="max-w-xl"
            >
              <h3 className="font-heading italic font-medium text-2xl sm:text-4xl text-white leading-snug">
                {activeMoment.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-body font-light text-white/90 leading-relaxed">
                {activeMoment.description}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={onClaimSpot}
              className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white font-body inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-end cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Tìm hiểu trải nghiệm</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
