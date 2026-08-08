import React from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../data/mockData';

export default function TechnologyView({ onNavigate, wishlist = [], onToggleWishlist, onOpenQuickView }) {
  const technologies = [
    {
      id: 'tech_1',
      name: 'Thoáng khí tối đa (Breathable)',
      desc: 'Cấu trúc dệt vi sinh học tạo luồng khí đối lưu liên tục, giải phóng hơi nóng cơ thể ngay lập tức dưới khí hậu ẩm nóng.',
      details: 'Sợi rỗng thoáng khí, tăng diện tích tiếp xúc khí quyển giúp làm mát tự nhiên.',
      productIds: ['pres_polo_01', 'club_polo_01']
    },
    {
      id: 'tech_2',
      name: 'Co giãn 4 chiều (Stretch)',
      desc: 'Tích hợp sợi thun cao cấp đàn hồi đa hướng, nâng đỡ cú swing golf hay vận động mạnh mà không làm giãn hay mất phom dáng áo quần.',
      details: 'Spandex pha tỷ lệ vàng bền vững, kéo căng 300% tự động phục hồi phom cũ.',
      productIds: ['club_polo_01', 'office_pant_01']
    },
    {
      id: 'tech_3',
      name: 'Khô nhanh vượt trội (Quick Dry)',
      desc: 'Công nghệ đẩy hơi nước ra bề mặt vải nhanh gấp 3 lần cotton thông thường, giữ thớ vải luôn khô ráo và nhẹ tênh khi ra nhiều mồ hồi.',
      details: 'Cơ chế mao dẫn đẩy phân tử nước lên bề mặt để bốc hơi tức thì.',
      productIds: ['club_polo_01', 'tech_polo_01']
    },
    {
      id: 'tech_4',
      name: 'Trọng lượng siêu nhẹ (Lightweight)',
      desc: 'Mật độ dệt siêu mịn tạo ra chiếc áo mỏng nhẹ tựa như không, giảm thiểu tối đa sự ma sát cọ xát lên da khi chuyển động.',
      details: 'Nylon Tech sợi rỗng mảnh hơn tóc 5 lần, siêu bền bỉ.',
      productIds: ['tech_polo_01', 'tech_short_01']
    },
    {
      id: 'tech_5',
      name: 'Easy Care - Chống nhăn nhúm (Easy Care)',
      desc: 'Quy trình xử lý hoàn tất sợi giúp chống nhăn nhàu tự nhiên sau khi giặt máy, tiết kiệm tối đa thời gian là ủi cho cuộc sống bận rộn.',
      details: 'Lớp phủ Liquid Ammonia chống nhăn vĩnh viễn, an toàn với da.',
      productIds: ['pres_shirt_01', 'office_pant_01']
    }
  ];

  return (
    <div className="technology-page animate-fade-in">
      {/* Hero Header */}
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>Fabric &amp; Innovation</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Công nghệ vải cho những ngày luôn chuyển động</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Chúng tôi ứng dụng các giải pháp sợi tiên tiến giúp điều hòa thân nhiệt, chống ẩm bết, 
            và kháng nhăn nhàu tự nhiên. Giúp bạn luôn chỉn chu suốt ngày dài.
          </p>
          <div className="reviews-disclaimer-wrapper" style={{ marginTop: '16px' }}>
            <span className="badge badge-gold">
              ⚠️ Dữ liệu mô tả tính năng dệt may thử nghiệm (Demo data)
            </span>
          </div>
        </div>
      </section>

      {/* Tech sections listing */}
      <section className="section container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {technologies.map((tech, idx) => {
            const techProducts = PRODUCTS.filter(p => tech.productIds.includes(p.id));
            const isEven = idx % 2 === 0;

            return (
              <div 
                key={tech.id} 
                className="tech-section-row"
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: isEven ? '1.2fr 0.8fr' : '0.8fr 1.2fr', 
                  gap: '48px',
                  alignItems: 'center' 
                }}
              >
                {/* Info block */}
                <div style={{ order: isEven ? 1 : 2 }}>
                  <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>Tính năng 0{idx + 1}</span>
                  <h2 className="serif" style={{ fontSize: '28px', marginTop: '4px' }}>{tech.name}</h2>
                  <p className="lead" style={{ marginTop: '12px', fontSize: '15px' }}>{tech.desc}</p>
                  <div style={{ background: 'var(--white)', padding: '16px', borderRadius: '8px', borderLeft: '3px solid var(--bluekite-blue)', margin: '16px 0', fontSize: '13px' }}>
                    <strong>Cơ chế kỹ thuật:</strong> {tech.details}
                  </div>
                </div>

                {/* Related Products strip */}
                <div style={{ order: isEven ? 2 : 1 }} className="grid-2 grid-mobile-2">
                  {techProducts.map(prod => (
                    <ProductCard 
                      key={prod.id}
                      product={prod}
                      onNavigate={onNavigate}
                      onOpenQuickView={onOpenQuickView}
                      onToggleWishlist={onToggleWishlist}
                      wishlist={wishlist}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dedicated Bluekite Tech Sport Experience Section */}
      <section className="section section-alt" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div 
            className="style-finder-banner card" 
            style={{ 
              background: 'linear-gradient(135deg, var(--milvus-navy) 0%, var(--bluekite-blue) 100%)',
              textAlign: 'left',
              padding: '48px'
            }}
          >
            <div className="style-finder-accent-bg"></div>
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '680px' }}>
              <span className="eyebrow" style={{ color: 'var(--bluekite-lightblue)' }}>Bluekite Tech Sport</span>
              <h2 className="serif text-white" style={{ fontSize: '32px', margin: '8px 0 16px' }}>
                Thể Thao Công Nghệ Vải Cho Lối Sống Năng Động
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px' }}>
                Trang phục tối ưu hiệu năng vận động nhờ chất liệu siêu mỏng nhẹ, co giãn 4 chiều và khô thoáng nhanh. 
                Giúp bạn tự do dịch chuyển, khám phá cuộc sống và luyện tập mỗi ngày mà không bị giới hạn.
              </p>
              <button 
                className="btn btn-gold" 
                onClick={() => onNavigate('collection', 'techsport')}
              >
                Khám phá bộ sưu tập Tech Sport &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
