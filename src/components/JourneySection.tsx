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
  { number: '01', timing: 'Khi bắt đầu lên kế hoạch', title: 'Chọn điểm đến', summary: 'Xác định nơi muốn đến, số ngày, số khách và mức ngân sách dự kiến.', detailTitle: 'Nhu cầu của nhóm', checklist: ['Chọn điểm khởi hành và ngày đi dự kiến', 'Trao đổi về trẻ em, người cao tuổi và mức vận động', 'Ghi lại nhu cầu ăn uống và lưu trú'] },
  { number: '02', timing: 'Trước khi đặt dịch vụ', title: 'Thống nhất lịch trình', summary: 'Rà soát tuyến đi, phương tiện và dịch vụ trước khi quyết định.', detailTitle: 'Thông tin cần xác nhận', checklist: ['Kiểm tra thời gian di chuyển giữa các điểm', 'Xác nhận giá, khoản bao gồm và phụ thu', 'Đọc điều kiện thanh toán, đổi và hủy'] },
  { number: '03', timing: 'Trước ngày khởi hành', title: 'Chuẩn bị hành trang', summary: 'Kiểm tra giấy tờ, hành lý và thời tiết phù hợp với chuyến đi.', detailTitle: 'Danh sách chuẩn bị', checklist: ['Mang giấy tờ theo yêu cầu của phương tiện và nơi lưu trú', 'Chuẩn bị trang phục, giày và đồ che mưa phù hợp', 'Lưu thông tin liên hệ điều hành được cung cấp khi xác nhận'] },
  { number: '04', timing: 'Ngày khởi hành', title: 'Bắt đầu chuyến đi', summary: 'Có mặt tại điểm hẹn theo thời gian đã thống nhất và kiểm tra hành lý.', detailTitle: 'Sẵn sàng lên đường', checklist: ['Kiểm tra lại giờ đón và điểm hẹn', 'Tuân thủ hướng dẫn an toàn tại mỗi điểm tham quan', 'Tôn trọng văn hóa, người dân và cảnh quan địa phương'] },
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
              Chuẩn bị chuyến đi
            </div>
            <h2 className="font-heading italic font-medium text-3xl sm:text-5xl md:text-[3.35rem] text-foreground leading-[1.12] tracking-[-0.02em] text-balance">
              Từ ý tưởng đến ngày lên đường
            </h2>
          </div>

          <p className="text-sm md:text-base text-white/85 max-w-sm font-body font-light leading-relaxed">
            Bốn bước để chuẩn bị một chuyến đi Việt Nam phù hợp với nhu cầu,
            thời gian và nhịp di chuyển của bạn.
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
                <span>Chuẩn bị yêu cầu tư vấn</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
