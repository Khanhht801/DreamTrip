import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';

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
  {
    id: 'sakura-valley',
    category: 'valleys',
    meta: '1.420 m · Tháng 4–6 · Thung lũng hoa',
    title: 'Thung Lũng Sông Hoa Anh Đào',
    subtitle: 'Dòng sông phẳng lặng uốn lượn giữa những rặng anh đào hồng và mây trắng bồng bềnh.',
    description:
      'Tọa lạc bên khúc quanh êm đềm của dòng sông băng, Thung Lũng Sông Hoa Anh Đào mở cửa đúng mùa nở rộ. Du khách tản bộ qua những lối mòn hoa dại, dùng trà ven sông và ngắm mây trôi chậm trên sườn núi.',
    elevation: '1.420 m',
    season: 'Tháng 4 – Tháng 6',
    duration: 'Hành trình 3 ngày',
    imageSrc: '/src/assets/images/horizon_sakura_valley_1796531686002.jpg',
    imageAlt:
      'Thung lũng xanh với dòng sông êm đềm hai bên rợp hoa anh đào hồng dưới bầu trời mây trắng',
  },
  {
    id: 'mirror-basin',
    category: 'lakes',
    meta: '2.180 m · Tháng 5–9 · Hồ trên cao',
    title: 'Lòng Hồ Gương Núi Cao',
    subtitle: 'Mặt nước phẳng như gương phản chiếu nguyên vẹn mây trời và những căn nhà gỗ ven bờ.',
    description:
      'Được bao bọc bởi các đỉnh đá hoa cương phủ tuyết và đồng cỏ thông xanh, Lòng Hồ Gương mang đến trải nghiệm chèo xuồng gỗ sáng sớm, hiên gỗ tuyết tùng đầy nắng và cảnh sắc phản chiếu hiếm có.',
    elevation: '2.180 m',
    season: 'Tháng 5 – Tháng 9',
    duration: 'Nghỉ dưỡng 4 ngày',
    imageSrc: '/src/assets/images/horizon_mirror_lake_1796531685521.jpg',
    imageAlt:
      'Hồ núi trong vắt phản chiếu mây trắng và đỉnh núi bên bờ hoa dại cùng nhà gỗ ven hồ',
  },
  {
    id: 'golden-ridge',
    category: 'highlands',
    meta: '3.040 m · Tháng 6–10 · Sống mây',
    title: 'Sống Mây Nắng Vàng',
    subtitle: 'Những triền cỏ cao rực nắng ấm ngay phía trên biển mây trắng cuộn trôi.',
    description:
      'Nằm cao hơn hẳn tầng nghịch nhiệt, Sống Mây Nắng Vàng vẫn ngập tràn ánh sáng ngay cả khi thung lũng bên dưới chìm vào bóng râm — lý tưởng cho các buổi dạo bộ ngắm hoàng hôn toàn cảnh.',
    elevation: '3.040 m',
    season: 'Tháng 6 – Tháng 10',
    duration: 'Khám phá 2 ngày',
    imageSrc: '/src/assets/images/horizon_golden_ridge_1796531686408.jpg',
    imageAlt:
      'Sống núi đầy cỏ và hoa dại hồng đón nắng nhìn xuống biển mây trắng và những đỉnh núi xa',
  },
];

const FILTERS: Array<{ id: HorizonCategory; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'valleys', label: 'Thung lũng' },
  { id: 'lakes', label: 'Hồ nước' },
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
              Điểm Đến Tuyển Chọn
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Những Miền Cảnh Quan Trên Tầng Mây
            </h2>
          </div>

          <div
            role="group"
            aria-label="Lọc điểm đến theo địa hình"
            className="liquid-glass rounded-full p-1 inline-flex items-center gap-1 self-start md:self-auto shrink-0"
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
              ? 'aspect-[16/9] md:aspect-[21/9]'
              : 'aspect-[16/10]';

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
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-md p-4 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-slate-900/90 backdrop-blur-xl border border-white/20 text-white shadow-2xl"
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
                  <span>Cao độ: {selectedWorld.elevation}</span>
                  <span aria-hidden="true">·</span>
                  <span>Mùa đẹp nhất: {selectedWorld.season}</span>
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
                    <span>Đặt chỗ ngay</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
