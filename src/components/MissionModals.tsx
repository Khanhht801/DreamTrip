import { ArrowUpRight, Check, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { FORM_NOTICE, IMAGE_NOTICE, TOUR_LIST, TOUR_OPTIONS, TOURS } from '../lib/tours';
import type { NavSection } from './Navbar';

export type ActiveModal =
  | null
  | { type: 'claim'; preselectedVoyage?: string }
  | { type: 'liftoff' }
  | { type: 'info'; section: Exclude<NavSection, 'home'> };

interface MissionModalsProps {
  modal: ActiveModal;
  videoUrl: string;
  onClose: () => void;
  onOpenClaim: () => void;
}

const SECTION_DETAILS: Record<Exclude<NavSection, 'home'>, {
  title: string; subtitle: string; items: Array<{ name: string; meta: string; description: string }>;
}> = {
  voyages: { title: 'Hành trình Việt Nam', subtitle: 'Lịch trình gợi ý, chưa mở bán; giá và ngày đi cần xác nhận.',
    items: TOUR_LIST.map((tour) => ({ name: tour.title, meta: `Khởi hành từ ${tour.departurePoint}`, description: tour.summary })) },
  worlds: { title: 'Điểm đến Việt Nam', subtitle: 'Cảm hứng từ thiên nhiên, di sản và văn hóa địa phương.',
    items: [TOURS.ninhBinh, TOURS.saPa, TOURS.phuQuoc].map((tour) => ({ name: tour.region, meta: tour.duration, description: tour.summary })) },
  innovation: { title: 'Thông tin dịch vụ', subtitle: 'Các hạng mục cần thống nhất trước khi đặt tour.', items: [
    { name: 'Phương tiện và điểm đón', meta: 'Theo lịch trình', description: 'Xác nhận điểm khởi hành, giờ đón và phương tiện. Vé máy bay hoặc tàu chỉ bao gồm khi báo giá ghi rõ.' },
    { name: 'Lưu trú và bữa ăn', meta: 'Theo báo giá', description: 'Thống nhất cơ sở lưu trú, hạng phòng, số bữa ăn, nhu cầu ăn riêng và phụ thu.' },
    { name: 'Điều kiện đặt dịch vụ', meta: 'Cần xác nhận', description: 'Đọc điều kiện thanh toán, đổi hoặc hủy và phương án khi thời tiết ảnh hưởng lịch trình.' },
  ] },
  'plan-launch': { title: 'Chuẩn bị trước chuyến đi', subtitle: 'Chủ động thông tin để có hành trình phù hợp.', items: [
    { name: 'Chọn ngày và điểm đến', meta: 'Lên kế hoạch', description: 'Xác định số khách, ngân sách và mức vận động phù hợp với nhóm.' },
    { name: 'Rà soát dịch vụ', meta: 'Trước khi đặt', description: 'Thống nhất lịch trình, giá, khoản bao gồm và phụ thu.' },
    { name: 'Chuẩn bị hành lý', meta: 'Trước ngày đi', description: 'Kiểm tra giấy tờ, thời tiết, điểm hẹn và hành trang cá nhân.' },
  ] },
};

export default function MissionModals({
  modal,
  videoUrl,
  onClose,
  onOpenClaim,
}: MissionModalsProps) {
  const [selectedVoyage, setSelectedVoyage] = useState<string>(TOURS.ninhBinh.title);
  const [cabinClass, setCabinClass] = useState('Khách sạn');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modal) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  useEffect(() => {
    if (modal?.type === 'liftoff') {
      setIsPlaying(true);
      setIsMuted(true);
    }
    if (modal?.type === 'claim') {
      setSubmitted(false);
      setError('');
      if (modal.preselectedVoyage) {
        setSelectedVoyage(modal.preselectedVoyage);
      }
    }
  }, [modal]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const togglePlay = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4 md:p-8"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
        >
          {modal.type === 'liftoff' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-slate-950 border border-white/20 shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/15 bg-slate-950/90">
                <div>
                  <h2 className="font-heading italic text-2xl text-white">
                    Cảm hứng cho những chuyến đi
                  </h2>
                  <p className="font-body text-xs text-white/70">
                    {IMAGE_NOTICE}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Đóng video"
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-video w-full bg-black">
                <video
                  ref={modalVideoRef}
                  src={videoUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="bg-slate-950/80 backdrop-blur-md border border-white/20 text-white rounded-full px-4 py-2 text-xs font-medium font-body inline-flex items-center gap-2 cursor-pointer hover:bg-slate-900 transition-colors"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Tạm dừng</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-current" />
                          <span>Phát</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                      className="bg-slate-950/80 backdrop-blur-md border border-white/20 text-white rounded-full p-2 cursor-pointer hover:bg-slate-900 transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      resetAndClose();
                      onOpenClaim();
                    }}
                    className="bg-white text-black rounded-full px-4 py-2 text-xs font-medium font-body inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/90 transition-colors"
                  >
                    <span>Tìm hiểu tour</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {modal.type === 'info' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-slate-950/90 backdrop-blur-xl border border-white/20 p-6 md:p-8 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-heading italic text-3xl md:text-4xl text-white leading-snug">
                    {SECTION_DETAILS[modal.section].title}
                  </h2>
                  <p className="font-body text-sm text-white/75 mt-1">
                    {SECTION_DETAILS[modal.section].subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Đóng chi tiết"
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="divide-y divide-white/10">
                {SECTION_DETAILS[modal.section].items.map((item) => (
                  <div key={item.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading italic text-xl text-white">
                        {item.name}
                      </h3>
                      <span className="font-body text-xs text-white/65 tabular-nums">
                        {item.meta}
                      </span>
                    </div>
                    <p className="font-body text-sm font-light text-white/80 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 text-sm font-body text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  Đóng
                </button>
                <button
                  type="button"
                  onClick={onOpenClaim}
                  className="bg-white text-black rounded-full px-5 py-2 text-sm font-medium font-body inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/90 transition-colors"
                >
                  <span>Tìm hiểu tour</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {modal.type === 'claim' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-slate-950/90 backdrop-blur-xl border border-white/20 p-6 md:p-8 text-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-heading italic text-3xl md:text-4xl text-white leading-snug">
                    Tìm hiểu hành trình
                  </h2>
                  <p className="font-body text-sm text-white/75 mt-1">
                    {FORM_NOTICE}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Đóng hộp thoại tìm hiểu tour"
                  className="h-10 w-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {submitted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto h-12 w-12 rounded-full bg-white text-black flex items-center justify-center mb-4">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading italic text-3xl text-white">
                    Bản xem trước yêu cầu
                  </h3>
                  <p className="font-body text-sm text-white/80 mt-2 max-w-sm mx-auto leading-relaxed">
                    {fullName}, bạn đang quan tâm đến{' '}
                    <span className="text-white font-medium">{selectedVoyage}</span>{' '}
                    với loại hình lưu trú mong muốn: {cabinClass}. Email đã nhập:{' '}
                    <span className="text-white font-medium">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-6 bg-white text-black rounded-full px-6 py-2.5 text-sm font-medium font-body cursor-pointer hover:bg-white/90 transition-colors"
                  >
                    Quay lại trang chính
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="voyage-select"
                      className="block font-body text-xs font-medium text-white/80 mb-1.5"
                    >
                      Chọn hành trình
                    </label>
                    <select
                      id="voyage-select"
                      value={selectedVoyage}
                      onChange={(e) => setSelectedVoyage(e.target.value)}
                      className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white focus:outline-none focus:border-white"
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
                    <span className="block font-body text-xs font-medium text-white/80 mb-1.5">
                      Loại hình lưu trú mong muốn
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {['Khách sạn', 'Homestay'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setCabinClass(tier)}
                          className={`rounded-2xl px-3.5 py-2.5 text-xs font-medium font-body border transition-colors cursor-pointer ${
                            cabinClass === tier
                              ? 'bg-white text-black border-white'
                              : 'bg-white/5 text-white/85 border-white/20 hover:bg-white/10'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="passenger-name"
                      className="block font-body text-xs font-medium text-white/80 mb-1.5"
                    >
                      Họ và tên
                    </label>
                    <input
                      id="passenger-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nguyễn Minh Anh"
                      className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="passenger-email"
                      className="block font-body text-xs font-medium text-white/80 mb-1.5"
                    >
                      Địa chỉ email
                    </label>
                    <input
                      id="passenger-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ban@email.com"
                      className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm font-body text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-body text-rose-300" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="px-4 py-2 text-sm font-body text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="bg-white text-black rounded-full px-5 py-2.5 text-sm font-medium font-body inline-flex items-center gap-1.5 cursor-pointer hover:bg-white/90 transition-colors"
                    >
                      <span>Xem trước yêu cầu</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
