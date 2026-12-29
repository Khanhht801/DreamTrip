import { ArrowUpRight, Calendar, Compass, Footprints, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOUR_TITLES } from '../lib/tours';

type TourDurationFilter = 'all' | 'short' | 'long';

interface ItineraryLeg {
  dayLabel: string;
  title: string;
  elevationMeta: string;
  morning: string;
  afternoon: string;
  eveningStay: string;
}

interface CuratedTour {
  id: string;
  category: Exclude<TourDurationFilter, 'all'>;
  categoryLabel: string;
  title: string;
  region: string;
  duration: string;
  groupSize: string;
  pace: string;
  tariff: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  itinerary: ItineraryLeg[];
}

const CURATED_TOURS: CuratedTour[] = [
  {
    id: 'blossom-river-walk',
    category: 'short',
    categoryLabel: 'Ngắn ngày · 3 ngày',
    title: TOUR_TITLES.springShort,
    region: 'Thung Lũng Sông Hoa Anh Đào',
    duration: '3 ngày / 2 đêm',
    groupSize: 'Tối đa 8 khách',
    pace: 'Nhẹ nhàng · 6 km/ngày',
    tariff: '12.800.000₫ / khách',
    summary:
      'Kỳ nghỉ cuối tuần thư thái đúng mùa anh đào nở rộ, nối liền lối đi bộ lát đá cổ với những lầu trà gỗ tuyết tùng ven sông.',
    imageSrc: '/src/assets/images/tour_blossom_footpath_1796613063815.jpg',
    imageAlt:
      'Lối đi lát đá và cầu gỗ bắc qua dòng sông êm đềm rợp bóng hoa anh đào hồng dưới trời xanh',
    itinerary: [
      {
        dayLabel: 'Ngày 01',
        title: 'Đón đoàn & dạo bước ven sông hoa',
        elevationMeta: '1.420 m · 4,5 km đường sông',
        morning: 'Đưa đón từ bến biển vào Thung Lũng Hoa Anh Đào, thưởng thức trà matcha chào đón bên bờ đá.',
        afternoon: 'Dạo bộ cùng hướng dẫn viên qua cầu gỗ dưới tán anh đào đang vào độ nở đẹp nhất.',
        eveningStay: 'Lầu Gỗ Ven Sông · Suite hướng vườn',
      },
      {
        dayLabel: 'Ngày 02',
        title: 'Lầu trà ven suối & hoàng hôn thung lũng',
        elevationMeta: '1.510 m · 6,2 km vòng tròn',
        morning: 'Đi bộ sáng sớm giữa làn sương mỏng dọc bờ kè trước khi đông khách.',
        afternoon: 'Trải nghiệm trà đạo thủ công trên hiên gỗ đón nắng nhìn ra mây trôi.',
        eveningStay: 'Lầu Gỗ Ven Sông · Bồn ngâm tuyết tùng',
      },
      {
        dayLabel: 'Ngày 03',
        title: 'Bữa sáng vườn hoa & trở về',
        elevationMeta: '1.420 m · 2,5 km lối vườn',
        morning: 'Dùng bữa sáng ngoài trời giữa triền hoa dại và không khí xuân trong lành.',
        afternoon: 'Dạo bước nhẹ nhàng ra bến thung lũng và xe đưa về trước giờ chiều.',
        eveningStay: 'Trả phòng & đưa đón về điểm hẹn',
      },
    ],
  },
  {
    id: 'daisy-meadow-crossing',
    category: 'short',
    categoryLabel: 'Ngắn ngày · 3 ngày',
    title: TOUR_TITLES.meadowShort,
    region: 'Đồng Cỏ Vùng Cao',
    duration: '3 ngày / 2 đêm',
    groupSize: 'Tối đa 10 khách',
    pace: 'Vừa phải · 8 km/ngày',
    tariff: '14.900.000₫ / khách',
    summary:
      'Bước thẳng từ hiên gỗ tuyết tùng ngập nắng vào đồng hoa cúc trắng trải dài, bên những dòng suối tuyết tan và đỉnh núi hùng vĩ.',
    imageSrc: '/src/assets/images/tour_meadow_lodge_1796613064577.jpg',
    imageAlt:
      'Hiên biệt thự gỗ tuyết tùng với ghế vải lanh nhìn ra đồng hoa cúc trắng và dãy núi tuyết',
    itinerary: [
      {
        dayLabel: 'Ngày 01',
        title: 'Chào đón tại Nhà Gỗ Thảo Nguyên',
        elevationMeta: '1.840 m · 4 km dạo đồng cỏ',
        morning: 'Nhận phòng tại hiên biệt thự gỗ nhìn thẳng về rặng núi tuyết phía xa.',
        afternoon: 'Dạo bước nhẹ nhàng qua thảm hoa cúc trắng ven con suối hạ nguồn.',
        eveningStay: 'Biệt Thự Gỗ Tuyết Tùng · Ban công đón nắng',
      },
      {
        dayLabel: 'Ngày 02',
        title: 'Cung đường đồng cỏ trên cao',
        elevationMeta: '2.260 m · 9,5 km vòng núi',
        morning: 'Men theo đường mòn lên trên rừng thông tới các triền hoa dại lộng gió.',
        afternoon: 'Dùng bữa trưa dã ngoại giữa đồng cỏ nhìn xuống thung lũng và tầng mây tích.',
        eveningStay: 'Biệt Thự Gỗ Tuyết Tùng · Tiệc tối ấm cúng',
      },
      {
        dayLabel: 'Ngày 03',
        title: 'Bình minh hiên gỗ & xuống thung lũng',
        elevationMeta: '1.840 m · 3,2 km lối suối',
        morning: 'Thưởng thức cà phê sáng thong thả khi nắng mai tan dần lớp sương sớm.',
        afternoon: 'Dạo bước cuối cùng bên bờ suối trước khi xe đón về lúc 15:00.',
        eveningStay: 'Trả phòng & trở về',
      },
    ],
  },
  {
    id: 'cloudline-sunrise-ridge',
    category: 'short',
    categoryLabel: 'Ngắn ngày · 2 ngày',
    title: TOUR_TITLES.cloudShort,
    region: 'Sống Mây',
    duration: '2 ngày / 1 đêm',
    groupSize: 'Tối đa 6 khách',
    pace: 'Vừa phải · 7 km/ngày',
    tariff: '11.500.000₫ / khách',
    summary:
      'Một đêm nghỉ trên cao độ 3.040m phía trên biển mây trắng, đón ánh bình minh đầu tiên nhuộm vàng những đỉnh đá granite.',
    imageSrc: '/src/assets/images/season_cloud_sea_1796612567827.jpg',
    imageAlt:
      'Đỉnh núi cỏ xanh ngập nắng nhìn xuống biển mây trắng sáng rực và đỉnh núi xa',
    itinerary: [
      {
        dayLabel: 'Ngày 01',
        title: 'Chinh phục Sống Mây',
        elevationMeta: '3.040 m · 6,5 km sống núi',
        morning: 'Di chuyển lên yên núi cao khi biển mây chiều bắt đầu kết tụ bên dưới.',
        afternoon: 'Dạo bộ trên triền cỏ hoa ngập nắng nằm hẳn phía trên tầng sương.',
        eveningStay: 'Trạm Nghỉ Kính Sống Mây · Phòng toàn cảnh',
      },
      {
        dayLabel: 'Ngày 02',
        title: 'Bình minh biển mây & trở về',
        elevationMeta: '3.040 m · 5 km sườn nam',
        morning: 'Uống trà nóng tại điểm ngắm cỏ xanh khi mặt trời lên trên rìa biển mây.',
        afternoon: 'Xuống dốc nhẹ nhàng qua rừng thông về lại trạm thung lũng lúc 14:30.',
        eveningStay: 'Kết thúc hành trình',
      },
    ],
  },
  {
    id: 'spring-blossom-lakes-loop',
    category: 'long',
    categoryLabel: 'Dài ngày · 7 ngày',
    title: TOUR_TITLES.springLong,
    region: 'Thung Lũng Hoa & Hồ Gương',
    duration: '7 ngày / 6 đêm',
    groupSize: 'Tối đa 12 khách',
    pace: 'Cân bằng · 7–10 km/ngày',
    tariff: '36.800.000₫ / khách',
    summary:
      'Hành trình mùa xuân trọn vẹn nhất kết nối những con đường anh đào ven sông, buổi sáng chèo xuồng gỗ qua Hồ Gương và đêm nghỉ tại nhà gỗ bờ hồ.',
    imageSrc: '/src/assets/images/tour_lakeside_canoe_1796613063989.jpg',
    imageAlt:
      'Chiếc xuồng gỗ thủ công neo bên cầu gỗ trên hồ núi xanh ngọc phản chiếu mây trắng và núi tuyết',
    itinerary: [
      {
        dayLabel: 'Ngày 1–2',
        title: 'Thung Lũng Hoa Anh Đào & lầu trà',
        elevationMeta: '1.420 m · 11 km trong 2 ngày',
        morning: 'Nhận phòng và tản bộ trên những lối đá rợp hoa anh đào dọc bờ sông.',
        afternoon: 'Dạo thuyền ngắn và thưởng thức trà theo mùa cùng người trồng trà địa phương.',
        eveningStay: 'Lầu Gỗ Ven Sông · 2 đêm',
      },
      {
        dayLabel: 'Ngày 3–5',
        title: 'Chèo xuồng Hồ Gương & rừng thông',
        elevationMeta: '2.180 m · 18 km ven hồ',
        morning: 'Chèo xuồng gỗ thủ công lướt trên mặt hồ phẳng lặng trước khi gió nổi.',
        afternoon: 'Khám phá những vịnh nhỏ yên tĩnh, mũi đất hoa dại và hiên gỗ ngắm cảnh.',
        eveningStay: 'Khu Nghỉ Bờ Hồ Gương · 3 đêm',
      },
      {
        dayLabel: 'Ngày 6–7',
        title: 'Đài ngắm toàn cảnh & chia tay',
        elevationMeta: '2.480 m · 9 km đường đèo',
        morning: 'Leo nhẹ lên điểm cao phía bắc để thu trọn cả thung lũng và lòng hồ vào tầm mắt.',
        afternoon: 'Bữa trưa chia tay bên hồ và xe đưa đón êm ái trở về.',
        eveningStay: 'Nhà Gỗ Đỉnh Đồi · Đêm cuối & khởi hành',
      },
    ],
  },
  {
    id: 'alpine-valley-expedition',
    category: 'long',
    categoryLabel: 'Dài ngày · 6 ngày',
    title: TOUR_TITLES.meadowLong,
    region: 'Sống Núi & Đèo Thảo Nguyên',
    duration: '6 ngày / 5 đêm',
    groupSize: 'Tối đa 10 khách',
    pace: 'Năng động · 10–13 km/ngày',
    tariff: '32.400.000₫ / khách',
    summary:
      'Vượt qua chuỗi đèo núi cao nối liền nhau phía trên biển mây cuộn trôi, mỗi tối dừng chân nghỉ dưỡng trong những căn nhà gỗ ấm áp.',
    imageSrc: '/src/assets/images/tour_highland_pass_1796613064332.jpg',
    imageAlt:
      'Đường mòn sống núi cao uốn lượn qua sườn hoa dại phía trên biển mây trắng',
    itinerary: [
      {
        dayLabel: 'Ngày 1–2',
        title: 'Từ thung lũng lên đồng cỏ cao',
        elevationMeta: '1.950 m · 19 km tăng độ cao dần',
        morning: 'Rời thảm hoa hạ nguồn men theo suối trong hướng lên yên rừng thông.',
        afternoon: 'Băng qua sườn núi quang đãng dưới vòm mây tích trắng xóa.',
        eveningStay: 'Nhà Gỗ Thảo Nguyên Cao · 2 đêm',
      },
      {
        dayLabel: 'Ngày 3–4',
        title: 'Vượt sống núi trên biển mây',
        elevationMeta: '2.980 m · 22 km đường đỉnh',
        morning: 'Bước lên sống núi khoáng đạt nhìn xuống biển mây bao la phủ kín thung lũng.',
        afternoon: 'Nghỉ chân tại các trạm đá cổ uống trà thảo mộc ấm áp.',
        eveningStay: 'Trạm Nghỉ Yên Núi · 2 đêm',
      },
      {
        dayLabel: 'Ngày 5–6',
        title: 'Xuống dốc hoa dại & trở về',
        elevationMeta: '1.720 m · 12 km đổ dốc',
        morning: 'Hạ xuống triền nam ngập nắng xen giữa hoa cúc dại và thông xanh.',
        afternoon: 'Thư giãn phòng xông gỗ tuyết tùng và dùng bữa tối kết thúc hành trình.',
        eveningStay: 'Nhà Nông Trại Thung Lũng · Trả phòng ngày 6',
      },
    ],
  },
  {
    id: 'golden-foliage-grand-tour',
    category: 'long',
    categoryLabel: 'Dài ngày · 6 ngày',
    title: TOUR_TITLES.autumnLong,
    region: 'Hồ Gương & Rừng Lá Vàng',
    duration: '6 ngày / 5 đêm',
    groupSize: 'Tối đa 10 khách',
    pace: 'Nhẹ nhàng · 7–9 km/ngày',
    tariff: '34.200.000₫ / khách',
    summary:
      'Sáu ngày thu trong trẻo dành riêng cho những ai mê mặt hồ gương phẳng lặng, rừng thông vàng hổ phách và bầu trời xanh sâu lắng.',
    imageSrc: '/src/assets/images/season_autumn_mirror_1796612569476.jpg',
    imageAlt:
      'Mặt hồ núi mùa thu phẳng lặng phản chiếu rừng cây lá vàng, mây trắng và đỉnh núi tuyết',
    itinerary: [
      {
        dayLabel: 'Ngày 1–2',
        title: 'Đặt chân tới Hồ Gương mùa thu',
        elevationMeta: '2.180 m · 13 km vòng hồ',
        morning: 'Dạo bộ bình minh ngắm sắc lá vàng phản chiếu trên mặt nước bên núi tuyết.',
        afternoon: 'Vẽ ký họa ven bờ và hướng dẫn chụp ảnh ánh sáng tự nhiên.',
        eveningStay: 'Nhà Kính Hồ Gương · 2 đêm',
      },
      {
        dayLabel: 'Ngày 3–4',
        title: 'Đèo rừng lá vàng & lầu trà cổ',
        elevationMeta: '2.640 m · 16 km đường rừng',
        morning: 'Leo nhẹ những lối mòn trải đầy lá kim vàng óng dưới nắng thu dịu.',
        afternoon: 'Thưởng trà rang ấm áp trong lầu trà gỗ cổ giữa thung lũng.',
        eveningStay: 'Khu Nghỉ Rừng Lá Vàng · 2 đêm',
      },
      {
        dayLabel: 'Ngày 5–6',
        title: 'Chuyến thuyền lặng & chia tay',
        elevationMeta: '2.180 m · 8 km băng đồng',
        morning: 'Chuyến thuyền gỗ êm ả lướt qua trọn mặt hồ Gương buổi sáng.',
        afternoon: 'Tiệc trà chia tay tại sân gỗ trước khi xe đưa về bến biển.',
        eveningStay: 'Khu Nghỉ Rừng Lá Vàng · Trả phòng ngày 6',
      },
    ],
  },
];

