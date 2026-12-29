// Editorial suggestions, not confirmed departures or offers for sale.
export const CONTENT_NOTICE = 'Lịch trình gợi ý, chưa mở bán. Giá, ngày khởi hành và dịch vụ cần được xác nhận riêng.';
export const IMAGE_NOTICE = 'Ảnh và video minh họa ý tưởng, chưa phải hình ảnh xác thực của điểm đến hoặc nơi lưu trú.';
export const PRICE_LABEL = 'Liên hệ tư vấn';
export const FORM_NOTICE = 'Biểu mẫu chỉ cho xem trước yêu cầu trên thiết bị này, chưa gửi thông tin và chưa xác nhận đặt tour.';

export interface ItineraryLeg {
  dayLabel: string;
  title: string;
  elevationMeta: string;
  morning: string;
  afternoon: string;
  eveningStay: string;
}

export interface VietnamTour {
  id: string;
  category: 'short' | 'long';
  categoryLabel: string;
  title: string;
  region: string;
  duration: string;
  days: number;
  nights: number;
  departurePoint: string;
  groupSize: string;
  pace: string;
  tariff: string;
  summary: string;
  stayName: string;
  imageSrc: string;
  imageAlt: string;
  itinerary: ItineraryLeg[];
}

type DayInput = [title: string, morning: string, afternoon: string];

function defineTour(
  id: string, name: string, region: string, departurePoint: string,
  pace: string, summary: string, stayName: string, image: string, days: DayInput[],
): VietnamTour {
  const nights = days.length - 1;
  const category = days.length <= 3 ? 'short' : 'long';
  return {
    id, title: `${name} · ${days.length} ngày ${nights} đêm`, region, departurePoint,
    category, categoryLabel: `${category === 'short' ? 'Ngắn ngày' : 'Dài ngày'} · ${days.length} ngày`,
    days: days.length, nights, duration: `${days.length} ngày / ${nights} đêm`,
    groupSize: 'Theo nhu cầu nhóm', pace, tariff: PRICE_LABEL, summary, stayName,
    imageSrc: `/src/assets/images/${image}.jpg`,
    imageAlt: 'Ảnh minh họa phong cảnh, không đại diện cho địa điểm hoặc dịch vụ trong tour',
    itinerary: days.map(([title, morning, afternoon], index) => ({
      dayLabel: `Ngày ${String(index + 1).padStart(2, '0')}`, title, morning, afternoon,
      elevationMeta: `Lịch trình gợi ý · Khởi hành từ ${departurePoint}`,
      eveningStay: index === nights ? 'Kết thúc tại điểm hẹn; giờ trả khách cần xác nhận.' : `${stayName} · Cơ sở và hạng phòng cần xác nhận.`,
    })),
  };
}

