import React from 'react';
import { COLLECTIONS } from '../data/mockData';

export default function BrandWorlds({ onNavigate }) {
  const collections = Object.values(COLLECTIONS);

  return (
    <section className="section brand-worlds-section">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head animate-fade-in">
          <span className="eyebrow">Hệ Sinh Thái Thời Trang</span>
          <h2>Tìm phong cách phù hợp với bạn</h2>
          <p className="lead">
            Bốn dòng sản phẩm. Bốn nhu cầu. Một hệ sinh thái thời trang nam đồng nhất đưa bạn qua mọi khoảnh khắc trong ngày.
          </p>
        </div>

        {/* 4 World Cards Grid */}
        <div className="grid-2 brand-worlds-grid">
          {collections.map((col) => (
            <div key={col.id} className="world-card card">
              {/* Card Image Area with overlay branding */}
              <div className="world-card-image-wrapper">
                <img src={col.image} alt={col.name} className="world-card-img" />
                <div className="world-card-brand-label" style={{ backgroundColor: col.accentColor }}>
                  {col.brand}
                </div>
              </div>

              {/* Card Content Area */}
              <div className="world-card-content">
                <div className="world-card-header">
                  <span className="eyebrow card-subtitle" style={{ color: col.accentColor }}>
                    {col.brand} {col.name.toUpperCase()}
                  </span>
                  <h3 className="serif world-card-title">{col.name}</h3>
                  <p className="world-card-tagline">{col.tagline}</p>
                </div>
                
                <p className="world-card-desc">{col.description}</p>

                <div className="world-card-target-box">
                  <span className="target-label">Đối tượng mục tiêu:</span>
                  <span className="target-value">{col.target}</span>
                </div>

                <div className="world-card-footer">
                  <button 
                    className="btn btn-block btn-outline world-card-cta"
                    style={{ '--hover-color': col.accentColor }}
                    onClick={() => onNavigate('collection', col.id)}
                  >
                    Khám phá {col.name} &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
