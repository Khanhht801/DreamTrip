import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';

interface SanctuaryFrame {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  story: string;
  coordinates: string;
  imageSrc: string;
  imageAlt: string;
  colClass: string;
  aspectClass: string;
}

const SANCTUARY_FRAMES: SanctuaryFrame[] = [
  {
    id: 'meadow',
    badge: 'Đồi Hoa Anh Đào · 1.840 m',
    title: 'Buổi Sáng Trên Đồng Cỏ',
    subtitle: 'Những hiên gỗ mở rộng giữa sắc hoa xuân và làn gió núi yên bình.',
    story:
      'Nằm trên sườn đồi đón nắng phương nam, Đồi Hoa Anh Đào chào đón du khách bằng bầu không khí trong lành, lối đi phủ đầy hoa dại và những đám mây trắng trôi chậm phía chân trời.',
    coordinates: '35.3606° B · Tầm nhìn quang đãng · Mùa xuân',
    imageSrc: '/src/assets/images/sanctuary_meadow_1796529975693.jpg',
    imageAlt:
      'Sườn đồi xanh ngập nắng điểm xuyết hoa anh đào hồng và hoa dại dưới tầng mây trắng',
    colClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'clouds',
    badge: 'Đài Ngắm Biển Mây · 3.120 m',
    title: 'Phía Trên Biển Mây Trắng',
    subtitle: 'Đỉnh núi đầy nắng nơi thung lũng xanh thẳm gặp gỡ biển mây bồng bềnh.',
    story:
      'Tọa lạc trên cao độ vượt hẳn lớp sương thung lũng, Đài Ngắm Biển Mây lưu giữ trọn vẹn ánh nắng vàng dịu dàng và không gian tĩnh lặng tuyệt đối suốt cả ngày.',
    coordinates: '36.1142° B · Sống núi cao · Nắng ấm cả ngày',
    imageSrc: '/src/assets/images/sanctuary_clouds_1796529976527.jpg',
    imageAlt:
      'Toàn cảnh sống núi đầy nắng với cây hoa anh đào nhìn xuống thung lũng xanh và biển mây trắng',
    colClass: 'md:col-span-5 md:mt-6',
    aspectClass: 'aspect-[16/10] md:aspect-[4/3]',
  },
];

const SANCTUARY_PILLARS = [
  {
    index: '01.',
    title: 'Nhịp đi thong thả',
    body: 'Các chuyến khởi hành luôn được canh đúng khung sáng nắng trong, gió êm để trọn vẹn cảm giác nghỉ ngơi.',
  },
  {
    index: '02.',
    title: 'Kiến trúc tràn ngập ánh sáng',
    body: 'Các lầu gỗ tuyết tùng và vách kính cong đón ánh sáng tự nhiên cùng khung cảnh mây trời vào tận phòng nghỉ.',
  },
  {
    index: '03.',
    title: 'Tôn trọng thiên nhiên nguyên bản',
    body: 'Mỗi điểm dừng chân đều gìn giữ vẹn nguyên những rặng anh đào, hồ nước trong và thảm hoa dại vùng cao.',
  },
];

interface SanctuarySectionProps {
  onClaimSpot: () => void;
}

export default function SanctuarySection({ onClaimSpot }: SanctuarySectionProps) {
  const [selectedFrame, setSelectedFrame] = useState<SanctuaryFrame | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedFrame) {
        setSelectedFrame(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFrame]);

  return (
    <section
      id="sanctuary"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/15 to-transparent"
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col items-center text-center"
        >
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-3">
            Không Gian Nghỉ Dưỡng
          </div>

          <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.4rem] text-foreground leading-[1.12] tracking-[-0.02em] max-w-3xl text-balance">
            Nơi chân trời hòa vào sắc mây, và mỗi chuyến đi bắt đầu trong tĩnh lặng.
          </h2>

          <p className="mt-4 text-sm md:text-base text-white/90 max-w-xl font-body font-light leading-relaxed">
            Vượt xa những lịch trình vội vã, chúng tôi tạo dựng những chốn dừng
            chân ngập nắng giữa tầng mây — nơi bạn thực sự hít thở khí trời trong
            lành và tận hưởng sự an yên.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 mt-8 md:mt-10 items-start">
          {SANCTUARY_FRAMES.map((frame, idx) => (
            <motion.article
              key={frame.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{
                duration: 0.95,
                delay: idx * 0.09,
                ease: LUXURY_EASE,
              }}
              className={frame.colClass}
            >
              <button
                type="button"
                onClick={() => setSelectedFrame(frame)}
                aria-label={`Khám phá ${frame.title}`}
                className={`group relative w-full ${frame.aspectClass} rounded-3xl overflow-hidden text-left cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white block`}
              >
                {!failedImages[frame.id] ? (
                  <img
                    src={frame.imageSrc}
                    alt={frame.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [frame.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-sky-300/40 via-sky-500/30 to-slate-700/40 flex items-center justify-center p-6">
                    <span className="font-heading italic text-2xl text-white">
                      {frame.title}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/10 transition-opacity duration-300 group-hover:from-black/70"
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="liquid-glass rounded-full px-3.5 py-1.5 text-xs font-medium text-white font-body whitespace-nowrap tabular-nums">
                    {frame.badge}
                  </span>

                  <span className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
                  <h3 className="font-heading italic font-medium text-2xl sm:text-3xl text-white leading-snug">
                    {frame.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-body font-light text-white/90 leading-snug max-w-md">
                    {frame.subtitle}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/25 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {SANCTUARY_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="space-y-2"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-body text-sm font-semibold text-white/85 tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-body text-base font-medium text-white">
                  {pillar.title}
                </h3>
              </div>
              <p className="font-body text-sm font-light text-white/85 leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedFrame && (
          <motion.div
            key="sanctuary-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={() => setSelectedFrame(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedFrame.title}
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
                  src={selectedFrame.imageSrc}
                  alt={selectedFrame.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/20"
                />
                <button
                  type="button"
                  onClick={() => setSelectedFrame(null)}
                  aria-label="Đóng xem trước"
                  className="absolute top-4 right-4 liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
                <span className="absolute top-4 left-4 liquid-glass rounded-full px-3.5 py-1.5 text-xs font-medium text-white font-body tabular-nums">
                  {selectedFrame.badge}
                </span>
              </div>

              <div className="p-6 md:p-8">
                <p className="font-body text-xs text-white/65 tracking-wide tabular-nums">
                  {selectedFrame.coordinates}
                </p>
                <h3 className="font-heading italic font-medium text-3xl md:text-4xl text-white mt-1 leading-snug">
                  {selectedFrame.title}
                </h3>
                <p className="font-body text-sm md:text-base font-light text-white/85 mt-3 leading-relaxed">
                  {selectedFrame.story}
                </p>

                <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedFrame(null)}
                    className="px-4 py-2 text-sm font-body text-white/80 hover:text-white transition-colors cursor-pointer"
                  >
                    Đóng
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFrame(null);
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
