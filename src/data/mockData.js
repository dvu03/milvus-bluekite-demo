export const BRANDS = {
  MILVUS: 'MILVUS',
  BLUEKITE: 'BLUEKITE'
};

export const COLLECTIONS = {
  PRESIDENT: {
    id: 'president',
    brand: BRANDS.MILVUS,
    name: 'President',
    tagline: 'Công sở cao cấp',
    target: 'CEO · Doanh nhân · Quản lý cấp cao',
    description: 'Dành cho những ngày cần xuất hiện với sự chỉn chu, đẳng cấp và phong thái dẫn đầu.',
    image: '/images/president_lifestyle.png',
    accentColor: '#0C2340',
    usp: 'Thêu chữ ký cá nhân hóa · Sợi dệt Mercerized Cotton'
  },
  THE_CLUB: {
    id: 'theclub',
    brand: BRANDS.MILVUS,
    name: 'The Club',
    tagline: 'Thể thao cao cấp',
    target: 'Golf · Resort · Business leisure',
    description: 'Phong cách thể thao tinh tế, lịch lãm phù hợp cho những trận golf, kỳ nghỉ dưỡng và gặp gỡ đối tác ngoài văn phòng.',
    image: '/images/theclub_lifestyle.png',
    accentColor: '#0A3A2F',
    usp: 'ClubDry™ CoolShield™ · Vận động thoải mái 360 độ'
  },
  OFFICE: {
    id: 'office',
    brand: BRANDS.BLUEKITE,
    name: 'Office',
    tagline: 'Công sở phổ thông',
    target: 'Young professional · Office',
    description: 'Smart officewear dễ mặc, dễ phối, phom dáng thoải mái năng động phù hợp với giới trẻ công sở.',
    image: '/images/office_lifestyle.png',
    accentColor: '#1E53A4',
    usp: 'Flex-wear chống nhăn · Co giãn nhẹ thoải mái'
  },
  TECH_SPORT: {
    id: 'techsport',
    brand: BRANDS.BLUEKITE,
    name: 'Tech Sport',
    tagline: 'Thể thao công nghệ vải',
    target: 'Active · Travel · Sport',
    description: 'Trang phục tối ưu hiệu năng với chất liệu vải tiên tiến: thoáng, co giãn 4 chiều và sẵn sàng cho những ngày dịch chuyển liên tục.',
    image: '/images/techsport_lifestyle.png',
    accentColor: '#0F62FE',
    usp: 'Airmax Tech siêu nhẹ · Khô thoáng nhanh vượt trội'
  }
};

