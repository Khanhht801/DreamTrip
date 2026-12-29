import { ArrowUpRight, Check, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { ALL_SEASONAL_TOURS, TOUR_TITLES } from '../lib/tours';
import type { NavSection } from './Navbar';

export type ActiveModal =
  | null
  | { type: 'claim'; preselectedVoyage?: string }
  | { type: 'liftoff' }
  | { type: 'info'; section: Exclude<NavSection, 'home'> };

interface MissionModalsProps {
  modal: ActiveModal;
  videoUrl: string;
  posterUrl: string;
  onClose: () => void;
  onOpenClaim: () => void;
}

const SECTION_DETAILS: Record<
  Exclude<NavSection, 'home'>,
  {
    title: string;
    subtitle: string;
    items: Array<{ name: string; meta: string; description: string }>;
  }
> = {
  voyages: {
    title: 'Các hành trình nổi bật 2026',
    subtitle: 'Những tuyến du lịch nghỉ dưỡng và khám phá theo mùa khởi hành từ Thung lũng Meridian.',
    items: [
      {
        name: TOUR_TITLES.springShort,
        meta: 'Tháng 3 – 4 · 3 ngày 2 đêm · Tối đa 8 khách',
        description:
          'Chuyến đi cuối tuần thư thái dọc bờ sông rợp bóng hoa anh đào nở rộ, nghỉ tại lầu gỗ ven suối.',
      },
      {
        name: TOUR_TITLES.springLong,
        meta: 'Tháng 3 – 4 · 7 ngày 6 đêm · Tối đa 12 khách',
        description:
          'Hành trình trọn vẹn kết nối thung lũng hoa anh đào, chèo xuồng gỗ qua hồ gương và nghỉ tại nhà gỗ tuyết tùng.',
      },
      {
        name: TOUR_TITLES.cloudLong,
        meta: 'Tháng 7 – 8 · 8 ngày 7 đêm · Tối đa 10 khách',
        description:
          'Băng qua sống núi cao 3.040m trên biển mây trắng sáng rực và hạ xuống lòng hồ yên ả giữa rừng thông.',
      },
    ],
  },
  worlds: {
    title: 'Các miền cảnh quan',
    subtitle: 'Ba vùng địa hình đặc trưng được chọn lọc cho trải nghiệm thiên nhiên yên tĩnh.',
    items: [
      {
        name: 'Thung Lũng Sông Hoa Anh Đào',
        meta: 'Cao độ 1.420 m',
        description:
          'Lối mòn lát đá chạy dọc dòng sông băng trong vắt, rợp bóng anh đào hồng mỗi độ xuân về.',
      },
      {
        name: 'Lòng Hồ Gương Núi Cao',
        meta: 'Cao độ 2.180 m',
        description:
          'Mặt hồ phẳng lặng phản chiếu nguyên vẹn mây trắng, đỉnh núi tuyết và các căn nhà gỗ ven bờ.',
      },
      {
        name: 'Sống Mây Nắng Vàng',
        meta: 'Cao độ 3.040 m',
        description:
          'Đường sống núi đầy cỏ hoa nằm phía trên lớp sương mù, đón ánh nắng suốt từ bình minh tới hoàng hôn.',
      },
    ],
  },
  innovation: {
    title: 'Dịch vụ & Tiêu chuẩn lưu trú',
    subtitle: 'Đồng hành cùng các thương hiệu lưu trú thủ công Aeon, Vela, Apex, Orbit và Zeno.',
    items: [
      {
        name: 'Kiến trúc gỗ tuyết tùng & kính toàn cảnh',
        meta: 'Ánh sáng tự nhiên 270°',
        description:
          'Các khu nghỉ dưỡng và nhà quan sát mở rộng tầm nhìn thẳng ra biển mây và mặt hồ phẳng lặng.',
      },
      {
        name: 'Bồn tắm gỗ Hinoki & trà đạo vùng cao',
        meta: 'Chăm sóc thủ công',
        description:
          'Trải nghiệm ngâm mình thư giãn bên hiên gỗ hướng núi cùng thực đơn trà và nông sản theo mùa.',
      },
      {
        name: 'Cam kết linh hoạt theo thời tiết',
        meta: 'Hỗ trợ đổi lịch miễn phí',
        description:
          'Chủ động dời sang đợt nắng đẹp gần nhất nếu tầm nhìn thung lũng không đạt điều kiện lý tưởng.',
      },
    ],
  },
  'plan-launch': {
    title: 'Chuẩn bị trước chuyến đi',
    subtitle: 'Bốn bước nhẹ nhàng từ tư vấn lộ trình đến sáng khởi hành giữa màn sương.',
    items: [
      {
        name: '01. Trao đổi & thiết kế lộ trình',
        meta: 'Trước 4 tuần',
        description:
          'Tư vấn nhịp độ di chuyển, độ cao phù hợp và thực đơn cá nhân hóa theo nhu cầu của từng đoàn.',
      },
      {
        name: '02. Dự báo mùa hoa & trang bị',
        meta: 'Trước 2 tuần',
        description:
          'Cập nhật lịch nở hoa, thời tiết sống mây và hướng dẫn mang theo trang phục gọn nhẹ.',
      },
      {
        name: '03. Đón tại bến & khởi hành',
        meta: 'Ngày khởi hành',
        description:
          'Xe đưa đón riêng đến bến gỗ ven hồ, nhận phòng nghỉ nhẹ trước khi bắt đầu hành trình chính.',
      },
    ],
  },
};

export default function MissionModals({
  modal,
  videoUrl,
  posterUrl,
  onClose,
  onOpenClaim,
}: MissionModalsProps) {
  const [selectedVoyage, setSelectedVoyage] = useState<string>(TOUR_TITLES.springShort);
  const [cabinClass, setCabinClass] = useState('Phòng Kính Toàn Cảnh');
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
                    Thước phim hành trình trên tầng mây
                  </h2>
                  <p className="font-body text-xs text-white/70">
                    Cảnh quay toàn cảnh · Thung lũng Meridian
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
                  poster={posterUrl}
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
                    <span>Đặt chỗ</span>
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
                  <span>Đặt chỗ ngay</span>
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
                    Giữ chỗ hành trình
                  </h2>
                  <p className="font-body text-sm text-white/75 mt-1">
                    Đăng ký ưu tiên cho các đợt khởi hành mùa đẹp nhất năm 2026.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Đóng hộp thoại đặt chỗ"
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
                    Đã ghi nhận yêu cầu giữ chỗ
                  </h3>
                  <p className="font-body text-sm text-white/80 mt-2 max-w-sm mx-auto leading-relaxed">
                    Cảm ơn {fullName}. Chúng tôi đã ghi nhận yêu cầu ưu tiên cho{' '}
                    <span className="text-white font-medium">{selectedVoyage}</span>{' '}
                    ({cabinClass}) và sẽ gửi lịch trình chi tiết qua{' '}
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
                      {ALL_SEASONAL_TOURS.map((tour) => (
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
                      Hạng phòng lưu trú
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {['Phòng Kính Toàn Cảnh', 'Phòng Gỗ Tiêu Chuẩn'].map((tier) => (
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
                      <span>Xác nhận giữ chỗ</span>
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
