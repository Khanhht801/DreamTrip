import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, Compass, Footprints, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { CONTENT_NOTICE, TOUR_LIST } from '../lib/tours';
import TourPhotoGallery from './TourPhotoGallery';

type TourDurationFilter = 'all' | 'short' | 'long';

const CURATED_TOURS = TOUR_LIST;

const FILTERS: Array<{ id: TourDurationFilter; label: string }> = [
  { id: 'all', label: 'Tất cả tour' },
  { id: 'short', label: 'Ngắn ngày · 2–3 ngày' },
  { id: 'long', label: 'Dài ngày · 4–5 ngày' },
];

interface TourCollectionSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function TourCollectionSection({
  onSelectTour,
}: TourCollectionSectionProps) {
  const tourSelectorRef = useRef<HTMLDivElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [filter, setFilter] = useState<TourDurationFilter>('all');
  const [selectedTourId, setSelectedTourId] = useState<string>(
    CURATED_TOURS[0].id
  );
  const [activeLegIndex, setActiveLegIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleTours = useMemo(
    () =>
      filter === 'all'
        ? CURATED_TOURS
        : CURATED_TOURS.filter((tour) => tour.category === filter),
    [filter]
  );

  const activeTour = useMemo(
    () =>
      visibleTours.find((t) => t.id === selectedTourId) ?? visibleTours[0],
    [visibleTours, selectedTourId]
  );

  // Keep the selected card in view after switching mobile duration filters.
  useEffect(() => {
    if (!window.matchMedia('(max-width: 767px)').matches) return;
    const selector = tourSelectorRef.current;
    const selectedCard = selector?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (selector && selectedCard) {
      selector.scrollTo({ left: selectedCard.offsetLeft, behavior: 'instant' });
      setCarouselIndex(Array.from(selector.children).indexOf(selectedCard));
    }
  }, [filter, activeTour.id]);

  const safeLegIndex = Math.min(
    activeLegIndex,
    activeTour.itinerary.length - 1
  );
  const activeLeg = activeTour.itinerary[safeLegIndex];

  const handleTourScroll = () => {
    const selector = tourSelectorRef.current;
    if (!selector || !window.matchMedia('(max-width: 767px)').matches) return;
    const cards = Array.from(selector.children) as HTMLButtonElement[];
    const maxScroll = selector.scrollWidth - selector.clientWidth;
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    cards.forEach((card, index) => {
      const distance = Math.abs(Math.min(card.offsetLeft, maxScroll) - selector.scrollLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    setCarouselIndex(nearestIndex);
  };

  const handleFilterChange = (nextFilter: TourDurationFilter) => {
    setFilter(nextFilter);
    setCarouselIndex(0);
    const nextList =
      nextFilter === 'all'
        ? CURATED_TOURS
        : CURATED_TOURS.filter((t) => t.category === nextFilter);
    if (!nextList.some((t) => t.id === selectedTourId)) {
      setSelectedTourId(nextList[0].id);
      setActiveLegIndex(0);
    }
  };

  const handleSelectTourItem = (tourId: string) => {
    setSelectedTourId(tourId);
    setActiveLegIndex(0);
    const selector = tourSelectorRef.current;
    if (selector && window.matchMedia('(max-width: 767px)').matches) {
      const index = visibleTours.findIndex((tour) => tour.id === tourId);
      const card = selector.children[index] as HTMLButtonElement | undefined;
      if (card) {
        selector.scrollTo({ left: card.offsetLeft, behavior: 'instant' });
        setCarouselIndex(index);
      }
    }
  };

  return (
    <section
      id="tours"
      className="scroll-section relative z-10 bg-background text-foreground section-spacing border-t border-white/15"
    >
      <div className="content-shell">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="section-intro"
        >
          <div>
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-3">
              Tour Việt Nam
            </div>
            <h2 className="font-heading italic font-medium section-title text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Khám phá Việt Nam theo nhịp riêng
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc tour theo thời lượng"
            className="liquid-glass rounded-full p-1.5 inline-flex flex-wrap items-center gap-1 self-start lg:self-auto shrink-0"
          >
            {FILTERS.map((item) => {
              const isSelected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'text-black'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="tours-filter-pill"
                      transition={{ duration: 0.26, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-2 flex items-center justify-between gap-3 md:hidden">
              <span className="text-xs font-body text-white/85">Vuốt để xem tour</span>
              <div className="flex items-center gap-3">
                <span className="text-xs font-body text-white/85 tabular-nums" aria-live="polite" aria-atomic="true">
                  {Math.min(carouselIndex + 1, visibleTours.length)} / {visibleTours.length}
                </span>
                <button
                  type="button"
                  aria-label="Tour trước"
                  aria-controls="tour-selector"
                  disabled={carouselIndex === 0}
                  onClick={() => handleSelectTourItem(visibleTours[carouselIndex - 1].id)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Tour tiếp theo"
                  aria-controls="tour-selector"
                  disabled={carouselIndex >= visibleTours.length - 1}
                  onClick={() => handleSelectTourItem(visibleTours[carouselIndex + 1].id)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              ref={tourSelectorRef}
              id="tour-selector"
              onScroll={handleTourScroll}
              role="group"
              aria-label="Chọn hành trình"
              className="tour-selector"
            >
              {visibleTours.map((tour, idx) => {
                const isSelected = tour.id === activeTour.id;
                return (
                  <motion.button
                    key={tour.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={LUXURY_VIEWPORT}
                    transition={{
                      duration: 0.8,
                      delay: idx * 0.06,
                      ease: LUXURY_EASE,
                    }}
                    onClick={() => handleSelectTourItem(tour.id)}
                    aria-pressed={isSelected}
                    aria-controls="tour-details"
                    className={`w-full text-left rounded-3xl p-4 sm:p-5 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'liquid-glass-strong border-white/35 shadow-lg'
                        : 'bg-white/6 hover:bg-white/12 border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-body text-white/75">
                      <span>{tour.categoryLabel}</span>
                      <span className="tabular-nums font-medium text-white/95">
                        {tour.tariff}
                      </span>
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="font-heading italic font-medium text-xl sm:text-[1.35rem] text-white leading-snug">
                          {tour.title}
                        </h3>
                        <p className="mt-1 text-xs font-body font-light text-white/80">
                          {tour.region} · {tour.pace}
                        </p>
                      </div>

                      <span
                        className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
                          isSelected
                            ? 'bg-white text-black'
                            : 'bg-white/12 text-white'
                        }`}
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            id="tour-details"
            className="lg:col-span-7 liquid-glass-strong rounded-[28px] overflow-hidden shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-sky-900/30 overflow-hidden">
              {CURATED_TOURS.map((tour) => {
                const isActive = tour.id === activeTour.id;
                return (
                  <div
                    key={tour.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transform-gpu transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'opacity-100 scale-100 z-[1]'
                        : 'opacity-0 scale-[1.015] pointer-events-none z-0'
                    }`}
                  >
                    {!failedImages[tour.id] ? (
                      <img
                        src={tour.imageSrc}
                        alt={isActive ? tour.imageAlt : ''}
                        loading="lazy"
                        decoding="async"
                        fetchPriority={isActive ? 'auto' : 'low'}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [tour.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                        <span className="font-heading italic text-3xl text-white">
                          {tour.title}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/15 z-[2] pointer-events-none"
              />

              <motion.div
                key={`tour-hero-caption-${activeTour.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-7"
              >
                <p className="text-xs font-body font-medium text-white/85 tracking-wide">
                  {activeTour.region} · {activeTour.categoryLabel}
                </p>
                <h3 className="font-heading italic font-medium text-2xl sm:text-3xl text-white leading-snug mt-1">
                  {activeTour.title}
                </h3>
              </motion.div>
            </div>

            <motion.div
              key={`tour-body-${activeTour.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26, ease: LUXURY_EASE }}
              className="p-5 sm:p-7"
            >
              <p className="text-sm font-body font-light text-white/90 leading-relaxed">
                {activeTour.summary}
              </p>

              <TourPhotoGallery key={activeTour.id} photos={activeTour.photos} />

                  <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-white/70">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Thời lượng
                      </span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                        {activeTour.duration}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-white/70">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        Số khách
                      </span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                        {activeTour.groupSize}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-white/70">
                        <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
                        Nhịp độ
                      </span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                        {activeTour.pace}
                      </span>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-body text-white/70">
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        Báo giá
                      </span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                        {activeTour.tariff}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-white/15">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-body font-medium text-white/80">
                        Lịch trình gợi ý theo ngày
                      </span>

                      <div
                        role="tablist"
                        aria-label="Chọn ngày lịch trình"
                        className="inline-flex flex-wrap items-center gap-1.5"
                      >
                        {activeTour.itinerary.map((leg, legIdx) => {
                          const isLegActive = legIdx === safeLegIndex;
                          return (
                            <button
                              key={leg.dayLabel}
                              type="button"
                              role="tab"
                              aria-selected={isLegActive}
                              onClick={() => setActiveLegIndex(legIdx)}
                              className={`rounded-full px-3 py-1 text-xs font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer tabular-nums ${
                                isLegActive
                                  ? 'bg-white text-black'
                                  : 'bg-white/10 text-white/85 hover:bg-white/20'
                              }`}
                            >
                              {leg.dayLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <motion.div
                      key={`${activeTour.id}-${activeLeg.dayLabel}`}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, ease: LUXURY_EASE }}
                      className="mt-4"
                    >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-heading italic font-medium text-xl sm:text-2xl text-white leading-snug">
                            {activeLeg.title}
                          </h4>
                          <span className="text-xs font-body text-white/75 tabular-nums">
                            {activeLeg.elevationMeta}
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-body leading-relaxed">
                          <div>
                            <span className="block text-white/60 mb-1 tabular-nums">
                              01 · Buổi sáng
                            </span>
                            <p className="text-white/90 font-light">
                              {activeLeg.morning}
                            </p>
                          </div>
                          <div>
                            <span className="block text-white/60 mb-1 tabular-nums">
                              02 · Buổi chiều
                            </span>
                            <p className="text-white/90 font-light">
                              {activeLeg.afternoon}
                            </p>
                          </div>
                          <div>
                            <span className="block text-white/60 mb-1 tabular-nums">
                              03 · Nghỉ đêm
                            </span>
                            <p className="text-white/90 font-light">
                              {activeLeg.eveningStay}
                            </p>
                          </div>
                        </div>
                    </motion.div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-body font-light text-white/75">
                      {CONTENT_NOTICE}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTour(activeTour.title)}
                      className="bg-white text-black rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Tìm hiểu tour này</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
