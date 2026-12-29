import IllustrationNote from './IllustrationNote';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOURS } from '../lib/tours';

const WAYPOINTS = [TOURS.ninhBinh, TOURS.saPa, TOURS.phuQuoc, TOURS.daLat].map((tour) => ({
  id: tour.id, altitude: tour.duration, shortLabel: tour.region,
  zoneMeta: `Khởi hành từ ${tour.departurePoint} · ${tour.pace}`,
  title: tour.region, stayLabel: 'Loại hình lưu trú tham khảo', description: tour.summary,
  lodgingSpec: `${tour.stayName}. Cơ sở, hạng phòng và tiện nghi được xác nhận theo báo giá.`,
  culinaryRitual: 'Món ăn và thực đơn cần thống nhất theo nhu cầu, dị ứng và chế độ ăn của nhóm.',
  featuredRoutes: tour.title, recommendedTour: tour.title, ctaLabel: 'hành trình này',
  imageSrc: tour.imageSrc, imageAlt: tour.imageAlt,
}));

interface ElevationAtlasSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function ElevationAtlasSection({
  onSelectTour,
}: ElevationAtlasSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeWaypoint = WAYPOINTS[activeIndex];

  return (
    <section
      id="atlas"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div>
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-3">
              Điểm dừng và lưu trú
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance max-w-2xl">
              Chọn không gian nghỉ phù hợp
            </h2>
            <IllustrationNote />
          </div>

          <p className="text-sm md:text-base text-white/85 max-w-md font-body font-light leading-relaxed">
            Tham khảo loại hình lưu trú theo điểm đến. Cơ sở cụ thể, tiện nghi
            và dịch vụ đi kèm sẽ được thống nhất khi xây dựng lịch trình.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="liquid-glass-strong rounded-[32px] overflow-hidden shadow-2xl"
        >
          <div className="p-5 sm:p-7 border-b border-white/15">
            <div
              role="tablist"
              aria-label="Chọn điểm đến để tham khảo lưu trú"
              className="grid grid-cols-2 lg:grid-cols-4 gap-2"
            >
              {WAYPOINTS.map((wp, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative rounded-2xl px-4 py-2.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'text-black'
                        : 'bg-white/6 hover:bg-white/12 text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="atlas-waypoint-tab"
                        transition={{ duration: 0.26, ease: LUXURY_EASE }}
                        className="absolute inset-0 rounded-2xl bg-white"
                        aria-hidden="true"
                      />
                    )}
                    <div className="relative z-10 flex items-baseline justify-between gap-2 font-body">
                      <span className="text-xs font-medium tabular-nums opacity-75">
                        {wp.altitude}
                      </span>
                      <span className="text-[11px] opacity-65 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <span className="relative z-10 block font-heading italic font-medium text-lg sm:text-xl leading-snug mt-0.5 truncate">
                      {wp.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>


          </div>

          <div className="p-5 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-lg aspect-[4/3] lg:aspect-auto lg:min-h-[340px] bg-sky-900/30">
                {WAYPOINTS.map((wp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={wp.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transform-gpu transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'opacity-100 scale-100 z-[1]'
                          : 'opacity-0 scale-[1.015] pointer-events-none z-0'
                      }`}
                    >
                      {!failedImages[wp.id] ? (
                        <img
                          src={wp.imageSrc}
                          alt={isActive ? wp.imageAlt : ''}
                          loading="lazy"
                          decoding="async"
                          fetchPriority={isActive ? 'auto' : 'low'}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [wp.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                          <span className="font-heading italic text-3xl text-white">
                            {wp.title}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15 z-[2] pointer-events-none"
                />

                <div className="relative z-10 h-full flex items-end p-5">
                  <div className="w-full flex items-end justify-between gap-3">
                    <span className="text-xs font-body font-medium text-white/95">
                      {activeWaypoint.stayLabel}
                    </span>
                    <span className="text-xs font-body font-medium text-white/90 tabular-nums">
                      {activeWaypoint.altitude}
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                key={activeWaypoint.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="lg:col-span-6 flex flex-col justify-between"
              >
                <div>
                    <p className="text-xs font-body font-medium text-white/75 tracking-wide tabular-nums">
                      {activeWaypoint.zoneMeta}
                    </p>

                    <h3 className="font-heading italic font-medium text-3xl sm:text-4xl text-white leading-snug mt-2">
                      {activeWaypoint.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base font-body font-light text-white/90 leading-relaxed">
                      {activeWaypoint.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[11px] font-body text-white/70">
                          Không gian lưu trú
                        </span>
                        <p className="mt-1 text-xs sm:text-sm font-body font-light text-white/90 leading-relaxed">
                          {activeWaypoint.lodgingSpec}
                        </p>
                      </div>
                      <div>
                        <span className="block text-[11px] font-body text-white/70">
                          Ẩm thực bản địa
                        </span>
                        <p className="mt-1 text-xs sm:text-sm font-body font-light text-white/90 leading-relaxed">
                          {activeWaypoint.culinaryRitual}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] font-body text-white/65">
                        Hành trình liên quan
                      </span>
                      <span className="text-xs font-body font-medium text-white/90">
                        {activeWaypoint.featuredRoutes}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectTour(activeWaypoint.recommendedTour)}
                      className="bg-white text-black rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Tìm hiểu {activeWaypoint.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
