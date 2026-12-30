import { Check, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getLenisInstance } from '../lib/smoothScroll';

type DepartureFilter = 'all' | 'short' | 'long';

interface DeparturePickerProps {
  open: boolean;
  onClose: () => void;
  filter: DepartureFilter;
  filters: Array<{ id: DepartureFilter; label: string }>;
  onFilterChange: (filter: DepartureFilter) => void;
  departures: Array<{ id: string; tourTitle: string; duration: string }>;
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function DeparturePicker({
  open, onClose, filter, filters, onFilterChange, departures, selectedId, onSelect,
}: DeparturePickerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const lenis = getLenisInstance();
    const wasStopped = lenis?.isStopped;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    lenis?.stop();
    document.body.style.overflow = 'hidden';

    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) closeRef.current();
    };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (!wasStopped) lenis?.start();
    };
  }, [open]);

  return createPortal(
    <dialog
      ref={dialogRef}
      id="departure-picker"
      aria-labelledby="departure-picker-title"
      className="departure-picker"
      data-lenis-prevent
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)');
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex min-h-0 flex-col overflow-hidden">
        <div className="shrink-0 px-5 pt-3 pb-4">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/45" aria-hidden="true" />
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 id="departure-picker-title" className="font-heading text-2xl font-medium italic text-white">Chọn chuyến đi</h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chọn chuyến đi"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div role="group" aria-label="Lọc lịch khởi hành theo thời lượng" className="grid grid-cols-3 gap-1 rounded-full border border-white/25 bg-white/10 p-1">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => onFilterChange(item.id)}
                className={`min-h-11 cursor-pointer rounded-full px-2 py-2 text-xs font-medium font-body focus-visible:outline-2 focus-visible:outline-white ${filter === item.id ? 'bg-white text-slate-900' : 'text-white hover:bg-white/10'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-3 pb-4" role="group" aria-label="Danh sách chuyến đi">
          {departures.map((departure) => (
            <button
              key={departure.id}
              type="button"
              aria-pressed={departure.id === selectedId}
              onClick={() => onSelect(departure.id)}
              className={`flex min-h-20 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-4 py-4 text-left font-body focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white ${departure.id === selectedId ? 'border-white/40 bg-white/20' : 'border-transparent hover:bg-white/10'}`}
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-relaxed text-white">{departure.tourTitle}</span>
                <span className="mt-1 block text-xs text-white/80">{departure.duration}</span>
              </span>
              {departure.id === selectedId && <Check className="h-5 w-5 shrink-0 text-white" aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>
    </dialog>,
    document.body
  );
}
