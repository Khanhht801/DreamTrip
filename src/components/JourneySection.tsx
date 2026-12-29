import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LUXURY_EASE, LUXURY_VIEWPORT } from '../lib/motionConfig';

interface JourneyStep {
  number: string;
  timing: string;
  title: string;
  summary: string;
  detailTitle: string;
  checklist: string[];
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    timing: 'Trước 4 tuần',
    title: 'Thăm Khám & Tư Vấn',
    summary:
      'Kiểm tra sức khỏe nhẹ nhàng và định hướng thích ứng độ cao theo thể trạng riêng, hoàn toàn không yêu cầu tập luyện nặng.',
    detailTitle: 'Thiết Lập Nhịp Đi Phù Hợp',
    checklist: [
      'Trao đổi riêng về độ cao cùng bác sĩ đồng hành của chuyến đi',
      'Điều chỉnh nhịp di chuyển khớp với khung thời tiết mùa bạn chọn',
      'Điều phối riêng xe đưa đón từ bờ biển và nơi lưu trú trước khởi hành',
    ],
  },
  {
    number: '02',
    timing: 'Trước 2 tuần',
    title: 'Gặp Gỡ & Xem Lộ Trình',
    summary:
      'Làm quen với trưởng đoàn và các bạn đồng hành để xem trước cung đường qua thung lũng, hồ gương và sống mây.',
    detailTitle: 'Rà Soát Cung Đường & Thời Tiết',
    checklist: [
      'Cập nhật dự báo tầm nhìn thực tế tại Đồi Hoa và Lòng Hồ Gương',
      'Trải nghiệm trước không gian khoang kính và nội thất tại nhà chờ',
      'Chốt thực đơn theo mùa và sở thích trà đạo cho suốt hành trình',
    ],
  },
  {
    number: '03',
    timing: 'Trước 48 giờ',
    title: 'Chuẩn Bị Trang Phục & Nghỉ Đêm',
    summary:
      'Nhận trang phục nhẹ thoáng chuyên dụng và nghỉ ngơi tại nhà gỗ ven hồ trong đêm trước giờ bình minh khởi hành.',
    detailTitle: 'Một Đêm Tĩnh Lặng Bên Hồ',
    checklist: [
      'Trang phục may đo gọn nhẹ, giữ ấm tốt khi lên các tầng mây cao',
      'Nghỉ đêm yên ả bên bến gỗ trong lúc sương sớm còn giăng mặt hồ',
      'Hành lý được chuyển thẳng về phòng Kính Toàn Cảnh của bạn',
    ],
  },
  {
    number: '04',
    timing: 'Sáng khởi hành',
    title: 'Cất Cánh Êm Ái',
    summary:
      'Lên khoang dọc cầu gỗ lúc rạng đông khi hệ thống đẩy tĩnh lặng đưa bạn nhẹ nhàng vươn lên bầu trời quang đãng.',
    detailTitle: 'Đón Bình Minh Tại Bến Alpha',
    checklist: [
      'Dạo bộ ven hồ tới bến khởi hành trước giờ cất cánh 90 phút',
      'Khoang kính toàn cảnh cách âm êm dịu từ mọi vị trí ghế ngồi',
      'Thưởng thức trà sớm khi hành trình chạm tới biển mây trắng xóa',
    ],
  },
];

interface JourneySectionProps {
  onClaimSpot: () => void;
}

export default function JourneySection({ onClaimSpot }: JourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = JOURNEY_STEPS[activeIndex];

  return (
    <section
      id="journey"
      className="scroll-section relative z-10 bg-background text-foreground py-12 md:py-16 px-6 md:px-12 lg:px-16 border-t border-white/15"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block mb-3">
              Quy Trình Khởi Hành
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Từ Ngày Chuẩn Bị Tới Giờ Cất Cánh
            </h2>
          </div>

          <p className="text-sm md:text-base text-white/85 max-w-sm font-body font-light leading-relaxed">
            Mỗi chuyến đi diễn ra theo nhịp chậm rãi — bốn bước nhẹ nhàng từ
            khâu chuẩn bị đến buổi sáng vượt mây.
          </p>
        </motion.div>

        {/* 4-Column Numbered Editorial Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/25">
          {JOURNEY_STEPS.map((step, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <motion.button
                key={step.number}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={LUXURY_VIEWPORT}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                className={`group text-left p-5 md:p-6 border-b border-white/20 lg:border-b-0 lg:border-r lg:last:border-r-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${
                  isSelected ? 'bg-white/12' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-body font-semibold text-4xl md:text-5xl text-white/95 tabular-nums leading-none tracking-[-0.03em]">
                    {step.number}
                  </span>
                  <span className="text-xs font-body text-white/70 tracking-wide whitespace-nowrap">
                    {step.timing}
                  </span>
                </div>

                <h3 className="mt-5 font-body text-lg font-medium text-white">
                  {step.title}
                </h3>

                <p className="mt-2 font-body text-sm font-light text-white/85 leading-relaxed">
                  {step.summary}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Selected Step Details Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="mt-6 rounded-3xl liquid-glass p-6 md:p-7"
        >
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: LUXURY_EASE }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
              <div className="max-w-2xl">
                <p className="text-xs font-body font-medium text-white/75 tracking-wide tabular-nums">
                  Bước {activeStep.number} · {activeStep.timing}
                </p>
                <h3 className="font-heading italic font-medium text-2xl sm:text-3xl text-white mt-1 leading-snug">
                  {activeStep.detailTitle}
                </h3>

                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                  {activeStep.checklist.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.08,
                        ease: 'easeOut',
                      }}
                      className="text-xs sm:text-sm font-body font-light text-white/90 leading-snug"
                    >
                      <span className="font-body font-semibold text-white/65 mr-1.5 tabular-nums">
                        0{i + 1}.
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={onClaimSpot}
                className="bg-white text-black rounded-full px-5 py-2.5 text-sm font-medium font-body inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer transition-colors duration-150 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Bắt đầu bước {activeStep.number}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