export const PRODUCTS = [
  {
    id: 'pres_polo_01',
    brand: BRANDS.MILVUS,
    collection: 'president',
    category: 'POLO',
    name: 'Polo President Tailored',
    slug: 'polo-president-tailored',
    price: 850000,
    compareAtPrice: 950000,
    isHero: true,
    colors: [
      { name: 'Navy', hex: '#0C2340' },
      { name: 'Gold', hex: '#C5A85C' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/president_lifestyle.png',
      '/images/hero_lifestyle.png',
      '/images/look_executive.png',
      '/images/bundle_executive.png',
      '/images/office_lifestyle.png',
      '/images/techsport_lifestyle.png'
    ],
    fabric: 'Mercerized Cotton Piqué 95% - Spandex 5%',
    technology: 'Double-Mercerized giúp bóng mượt lâu dài, chống bết dính mồ hôi hiệu quả',
    fit: 'Tailored Fit (Phom ôm vừa vặn, tôn dáng ngực và vai)',
    description: 'Dòng polo công sở cao cấp dệt từ sợi cotton ngọc trai siêu mảnh, logo thêu chìm đồng màu tinh tế, hỗ trợ thêu chữ ký viết tắt độc quyền ở gấu áo.',
    lifestyle: 'work',
    origin: 'Được lấy cảm hứng từ trang phục boardroom chỉn chu của các CEO, Polo President ra đời để mang lại cảm giác dễ chịu của áo polo nhưng giữ nguyên sự lịch lãm của áo sơ mi.',
    relatedProducts: ['pres_shirt_01', 'office_pant_01', 'club_polo_01'],
    rating: 4.9,
    reviews: [
      { name: 'Nguyễn Tiến Đạt', role: 'CEO TechCorp', stars: 5, comment: 'Chất vải đứng dáng, thêu tên tinh tế. Đi làm hay họp hành mặc rất yên tâm.', date: '04/08/2026', verified: true },
      { name: 'Hoàng Văn Minh', role: 'Quản lý dự án', stars: 5, comment: 'Đã thêu tên ở tay áo. Hộp đóng gói rất sang, mua làm quà tặng cũng đẹp.', date: '30/07/2026', verified: true }
    ]
  },
  {
    id: 'pres_shirt_01',
    brand: BRANDS.MILVUS,
    collection: 'president',
    category: 'SHIRT',
    name: 'Sơ mi President Non-Iron',
    slug: 'so-mi-president-non-iron',
    price: 1100000,
    compareAtPrice: 1250000,
    isHero: false,
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Light Blue', hex: '#E3EEFB' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/look_executive.png',
      '/images/president_lifestyle.png',
      '/images/bundle_executive.png',
      '/images/office_lifestyle.png',
      '/images/hero_lifestyle.png',
      '/images/theclub_lifestyle.png'
    ],
    fabric: 'Premium Mercerized Cotton 100%',
    technology: 'Lớp phủ Liquid Ammonia chống nhăn vĩnh viễn (Non-Iron)',
    fit: 'Classic Tailored (Đứng dáng chuẩn boardroom)',
    description: 'Sơ mi dài tay cao cấp với công nghệ chống nhăn Non-Iron tiên tiến, giữ nếp phẳng phiu suốt 24h mà không cần là ủi phức tạp.',
    lifestyle: 'work',
    origin: 'Kiến tạo sự authority vững vàng từ chất liệu Cotton 100% tự nhiên không nhăn, biểu tượng của sự chỉn chu cao cấp nhất.',
    relatedProducts: ['pres_polo_01', 'office_pant_01'],
    rating: 4.8,
    reviews: [
      { name: 'Phạm Thế Hùng', role: 'Giám đốc tài chính', stars: 5, comment: 'Đúng chuẩn non-iron, giặt xong phơi khô mặc luôn được, phom vai rất đẹp.', date: '02/08/2026', verified: true }
    ]
  },
  {
    id: 'club_polo_01',
    brand: BRANDS.MILVUS,
    collection: 'theclub',
    category: 'SPORT',
    name: 'Polo Golf ClubDry™',
    slug: 'polo-golf-clubdry',
    price: 650000,
    compareAtPrice: 750000,
    isHero: true,
    colors: [
      { name: 'Forest Green', hex: '#0A3421' },
      { name: 'Navy', hex: '#0C2340' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/theclub_lifestyle.png',
      '/images/bundle_golf.png',
      '/images/hero_lifestyle.png',
      '/images/president_lifestyle.png',
      '/images/office_lifestyle.png',
      '/images/techsport_lifestyle.png'
    ],
    fabric: 'Polyester CoolShield 88% - Spandex 12%',
    technology: 'ClubDry™ thoát mồ hôi nhanh gấp 3 lần cotton, kháng tia UV50+',
    fit: 'Athletic Fit (Năng động rộng rãi ở ngực giúp vận động xoay người)',
    description: 'Áo polo golf chuyên dụng siêu nhẹ, chống bám bụi và chống tĩnh điện, tối ưu độ co giãn hỗ trợ cú swing mượt mà nhất.',
    lifestyle: 'golf',
    origin: 'Cảm hứng từ sân golf Augusta xanh ngát, The Club kết hợp giữa thời trang thể thao chuyên nghiệp và sự lịch lãm của giới business.',
    relatedProducts: ['club_jacket_01', 'pres_polo_01', 'tech_polo_01'],
    rating: 4.9,
    reviews: [
      { name: 'Lê Hoàng Nam', role: 'Thành viên VGA', stars: 5, comment: 'Chất thun lạnh mặc 4 tiếng trên sân nắng nóng vẫn mát mẻ, thấm hút mồ hôi cực tốt.', date: '05/08/2026', verified: true }
    ]
  },
  {
    id: 'club_jacket_01',
    brand: BRANDS.MILVUS,
    collection: 'theclub',
    category: 'SPORT',
    name: 'Jacket Windbreaker Golf',
    slug: 'jacket-windbreaker-golf',
    price: 950000,
    compareAtPrice: 1100000,
    isHero: false,
    colors: [
      { name: 'Dark Green', hex: '#0A3421' },
      { name: 'Black', hex: '#222222' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/theclub_lifestyle.png',
      '/images/bundle_golf.png',
      '/images/techsport_lifestyle.png',
      '/images/office_lifestyle.png',
      '/images/hero_lifestyle.png',
      '/images/look_executive.png'
    ],
    fabric: 'AeroShell Nylon Waterproof 100%',
    technology: 'Màng cản gió Windproof, trượt nước Water-Repellent nhẹ',
    fit: 'Regular Active',
    description: 'Áo khoác gió siêu nhẹ thích hợp mặc sáng sớm trên sân golf, cản gió ẩm tốt và dễ cuộn gọn bỏ vào túi gậy.',
    lifestyle: 'golf',
    origin: 'Thiết kế tối giản chống cọ xát gây ồn khi cử động tay, hỗ trợ chuyển động vai linh hoạt.',
    relatedProducts: ['club_polo_01', 'tech_polo_01'],
    rating: 4.7,
    reviews: [
      { name: 'Trần Đắc Lộc', role: 'Doanh nhân', stars: 4, comment: 'Áo nhẹ, chắn gió tốt ở sân Đà Lạt sáng sớm. Khóa kéo mượt mà.', date: '01/08/2026', verified: true }
    ]
  },
  {
    id: 'office_polo_01',
    brand: BRANDS.BLUEKITE,
    collection: 'office',
    category: 'POLO',
    name: 'Polo Bluekite Smart Office',
    slug: 'polo-bluekite-smart-office',
    price: 420000,
    compareAtPrice: 490000,
    isHero: true,
    colors: [
      { name: 'Modern Blue', hex: '#1E53A4' },
      { name: 'Grey', hex: '#767676' },
      { name: 'Light Grey', hex: '#CCCCCC' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/office_lifestyle.png',
      '/images/bundle_smartwork.png',
      '/images/hero_lifestyle.png',
      '/images/look_executive.png',
      '/images/president_lifestyle.png',
      '/images/techsport_lifestyle.png'
    ],
    fabric: 'Organic Cotton 70% - Poly 25% - Spandex 5%',
    technology: 'Cấu trúc Cotton Blend thoáng khí mềm mại, bền màu tuyệt đối',
    fit: 'Regular Fit (Thoải mái tự nhiên, thích hợp mặc cả ngày dài)',
    description: 'Áo polo Bluekite Smart Office mang chất liệu mềm mát của cotton tự nhiên kết hợp độ bền phom của sợi poly, giặt máy thoải mái không sợ bai nhão.',
    lifestyle: 'weekend',
    origin: 'Thiết kế thông minh dành riêng cho thế hệ quản lý trẻ và nhân viên công sở hiện đại: tối ưu giá thành và độ bền sử dụng.',
    relatedProducts: ['office_pant_01', 'tech_polo_01', 'pres_polo_01'],
    rating: 4.8,
    reviews: [
      { name: 'Nguyễn Minh Quân', role: 'Software Engineer', stars: 5, comment: 'Chất vải thun mặc sướng, mát tay. Giặt máy thoải mái không nhăn hay phai màu.', date: '07/08/2026', verified: true }
    ]
  },
  {
    id: 'office_pant_01',
    brand: BRANDS.BLUEKITE,
    collection: 'office',
    category: 'TROUSER',
    name: 'Quần tây Bluekite Flex',
    slug: 'quan-tay-bluekite-flex',
    price: 550000,
    compareAtPrice: 650000,
    isHero: false,
    colors: [
      { name: 'Black', hex: '#222222' },
      { name: 'Dark Navy', hex: '#0C2340' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/look_executive.png',
      '/images/bundle_smartwork.png',
      '/images/office_lifestyle.png',
      '/images/president_lifestyle.png',
      '/images/hero_lifestyle.png',
      '/images/theclub_lifestyle.png'
    ],
    fabric: 'Polyester 80% - Rayon 15% - Spandex 5%',
    technology: 'Lưng thun co giãn ẩn (Flex-Waist), chống nhăn tự nhiên',
    fit: 'Slim Tapered (Ôm nhẹ đùi, bo gọn về cổ chân trẻ trung)',
    description: 'Quần tây co giãn thông minh với chi tiết lưng thun co giãn ẩn tinh tế, giúp bạn dễ chịu tuyệt đối ngay cả khi ngồi làm việc liên tục 8 tiếng.',
    lifestyle: 'weekend',
    origin: 'Khắc phục nhược điểm bí bách của quần tây truyền thống, mang lại sự co giãn đa chiều thoải mái cho nam giới trẻ.',
    relatedProducts: ['office_polo_01', 'pres_shirt_01'],
    rating: 4.7,
    reviews: [
      { name: 'Lê Quang Anh', role: 'Startup Founder', stars: 5, comment: 'Phom quần rất ôm dáng trẻ trung. Lưng thun ẩn thông minh mặc ngồi lâu không bị kích bụng.', date: '03/08/2026', verified: true }
    ]
  },
  {
    id: 'tech_polo_01',
    brand: BRANDS.BLUEKITE,
    collection: 'techsport',
    category: 'SPORT',
    name: 'Polo Tech Sport Dry-Fit',
    slug: 'polo-tech-sport-dry-fit',
    price: 390000,
    compareAtPrice: 450000,
    isHero: true,
    colors: [
      { name: 'Electric Blue', hex: '#0F62FE' },
      { name: 'Charcoal', hex: '#767676' },
      { name: 'Black', hex: '#222222' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/techsport_lifestyle.png',
      '/images/bundle_smartwork.png',
      '/images/office_lifestyle.png',
      '/images/theclub_lifestyle.png',
      '/images/hero_lifestyle.png',
      '/images/president_lifestyle.png'
    ],
    fabric: 'AeroGrid Nylon Tech 90% - Spandex 10%',
    technology: 'Cấu trúc dệt lỗ thông hơi Micro-pore, Dry-Fit làm khô cực nhanh',
    fit: 'Regular Fit',
    description: 'Polo năng động làm từ sợi nylon thể thao siêu nhẹ. Thiết kế cho những chuyến đi du lịch, vận động nhẹ hay mặc hàng ngày tiện lợi không sợ nhăn nhàu.',
    lifestyle: 'active',
    origin: 'Thiết kế hướng tới tối giản hóa mọi rắc rối: giặt nhanh khô, không cần ủi, co giãn tối đa phù hợp cho vali di chuyển xa.',
    relatedProducts: ['tech_short_01', 'club_polo_01', 'office_polo_01'],
    rating: 4.8,
    reviews: [
      { name: 'Bùi Minh Đức', role: 'Travel Blogger', stars: 5, comment: 'Mang 3 cái này đi phượt cực tiện. Áo nhẹ tênh, giặt tay tối hôm trước sáng hôm sau khô ngay lập tức.', date: '06/08/2026', verified: true }
    ]
  },
  {
    id: 'tech_short_01',
    brand: BRANDS.BLUEKITE,
    collection: 'techsport',
    category: 'SPORT',
    name: 'Shorts Tech Active-Run',
    slug: 'shorts-tech-active-run',
    price: 290000,
    compareAtPrice: 350000,
    isHero: false,
    colors: [
      { name: 'Black', hex: '#222222' },
      { name: 'Navy', hex: '#0C2340' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      '/images/techsport_lifestyle.png',
      '/images/bundle_smartwork.png',
      '/images/office_lifestyle.png',
      '/images/theclub_lifestyle.png',
      '/images/look_executive.png',
      '/images/hero_lifestyle.png'
    ],
    fabric: 'Lightweight Poly-Stretch 100%',
    technology: 'Water-Resistant cản ẩm nhẹ, dệt giãn đa chiều',
    fit: 'Active Short Fit (Độ dài ngang đùi tối ưu vận động)',
    description: 'Quần đùi thể thao tích hợp túi khóa kéo chìm chống rơi điện thoại, chất dù gió co giãn mỏng nhẹ khô thoáng phù hợp thể thao cường độ cao.',
    lifestyle: 'active',
    origin: 'Đáp ứng nhu cầu tập luyện tại nhà lẫn ngoài trời của giới trẻ văn phòng năng động.',
    relatedProducts: ['tech_polo_01', 'club_polo_01'],
    rating: 4.8,
    reviews: [
      { name: 'Trịnh Thế Bảo', role: 'Vận động viên phong trào', stars: 5, comment: 'Quần nhẹ, túi khóa kéo to đựng vừa iPhone rất an tâm khi chạy bộ.', date: '05/08/2026', verified: true }
    ]
  }
];

export const BUNDLES = [
  {
    id: 'bundle_exec',
    name: 'Executive Set',
    tag: 'MILVUS PRESIDENT',
    collection: 'president',
    accent: '#0C2340',
    for: 'CEO · Doanh nhân · Quản lý cao cấp',
    items: 'Polo President Tailored + Sơ mi Non-Iron + Hộp quà President',
    price: 1800000,
    oldPrice: 1950000,
    saveText: 'Tiết kiệm 150K',
    hook: 'Trang phục chỉn chu chính là chiếc danh thiếp đầu tiên của người lãnh đạo.',
    image: '/images/bundle_executive.png',
    products: ['pres_polo_01', 'pres_shirt_01']
  },
  {
    id: 'bundle_golf',
    name: 'Golf Day Set',
    tag: 'MILVUS THE CLUB',
    collection: 'theclub',
    accent: '#0A3A2F',
    for: 'Golf · Resort · Business leisure',
    items: 'Polo Golf ClubDry + Jacket Windbreaker + Canvas Bag',
    price: 1450000,
    oldPrice: 1600000,
    saveText: 'Tiết kiệm 150K',
    hook: 'Những quyết định kinh doanh lớn nhất thường được chốt trên thảm cỏ fairway.',
    image: '/images/bundle_golf.png',
    products: ['club_polo_01', 'club_jacket_01']
  },
  {
    id: 'bundle_smartwork',
    name: 'Smart Work Set',
    tag: 'BLUEKITE OFFICE',
    collection: 'office',
    accent: '#1E53A4',
    for: 'Young professional · Office',
    items: 'Polo Bluekite Smart Office + Quần tây Flex + Túi vải Canvas',
    price: 850000,
    oldPrice: 970000,
    saveText: 'Tiết kiệm 120K',
    hook: 'Sự tự tin khởi đầu từ một tủ đồ tinh giản, trẻ trung và đa năng.',
    image: '/images/bundle_smartwork.png',
    products: ['office_polo_01', 'office_pant_01']
  }
];

export const FEATURED_LOOK = {
  title: 'Executive Monday',
  image: '/images/look_executive.png',
  subtitle: 'Outift chuẩn mực khởi đầu tuần mới thành công',
  products: [
    { id: 'pres_polo_01', name: 'Polo President Tailored', price: 850000, defaultOn: true },
    { id: 'office_pant_01', name: 'Quần tây Bluekite Flex', price: 550000, defaultOn: true },
    { id: 'tech_short_01', name: 'Shorts Tech Active-Run', price: 290000, defaultOn: false }
  ],
  originalTotal: 1690000,
  bundlePrice: 1390000,
  saving: 300000
};

export const REVIEWS = [
  {
    id: 'rev_1',
    name: 'Trần Minh Quang',
    role: 'CEO · Công ty Công nghệ',
    stars: 5,
    quote: 'Chất vải Polo President rất đứng dáng và thoáng mát. Vết thêu tên nhỏ ở tay áo tinh tế, đi gặp đối tác nhìn lịch sự và chỉn chu.',
    badge: 'Đã mua hàng',
    avatar: 'MQ'
  },
  {
    id: 'rev_2',
    name: 'Phạm Hoàng Nam',
    role: 'Co-founder · Startup F&B',
    stars: 5,
    quote: 'Bộ Smart Work Set của Bluekite mặc cực kỳ dễ chịu. Sáng đi làm ở văn phòng, chiều tối đi cafe gặp đối tác trông vẫn tươm trước.',
    badge: 'Đã mua hàng',
    avatar: 'HN'
  },
  {
    id: 'rev_3',
    name: 'Lê Tiến Dũng',
    role: 'Thành viên Golf Club SG',
    stars: 5,
    quote: 'Áo Golf ClubDry co giãn rất tốt khi swing, đặc biệt dưới trời nắng Sài Gòn 36 độ mà áo vẫn khô thoáng, không bị bết dính.',
    badge: 'Đã mua hàng',
    avatar: 'TD'
  }
];

export const TECH_FEATURES = [
  {
    id: 'tech_1',
    name: 'Thoáng khí tối đa',
    desc: 'Cấu trúc dệt vi sinh học giúp tối ưu hóa luồng khí, làm mát cơ thể tức thì, phù hợp với khí hậu nóng ẩm tại Việt Nam.'
  },
  {
    id: 'tech_2',
    name: 'Co giãn 4 chiều',
    desc: 'Bổ dung sợi đàn hồi Spandex cao cấp với tỷ lệ tối ưu, giúp vận động tự do mà không làm giãn hay mất phom dáng áo quần.'
  },
  {
    id: 'tech_3',
    name: 'Khô nhanh vượt trội',
    desc: 'Công nghệ dệt đẩy hơi nước ra bề mặt vải nhanh gấp 3 lần cotton thông thường, giữ trang phục luôn khô ráo và nhẹ nhàng.'
  },
  {
    id: 'tech_4',
    name: 'Trọng lượng siêu nhẹ',
    desc: 'Cảm giác mặc tựa như không nhờ mật độ dệt thông minh, giảm thiểu ma sát tối đa lên làn da trong những hoạt động thể thao.'
  },
  {
    id: 'tech_5',
    name: 'Easy Care - Chống nhăn',
    desc: 'Kháng nhăn tự nhiên, hạn chế nhăn nhàu sau khi giặt máy, tiết kiệm tối đa thời gian là ủi cho cuộc sống bận rộn.'
  }
];

// Phase 3 Databases
export const LIFESTYLES = {
  work: {
    id: 'work',
    name: 'WORK',
    tagline: 'Văn phòng · Họp · Gặp đối tác',
    description: 'Phong cách chỉn chu cho những ngày cần xuất hiện đúng vị trí. Giữ vững sự nghiêm túc lịch lãm chuẩn mực.',
    image: '/images/president_lifestyle.png',
    story: 'Môi trường công sở đòi hỏi phom dáng thẳng thớm đứng vai nhưng vẫn cần thông thoáng trước khí hậu nóng ẩm. Hãy khám phá triết lý phối đồ Executive và Smart Work tối giản, lịch sự.',
    recommendedCollections: ['president', 'office'],
    lookTitle: 'Executive Monday Suite',
    bundleId: 'bundle_exec',
    products: ['pres_polo_01', 'pres_shirt_01', 'office_pant_01']
  },
  golf: {
    id: 'golf',
    name: 'GOLF',
    tagline: 'Sân golf · Clubhouse · Leisure',
    description: 'Chất thể thao cao cấp định hình vị thế. Co giãn đàn hồi hoàn hảo để chinh phục 18 hố fairway.',
    image: '/images/theclub_lifestyle.png',
    story: 'Sân golf không chỉ là nơi chơi thể thao, mà còn là địa điểm của những cuộc gặp gỡ đối tác chiến lược. Sợi vải kháng tĩnh điện và khô thoáng nhanh của dòng The Club đem lại trải nghiệm vận động tự tin tuyệt đối.',
    recommendedCollections: ['theclub'],
    lookTitle: 'Golf Sunday Look',
    bundleId: 'bundle_golf',
    products: ['club_polo_01', 'club_jacket_01']
  },
  travel: {
    id: 'travel',
    name: 'TRAVEL',
    tagline: 'Công tác · Sân bay · Di chuyển',
    description: 'Nhẹ bén, linh hoạt, chống nhăn vĩnh viễn giúp bạn luôn tươm tất từ khoang máy bay tới hội nghị.',
    image: '/images/techsport_lifestyle.png',
    story: 'Những chuyến đi công tác liên tục đòi hỏi các sản phẩm chống nhăn nhàu, giặt máy nhanh khô và đặc biệt nhẹ. Bluekite Tech Sport mang đến sự tiện dụng vô song cho hành trình của bạn.',
    recommendedCollections: ['techsport', 'president'],
    lookTitle: 'Transit Comfort Setup',
    bundleId: 'bundle_smartwork',
    products: ['tech_polo_01', 'pres_shirt_01', 'office_pant_01']
  },
  weekend: {
    id: 'weekend',
    name: 'WEEKEND',
    tagline: 'Cafe · Resort · Nghỉ ngơi',
    description: 'Thư thái tự do cùng phom dáng mềm mại. Diện mạo lịch sự nhẹ nhàng cho những cuộc họp mặt phi chính thức.',
    image: '/images/office_lifestyle.png',
    story: 'Tháo bỏ chiếc cravat gò bó, cuối tuần là lúc tái tạo năng lượng với áo polo cotton mềm mát pha cùng quần kaki hoặc shorts thoải mái. Tiết chế chi tiết nhưng giữ nguyên sự gọn gàng lịch thiệp.',
    recommendedCollections: ['office', 'theclub'],
    lookTitle: 'Resort Saturday Style',
    bundleId: 'bundle_smartwork',
    products: ['office_polo_01', 'office_pant_01']
  },
  active: {
    id: 'active',
    name: 'ACTIVE',
    tagline: 'Vận động · Outdoor · Gym',
    description: 'Hiệu năng khô thoáng nhanh vượt trội và co giãn 360 độ hỗ trợ các nhóm cơ hoạt động tự do.',
    image: '/images/hero_lifestyle.png',
    story: 'Cho dù là buổi chạy bộ sáng sớm hay buổi rèn luyện thể chất tại gym, các sản phẩm Tech Sport với cấu trúc dệt lỗ thông hơi giúp đẩy bay mồ hôi ra ngoài nhanh gấp 3 lần cotton thông thường.',
    recommendedCollections: ['techsport', 'theclub'],
    lookTitle: 'Urban Active Runner',
    bundleId: 'bundle_golf',
    products: ['tech_polo_01', 'tech_short_01']
  }
};

export const JOURNAL_ARTICLES = [
  {
    id: 'art_1',
    slug: '5-cach-phoi-polo-cong-so',
    category: 'Cách chọn trang phục công sở',
    title: '5 cách phối polo cho một tuần công sở tươm tất',
    desc: 'Làm thế nào để mặc áo polo đi làm mà vẫn lịch sự như sơ mi? Khám phá 5 cách phối màu và phom dáng tối ưu nhất cho 5 ngày làm việc hiệu quả.',
    readTime: '5 phút đọc',
    date: '08/08/2026',
    image: '/images/president_lifestyle.png',
    content: [
      'Áo polo đang dần thay thế sơ mi truyền thống tại các văn phòng hiện đại nhờ tính tiện lợi và sự thoải mái. Tuy nhiên, để mặc polo mà không bị quá suồng sã, bạn cần nắm vững quy tắc về chất liệu và phom dáng.',
      'Thứ hai đầu tuần, hãy chọn một chiếc Polo President Tailored màu Navy đậm phối cùng quần tây đen đứng dáng. Cổ áo piqué dày dặn sẽ tạo phom đứng đứng gần như sơ mi cổ đức, duy trì sự nghiêm túc cần thiết cho buổi họp đầu tuần.',
      'Giữa tuần năng động hơn, bạn có thể chuyển qua dòng Bluekite Smart Office thun cotton mềm mát màu xám nhạt, mặc đóng thùng cùng quần tây Flex co giãn ẩn. Đây là outfit Business Casual hoàn hảo giúp bạn thoải mái chạy dự án mà vẫn tươm tất khi tiếp khách hàng đột xuất.',
      'Thứ sáu cuối tuần là thời điểm của sự thư giãn. Bạn có thể phối một chiếc polo dệt lỗ thông hơi của Tech Sport cùng quần kaki xám sáng, kết hợp thêm một đôi giày loafer da tối màu cho một buổi networking ấm cúng sau giờ làm.'
    ],
    relatedProducts: ['pres_polo_01', 'office_polo_01', 'office_pant_01']
  },
  {
    id: 'art_2',
    slug: 'cong-nghe-soi-vai-thich-ung-khi-hau',
    category: 'Công nghệ vải',
    title: 'Công nghệ sợi vải thích ứng với khí hậu Sài Gòn',
    desc: 'Độ ẩm 80% cùng nắng nóng 36 độ là khắc tinh của trang phục nam. Tìm hiểu cách dệt lỗ kim siêu nhỏ và cấu trúc Dry-Fit hỗ trợ nam giới thoát hơi mát ra sao.',
    readTime: '6 phút đọc',
    date: '05/08/2026',
    image: '/images/techsport_lifestyle.png',
    content: [
      'Thời tiết nắng nóng đặc trưng tại khu vực phía Nam đòi hỏi sợi vải phải có khả năng thấm hút mồ hôi và đẩy ra ngoài để bay hơi nhanh chóng, ngăn ngừa tình trạng bết dính hay mùi khó chịu.',
      'Sợi Airmax Tech ứng dụng kỹ thuật kéo sợi nylon rỗng khí giúp trọng lượng áo nhẹ hơn 30% so với cotton thông thường. Bên cạnh đó, mật độ dệt dạng lỗ tổ ong siêu nhỏ tạo ra hàng ngàn ống thông gió mini trên mặt vải.',
      'Đối với dòng Golf The Club, công nghệ màng trượt nước CoolShield ngăn sương muối và nước bám sâu vào thớ sợi, bảo vệ da khỏi tia cực tím độc hại khi đứng ngoài fairway nắng gắt suốt nhiều giờ.',
      'Quy tắc chăm sóc chất liệu công nghệ cao này vô cùng đơn giản: chỉ cần giặt máy chế độ nhẹ, vắt khô nhanh và treo phẳng phiu. Áo tự động kháng nhăn và khô thoáng chỉ sau 2 tiếng phơi gió.'
    ],
    relatedProducts: ['tech_polo_01', 'club_polo_01', 'club_jacket_01']
  },
  {
    id: 'art_3',
    slug: 'golf-style-lich-lam-fairway',
    category: 'Golf style',
    title: 'Golf Style: Lịch lãm trên sân cỏ, thoải mái ở clubhouse',
    desc: 'Nguyên tắc dress-code chuẩn mực trên sân golf và cách chọn áo polo thun lạnh co giãn tối đa giúp hoàn thiện cú swing đạt hiệu quả cao.',
    readTime: '4 phút đọc',
    date: '01/08/2026',
    image: '/images/theclub_lifestyle.png',
    content: [
      'Sân golf có những quy tắc trang phục khắt khe nhất trong thể thao. Áo polo bắt buộc phải có cổ, quần shorts phải dài ngang gối và áo luôn được đóng thùng gọn gàng.',
      'Mẫu áo ClubDry Golf Polo màu Forest Green phối cùng quần kaki xám sáng là lựa chọn truyền thống nhưng không bao giờ lỗi mốt. Phom vai áo athletic được hạ thấp hơn 1.5cm giúp cánh tay và cơ lưng xoay tự do không bị bó cứng khi swing.',
      'Sau khi hoàn thành vòng chơi, việc di chuyển vào clubhouse ăn uống, trao đổi công việc đòi hỏi bạn trang bị thêm một chiếc áo khoác Jacket Windbreaker mỏng nhẹ để chắn gió điều hòa lạnh và giữ ngoại hình luôn tươm tất.',
      'Hộp quà B2B hay phụ kiện thêu tên riêng của Milvus The Club cũng là gợi ý quà tặng sang trọng được các đối tác doanh nhân đặc biệt ưa thích trong những giải đấu giao lưu.'
    ],
    relatedProducts: ['club_polo_01', 'club_jacket_01', 'pres_polo_01']
  }
];

export const MEMBERSHIP_TIERS = [
  {
    name: 'Member',
    requirement: 'Đăng ký tài khoản miễn phí',
    accent: '#504E4A',
    benefits: [
      'Tích lũy 1% điểm thưởng trên mọi đơn hàng',
      'Nhận mã giảm giá 5% cho đơn hàng đầu tiên',
      'Được lưu thông tin số đo cơ thể để tư vấn size tự động',
      'Nhận bản tin xu hướng thời trang hàng tuần'
    ]
  },
  {
    name: 'Milvus Privilege',
    requirement: 'Chi tiêu tích lũy trên 5.000.000đ/năm',
    accent: '#1E53A4',
    benefits: [
      'Chiết khấu trực tiếp 5% cho mọi đơn hàng tiếp theo',
      'Miễn phí vận chuyển toàn quốc cho mọi giá trị đơn hàng',
      'Đặc quyền Early Access: Đặt mua trước các bộ sưu tập mới',
      'Tặng quà sinh nhật đặc biệt trị giá 500.000đ'
    ]
  },
  {
    name: 'Milvus Private Circle',
    requirement: 'Chi tiêu tích lũy trên 15.000.000đ/năm',
    accent: '#C5A85C',
    benefits: [
      'Chiết khấu trực tiếp 10% cho mọi đơn hàng tiếp theo',
      'Miễn phí dịch vụ thêu chữ ký cá nhân lên áo President',
      'Tư vấn phong cách riêng 1-1 cùng Stylist của hãng',
      'Đóng gói hộp quà Premium và thiệp chúc viết tay miễn phí',
      'Vé mời tham dự các giải Golf Giao lưu và sự kiện Private Show'
    ]
  }
];
