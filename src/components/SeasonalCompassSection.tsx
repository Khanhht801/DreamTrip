import IllustrationNote from './IllustrationNote';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TRAVEL_STYLES } from '../lib/tours';

const SEASONS = TRAVEL_STYLES.map((style) => ({
  id: style.id, tabLabel: style.label, months: 'Chọn ngày đi theo nhu cầu',
  title: style.label, locationNote: style.shortTour.region,
  summary: `${style.shortTour.summary} Thời tiết và hoạt động cần được kiểm tra theo ngày đi cụ thể.`,
  temp: style.shortTour.departurePoint,
  daylight: `${style.shortTour.days}–${style.longTour.days} ngày`, clarity: 'Chưa mở bán',
  imageSrc: style.shortTour.imageSrc, imageAlt: style.shortTour.imageAlt,
  shortTour: { badge: 'Chuyến ngắn ngày', title: style.shortTour.title, routeMeta: style.shortTour.region, durationLabel: style.shortTour.duration },
  longTour: { badge: 'Hành trình dài ngày', title: style.longTour.title, routeMeta: style.longTour.region, durationLabel: style.longTour.duration },
}));

interface SeasonalCompassSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function SeasonalCompassSection({
  onSelectTour,
}: SeasonalCompassSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const season = SEASONS[activeIndex];

  return (
    <section
      id="seasons"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-3">
              Cảm hứng du lịch
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Chọn trải nghiệm bạn yêu thích
            </h2>
            <IllustrationNote />
          </div>

          <div
            role="tablist"
            aria-label="Chọn phong cách du lịch"
            className="liquid-glass rounded-full p-1.5 inline-flex flex-wrap items-center gap-1 self-start lg:self-auto shrink-0"
          >
            {SEASONS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer tabular-nums ${
                    isSelected
                      ? 'text-black'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="seasonal-active-tab"
                      transition={{ duration: 0.26, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="lg:col-span-7 relative rounded-[28px] overflow-hidden shadow-xl min-h-[300px] sm:min-h-[380px] lg:h-full bg-sky-900/20"
          >
            <div className="absolute inset-0">
              {SEASONS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transform-gpu transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'opacity-100 scale-100 z-[1]'
                        : 'opacity-0 scale-[1.015] pointer-events-none z-0'
                    }`}
                  >
                    {!failedImages[item.id] ? (
                      <img
                        src={item.imageSrc}
                        alt={isActive ? item.imageAlt : ''}
                        loading="lazy"
                        decoding="async"
                        fetchPriority={isActive ? 'auto' : 'low'}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                        <span className="font-heading italic text-3xl text-white">
                          {item.title}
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

            <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
              <span className="liquid-glass rounded-full px-3.5 py-1.5 text-xs font-medium text-white font-body self-start tabular-nums">
                {season.months}
              </span>

              <motion.div
                key={`season-caption-${season.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: LUXURY_EASE }}
              >
                <p className="text-xs font-body font-medium text-white/85 tracking-wide">
                  {season.locationNote}
                </p>
                <h3 className="font-heading italic font-medium text-2xl sm:text-4xl text-white leading-snug mt-1">
                  {season.title}
                </h3>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-5 liquid-glass-strong rounded-[28px] p-6 sm:p-7 flex flex-col justify-between shadow-xl"
          >
            <motion.div
              key={`season-panel-${season.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
            >
                <div className="grid grid-cols-3 gap-3 pb-5 border-b border-white/15">
                  <div>
                    <span className="block text-[11px] font-body text-white/70">
                      Điểm khởi hành
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-body font-medium text-white tabular-nums">
                      {season.temp}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/70">
                      Thời lượng
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-body font-medium text-white tabular-nums">
                      {season.daylight}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/70">
                      Trạng thái
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-body font-medium text-white tabular-nums">
                      {season.clarity}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm font-body font-light text-white/90 leading-relaxed">
                  {season.summary}
                </p>

                <div className="mt-5 pt-5 border-t border-white/15 space-y-2.5">
                  {[season.shortTour, season.longTour].map((tour) => (
                    <button
                      key={tour.title}
                      type="button"
                      onClick={() => onSelectTour(tour.title)}
                      className="w-full text-left rounded-2xl p-3.5 bg-white/8 hover:bg-white/16 border border-white/15 transition-colors duration-150 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-body font-medium text-white/80">
                          {tour.badge}
                        </span>
                        <span className="text-[11px] font-body text-white/70 tabular-nums">
                          {tour.durationLabel}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-3">
                        <div>
                          <h4 className="font-heading italic font-medium text-lg sm:text-xl text-white leading-snug">
                            {tour.title}
                          </h4>
                          <p className="text-xs font-body font-light text-white/80 mt-0.5">
                            {tour.routeMeta}
                          </p>
                        </div>

                        <span className="h-8 w-8 rounded-full bg-white/15 group-hover:bg-white group-hover:text-black text-white flex items-center justify-center shrink-0 transition-colors duration-150">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
            </motion.div>

            <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
              <span className="text-xs font-body font-light text-white/75">
                Lịch trình có thể điều chỉnh theo nhóm
              </span>
              <button
                type="button"
                onClick={() => onSelectTour(season.longTour.title)}
                className="bg-white text-black rounded-full px-4 py-2 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Tìm hiểu thêm</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
