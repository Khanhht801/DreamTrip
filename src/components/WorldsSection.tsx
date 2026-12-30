import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { createPortal } from 'react-dom';
import { useEffect, useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOURS } from '../lib/tours';
import { DESTINATION_IMAGES } from '../lib/destinationImages';

type HorizonCategory = 'all' | 'valleys' | 'lakes' | 'highlands';

interface HorizonWorld {
  id: string;
  category: Exclude<HorizonCategory, 'all'>;
  meta: string;
  title: string;
  subtitle: string;
  description: string;
  elevation: string;
  season: string;
  duration: string;
  imageSrc: string;
  imageAlt: string;
}

const HORIZONS: HorizonWorld[] = [
  { id: 'ninh-binh', category: 'valleys', meta: 'Miền Bắc · Núi đá vôi và sông nước', title: 'Ninh Bình',
    subtitle: 'Khám phá Tràng An và dấu tích cố đô Hoa Lư.', description: TOURS.ninhBinh.summary,
    elevation: 'Miền Bắc', season: 'Chọn ngày đi theo nhu cầu', duration: TOURS.ninhBinh.duration,
    imageSrc: TOURS.ninhBinh.imageSrc, imageAlt: TOURS.ninhBinh.imageAlt },
  { id: 'phu-quoc', category: 'lakes', meta: 'Miền Nam · Kỳ nghỉ biển đảo', title: 'Phú Quốc',
    subtitle: 'Nghỉ biển và tìm hiểu sản vật địa phương.', description: TOURS.phuQuoc.summary,
    elevation: 'Miền Nam', season: 'Kiểm tra thời tiết trước ngày đi', duration: TOURS.phuQuoc.duration,
    imageSrc: TOURS.phuQuoc.imageSrc, imageAlt: TOURS.phuQuoc.imageAlt },
  { id: 'sa-pa', category: 'highlands', meta: 'Miền Bắc · Bản làng và thung lũng', title: 'Sa Pa',
    subtitle: 'Dành thời gian cho cảnh quan Mường Hoa và đời sống bản làng.', description: TOURS.saPa.summary,
    elevation: 'Miền Bắc', season: 'Lịch trình tùy thời tiết', duration: TOURS.saPa.duration,
    imageSrc: TOURS.saPa.imageSrc, imageAlt: TOURS.saPa.imageAlt },
  { id: 'ta-xua', category: 'highlands', meta: 'Sơn La · Núi rừng và săn mây', title: 'Tà Xùa',
    subtitle: 'Đón bình minh và khám phá nhịp sống vùng cao khi thời tiết phù hợp.', description: TOURS.taXua.summary,
    elevation: 'Miền Bắc', season: 'Biển mây tùy điều kiện thời tiết', duration: TOURS.taXua.duration,
    imageSrc: TOURS.taXua.imageSrc, imageAlt: TOURS.taXua.imageAlt },
  { id: 'hoi-an', category: 'valleys', meta: 'Miền Trung · Văn hóa và di sản', title: 'Hội An',
    subtitle: 'Dạo phố cổ, tìm hiểu nghề và thưởng thức ẩm thực địa phương.',
    description: 'Hội An gợi mở những buổi dạo phố cổ, câu chuyện làng nghề và ẩm thực bên sông Thu Bồn. Có thể kết hợp điểm đến này trong hành trình Huế – Đà Nẵng – Hội An.',
    elevation: 'Miền Trung', season: 'Chọn ngày đi theo nhu cầu', duration: `Tour liên tuyến · ${TOURS.centralHeritage.duration}`,
    imageSrc: TOURS.centralHeritage.imageSrc, imageAlt: TOURS.centralHeritage.imageAlt },
  { id: 'da-lat', category: 'highlands', meta: 'Cao nguyên · Cà phê và thiên nhiên', title: 'Đà Lạt',
    subtitle: 'Nghỉ ngơi bên hồ và khám phá văn hóa cà phê.', description: TOURS.daLat.summary,
    elevation: 'Cao nguyên', season: 'Hoạt động tùy thời tiết', duration: TOURS.daLat.duration,
    imageSrc: TOURS.daLat.imageSrc, imageAlt: TOURS.daLat.imageAlt },
  { id: 'can-tho', category: 'lakes', meta: 'Miền Nam · Văn hóa sông nước', title: 'Cần Thơ',
    subtitle: 'Tìm hiểu nhịp sống ven sông và chợ nổi Cái Răng.',
    description: 'Cần Thơ là điểm dừng để tìm hiểu văn hóa sông nước, chợ nổi Cái Răng và nhịp sống quanh bến Ninh Kiều. Lịch đi thuyền cần được kiểm tra theo điều kiện vận hành và hoạt động thực tế.',
    elevation: 'Miền Nam', season: 'Theo điều kiện đường thủy', duration: `Tour liên tuyến · ${TOURS.mekong.duration}`,
    imageSrc: DESTINATION_IMAGES.canTho.cover.src, imageAlt: DESTINATION_IMAGES.canTho.cover.alt },
];

