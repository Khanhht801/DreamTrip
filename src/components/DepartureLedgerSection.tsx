import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { TOUR_TITLES } from '../lib/tours';

type DepartureFilter = 'all' | 'short' | 'long';

interface DepartureWindow {
  id: string;
  category: Exclude<DepartureFilter, 'all'>;
  dates: string;
  seasonTag: string;
  tourTitle: string;
  region: string;
  duration: string;
  seatsNote: string;
  tariff: string;
}

const DEPARTURES: DepartureWindow[] = [
  {
    id: 'apr-blossom',
    category: 'short',
    dates: '10/04 – 12/04/2026',
    seasonTag: 'Hoa anh đào',
    tourTitle: TOUR_TITLES.springShort,
    region: 'Thung Lũng Hoa Anh Đào',
    duration: '3 ngày / 2 đêm',
    seatsNote: 'Còn 3 / 8 chỗ',
    tariff: '12.800.000₫',
  },
  {
    id: 'apr-lakes-loop',
    category: 'long',
    dates: '18/04 – 24/04/2026',
    seasonTag: 'Hoa anh đào',
    tourTitle: TOUR_TITLES.springLong,
    region: 'Thung Lũng Hoa & Hồ Gương',
    duration: '7 ngày / 6 đêm',
    seatsNote: 'Còn 4 / 12 chỗ',
    tariff: '36.800.000₫',
  },
  {
    id: 'may-daisy',
    category: 'short',
    dates: '22/05 – 24/05/2026',
    seasonTag: 'Đồng cỏ xanh',
    tourTitle: TOUR_TITLES.meadowShort,
    region: 'Đồng Cỏ Vùng Cao',
    duration: '3 ngày / 2 đêm',
    seatsNote: 'Còn 5 / 10 chỗ',
    tariff: '14.900.000₫',
  },
  {
    id: 'jun-alpine',
    category: 'long',
    dates: '12/06 – 17/06/2026',
    seasonTag: 'Đồng cỏ xanh',
    tourTitle: TOUR_TITLES.meadowLong,
    region: 'Sống Núi & Đèo Thảo Nguyên',
    duration: '6 ngày / 5 đêm',
    seatsNote: 'Còn 2 / 10 chỗ',
    tariff: '32.400.000₫',
  },
  {
    id: 'jul-cloudline',
    category: 'short',
    dates: '18/07 – 19/07/2026',
    seasonTag: 'Biển mây cao',
    tourTitle: TOUR_TITLES.cloudShort,
    region: 'Sống Mây',
    duration: '2 ngày / 1 đêm',
    seatsNote: 'Còn 2 / 6 chỗ',
    tariff: '11.500.000₫',
  },
  {
    id: 'aug-traverse',
    category: 'long',
    dates: '07/08 – 14/08/2026',
    seasonTag: 'Biển mây cao',
    tourTitle: TOUR_TITLES.cloudLong,
    region: 'Sống Mây tới Hồ Gương',
    duration: '8 ngày / 7 đêm',
    seatsNote: 'Còn 5 / 10 chỗ',
    tariff: '41.200.000₫',
  },
  {
    id: 'sep-mirror',
    category: 'short',
    dates: '25/09 – 27/09/2026',
    seasonTag: 'Thu hồ gương',
    tourTitle: TOUR_TITLES.autumnShort,
    region: 'Lòng Hồ Gương',
    duration: '3 ngày / 2 đêm',
    seatsNote: 'Còn 6 / 8 chỗ',
    tariff: '13.600.000₫',
  },
  {
    id: 'oct-foliage',
    category: 'long',
    dates: '09/10 – 14/10/2026',
    seasonTag: 'Thu hồ gương',
    tourTitle: TOUR_TITLES.autumnLong,
    region: 'Hồ Gương & Rừng Lá Vàng',
    duration: '6 ngày / 5 đêm',
    seatsNote: 'Còn 4 / 10 chỗ',
    tariff: '34.200.000₫',
  },
];

const FILTER_TABS: Array<{ id: DepartureFilter; label: string }> = [
  { id: 'all', label: 'Tất cả đợt' },
  { id: 'short', label: 'Ngắn ngày' },
  { id: 'long', label: 'Dài ngày' },
];