export const TOURS = {
  ninhBinh: defineTour('ninh-binh-2n1d', 'Ninh Bình – Tràng An và cố đô', 'Ninh Bình', 'Hà Nội', 'Nhẹ nhàng · Có đi bộ',
    'Gợi ý chuyến đi ngắn kết hợp cảnh quan núi đá vôi Tràng An, dấu tích cố đô Hoa Lư và khoảng nghỉ giữa thiên nhiên Ninh Bình.',
    'Khách sạn hoặc homestay tại Ninh Bình', 'tour_blossom_footpath_1796613063815', [
      ['Hà Nội – Hoa Lư', 'Di chuyển từ Hà Nội đến Ninh Bình theo điểm hẹn đã thống nhất.', 'Tham quan khu di tích cố đô Hoa Lư, nhận phòng và nghỉ ngơi.'],
      ['Tràng An – Hà Nội', 'Đi thuyền tham quan Tràng An; tuyến thuyền tùy điều kiện vận hành.', 'Dùng bữa, trả phòng và trở về Hà Nội.'],
    ]),
  daLat: defineTour('da-lat-3n2d', 'Đà Lạt – Cao nguyên và cà phê', 'Đà Lạt', 'Đà Lạt', 'Nhẹ nhàng · Nghỉ dưỡng',
    'Dành thời gian cho những con đường cao nguyên, không gian cà phê và hồ Tuyền Lâm. Lịch trình có khoảng nghỉ để bạn khám phá Đà Lạt theo nhịp riêng.',
    'Khách sạn hoặc homestay tại Đà Lạt', 'tour_meadow_lodge_1796613064577', [
      ['Làm quen với Đà Lạt', 'Đón khách tại điểm hẹn ở Đà Lạt theo lịch đến của nhóm.', 'Dạo quanh hồ Xuân Hương và nghỉ tại một quán cà phê địa phương.'],
      ['Tuyền Lâm và cà phê', 'Tham quan khu vực hồ Tuyền Lâm, chọn lối đi phù hợp thể lực.', 'Tìm hiểu cà phê địa phương theo lịch tiếp đón của cơ sở.'],
      ['Buổi sáng thong thả', 'Tự do dạo phố và mua đặc sản phù hợp sở thích.', 'Trả phòng, kết thúc tại điểm hẹn ở Đà Lạt.'],
    ]),
  saPa: defineTour('sa-pa-3n2d', 'Sa Pa – Bản làng và thung lũng', 'Sa Pa', 'Hà Nội', 'Vừa phải · Đi bộ theo thể lực',
    'Khám phá thung lũng Mường Hoa và tìm hiểu đời sống bản làng. Các đoạn đi bộ được điều chỉnh theo thời tiết, sức khỏe và sự đồng thuận của cộng đồng.',
    'Khách sạn hoặc homestay tại Sa Pa', 'season_cloud_sea_1796612567827', [
      ['Hà Nội – Sa Pa', 'Khởi hành từ Hà Nội bằng phương tiện đã thống nhất.', 'Đến Sa Pa, nhận phòng và nghỉ sau chặng đường dài.'],
      ['Thung lũng Mường Hoa', 'Khám phá thung lũng cùng người hướng dẫn, chọn cung đi bộ phù hợp.', 'Tìm hiểu sinh hoạt bản làng; xin phép trước khi chụp ảnh người dân.'],
      ['Sa Pa – Hà Nội', 'Dạo quanh trung tâm Sa Pa hoặc nghỉ tại nơi lưu trú.', 'Trả phòng và trở về Hà Nội theo lịch xe đã xác nhận.'],
    ]),
  taXua: defineTour('ta-xua-3n2d', 'Tà Xùa – Săn mây và nhịp sống vùng cao', 'Tà Xùa · Sơn La', 'Hà Nội', 'Vừa phải · Đường núi và đi bộ',
    'Dành thời gian cho cảnh quan núi rừng Tà Xùa, tìm hiểu nhịp sống địa phương và đón bình minh khi thời tiết phù hợp. Khả năng gặp biển mây phụ thuộc điều kiện thực tế, không được cam kết trước.',
    'Homestay hoặc nhà nghỉ tại Tà Xùa', 'horizon_golden_ridge_1796531686408', [
      ['Hà Nội – Tà Xùa', 'Khởi hành từ Hà Nội bằng phương tiện đã thống nhất; có thời gian nghỉ trên đường.', 'Đến Tà Xùa, nhận phòng, nghỉ ngơi và tham khảo điều kiện thời tiết cho ngày tiếp theo.'],
      ['Bình minh và cảnh quan vùng cao', 'Đón bình minh tại điểm ngắm cảnh được lựa chọn theo thời tiết và điều kiện đường đi; không cam kết có biển mây.', 'Dạo bộ cung ngắn phù hợp thể lực, tìm hiểu sinh hoạt địa phương theo lịch tiếp đón.'],
      ['Tà Xùa – Hà Nội', 'Nghỉ ngơi, thưởng thức đồ uống địa phương và trả phòng; giờ đi được thống nhất với nhóm.', 'Di chuyển trở về Hà Nội, kết thúc tại điểm hẹn.'],
    ]),
  phuQuoc: defineTour('phu-quoc-3n2d', 'Phú Quốc – Kỳ nghỉ biển đảo', 'Phú Quốc', 'Phú Quốc', 'Nhẹ nhàng · Nghỉ dưỡng',
    'Kết hợp nghỉ biển, tìm hiểu sản vật địa phương và thời gian tự do. Hoạt động trên biển chỉ thực hiện khi điều kiện an toàn cho phép.',
    'Khách sạn hoặc resort tại Phú Quốc', 'tour_lakeside_canoe_1796613063989', [
      ['Chào Phú Quốc', 'Đón khách tại điểm hẹn trên đảo theo lịch đến của nhóm.', 'Nhận phòng và tự do nghỉ ngơi bên biển.'],
      ['Sản vật và nhịp sống đảo', 'Tìm hiểu nghề làm nước mắm hoặc vườn tiêu theo lịch tiếp đón.', 'Tự do nghỉ biển; phương án tham quan điều chỉnh theo thời tiết.'],
      ['Buổi sáng trên đảo', 'Thư giãn tại nơi lưu trú hoặc chọn điểm tham quan gần.', 'Trả phòng và kết thúc tại điểm hẹn trên đảo.'],
    ]),
  northernHeritage: defineTour('di-san-mien-bac-5n4d', 'Hà Nội – Ninh Bình – Hạ Long', 'Hà Nội · Ninh Bình · Hạ Long', 'Hà Nội', 'Cân bằng · Di chuyển liên tỉnh',
    'Kết nối văn hóa Hà Nội, núi đá vôi Ninh Bình và cảnh quan vịnh Hạ Long. Chương trình đi vịnh và loại tàu được xác nhận trước khi đặt dịch vụ.',
    'Khách sạn theo từng điểm dừng', 'tour_lakeside_canoe_1796613063989', [
      ['Khám phá Hà Nội', 'Gặp đoàn tại Hà Nội, tìm hiểu khu phố cổ.', 'Tham quan Văn Miếu hoặc điểm văn hóa theo lịch mở cửa.'],
      ['Hà Nội – Ninh Bình', 'Di chuyển đến Ninh Bình, tham quan cố đô Hoa Lư.', 'Nhận phòng, nghỉ ngơi và khám phá ẩm thực địa phương.'],
      ['Tràng An – Hạ Long', 'Tham quan Tràng An bằng thuyền theo tuyến được bố trí.', 'Di chuyển đến Hạ Long và nhận phòng.'],
      ['Một ngày bên vịnh', 'Tham quan vịnh bằng tàu theo tuyến được cấp phép và điều kiện vận hành.', 'Tiếp tục chương trình đã xác nhận, trở về nơi lưu trú trên bờ.'],
      ['Hạ Long – Hà Nội', 'Nghỉ ngơi và tự do khám phá gần khách sạn.', 'Trả phòng, trở về Hà Nội và kết thúc hành trình.'],
    ]),
  centralHeritage: defineTour('di-san-mien-trung-5n4d', 'Huế – Đà Nẵng – Hội An', 'Huế · Đà Nẵng · Hội An', 'Huế', 'Cân bằng · Văn hóa và nghỉ biển',
    'Hành trình gợi ý từ di sản Huế đến biển Đà Nẵng và phố cổ Hội An, dành thời gian cho ẩm thực và nhịp sống địa phương.',
    'Khách sạn theo từng điểm dừng', 'tour_blossom_footpath_1796613063815', [
      ['Đến Huế', 'Đón khách tại điểm hẹn ở Huế.', 'Tham quan Đại Nội theo giờ mở cửa, nhận phòng tại Huế.'],
      ['Huế – Đà Nẵng', 'Thăm chùa Thiên Mụ và tìm hiểu cảnh quan ven sông Hương.', 'Di chuyển đến Đà Nẵng, nhận phòng và nghỉ ngơi.'],
      ['Đà Nẵng – Hội An', 'Dành thời gian tại biển Mỹ Khê nếu điều kiện phù hợp.', 'Di chuyển đến Hội An, nhận phòng và dạo phố cổ.'],
      ['Nhịp sống Hội An', 'Khám phá khu phố cổ và câu chuyện nghề địa phương.', 'Tự do thưởng thức ẩm thực hoặc chọn hoạt động làng nghề.'],
      ['Hội An – Đà Nẵng', 'Nghỉ ngơi, mua sắm và trả phòng.', 'Di chuyển đến điểm hẹn ở Đà Nẵng để kết thúc chuyến đi.'],
    ]),
  northwestern: defineTour('mai-chau-moc-chau-5n4d', 'Mai Châu – Mộc Châu', 'Mai Châu · Mộc Châu', 'Hà Nội', 'Vừa phải · Bản làng và cao nguyên',
    'Kết hợp thung lũng Mai Châu với cảnh quan cao nguyên Mộc Châu. Trải nghiệm bản làng và nông nghiệp được sắp xếp theo thời điểm và lịch tiếp đón.',
    'Homestay hoặc khách sạn theo chặng', 'tour_highland_pass_1796613064332', [
      ['Hà Nội – Mai Châu', 'Di chuyển từ Hà Nội đến Mai Châu.', 'Nhận phòng, đi bộ nhẹ quanh bản và tìm hiểu quy tắc sinh hoạt địa phương.'],
      ['Một ngày ở Mai Châu', 'Dạo quanh thung lũng bằng đi bộ hoặc xe đạp tùy khả năng.', 'Tìm hiểu nghề thủ công, nghỉ ngơi tại homestay.'],
      ['Mai Châu – Mộc Châu', 'Trả phòng và di chuyển đến Mộc Châu.', 'Nhận phòng, làm quen với cảnh quan cao nguyên.'],
      ['Cao nguyên Mộc Châu', 'Tham quan không gian trồng chè theo lịch tiếp đón.', 'Chọn trải nghiệm nông nghiệp hoặc đi bộ; không cam kết mùa hoa cụ thể.'],
      ['Mộc Châu – Hà Nội', 'Dùng bữa sáng, nghỉ ngơi và trả phòng.', 'Trở về Hà Nội, kết thúc tại điểm hẹn.'],
    ]),
  mekong: defineTour('mien-tay-4n3d', 'Bến Tre – Cần Thơ', 'TP. Hồ Chí Minh · Bến Tre · Cần Thơ', 'TP. Hồ Chí Minh', 'Nhẹ nhàng · Có đi thuyền',
    'Tìm hiểu đời sống miệt vườn, nghề làm sản phẩm từ dừa và văn hóa sông nước. Lịch đi thuyền phù hợp điều kiện vận hành và sinh hoạt thực tế.',
    'Khách sạn hoặc homestay theo chặng', 'tour_meadow_lodge_1796613064577', [
      ['TP. Hồ Chí Minh – Bến Tre', 'Đón khách tại TP. Hồ Chí Minh, di chuyển đến Bến Tre.', 'Tìm hiểu nghề làm sản phẩm từ dừa và nhận phòng.'],
      ['Bến Tre – Cần Thơ', 'Khám phá vườn cây hoặc đi thuyền theo điều kiện thực tế.', 'Di chuyển đến Cần Thơ, nhận phòng và nghỉ ngơi.'],
      ['Nhịp sống sông nước', 'Tìm hiểu chợ nổi Cái Răng theo hoạt động thực tế; giờ đi được thống nhất trước.', 'Dạo bến Ninh Kiều hoặc chọn trải nghiệm ẩm thực địa phương.'],
      ['Cần Thơ – TP. Hồ Chí Minh', 'Tự do nghỉ ngơi và trả phòng.', 'Trở về TP. Hồ Chí Minh, kết thúc hành trình.'],
    ]),
} as const;

export const TOUR_LIST: VietnamTour[] = Object.values(TOURS);
export const TOUR_OPTIONS = TOUR_LIST.map((tour) => ({ value: tour.title, label: tour.title }));

export const TRAVEL_STYLES = [
  { id: 'heritage', label: 'Di sản và cảnh quan', shortTour: TOURS.ninhBinh, longTour: TOURS.northernHeritage },
  { id: 'highlands', label: 'Bản làng và vùng cao', shortTour: TOURS.taXua, longTour: TOURS.northwestern },
  { id: 'coast', label: 'Biển và văn hóa', shortTour: TOURS.phuQuoc, longTour: TOURS.centralHeritage },
  { id: 'local', label: 'Nhịp sống địa phương', shortTour: TOURS.daLat, longTour: TOURS.mekong },
] as const;