const FILTERS: Array<{ id: TourDurationFilter; label: string }> = [
  { id: 'all', label: 'Tất cả tour' },
  { id: 'short', label: 'Ngắn ngày · 2–3 ngày' },
  { id: 'long', label: 'Dài ngày · 6–8 ngày' },
];

interface TourCollectionSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function TourCollectionSection({
  onSelectTour,
}: TourCollectionSectionProps) {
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

  const safeLegIndex = Math.min(
    activeLegIndex,
    activeTour.itinerary.length - 1
  );
  const activeLeg = activeTour.itinerary[safeLegIndex];

  const handleFilterChange = (nextFilter: TourDurationFilter) => {
    setFilter(nextFilter);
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
  };

  return (
    <section
      id="tours"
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
              Bộ Sưu Tập Tour
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Chuyến Đi Ngắn Ngày &amp; Hành Trình Dài Ngày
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
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="lg:col-span-5 space-y-2.5"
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

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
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
                        loading="eager"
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
                        Trọn gói
                      </span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                        {activeTour.tariff}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-white/15">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-body font-medium text-white/80">
                        Chi tiết lịch trình từng chặng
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
                      Bao gồm xe đưa đón, hướng dẫn viên &amp; lưu trú nhà gỗ
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTour(activeTour.title)}
                      className="bg-white text-black rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Đặt tour này</span>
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
