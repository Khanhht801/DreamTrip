import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export type NavSection = 'home' | 'voyages' | 'worlds' | 'innovation' | 'plan-launch';

interface NavbarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  onClaimSpot: () => void;
}

const NAV_ITEMS: Array<{ id: NavSection; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'voyages', label: 'Hành trình' },
  { id: 'worlds', label: 'Điểm đến' },
  { id: 'innovation', label: 'Dịch vụ' },
  { id: 'plan-launch', label: 'Chuẩn bị' },
];

export default function Navbar({
  activeSection,
  onSelectSection,
  onClaimSpot,
}: NavbarProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10"
    >
      <div className="content-shell flex items-center justify-between gap-4">
        {/* Bên trái: Biểu trưng DreamTrip */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('home');
          }}
          aria-label="DreamTrip Trang chủ"
          className="relative h-12 w-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-[#32597a] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {!logoError ? (
            <img
              src="/images/logo.jpeg"
              alt="Biểu trưng DreamTrip"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 w-12 object-cover scale-[1.35]"
            />
          ) : (
            <svg
              viewBox="0 0 40 40"
              className="h-7 w-7 text-white"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.75" opacity="0.7" />
              <path d="M20 7L27 29L20 24.5L13 29L20 7Z" fill="currentColor" />
            </svg>
          )}
        </a>

        {/* Ở giữa (desktop): thanh điều hướng kính mờ */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-1 liquid-glass rounded-full px-2 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-2 text-sm font-medium text-foreground/90 font-body whitespace-nowrap shrink-0 rounded-full transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive ? 'text-white' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onClaimSpot}
            className="bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ml-1 cursor-pointer transition-colors duration-200 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Tìm hiểu tour</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>

        {/* Khoảng cân bằng desktop / CTA mobile */}
        <div className="hidden lg:block w-12 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={onClaimSpot}
          className="lg:hidden min-h-11 bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium font-body inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-white/90"
        >
          <span>Tìm hiểu tour</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </motion.header>
  );
}
