import React from 'react';
import { LIFESTYLES } from '../data/mockData';

export default function LifestyleHubView({ onNavigate }) {
  const list = Object.values(LIFESTYLES);

  return (
    <div className="lifestyle-hub-page animate-fade-in">
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Visual discovery</span>
          <h1 className="serif" style={{ fontSize: '48px', marginTop: '10px' }}>Mặc theo cách bạn sống</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Khám phá những cách phối đồ phù hợp với từng hoàn cảnh sử dụng: văn phòng chuyên nghiệp, 
            sân golf đẳng cấp, những chuyến đi công tác xa hay những ngày nghỉ ngơi năng động.
          </p>
        </div>
      </section>

      <section className="section container">
        {/* Lifestyle Cards Editorial Grid */}
        <div className="lifestyle-grid">
          {list.map((style, idx) => {
            // Map css grid index
            let gridClass = `style-card-${idx}`;
            if (idx === 4) {
              // Show active card as full row or separate box
              gridClass = `style-card-4-active`;
            }

            return (
              <div 
                key={style.id} 
                className={`lifestyle-card-premium card ${gridClass}`}
                onClick={() => onNavigate('lifestyle', style.id)}
                style={{ minHeight: idx === 0 || idx === 3 ? '440px' : '210px' }}
              >
                <div className="lifestyle-img-bg-wrapper">
                  <img src={style.image} alt={style.name} className="lifestyle-img-bg" />
                  <div className="lifestyle-overlay" style={{ background: `linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.25) 60%, transparent 100%)` }}></div>
                </div>
                <div className="lifestyle-card-info">
                  <span className="eyebrow lifestyle-card-title" style={{ color: 'var(--milvus-gold)' }}>{style.name}</span>
                  <h3 className="serif lifestyle-card-subtitle">{style.tagline}</h3>
                  <p className="lifestyle-card-desc" style={{ opacity: 0.9, height: 'auto', marginBottom: '12px' }}>
                    {style.description}
                  </p>
                  <span className="lifestyle-card-cta">
                    Khám phá phong cách &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
