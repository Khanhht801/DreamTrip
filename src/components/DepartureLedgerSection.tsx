import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { CONTENT_NOTICE, TOUR_LIST } from '../lib/tours';
import DeparturePicker from './DeparturePicker';

type DepartureFilter = 'all' | 'short' | 'long';

const DEPARTURES = TOUR_LIST.map((tour) => ({
  id: tour.id, category: tour.category, dates: 'Chưa công bố ngày đi',
  seasonTag: 'Lịch trình gợi ý', tourTitle: tour.title, region: tour.region,
  duration: tour.duration, seatsNote: 'Chưa mở bán', tariff: tour.tariff,
}));

const FILTER_TABS: Array<{ id: DepartureFilter; label: string }> = [
  { id: 'all', label: 'Tất cả tour' },
  { id: 'short', label: 'Ngắn ngày' },
  { id: 'long', label: 'Dài ngày' },
];

const INCLUSIONS = [
  { index: '01.', title: 'Ngày đi theo nhu cầu', detail: 'Chia sẻ thời gian dự kiến. Ngày khởi hành chỉ được xác nhận sau khi thống nhất lịch và dịch vụ.' },
  { index: '02.', title: 'Quy mô nhóm phù hợp', detail: 'Số khách, phương tiện và mức vận động cần được trao đổi trước khi lập phương án cụ thể.' },
  { index: '03.', title: 'Rõ từng hạng mục', detail: 'Báo giá cần nêu rõ vé tham quan, lưu trú, bữa ăn, phương tiện, phụ thu và điều kiện đổi hoặc hủy.' },
];

interface DepartureLedgerSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function DepartureLedgerSection({
  onSelectTour,
}: DepartureLedgerSectionProps) {
  const [filter, setFilter] = useState<DepartureFilter>('all');
  const [pickerFilter, setPickerFilter] = useState<DepartureFilter>('all');
  const [selectedDepartureId, setSelectedDepartureId] = useState(DEPARTURES[0].id);
  const [pickerOpen, setPickerOpen] = useState(false);

  const visibleDepartures = useMemo(
    () =>
      filter === 'all'
        ? DEPARTURES
        : DEPARTURES.filter((item) => item.category === filter),
    [filter]
  );

  const pickerDepartures = useMemo(
    () => pickerFilter === 'all' ? DEPARTURES : DEPARTURES.filter((item) => item.category === pickerFilter),
    [pickerFilter]
  );
  const activeDeparture = DEPARTURES.find((item) => item.id === selectedDepartureId) ?? DEPARTURES[0];

  const handleFilterChange = (nextFilter: DepartureFilter) => {
    setFilter(nextFilter);
    const nextList = nextFilter === 'all' ? DEPARTURES : DEPARTURES.filter((item) => item.category === nextFilter);
    if (!nextList.some((item) => item.id === selectedDepartureId)) {
      setSelectedDepartureId(nextList[0].id);
    }
  };

  return (
    <section
      id="departures"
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
              Thông tin khởi hành
            </div>
            <h2 className="font-heading italic font-medium section-title text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Lên kế hoạch cho chuyến đi
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lọc lịch khởi hành theo thời lượng"
            className="liquid-glass rounded-full p-1.5 hidden md:inline-flex flex-wrap items-center gap-1 self-start lg:self-auto shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(tab.id)}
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

        <button
          type="button"
          onClick={() => {
            setPickerFilter(filter);
            setPickerOpen(true);
          }}
          aria-haspopup="dialog"
          aria-expanded={pickerOpen}
          aria-controls="departure-picker"
          className="liquid-glass-strong mb-5 flex min-h-16 w-full items-center justify-between gap-4 rounded-3xl p-4 text-left md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="min-w-0 font-body">
            <span className="block text-xs text-white/80">Chọn chuyến đi</span>
            <span className="mt-1 block text-sm font-semibold leading-snug text-white">{activeDeparture.tourTitle}</span>
            <span className="mt-1 block text-xs text-white/80">{activeDeparture.duration}</span>
          </span>
          <ChevronDown className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />
        </button>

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

          <p className="py-4 text-sm font-body text-white/80">{CONTENT_NOTICE}</p>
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
                data-departure-id={row.id}
                className={`py-4 md:py-4.5 ${row.id === activeDeparture.id ? 'grid' : 'hidden'} md:grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center`}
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
                    <span>Tìm hiểu</span>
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
      <DeparturePicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        filter={pickerFilter}
        filters={FILTER_TABS}
        onFilterChange={setPickerFilter}
        departures={pickerDepartures}
        selectedId={activeDeparture.id}
        onSelect={(id) => {
          setSelectedDepartureId(id);
          setFilter(pickerFilter);
          setPickerOpen(false);
        }}
      />
    </section>
  );
}
