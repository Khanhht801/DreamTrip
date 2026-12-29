import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { PRICE_LABEL, TRAVEL_STYLES } from '../lib/tours';

type TripDuration = 'short' | 'long';
type SeasonChoice = typeof TRAVEL_STYLES[number]['id'];
type FocusChoice = 'trails' | 'wellness' | 'photo';

const DURATION_OPTIONS: Array<{ id: TripDuration; label: string; sub: string }> = [
  { id: 'short', label: 'Chuyến ngắn ngày', sub: '2–3 ngày' },
  { id: 'long', label: 'Hành trình dài ngày', sub: '4–5 ngày' },
];
const SEASON_OPTIONS = TRAVEL_STYLES.map((style) => ({ id: style.id, label: style.label, months: 'Lịch trình gợi ý' }));

const FOCUS_OPTIONS: Array<{ id: FocusChoice; label: string; ritual: string; fieldKit: string }> = [
  { id: 'trails', label: 'Khám phá thiên nhiên', ritual: 'Ưu tiên cảnh quan và đi bộ; cung đường được điều chỉnh theo thể lực và thời tiết.', fieldKit: 'Giày đi bộ, nước uống, áo khoác và đồ che mưa phù hợp điểm đến.' },
  { id: 'wellness', label: 'Nghỉ dưỡng', ritual: 'Ưu tiên khoảng nghỉ, hạn chế lịch di chuyển dày; cơ sở lưu trú cần xác nhận riêng.', fieldKit: 'Trang phục thoải mái và vật dụng cá nhân phù hợp nhu cầu nghỉ ngơi.' },
  { id: 'photo', label: 'Văn hóa và nhiếp ảnh', ritual: 'Ưu tiên tìm hiểu đời sống địa phương; xin phép trước khi chụp ảnh người dân.', fieldKit: 'Máy ảnh hoặc điện thoại, pin dự phòng và túi bảo vệ thiết bị.' },
];

interface ComposeCrossingSectionProps {
  onSelectTour: (tourName: string) => void;
}

