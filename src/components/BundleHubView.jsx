import React from 'react';
import { BUNDLES } from '../data/mockData';

export default function BundleHubView({ onNavigate }) {
  // Add Boss Gift Set custom item for display
  const displayBundles = [
    ...BUNDLES,
    {
      id: 'bundle_boss_gift',
      name: 'Boss Gift Set',
      tag: 'GIFT PREMIUM',
      collection: 'president',
      accent: '#C5A85C',
      for: 'Mua tặng sếp · Corporate gifting · Dịp đặc biệt',
      items: 'Polo President Tailored + Sơ mi Non-Iron + Thêu tên cá nhân & Hộp quà Boss sang trọng',
      price: 3200000,
      oldPrice: 3500000,
      saveText: 'Personalized Set',
      hook: 'Món quà tri ân tinh tế thể hiện rõ tâm ý và sự trân trọng của bạn dành cho người dẫn đầu.',
      image: '/images/bundle_executive.png',
      isGift: true
    }
  ];

  return (
    <div className="bundle-hub-page animate-fade-in">
      {/* Hero */}
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Combo &amp; Gift Packs</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Chọn sẵn — không cần suy nghĩ thêm</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Các combo cao cấp được phối sẵn theo nhu cầu bối cảnh sinh hoạt, làm việc, 
            và quà tặng sếp chỉn chu. Giúp bạn nâng cấp tủ đồ với chi phí tiết kiệm đến 20%.
          </p>
        </div>
      </section>

      {/* Grid listing */}
      <section className="section container">
        <div className="bundle-grid grid-2">
          {displayBundles.map(bun => (
            <article 
              key={bun.id} 
              className="bundle-page-card card" 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                overflow: 'hidden',
                background: 'var(--white)'
              }}
            >
              <div className="bundle-accent" style={{ height: '5px', backgroundColor: bun.accent }}></div>
              <div className="bundle-page-body" style={{ padding: '30px' }}>
                <span className="badge" style={{ backgroundColor: `${bun.accent}12`, color: bun.accent }}>
                  {bun.tag}
                </span>
                <h2 className="serif" style={{ fontSize: '28px', margin: '12px 0 4px', color: 'var(--milvus-navy)' }}>
                  {bun.name}
                </h2>
                <div className="for" style={{ fontSize: '13px', color: 'var(--muted)', fontStyle: 'italic', marginBottom: '20px' }}>
                  🎯 Phù hợp: {bun.for}
                </div>

                {/* Items list mock */}
                <div className="bundle-product-list" style={{ display: 'grid', gap: '12px', margin: '20px 0' }}>
                  <div className="bundle-product" style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'var(--bg-light)', padding: '10px', borderRadius: '8px' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--border-light)', display: 'grid', placeItems: 'center', fontSize: '18px' }}>👔</div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '12px', fontWeight: '800', display: 'block' }}>Sản phẩm chính 01</span>
                      <span style={{ fontSize: '10px', color: 'var(--muted)' }}>Phân loại cao cấp trong bộ</span>
                    </div>
                  </div>
                  <div className="bundle-product" style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'var(--bg-light)', padding: '10px', borderRadius: '8px' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--border-light)', display: 'grid', placeItems: 'center', fontSize: '18px' }}>👖</div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '12px', fontWeight: '800', display: 'block' }}>Sản phẩm đi kèm 02</span>
                      <span style={{ fontSize: '10px', color: 'var(--muted)' }}>Đồng bộ phom dáng phối sẵn</span>
                    </div>
                  </div>
                  <div className="bundle-product" style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'var(--bg-light)', padding: '10px', borderRadius: '8px' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--border-light)', display: 'grid', placeItems: 'center', fontSize: '18px' }}>🎁</div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '12px', fontWeight: '800', display: 'block' }}>Hộp quà President &amp; Thiệp viết tay</span>
                      <span style={{ fontSize: '10px', color: 'var(--muted)' }}>Được bao gồm sẵn</span>
                    </div>
                  </div>
                </div>

                <div className="bundle-pricing" style={{ borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)', padding: '16px 0', margin: '16px 0' }}>
                  <div className="price-line" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--mid)', marginBottom: '6px' }}>
                    <span>Giá trị mua lẻ:</span>
                    <span style={{ textDecoration: 'line-through' }}>{bun.oldPrice.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="price-line" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <strong>Giá ưu đãi Combo:</strong>
                    <strong style={{ fontSize: '20px', color: bun.accent }}>{bun.price.toLocaleString('vi-VN')}đ</strong>
                  </div>
                  <span className="save" style={{ display: 'inline-block', padding: '4px 8px', background: '#E1F5EE', color: 'var(--club)', fontSize: '10px', fontWeight: '800', marginTop: '10px', borderRadius: '4px' }}>
                    {bun.saveText}
                  </span>
                </div>

                <blockquote style={{ borderLeft: `3px solid ${bun.accent}`, paddingLeft: '14px', fontStyle: 'italic', fontSize: '13px', color: 'var(--mid)', margin: '16px 0 24px', borderRight: 0, paddingRight: 0 }}>
                  “{bun.hook}”
                </blockquote>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <button 
                    className="btn btn-primary-milvus btn-block" 
                    style={{ backgroundColor: bun.accent, borderColor: bun.accent }}
                    onClick={() => {
                      if (bun.isGift) {
                        onNavigate('corporate');
                      } else {
                        onNavigate('bundle', bun.id);
                      }
                    }}
                  >
                    {bun.isGift ? 'Gửi yêu cầu B2B / Quà tặng sếp →' : 'Tùy chỉnh combo & Mua ngay →'}
                  </button>
                  <button 
                    className="btn btn-outline btn-block"
                    onClick={() => onNavigate('collection', bun.collection)}
                  >
                    Khám phá dòng sản phẩm riêng lẻ
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* B2B Custom Builder Banner */}
        <div className="builder" style={{ marginTop: '60px', background: 'var(--white)', border: '1px solid var(--border)', borderRadius: '16px', padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ maxWidth: '640px' }}>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Custom Bundle Builder</span>
            <h2 className="serif" style={{ fontSize: '28px', margin: '6px 0' }}>Tự chọn combo đồng phục cho đội ngũ</h2>
            <p className="muted" style={{ fontSize: '14px' }}>
              Liên hệ nhận thiết kế combo riêng biệt theo nhận diện thương hiệu, thêu logo doanh nghiệp, 
              và xuất báo giá nhanh cho đơn hàng B2B số lượng lớn.
            </p>
          </div>
          <button 
            className="btn btn-primary-milvus" 
            onClick={() => onNavigate('corporate')}
          >
            Tạo combo doanh nghiệp &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