const FILTERS: Array<{ id: HorizonCategory; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'valleys', label: 'Di sản' },
  { id: 'lakes', label: 'Biển và sông nước' },
  { id: 'highlands', label: 'Vùng cao' },
];

interface WorldsSectionProps {
  onClaimSpot: () => void;
}

export default function WorldsSection({ onClaimSpot }: WorldsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<HorizonCategory>('all');
  const [selectedWorld, setSelectedWorld] = useState<HorizonWorld | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleWorlds = useMemo(
    () =>
      activeCategory === 'all'
        ? HORIZONS
        : HORIZONS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedWorld) {
        setSelectedWorld(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWorld]);

  return (
    <section
      id="worlds"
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
              Điểm đến Việt Nam
            </div>
            <h2 className="font-heading italic font-medium section-title text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Từ miền di sản đến biển đảo
            </h2>
          </div>

          <div
            role="group"
            aria-label="Lọc điểm đến theo địa hình"
            className="liquid-glass rounded-2xl sm:rounded-full p-1 inline-flex flex-wrap items-center gap-1 self-start md:self-auto shrink-0"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-black'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {visibleWorlds.map((world, idx) => {
            const isHeroSpan = activeCategory !== 'all' || idx === 0;
            const spanClass = isHeroSpan ? 'md:col-span-12' : 'md:col-span-6';
            const aspectClass = isHeroSpan
              ? 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]'
              : 'aspect-[4/3] lg:aspect-[16/10]';

            return (
              <motion.article
                key={world.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={LUXURY_VIEWPORT}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={spanClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedWorld(world)}
                  aria-label={`Xem chi tiết ${world.title}`}
                  className={`group relative w-full ${aspectClass} rounded-[28px] overflow-hidden text-left cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white block`}
                >
                  {!failedImages[world.id] ? (
                    <img
                      src={world.imageSrc}
                      alt={world.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [world.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                      <span className="font-heading italic text-3xl text-white">
                        {world.title}
                      </span>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20 transition-opacity duration-300 group-hover:from-black/75"
                  />

                  <div className="absolute top-4 left-5 right-4 md:top-5 md:left-6 md:right-5 flex items-center justify-between gap-4">
                    <span className="text-xs font-body font-medium text-white/95 tracking-wide tabular-nums">
                      {world.meta}
                    </span>
                    <span className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white shrink-0 transition-transform duration-200 group-hover:scale-105">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                    <h3 className="font-heading italic font-medium text-2xl sm:text-4xl text-white leading-snug">
                      {world.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-body font-light text-white/90 max-w-lg leading-snug">
                      {world.subtitle}
                    </p>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {selectedWorld && (
            <motion.div
              key="world-detail-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={() => setSelectedWorld(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedWorld.title}
              data-lenis-prevent className="dialog-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/65 backdrop-blur-md p-4 md:p-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl rounded-3xl overflow-y-auto max-h-[calc(100dvh-2rem)] overscroll-contain bg-slate-900/90 backdrop-blur-xl border border-white/20 text-white shadow-2xl"
              >
                <div className="relative aspect-[16/9] w-full bg-slate-800">
                  <img
                    src={selectedWorld.imageSrc}
                    alt={selectedWorld.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/20"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedWorld(null)}
                    aria-label="Đóng chi tiết điểm đến"
                    className="absolute top-4 right-4 liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-body text-white/70 tabular-nums">
                    <span>Khu vực: {selectedWorld.elevation}</span>
                    <span aria-hidden="true">·</span>
                    <span>Lưu ý: {selectedWorld.season}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedWorld.duration}</span>
                  </div>

                  <h3 className="font-heading italic font-medium text-3xl md:text-4xl text-white mt-2 leading-snug">
                    {selectedWorld.title}
                  </h3>
                  <p className="font-body text-sm md:text-base font-light text-white/85 mt-3 leading-relaxed">
                    {selectedWorld.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedWorld(null)}
                      className="px-4 py-2 text-sm font-body text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      Đóng
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedWorld(null);
                        onClaimSpot();
                      }}
                      className="bg-white text-black rounded-full px-5 py-2 text-sm font-medium font-body inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/90 transition-colors"
                    >
                      <span>Tìm hiểu tour</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