export default function ComposeCrossingSection({
  onSelectTour,
}: ComposeCrossingSectionProps) {
  const [duration, setDuration] = useState<TripDuration>('short');
  const [season, setSeason] = useState<SeasonChoice>('heritage');
  const [focus, setFocus] = useState<FocusChoice>('wellness');
  const [guests, setGuests] = useState(2);
  const [thumbError, setThumbError] = useState<Record<string, boolean>>({});

  const matched = useMemo(
    () => {
      const style = TRAVEL_STYLES.find((item) => item.id === season) ?? TRAVEL_STYLES[0];
      return duration === 'short' ? style.shortTour : style.longTour;
    },
    [duration, season]
  );

  const selectedFocus = useMemo(
    () => FOCUS_OPTIONS.find((item) => item.id === focus) ?? FOCUS_OPTIONS[0],
    [focus]
  );

  const selectedSeason = useMemo(
    () => SEASON_OPTIONS.find((item) => item.id === season) ?? SEASON_OPTIONS[0],
    [season]
  );

  const allVoyagePreviews = TRAVEL_STYLES.flatMap((style) => [style.shortTour, style.longTour]);

  return (
    <section
      id="compose"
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
              Gợi ý hành trình
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance max-w-2xl">
              Chọn chuyến đi phù hợp với bạn
            </h2>
          </div>

          <p className="text-sm md:text-base text-white/85 max-w-md font-body font-light leading-relaxed">
            Chọn thời lượng, nhóm điểm đến, sở thích và số khách để tham khảo
            hành trình. Giá và dịch vụ cần được xác nhận theo ngày đi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="lg:col-span-7 liquid-glass rounded-[28px] p-6 sm:p-7 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <span className="text-xs font-body font-medium text-white/85 tabular-nums">
                  01. Thời lượng chuyến đi
                </span>
                <span className="text-xs font-body text-white/65">
                  Từ 2 đến 5 ngày
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {DURATION_OPTIONS.map((opt) => {
                  const isActive = duration === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDuration(opt.id)}
                      aria-pressed={isActive}
                      className={`relative rounded-2xl px-4 py-3 text-left border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? 'bg-white text-black border-white shadow-sm'
                          : 'bg-white/6 hover:bg-white/12 text-white border-white/15'
                      }`}
                    >
                      <span className="block font-body font-semibold text-sm sm:text-base leading-snug">
                        {opt.label}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs font-body tabular-nums ${
                          isActive ? 'text-black/70' : 'text-white/75'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-white/15">
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <span className="text-xs font-body font-medium text-white/85 tabular-nums">
                  02. Nhóm điểm đến
                </span>
                <span className="text-xs font-body text-white/65">
                  Chọn cảm hứng chuyến đi
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SEASON_OPTIONS.map((opt) => {
                  const isActive = season === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSeason(opt.id)}
                      aria-pressed={isActive}
                      className={`rounded-2xl px-3.5 py-2.5 text-left border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                        isActive
                          ? 'bg-white text-black border-white'
                          : 'bg-white/6 hover:bg-white/12 text-white border-white/15'
                      }`}
                    >
                      <span className="block text-xs font-medium font-body truncate">
                        {opt.label}
                      </span>
                      <span
                        className={`mt-0.5 block text-[11px] font-body tabular-nums ${
                          isActive ? 'text-black/70' : 'text-white/65'
                        }`}
                      >
                        {opt.months}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-8">
                <span className="block text-xs font-body font-medium text-white/85 mb-3 tabular-nums">
                  03. Trọng tâm trải nghiệm
                </span>
                <div className="flex flex-wrap gap-2">
                  {FOCUS_OPTIONS.map((opt) => {
                    const isActive = focus === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFocus(opt.id)}
                        aria-pressed={isActive}
                        className={`rounded-full px-3.5 py-2 text-xs font-medium font-body whitespace-nowrap shrink-0 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'bg-white text-black border-white'
                            : 'bg-white/6 hover:bg-white/12 text-white border-white/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-4">
                <span className="block text-xs font-body font-medium text-white/85 mb-2 tabular-nums">
                  04. Số lượng khách
                </span>
                <div className="inline-flex items-center justify-between w-full rounded-full bg-white/8 border border-white/20 p-1">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    disabled={guests <= 1}
                    aria-label="Giảm số lượng khách"
                    className="h-9 w-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-body font-medium text-white tabular-nums px-2">
                    {guests} khách
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(8, g + 1))}
                    disabled={guests >= 8}
                    aria-label="Tăng số lượng khách"
                    className="h-9 w-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-5 liquid-glass-strong rounded-[28px] p-6 sm:p-7 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-start gap-4">
                <div className="relative h-16 w-20 rounded-2xl overflow-hidden bg-sky-900/40 shrink-0 shadow-sm">
                  {allVoyagePreviews.map((preview) => {
                    const isActive = preview.title === matched.title;
                    return (
                      <div
                        key={preview.title}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transform-gpu transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 scale-100 z-[1]'
                            : 'opacity-0 scale-[1.03] pointer-events-none z-0'
                        }`}
                      >
                        {!thumbError[preview.title] ? (
                          <img
                            src={preview.imageSrc}
                            alt={isActive ? preview.imageAlt : ''}
                            loading="lazy"
                            decoding="async"
                            fetchPriority={isActive ? 'auto' : 'low'}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setThumbError((prev) => ({
                                ...prev,
                                [preview.title]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-sky-300/40 to-slate-700/50" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <motion.div
                  key={`compose-title-${matched.title}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: LUXURY_EASE }}
                  className="min-w-0"
                >
                  <p className="text-xs font-body text-white/75 tabular-nums truncate">
                    {selectedSeason.months} · {matched.duration}
                  </p>
                  <h3 className="font-heading italic font-medium text-xl sm:text-2xl text-white leading-snug mt-0.5">
                    {matched.title}
                  </h3>
                </motion.div>
              </div>

              <motion.div
                key={`compose-meta-${matched.title}-${focus}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: LUXURY_EASE }}
              >

                <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-[11px] font-body text-white/65">
                      Điểm đến &amp; điểm khởi hành
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white tabular-nums">
                      {matched.region} · Khởi hành từ {matched.departurePoint}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/65">
                      Lưu trú gợi ý
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-sm font-body font-medium text-white">
                      {matched.stayName}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-dashed border-white/25 space-y-3">
                  <div>
                    <span className="block text-[11px] font-body text-white/65">
                      Điểm nhấn lịch trình
                    </span>
                    <p className="mt-0.5 text-xs sm:text-sm font-body font-light text-white/90 leading-relaxed">
                      {selectedFocus.ritual}
                    </p>
                  </div>
                  <div>
                    <span className="block text-[11px] font-body text-white/65">
                      Hành trang nên chuẩn bị
                    </span>
                    <p className="mt-0.5 text-xs sm:text-sm font-body font-light text-white/90 leading-relaxed">
                      {selectedFocus.fieldKit}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="block text-[11px] font-body text-white/75 tabular-nums">
                  {guests} khách dự kiến ·{' '}
                  {guests >= 6 ? 'Đoàn riêng' : 'Nhóm nhỏ'}
                </span>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-body font-semibold text-2xl sm:text-3xl text-white tabular-nums leading-none">
                    {PRICE_LABEL}
                  </span>
                  <span className="text-xs font-body text-white/70">
                    giá theo ngày đi và dịch vụ
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectTour(matched.title)}
                className="bg-white text-black rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Tìm hiểu tour này</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
