import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';

interface ReflectionStory {
  id: string;
  quote: string;
  author: string;
  role: string;
  journey: string;
}

const STORIES: ReflectionStory[] = [
  {
    id: 'minh-thu',
    quote:
      'Khoảnh khắc sương sớm tan trên mặt hồ gương lúc sáu giờ giống như bước vào một bức ảnh tĩnh. Chẳng hề có tiếng động cơ ồn ào — chỉ có gió khẽ luồn qua tán hoa anh đào.',
    author: 'Nguyễn Minh Thư',
    role: 'Nhiếp ảnh gia kiến trúc, Hà Nội',
    journey: 'Thung Lũng Hoa Anh Đào · Mùa Xuân',
  },
  {
    id: 'quang-huy',
    quote:
      'Phần lớn các chuyến đi đều lấp đầy lịch trình bằng sự vội vã. Ở đây, phòng nghỉ mở thẳng ra hiên gỗ ngập nắng trên biển mây, và sau nhiều năm, tôi mới thấy thời gian thật sự chậm lại.',
    author: 'Trần Quang Huy',
    role: 'Kỹ sư thiết kế âm thanh, TP. Hồ Chí Minh',
    journey: 'Lòng Hồ Gương · Nghỉ dưỡng 4 ngày',
  },
  {
    id: 'lan-anh',
    quote:
      'Dạo bước trên triền cúc trắng khi tầng mây trôi ngay dưới đường chân trời làm thay đổi hoàn toàn cảm nhận của tôi về độ cao. Mọi thứ thật tĩnh lặng, thong dong và gần gũi với thiên nhiên.',
    author: 'Phạm Lan Anh',
    role: 'Họa sĩ minh họa thực vật, Đà Lạt',
    journey: 'Sống Mây Vàng · Đợt khởi hành mùa Thu',
  },
];

const BACKDROP_URL = '/src/assets/images/stories_sky_blossoms_1796532356178.jpg';

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const activeStory = STORIES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + STORIES.length) % STORIES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STORIES.length);
  };

  return (
    <section
      id="stories"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15 overflow-hidden"
    >
      {/* Soft blurred sky & cherry blossom backdrop promoted to its own GPU layer */}
      {!imageError && (
        <img
          src={BACKDROP_URL}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover scale-105 blur-[3px] transform-gpu z-0 pointer-events-none"
        />
      )}

      {/* Measured contrast scrim preserving sky-blue tone while keeping text crisp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/35 z-0 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50 z-0 pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="flex justify-center"
        >
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
            Cảm Nhận Du Khách
          </div>
        </motion.div>

        {/* Floating Sunlit Glass Quote Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
          className="mt-5 liquid-glass-strong rounded-[32px] p-7 sm:p-10 md:p-12 shadow-2xl"
        >
          <motion.blockquote
            key={activeStory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
          >
              <p className="font-heading italic font-medium text-xl sm:text-2xl md:text-[2.1rem] text-white leading-[1.35] tracking-[-0.01em] text-balance">
                “{activeStory.quote}”
              </p>

              <footer className="mt-8 pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <cite className="not-italic font-body text-sm sm:text-base font-medium text-white block">
                    {activeStory.author}
                  </cite>
                  <p className="font-body text-xs sm:text-sm font-light text-white/80 mt-0.5">
                    {activeStory.role}
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    {activeStory.journey}
                  </p>
                </div>

                {/* Pagination & Glass Prev/Next Controls */}
                <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                  <span className="font-body text-xs font-medium text-white/75 tabular-nums mr-1">
                    0{activeIndex + 1} / 0{STORIES.length}
                  </span>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Cảm nhận trước"
                    className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Cảm nhận tiếp theo"
                    className="liquid-glass h-10 w-10 rounded-full flex items-center justify-center text-white cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </footer>
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  );
}
