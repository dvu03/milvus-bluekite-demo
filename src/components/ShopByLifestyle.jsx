import React from 'react';

export default function ShopByLifestyle({ onNavigate }) {
  const lifestyles = [
    {
      id: 'work',
      title: 'WORK',
      subtitle: 'Văn phòng · Đối tác',
      desc: 'Lịch lãm, sắc nét và đáng tin cậy. Dành cho những buổi họp quan trọng và ngày làm việc dài.',
      image: '/images/president_lifestyle.png',
      c1: '#0C2340',
      c2: '#07172B'
    },
    {
      id: 'golf',
      title: 'GOLF',
      subtitle: 'Sân golf · Thể thao',
      desc: 'Thoải mái đỉnh cao và phong thái thể thao thượng lưu. Phù hợp cho cả fairway và clubhouse.',
      image: '/images/theclub_lifestyle.png',
      c1: '#0A3A2F',
      c2: '#06261E'
    },
    {
      id: 'travel',
      title: 'TRAVEL',
      subtitle: 'Công tác · Di chuyển',
      desc: 'Nhẹ bén, co giãn 4 chiều và chống nhăn. Bạn đồng hành lý tưởng cho những chuyến bay dài.',
      image: '/images/techsport_lifestyle.png',
      c1: '#1E53A4',
      c2: '#143D7B'
    },
    {
      id: 'weekend',
      title: 'WEEKEND',
      subtitle: 'Nghỉ ngơi · Cà phê',
      desc: 'Thư giãn nhưng không hề tuềnh toàng. Thích hợp cho những buổi dạo phố, resort và gặp mặt cuối tuần.',
      image: '/images/office_lifestyle.png',
      c1: '#C5A85C',
      c2: '#AF9043'
    },
    {
      id: 'active',
      title: 'ACTIVE',
      subtitle: 'Vận động · Outdoor',
      desc: 'Ứng dụng sợi vải hiệu năng cao và khô nhanh. Luôn sẵn sàng cho cuộc sống năng động của bạn.',
      image: '/images/hero_lifestyle.png',
      c1: '#504E4A',
      c2: '#121212'
    }
  ];

  return (
    <section className="section shop-by-lifestyle-section section-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head text-center">
          <span className="eyebrow">Khám Phá Theo Lối Sống</span>
          <h2>Mặc đẹp trong mọi hoàn cảnh</h2>
          <p className="lead">
            Chúng tôi thiết kế trang phục dựa trên cách bạn sống, làm việc và vận động. Hãy chọn lối sống định hình ngày hôm nay của bạn.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="lifestyle-grid">
          {lifestyles.map((style, idx) => (
            <div 
              key={style.id} 
              className={`lifestyle-card-premium card style-card-${idx}`}
              onClick={() => onNavigate('lifestyle')}
            >
              <div className="lifestyle-img-bg-wrapper">
                <img src={style.image} alt={style.title} className="lifestyle-img-bg" />
                <div className="lifestyle-overlay" style={{ background: `linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.2) 60%, transparent 100%)` }}></div>
              </div>
              <div className="lifestyle-card-info">
                <span className="eyebrow lifestyle-card-title">{style.title}</span>
                <h3 className="serif lifestyle-card-subtitle">{style.subtitle}</h3>
                <p className="lifestyle-card-desc">{style.desc}</p>
                <span className="lifestyle-card-cta">
                  Xem trang phục &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
