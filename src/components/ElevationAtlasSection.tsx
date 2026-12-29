import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOUR_TITLES } from '../lib/tours';

interface ElevationWaypoint {
  id: string;
  altitude: string;
  shortLabel: string;
  zoneMeta: string;
  title: string;
  stayLabel: string;
  description: string;
  lodgingSpec: string;
  culinaryRitual: string;
  featuredRoutes: string;
  recommendedTour: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  cx: number;
  cy: number;
}

const WAYPOINTS: ElevationWaypoint[] = [
  {
    id: 'river-weir',
    altitude: '1.420 m',
    shortLabel: 'Bến Sông Hoa Đào',
    zoneMeta: 'Cao độ 1.420 m · Đáy thung lũng · Cách bến biển 45 phút',
    title: 'Lầu Trà Ven Sông Anh Đào',
    stayLabel: 'Thung Lũng Hoa Đào · Lầu Trà Gỗ',
    description:
      'Nằm bên dòng nước băng trong vắt và bờ kè đá rêu phong, điểm dừng chân đầu tiên mở lối thẳng vào những con đường rợp bóng hoa anh đào và nhịp sống chậm rãi.',
    lodgingSpec:
      'Phòng lầu gỗ tuyết tùng hướng vườn riêng tư, cửa lùa đón nắng và bồn ngâm khoáng ấm.',
    culinaryRitual:
      'Trà matcha xay đá buổi sáng, bánh ngọt theo mùa và cá suối nướng than hồng.',
    featuredRoutes: `${TOUR_TITLES.springShort} · ${TOUR_TITLES.springLong}`,
    recommendedTour: TOUR_TITLES.springShort,
    ctaLabel: 'tour dạo sông',
    imageSrc: '/src/assets/images/atlas_tea_pavilion_1796614261465.jpg',
    imageAlt:
      'Lầu trà gỗ tuyết tùng mở ra dòng sông rợp hoa anh đào hồng dưới bầu trời xanh',
    cx: 130,
    cy: 164,
  },
  {
    id: 'emerald-chalet',
    altitude: '1.840 m',
    shortLabel: 'Nhà Gỗ Thảo Nguyên',
    zoneMeta: 'Cao độ 1.840 m · Đồng cỏ giữa sườn · 20 phút di chuyển',
    title: 'Hiên Gỗ & Bồn Tắm Hinoki',
    stayLabel: 'Đồng Cỏ Xanh · Biệt Thự Gỗ Núi Cao',
    description:
      'Vươn lên giữa những triền hoa dại phía trên hẻm sông, Nhà Gỗ Thảo Nguyên sở hữu hiên gỗ rộng mở nhìn thẳng về những đỉnh núi phủ tuyết và mây trắng.',
    lodgingSpec:
      'Suite gỗ bọc vải lanh mộc mạc kèm bồn tắm gỗ Hinoki ngoài trời hướng thẳng thung lũng.',
    culinaryRitual:
      'Trà thảo mộc hái tươi, bánh mì nướng lò củi và phô mai vùng cao phục vụ tại hiên nắng.',
    featuredRoutes: `${TOUR_TITLES.meadowShort} · ${TOUR_TITLES.meadowLong}`,
    recommendedTour: TOUR_TITLES.meadowShort,
    ctaLabel: 'tour đồng cúc',
    imageSrc: '/src/assets/images/atlas_cedar_bath_1796614261642.jpg',
    imageAlt:
      'Bồn tắm gỗ Hinoki ấm áp trên hiên gỗ nhìn xuống đồng hoa dại và đỉnh núi tuyết',
    cx: 375,
    cy: 126,
  },
  {
    id: 'mirror-pier',
    altitude: '2.180 m',
    shortLabel: 'Bến Hồ Gương',
    zoneMeta: 'Cao độ 2.180 m · Lòng hồ băng · Vùng mặt nước tĩnh',
    title: 'Cầu Gỗ & Bến Xuồng Sáng Sớm',
    stayLabel: 'Lòng Hồ Gương · Khu Nghỉ Ven Bờ',
    description:
      'Được che chở giữa vòng cung đá hoa cương, mặt hồ Gương tĩnh lặng đến mức phản chiếu trọn vẹn từng dải mây và đỉnh núi tuyết ngay từ cầu gỗ đầu bến.',
    lodgingSpec:
      'Căn nhà gỗ nổi ngay trên mặt nước, trang bị sẵn xuồng gỗ thủ công neo bên dưới ban công.',
    culinaryRitual:
      'Bữa sáng tại cầu gỗ với quả mọng rừng, bánh nướng bơ nóng và trà ô long vùng cao.',
    featuredRoutes: `${TOUR_TITLES.springLong} · ${TOUR_TITLES.autumnLong}`,
    recommendedTour: TOUR_TITLES.springLong,
    ctaLabel: 'tour hồ gương',
    imageSrc: '/src/assets/images/atlas_pier_breakfast_1796614262098.jpg',
    imageAlt:
      'Bàn ăn sáng trải vải lanh trắng trên cầu gỗ bên mặt hồ núi phẳng lặng',
    cx: 625,
    cy: 88,
  },
  {
    id: 'cloudline-refuge',
    altitude: '3.040 m',
    shortLabel: 'Trạm Sống Mây',
    zoneMeta: 'Cao độ 3.040 m · Sống núi cao · Phía trên biển mây',
    title: 'Đài Quan Sát Kính Cong',
    stayLabel: 'Sống Mây · Trạm Nghỉ Đỉnh Cao',
    description:
      'Tọa lạc hẳn phía trên lớp mây thung lũng, trạm nghỉ gỗ sồi và kính cong luôn chan hòa nắng sớm trong khi biển mây trắng trôi êm dưới chân sàn.',
    lodgingSpec:
      'Phòng nghỉ ốp gỗ sồi cách âm, kính toàn cảnh 270 độ cùng hệ thống sưởi sàn dịu nhẹ.',
    culinaryRitual:
      'Trà gừng rang và súp ấm phục vụ ngay khi bình minh chạm vào rìa biển mây.',
    featuredRoutes: `${TOUR_TITLES.cloudShort} · ${TOUR_TITLES.cloudLong}`,
    recommendedTour: TOUR_TITLES.cloudShort,
    ctaLabel: 'tour sống mây',
    imageSrc: '/src/assets/images/atlas_cloudline_lounge_1796614263064.jpg',
    imageAlt:
      'Không gian phòng kính cong ốp gỗ sồi trên đỉnh núi nhìn xuống biển mây trắng ngập nắng',
    cx: 870,
    cy: 44,
  },
];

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
              Bản Đồ Độ Cao &amp; Lưu Trú
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance max-w-2xl">
              Từ Bờ Sông Hoa Đào Tới Trạm Nghỉ Sống Mây
            </h2>
          </div>

          <p className="text-sm md:text-base text-white/85 max-w-md font-body font-light leading-relaxed">
            Theo dõi hành trình leo cao 1.620 mét qua bốn trạm nghỉ gỗ — kết hợp
            trọn vẹn khung cảnh đổi thay, kiến trúc lưu trú và ẩm thực bản địa.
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
              aria-label="Chọn điểm dừng theo độ cao"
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

            <div className="mt-5 relative w-full overflow-hidden rounded-2xl bg-white/[0.04] px-2 pt-3 pb-1">
              <svg
                viewBox="0 0 1000 195"
                className="w-full h-36 sm:h-44 md:h-48 select-none"
                role="img"
                aria-label="Biểu đồ địa hình từ 1.420m Bến Sông Hoa Đào tới 3.040m Trạm Sống Mây"
              >
                <defs>
                  <linearGradient id="atlasRidgeFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
                  </linearGradient>
                  <linearGradient id="atlasCloudBand" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.0)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,0.14)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.0)" />
                  </linearGradient>
                </defs>

                <g stroke="rgba(255,255,255,0.14)" strokeDasharray="4 6" strokeWidth="1">
                  <line x1="32" y1="44" x2="968" y2="44" />
                  <line x1="32" y1="104" x2="968" y2="104" />
                  <line x1="32" y1="164" x2="968" y2="164" />
                </g>

                <g
                  fill="rgba(255,255,255,0.55)"
                  fontSize="11"
                  fontFamily="var(--font-body)"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  <text x="34" y="38">3.000 m</text>
                  <text x="34" y="98">2.100 m</text>
                  <text x="34" y="158">1.400 m</text>
                </g>

                <path
                  d="M0,185 L0,148 C140,136 220,118 340,126 C470,135 580,82 710,92 C820,100 905,54 1000,68 L1000,185 Z"
                  fill="rgba(255,255,255,0.07)"
                />

                <path
                  d="M280,104 C390,94 490,114 610,100 C725,86 850,96 960,82 C978,94 960,116 920,116 L310,116 C275,116 260,108 280,104 Z"
                  fill="url(#atlasCloudBand)"
                />

                <path
                  d="M0,192 L0,174 C60,171 95,168 130,164 C220,154 295,134 375,126 C460,118 540,98 625,88 C715,77 795,52 870,44 C925,38 965,44 1000,52 L1000,192 Z"
                  fill="url(#atlasRidgeFill)"
                />
                <path
                  d="M0,174 C60,171 95,168 130,164 C220,154 295,134 375,126 C460,118 540,98 625,88 C715,77 795,52 870,44 C925,38 965,44 1000,52"
                  fill="none"
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                <motion.line
                  animate={{
                    x1: activeWaypoint.cx,
                    x2: activeWaypoint.cx,
                    y1: activeWaypoint.cy + 10,
                    y2: 188,
                  }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />

                {WAYPOINTS.map((wp, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <g
                      key={wp.id}
                      onClick={() => setActiveIndex(idx)}
                      className="cursor-pointer"
                    >
                      <circle cx={wp.cx} cy={wp.cy} r={24} fill="transparent" />

                      {isActive && (
                        <circle
                          cx={wp.cx}
                          cy={wp.cy}
                          r={14}
                          fill="rgba(255,255,255,0.16)"
                          stroke="rgba(255,255,255,0.85)"
                          strokeWidth="1.2"
                        />
                      )}

                      <circle
                        cx={wp.cx}
                        cy={wp.cy}
                        r={isActive ? 6.5 : 5}
                        fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.45)'}
                        stroke={isActive ? '#32597a' : 'rgba(255,255,255,0.9)'}
                        strokeWidth="1.5"
                      />

                      <text
                        x={wp.cx}
                        y={wp.cy - 18}
                        textAnchor="middle"
                        fill={isActive ? '#ffffff' : 'rgba(255,255,255,0.72)'}
                        fontSize={isActive ? '12.5' : '11.5'}
                        fontWeight={isActive ? '600' : '400'}
                        fontFamily="var(--font-body)"
                        style={{ fontVariantNumeric: 'tabular-nums' }}
                      >
                        {wp.altitude}
                      </text>
                    </g>
                  );
                })}
              </svg>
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
                          loading="eager"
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
                        Có trong các hành trình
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
                      <span>Đặt {activeWaypoint.ctaLabel}</span>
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
