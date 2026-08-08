import React from 'react';

export default function Hero({ onNavigate, onOpenQuiz }) {
  return (
    <section className="hero-section">
      <div className="container hero-container-grid">
        {/* Left Column: Copy & Actions */}
        <div className="hero-copy-col">
          <span className="eyebrow">Milvus × Bluekite — Thương hiệu thời trang nam hiện đại</span>
          <h1 className="serif hero-title animate-fade-in">
            Mặc đúng phong cách.<br />
            Đúng với vị trí của bạn.
          </h1>
          <p className="lead hero-subtext">
            Từ công sở cao cấp đến thể thao công nghệ — tìm phong cách phù hợp với cách bạn sống và làm việc. 
            Bộ sưu tập thiết kế độc quyền cho từng giai đoạn và dấu mốc của nam giới hiện đại.
          </p>
          <div className="hero-cta-group">
            <button 
              className="btn btn-primary-milvus" 
              onClick={() => onNavigate('collection', 'president')}
            >
              Khám phá Milvus
            </button>
            <button 
              className="btn btn-outline" 
              style={{ backgroundColor: 'var(--white)' }}
              onClick={() => onNavigate('collection', 'office')}
            >
              Khám phá Bluekite
            </button>
            <button 
              className="btn btn-gold" 
              onClick={onOpenQuiz}
            >
              Tìm phong cách &rarr;
            </button>
          </div>
        </div>

        {/* Right Column: High-fidelity image and card overlay */}
        <div className="hero-visual-col">
          <div className="hero-image-wrapper">
            <img 
              src="/images/hero_lifestyle.png" 
              alt="Vietnamese Male Executive Editorial Portrait" 
              className="hero-img animate-zoom-in"
            />
            {/* Elegant overlay badge card */}
            <div className="hero-overlay-card">
              <span className="eyebrow card-eyebrow">Dressed to Lead</span>
              <h3 className="serif card-title">The President Polo</h3>
              <p className="card-desc">Sợi Cotton Mercerized nhập khẩu cao cấp</p>
              <div className="card-price-row">
                <span className="card-price">850.000đ</span>
                <span className="card-brand-tag">MILVUS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
