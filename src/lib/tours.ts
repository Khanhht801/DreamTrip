export const TOUR_TITLES = {
  springShort: 'Dạo Bước Sông Hoa Anh Đào · 2 Ngày',
  springLong: 'Hành Trình Mùa Hoa & Hồ Gương · 7 Ngày',
  meadowShort: 'Băng Qua Đồng Cúc Trắng · 3 Ngày',
  meadowLong: 'Thám Hiểm Thung Lũng Núi Cao · 6 Ngày',
  cloudShort: 'Bình Minh Trên Sống Mây · 2 Ngày',
  cloudLong: 'Xuyên Đỉnh Mây Tới Hồ Gương · 8 Ngày',
  autumnShort: 'Nghỉ Dưỡng Hồ Gương Mùa Thu · 3 Ngày',
  autumnLong: 'Hành Trình Lá Vàng Bậc Thang · 6 Ngày',
} as const;

export const ALL_SEASONAL_TOURS = [
  { value: TOUR_TITLES.springShort, label: `${TOUR_TITLES.springShort} (Tháng 3 – 4 · Ngắn ngày)` },
  { value: TOUR_TITLES.springLong, label: `${TOUR_TITLES.springLong} (Tháng 3 – 4 · Dài ngày)` },
  { value: TOUR_TITLES.meadowShort, label: `${TOUR_TITLES.meadowShort} (Tháng 5 – 6 · Ngắn ngày)` },
  { value: TOUR_TITLES.meadowLong, label: `${TOUR_TITLES.meadowLong} (Tháng 5 – 6 · Dài ngày)` },
  { value: TOUR_TITLES.cloudShort, label: `${TOUR_TITLES.cloudShort} (Tháng 7 – 8 · Ngắn ngày)` },
  { value: TOUR_TITLES.cloudLong, label: `${TOUR_TITLES.cloudLong} (Tháng 7 – 8 · Dài ngày)` },
  { value: TOUR_TITLES.autumnShort, label: `${TOUR_TITLES.autumnShort} (Tháng 9 – 10 · Ngắn ngày)` },
  { value: TOUR_TITLES.autumnLong, label: `${TOUR_TITLES.autumnLong} (Tháng 9 – 10 · Dài ngày)` },
] as const;

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}₫`;
}
