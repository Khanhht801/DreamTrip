import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOUR_TITLES } from '../lib/tours';

interface SeasonTour {
  badge: string;
  title: string;
  routeMeta: string;
  durationLabel: string;
}

interface SeasonWindow {
  id: string;
  tabLabel: string;
  months: string;
  title: string;
  locationNote: string;
  summary: string;
  temp: string;
  daylight: string;
  clarity: string;
  imageSrc: string;
  imageAlt: string;
  shortTour: SeasonTour;
  longTour: SeasonTour;
}

const SEASONS: SeasonWindow[] = [
  {
    id: 'spring',
    tabLabel: 'Tháng 3 – 4',
    months: 'Tháng 3 – 4 · Mùa hoa anh đào',
    title: 'Sắc Anh Đào Dọc Bờ Sông',
    locationNote: 'Thung Lũng Sông Hoa Anh Đào · Cao điểm nở rộ',
    summary:
      'Những buổi sáng dịu nhẹ đánh thức hàng cây anh đào hồng dọc bờ kè đá cổ — lý tưởng cho những bước dạo chậm và tách trà chiều bên mặt hồ.',
    temp: '14–19°C',
    daylight: '06:05 – 18:20',
    clarity: '88% Quang đãng',
    imageSrc: '/src/assets/images/season_spring_blossom_1796612566419.jpg',
    imageAlt:
      'Lối đi ven sông ngập nắng hai bên phủ đầy hoa anh đào hồng dưới bầu trời xanh mây trắng',
    shortTour: {
      badge: 'Chuyến ngắn ngày · 2–3 ngày',
      title: TOUR_TITLES.springShort,
      routeMeta: 'Thung Lũng Hoa · Lối đi bộ & lầu trà ven sông',
      durationLabel: '3 ngày / 2 đêm',
    },
    longTour: {
      badge: 'Hành trình dài ngày · 6–8 ngày',
      title: TOUR_TITLES.springLong,
      routeMeta: 'Thung lũng hoa, Hồ Gương & nhà gỗ tuyết tùng',
      durationLabel: '7 ngày / 6 đêm',
    },
  },
  {
    id: 'meadow',
    tabLabel: 'Tháng 5 – 6',
    months: 'Tháng 5 – 6 · Mùa đồng cỏ xanh',
    title: 'Hoa Dại Dưới Chân Núi Tuyết',
    locationNote: 'Đồng Cỏ Vùng Cao · Cung đường xanh tươi',
    summary:
      'Nước tuyết tan nuôi dưỡng những dòng suối uốn lượn giữa đồng hoa cúc trắng trải dài, tạo nên khung cảnh trưa hè rực rỡ dưới tầng mây tích.',
    temp: '17–22°C',
    daylight: '05:35 – 19:40',
    clarity: '91% Quang đãng',
    imageSrc: '/src/assets/images/season_summer_meadow_1796612568277.jpg',
    imageAlt:
      'Đồng cỏ núi cao xanh mướt phủ đầy hoa cúc trắng bên dòng suối nhỏ và dãy núi tuyết',
    shortTour: {
      badge: 'Chuyến ngắn ngày · 2–3 ngày',
      title: TOUR_TITLES.meadowShort,
      routeMeta: 'Đồng Cỏ Xanh · Đường dạo hoa & nhà gỗ ven suối',
      durationLabel: '3 ngày / 2 đêm',
    },
    longTour: {
      badge: 'Hành trình dài ngày · 5–7 ngày',
      title: TOUR_TITLES.meadowLong,
      routeMeta: 'Đồng cỏ cao, đèo núi & biệt thự gỗ tuyết tùng',
      durationLabel: '6 ngày / 5 đêm',
    },
  },
  {
    id: 'cloud-sea',
    tabLabel: 'Tháng 7 – 8',
    months: 'Tháng 7 – 8 · Mùa biển mây cao',
    title: 'Trên Biển Mây Trắng Rực Nắng',
    locationNote: 'Sống Mây · Cao độ 3.040 m',
    summary:
      'Luồng khí ấm từ thung lũng kết tụ thành tầng mây trắng mịn ngay bên dưới sống núi, để lại những đỉnh cỏ xanh đón trọn nắng gió mát lành.',
    temp: '13–18°C',
    daylight: '05:50 – 19:55',
    clarity: '94% Quang đãng',
    imageSrc: '/src/assets/images/season_cloud_sea_1796612567827.jpg',
    imageAlt:
      'Đỉnh núi cỏ xanh ngập nắng nhìn xuống biển mây trắng bao la và những đỉnh núi xa',
    shortTour: {
      badge: 'Chuyến ngắn ngày · 1–2 ngày',
      title: TOUR_TITLES.cloudShort,
      routeMeta: 'Sống núi cao · Điểm đón bình minh & phòng kính',
      durationLabel: '2 ngày / 1 đêm',
    },
    longTour: {
      badge: 'Hành trình dài ngày · 6–9 ngày',
      title: TOUR_TITLES.cloudLong,
      routeMeta: 'Sống mây cao, trạm nghỉ kính & Lòng Hồ Gương',
      durationLabel: '8 ngày / 7 đêm',
    },
  },
  {
    id: 'autumn',
    tabLabel: 'Tháng 9 – 10',
    months: 'Tháng 9 – 10 · Mùa thu gương nước',
    title: 'Rừng Lá Vàng & Mặt Hồ Phẳng Lặng',
    locationNote: 'Lòng Hồ Gương · Mùa nước tĩnh trong',
    summary:
      'Không khí thu se lạnh làm mặt hồ phẳng như gương, soi rõ rặng thông chuyển sắc vàng hổ phách, đỉnh tuyết đầu mùa và bầu trời pastel dịu mắt.',
    temp: '10–16°C',
    daylight: '06:35 – 17:50',
    clarity: '92% Quang đãng',
    imageSrc: '/src/assets/images/season_autumn_mirror_1796612569476.jpg',
    imageAlt:
      'Mặt hồ núi cao mùa thu phản chiếu mây trời xanh, hàng cây lá vàng và đỉnh núi tuyết',
    shortTour: {
      badge: 'Chuyến ngắn ngày · 2–3 ngày',
      title: TOUR_TITLES.autumnShort,
      routeMeta: 'Hồ Gương · Chèo xuồng sáng & nhà nghỉ ven hồ',
      durationLabel: '3 ngày / 2 đêm',
    },
    longTour: {
      badge: 'Hành trình dài ngày · 5–8 ngày',
      title: TOUR_TITLES.autumnLong,
      routeMeta: 'Đường ven hồ, đèo lá vàng & lầu trà thung lũng',
      durationLabel: '6 ngày / 5 đêm',
    },
  },
];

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
              Bản Đồ Bốn Mùa
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Theo Dấu Mùa Hoa, Đồng Cỏ &amp; Bầu Trời Trong
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Chọn mùa du lịch"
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
                        loading="eager"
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
                      Nhiệt độ
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-body font-medium text-white tabular-nums">
                      {season.temp}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/70">
                      Nắng trong ngày
                    </span>
                    <span className="mt-0.5 block text-sm sm:text-base font-body font-medium text-white tabular-nums">
                      {season.daylight}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/70">
                      Độ quang đãng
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
                Khởi hành nhóm nhỏ &amp; đoàn riêng
              </span>
              <button
                type="button"
                onClick={() => onSelectTour(season.longTour.title)}
                className="bg-white text-black rounded-full px-4 py-2 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Chọn mùa này</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
