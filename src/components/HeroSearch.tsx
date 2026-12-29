import { ArrowRight, Search } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { TOUR_LIST } from '../lib/tours';

function normalizeSearch(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
}

interface HeroSearchProps {
  onSelectTour: (tourName: string) => void;
}

export default function HeroSearch({ onSelectTour }: HeroSearchProps) {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const searchTerms = normalizeSearch(submittedQuery ?? '').split(/\s+/).filter(Boolean);
  const results = TOUR_LIST.filter((tour) => {
    const text = normalizeSearch(`${tour.title} ${tour.region} ${tour.summary}`);
    return searchTerms.every((term) => text.includes(term));
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmittedQuery(query.trim());
  };

  return (
    <div className="mt-6 w-full max-w-3xl text-left font-body">
      <form
        role="search"
        aria-label="Tìm kiếm hành trình"
        onSubmit={handleSubmit}
        className="liquid-glass-strong flex min-h-16 items-center gap-2 rounded-full border border-white/65 p-2 pl-4 sm:min-h-[72px] sm:gap-4 sm:pl-7 focus-within:ring-2 focus-within:ring-white/70 focus-within:ring-offset-2 focus-within:ring-offset-transparent"
      >
        <Search className="h-5 w-5 shrink-0 text-white sm:h-7 sm:w-7" aria-hidden="true" />
        <label htmlFor="hero-destination" className="sr-only">Bạn muốn đi đâu?</label>
        <input
          id="hero-destination"
          type="search"
          name="destination"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSubmittedQuery(null);
          }}
          placeholder="Bạn muốn đi đâu?"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-white outline-none placeholder:text-white/95 sm:text-xl"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-12 sm:px-6 sm:text-lg"
        >
          Tìm kiếm
          <ArrowRight className="hidden h-5 w-5 sm:block" aria-hidden="true" />
        </button>
      </form>

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {submittedQuery !== null && `Tìm thấy ${results.length} hành trình${submittedQuery ? ` cho ${submittedQuery}` : ''}.`}
      </div>
      {submittedQuery !== null && (
        <div className="liquid-glass-strong mt-3 rounded-3xl p-4 sm:p-5">
          <p className="text-sm text-white/90">
            {results.length > 0
              ? `${results.length} hành trình${submittedQuery ? ` cho “${submittedQuery}”` : ' gợi ý cho bạn'}`
              : `Chưa tìm thấy hành trình cho “${submittedQuery}”. Thử Ninh Bình, Sa Pa hoặc Phú Quốc, hoặc nhận tư vấn bên dưới.`}
          </p>
          {results.length > 0 && (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {results.map((tour) => (
                <li key={tour.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTour(tour.title)}
                    className="flex h-full w-full cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white/10 p-3 text-left transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>
                      <span className="block text-sm font-medium text-white">{tour.title}</span>
                      <span className="mt-1 block text-xs text-white/80">{tour.region} · Nhận tư vấn</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