const INCLUSIONS = [
  {
    index: '01.',
    title: 'Linh hoạt theo thời tiết',
    detail: 'Hỗ trợ đổi sang đợt nắng đẹp gần nhất hoàn toàn miễn phí nếu tầm nhìn thung lũng không lý tưởng.',
  },
  {
    index: '02.',
    title: 'Giới hạn nhóm nhỏ',
    detail: 'Mỗi đoàn chỉ nhận từ 6 đến 12 khách để giữ trọn sự yên tĩnh trên cung đường và tại lầu trà.',
  },
  {
    index: '03.',
    title: 'Chăm sóc trọn gói',
    detail: 'Đã bao gồm đưa đón riêng, lưu trú nhà gỗ, bữa ăn bản địa, trà đạo và trang bị đi đường.',
  },
];

interface DepartureLedgerSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function DepartureLedgerSection({
  onSelectTour,
}: DepartureLedgerSectionProps) {
  const [filter, setFilter] = useState<DepartureFilter>('all');

  const visibleDepartures = useMemo(
    () =>
      filter === 'all'
        ? DEPARTURES
        : DEPARTURES.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <section
      id="departures"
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
              Lịch Khởi Hành 2026
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Các Đợt Khởi Hành Nhóm Nhỏ Sắp Tới
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc lịch khởi hành theo thời lượng"
            className="liquid-glass rounded-full p-1.5 inline-flex flex-wrap items-center gap-1 self-start lg:self-auto shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium font-body whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'text-black'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="departures-filter-pill"
                      transition={{ duration: 0.26, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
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
          className="liquid-glass-strong rounded-[28px] px-5 py-2 sm:px-8 sm:py-3 shadow-2xl"
        >
          <div className="hidden md:grid md:grid-cols-12 gap-4 py-3.5 border-b border-white/15 text-[11px] font-body font-medium text-white/65 tracking-wide">
            <span className="md:col-span-3">Thời gian khởi hành</span>
            <span className="md:col-span-3">Hành trình &amp; điểm đến</span>
            <span className="md:col-span-2">Tình trạng chỗ</span>
            <span className="md:col-span-2 text-right">Giá tour</span>
            <span className="md:col-span-2 text-right">Đăng ký</span>
          </div>

          <div className="divide-y divide-white/15">
            {visibleDepartures.map((row, idx) => (
              <motion.div
                key={row.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={LUXURY_VIEWPORT}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.045,
                  ease: LUXURY_EASE,
                }}
                className="py-4 md:py-4.5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center"
              >
                <div className="md:col-span-3 font-body">
                  <span className="block text-sm font-medium text-white tabular-nums">
                    {row.dates}
                  </span>
                  <span className="block text-xs text-white/70 mt-0.5 tabular-nums">
                    {row.seasonTag} · {row.duration}
                  </span>
                </div>

                <div className="md:col-span-3">
                  <h3 className="font-heading italic font-medium text-lg sm:text-xl text-white leading-snug">
                    {row.tourTitle}
                  </h3>
                  <span className="block text-xs font-body font-light text-white/80 mt-0.5">
                    {row.region}
                  </span>
                </div>

                <div className="md:col-span-2 flex items-center justify-between md:block font-body">
                  <span className="text-xs text-white/85 tabular-nums">
                    {row.seatsNote}
                  </span>
                  <span className="md:hidden text-sm font-medium text-white tabular-nums">
                    {row.tariff}
                  </span>
                </div>

                <div className="hidden md:block md:col-span-2 text-right font-body">
                  <span className="text-xs sm:text-sm font-medium text-white tabular-nums whitespace-nowrap">
                    {row.tariff}
                  </span>
                </div>

                <div className="md:col-span-2 flex md:justify-end pt-1 md:pt-0">
                  <button
                    type="button"
                    onClick={() => onSelectTour(row.tourTitle)}
                    className="bg-white/12 hover:bg-white text-white hover:text-black border border-white/25 hover:border-white rounded-full px-4 py-2 text-xs font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Giữ chỗ</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {INCLUSIONS.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="space-y-1.5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-body text-sm font-semibold text-white/85 tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-body text-base font-medium text-white">
                  {item.title}
                </h3>
              </div>
              <p className="font-body text-sm font-light text-white/85 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
