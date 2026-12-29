export interface DestinationPhoto {
  src: string;
  alt: string;
  destination: string;
}

export const HERO_IMAGE: DestinationPhoto = {
  src: '/images/destinations/mang-den/dak-ke-mai-anh-dao.jpg',
  alt: 'Hoa mai anh đào hồng bên hồ Đăk Ke, Măng Đen, giữa mặt nước xanh và rừng thông',
  destination: 'Hồ Đăk Ke · Măng Đen',
};

function destinationImages(
  folder: string,
  destination: string,
  cover: [file: string, alt: string],
  detail: [file: string, alt: string],
) {
  const photo = ([file, alt]: [string, string]): DestinationPhoto => ({
    src: `/images/destinations/${folder}/${file}`,
    alt,
    destination,
  });
  return { cover: photo(cover), detail: photo(detail) };
}

// Keep the supplied filenames intact. This manifest owns their display roles.
export const DESTINATION_IMAGES = {
  ninhBinh: destinationImages('ninh-binh', 'Ninh Bình',
    ['du-lich-tam-coc.jpg', 'Dòng sông và những cánh đồng giữa núi đá vôi Tam Cốc, Ninh Bình'],
    ['ninh-binh-1.webp', 'Bến thuyền giữa cảnh quan núi đá vôi ở Ninh Bình']),
  daLat: destinationImages('da-lat', 'Đà Lạt',
    ['dalat.jpg', 'Toàn cảnh Đà Lạt với những mái nhà và núi xa dưới ánh chiều'],
    ['DaLat1.jpg', 'Đồi thông và những ngôi nhà Đà Lạt trong sương sớm']),
  saPa: destinationImages('sa-pa', 'Sa Pa',
    ['dji-20250920181446-0163-d-44721999470545442851935.jpg', 'Những sườn núi Sa Pa trên biển mây lúc bình minh'],
    ['sapa20230509102910-705220230512161256-1775614040485950697132.jpg', 'Trung tâm Sa Pa giữa núi rừng và làn sương']),
  taXua: destinationImages('ta-xua', 'Tà Xùa',
    ['san-may-ta-xua-1762398784.webp', 'Biển mây Tà Xùa dưới ánh bình minh, bên sườn núi và lá cờ đỏ'],
    ['kinh-nghiem-di-ta-xua-3.webp', 'Cung đường uốn lượn giữa những thửa ruộng bậc thang vùng cao']),
  phuQuoc: destinationImages('phu-quoc', 'Phú Quốc',
    ['phuquoc1-vepp.jpg', 'Bờ biển Phú Quốc và những chiếc thuyền neo đậu lúc hoàng hôn'],
    ['images.jpg', 'Khu dân cư ven biển Phú Quốc bên làn nước xanh và những chiếc thuyền']),
  haNoi: destinationImages('ha-noi', 'Hà Nội',
    ['hn.webp', 'Tháp Rùa giữa hồ Hoàn Kiếm qua những tán cây ven hồ'],
    ['mua-thu-hanoi.webp', 'Ánh nắng xuyên qua hàng cây trên một con phố Hà Nội']),
  haLong: destinationImages('ha-long', 'Hạ Long',
    ['halong.jpg', 'Những đảo đá vôi và tàu tham quan trên vịnh Hạ Long'],
    ['Halong1.jpg', 'Mặt nước xanh và những đảo đá trên vịnh Hạ Long dưới bầu trời rực sắc']),
  hue: destinationImages('hue', 'Huế',
    ['352521770_6922050131.jpg', 'Kiến trúc Đại Nội Huế nhìn từ trên cao giữa những hàng cây'],
    ['hue-nhu-mot-1.jpg', 'Cầu Trường Tiền bắc qua dòng sông Hương tại Huế']),
  daNang: destinationImages('da-nang', 'Đà Nẵng',
    ['Da-Nang.jpg', 'Cầu Vàng tại Đà Nẵng với hai bàn tay đá giữa núi rừng'],
    ['du-lich-da-nang.jpg', 'Cầu Rồng và thành phố Đà Nẵng rực sáng bên sông Hàn']),
  hoiAn: destinationImages('hoi-an', 'Hội An',
    ['hoian-01-2200x1200.jpg', 'Phố cổ Hội An và những chiếc thuyền trên sông nhìn từ trên cao'],
    ['vietgoing_din2103049506.webp', 'Những mái ngói và tường vàng phố cổ Hội An trong ánh hoàng hôn']),
  maiChau: destinationImages('mai-chau', 'Mai Châu',
    ['MaiChauHoaBinh-1649752704-4229-1649760590.webp', 'Thung lũng Mai Châu với bản làng và những cánh đồng giữa núi xanh'],
    ['mai-chau-2.jpg', 'Những mái nhà giữa ruộng lúa và cảnh quan vùng cao']),
  mocChau: destinationImages('moc-chau', 'Mộc Châu',
    ['1d900209-746e-4840-aea7-e586f77d3df4.jpg', 'Những em nhỏ trong vườn hoa trắng ở Mộc Châu'],
    ['8f79c55e-du-lich-moc-chau-mua-nao-dep-1.jpg', 'Những thửa ruộng bậc thang xanh dưới ánh nắng vùng cao']),
  benTre: destinationImages('ben-tre', 'Bến Tre',
    ['ben-tre.jpg', 'Những chiếc xuồng nhỏ giữa hàng dừa nước ở Bến Tre'],
    ['du-lich-Ben-Tre.jpg', 'Bến thuyền Bến Tre bên dòng sông trong ánh hoàng hôn']),
  canTho: destinationImages('can-tho', 'Cần Thơ',
    ['can tho.jpg', 'Bến Ninh Kiều và cầu đi bộ bên dòng sông lúc thành phố lên đèn'],
    ['CanTho.jpg', 'Những chiếc thuyền chở hàng và nông sản tại chợ nổi Cần Thơ']),
} as const;

export type DestinationId = keyof typeof DESTINATION_IMAGES;

export function getDestinationPhotos(destinations: readonly DestinationId[]): DestinationPhoto[] {
  return destinations.flatMap((id) => [DESTINATION_IMAGES[id].cover, DESTINATION_IMAGES[id].detail]);
}
