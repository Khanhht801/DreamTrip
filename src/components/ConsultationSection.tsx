import { ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';
import { ALL_SEASONAL_TOURS } from '../lib/tours';

const TOUR_OPTIONS = [
  {
    value: 'Lịch trình riêng theo yêu cầu',
    label: 'Lịch trình riêng theo yêu cầu',
  },
  ...ALL_SEASONAL_TOURS,
] as const;

const SEASON_WINDOWS = [
  'Mùa hoa anh đào · Tháng 3 – 4',
  'Mùa đồng cỏ xanh · Tháng 5 – 6',
  'Mùa biển mây cao · Tháng 7 – 8',
  'Mùa thu hồ gương · Tháng 9 – 10',
  'Thời gian linh hoạt',
] as const;

const GUEST_OPTIONS = [
  '1 khách đi một mình',
  '2 khách',
  '3 – 4 khách',
  '5 – 6 khách',
  'Nhóm riêng từ 7 khách',
] as const;

const ADVISORY_POINTS = [
  {
    index: '01.',
    title: 'Thiết kế cung đường theo nhịp riêng',
    detail:
      'Cân chỉnh quãng đường đi bộ, độ cao và nhà gỗ lưu trú phù hợp với phong cách nghỉ dưỡng — từ cuối tuần tĩnh lặng tới vòng thung lũng tám ngày.',
  },
  {
    index: '02.',
    title: 'Canh đúng mùa hoa & trời quang',
    detail:
      'Nhận tư vấn trực tiếp về tuần nở rộ hoa anh đào, khung giờ mặt hồ gương phản chiếu đẹp nhất và lịch đưa đón từng mùa.',
  },
  {
    index: '03.',
    title: 'Báo giá minh bạch cho nhóm & tour riêng',
    detail:
      'Chi tiết rõ ràng từng hạng mục lưu trú, hướng dẫn viên, xe đưa đón và bữa ăn trước khi bạn quyết định đặt chỗ.',
  },
];

interface SubmittedSummary {
  fullName: string;
  contact: string;
  tour: string;
  season: string;
  guests: string;
  notes: string;
}

export default function ConsultationSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedTour, setSelectedTour] = useState<string>(TOUR_OPTIONS[0].value);
  const [seasonWindow, setSeasonWindow] = useState<string>(SEASON_WINDOWS[0]);
  const [guests, setGuests] = useState<string>(GUEST_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(
    null
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    if (!trimmedEmail && !trimmedPhone) {
      setError('Vui lòng để lại email hoặc số điện thoại để chúng tôi liên hệ lại.');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }

    if (trimmedPhone && !/^[+\d][\d\s\-()]{6,}$/.test(trimmedPhone)) {
      setError('Vui lòng nhập số điện thoại hợp lệ.');
      return;
    }

    setError('');
    setSubmittedData({
      fullName: trimmedName,
      contact: [trimmedEmail, trimmedPhone].filter(Boolean).join(' · '),
      tour: selectedTour,
      season: seasonWindow,
      guests,
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setError('');
  };

  return (
    <section
      id="consultation"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Editorial Invitation & Advisory Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, ease: LUXURY_EASE }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-3">
                Tư Vấn Riêng
              </div>

              <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.2rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
                Lên Kế Hoạch Hành Trình Cùng Cố Vấn
              </h2>

              <p className="mt-3 text-sm md:text-base text-white/90 font-body font-light leading-relaxed max-w-md">
                Chia sẻ mùa đi yêu thích, số ngày dự kiến và mong muốn riêng của
                bạn. Đội ngũ của chúng tôi sẽ đề xuất lịch trình chi tiết hoàn
                toàn miễn phí và chưa yêu cầu đặt cọc.
              </p>

              <div className="mt-8 pt-6 border-t border-white/20 space-y-5">
                {ADVISORY_POINTS.map((point, idx) => (
                  <motion.div
                    key={point.index}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={LUXURY_VIEWPORT}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.08,
                      ease: LUXURY_EASE,
                    }}
                    className="space-y-1"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-body font-semibold text-sm text-white/85 tabular-nums">
                        {point.index}
                      </span>
                      <h3 className="font-body text-sm sm:text-base font-medium text-white">
                        {point.title}
                      </h3>
                    </div>
                    <p className="font-body text-xs sm:text-sm font-light text-white/85 leading-relaxed pl-7">
                      {point.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-body text-white/75 tabular-nums">
              <span>Phản hồi trong 24 giờ</span>
              <span aria-hidden="true">·</span>
              <span>Nhóm nhỏ &amp; tour riêng</span>
              <span aria-hidden="true">·</span>
              <span>Chưa cần đặt cọc</span>
            </div>
          </motion.div>

          {/* Right Column: Glass Consultation Request Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={LUXURY_VIEWPORT}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-7 liquid-glass-strong rounded-[32px] p-6 sm:p-8 md:p-9 shadow-2xl flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {submittedData ? (
                <motion.div
                  key="consultation-confirmed"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: LUXURY_EASE }}
                  className="py-6 sm:py-10 text-center"
                >
                  <div className="mx-auto h-12 w-12 rounded-full bg-white text-black flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <h3 className="font-heading italic font-medium text-2xl sm:text-3xl text-white leading-snug">
                    Đã Nhận Yêu Cầu Tư Vấn
                  </h3>

                  <p className="mt-2.5 text-sm font-body font-light text-white/85 max-w-md mx-auto leading-relaxed">
                    Cảm ơn{' '}
                    <span className="text-white font-medium">
                      {submittedData.fullName}
                    </span>
                    . Chúng tôi đã ghi nhận thông tin và sẽ liên hệ lại với bạn
                    qua{' '}
                    <span className="text-white font-medium">
                      {submittedData.contact}
                    </span>
                    .
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/15 max-w-md mx-auto text-left grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-body">
                    <div>
                      <span className="block text-white/60">Hành trình quan tâm</span>
                      <span className="text-white font-medium mt-0.5 block">
                        {submittedData.tour}
                      </span>
                    </div>
                    <div>
                      <span className="block text-white/60">Thời điểm dự kiến</span>
                      <span className="text-white font-medium mt-0.5 block">
                        {submittedData.season}
                      </span>
                    </div>
                    <div>
                      <span className="block text-white/60">Số lượng khách</span>
                      <span className="text-white font-medium mt-0.5 block tabular-nums">
                        {submittedData.guests}
                      </span>
                    </div>
                    {submittedData.notes && (
                      <div className="sm:col-span-2">
                        <span className="block text-white/60">Ghi chú thêm</span>
                        <span className="text-white/90 font-light mt-0.5 block">
                          {submittedData.notes}
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium font-body cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Gửi yêu cầu khác
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="consultation-form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-white/15">
                    <h3 className="font-heading italic font-medium text-2xl sm:text-3xl text-white leading-snug">
                      Đăng Ký Nhận Tư Vấn
                    </h3>
                    <span className="text-xs font-body text-white/65">
                      Cần email hoặc số điện thoại
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="consult-name"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Họ và tên *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nguyễn Minh Thư"
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors duration-150"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Địa chỉ email
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ban@email.com"
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors duration-150"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Số điện thoại / Zalo
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+84 912 345 678"
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors duration-150 tabular-nums"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="consult-tour"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Hành trình hoặc trải nghiệm quan tâm
                      </label>
                      <select
                        id="consult-tour"
                        value={selectedTour}
                        onChange={(e) => setSelectedTour(e.target.value)}
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white focus:outline-none focus:border-white transition-colors duration-150"
                      >
                        {TOUR_OPTIONS.map((tour) => (
                          <option
                            key={tour.value}
                            value={tour.value}
                            className="bg-slate-900 text-white"
                          >
                            {tour.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-season"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Thời điểm dự kiến đi
                      </label>
                      <select
                        id="consult-season"
                        value={seasonWindow}
                        onChange={(e) => setSeasonWindow(e.target.value)}
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white focus:outline-none focus:border-white transition-colors duration-150"
                      >
                        {SEASON_WINDOWS.map((windowLabel) => (
                          <option
                            key={windowLabel}
                            value={windowLabel}
                            className="bg-slate-900 text-white"
                          >
                            {windowLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-guests"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Số lượng khách
                      </label>
                      <select
                        id="consult-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white focus:outline-none focus:border-white transition-colors duration-150 tabular-nums"
                      >
                        {GUEST_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="bg-slate-900 text-white"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="consult-notes"
                        className="block font-body text-xs font-medium text-white/85 mb-1.5"
                      >
                        Yêu cầu đặc biệt hoặc câu hỏi
                      </label>
                      <textarea
                        id="consult-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Chế độ ăn uống, tốc độ di chuyển mong muốn, thời gian chụp ảnh hoặc yêu cầu phòng riêng..."
                        className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/45 focus:outline-none focus:border-white transition-colors duration-150 resize-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      className="text-xs font-body font-medium text-rose-100 bg-rose-950/55 border border-rose-300/35 rounded-xl px-3.5 py-2"
                      role="alert"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-body font-light text-white/75">
                      Thông tin của bạn chỉ được dùng để lên kế hoạch tư vấn.
                    </span>

                    <button
                      type="submit"
                      className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium font-body inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Gửi yêu cầu tư vấn</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
