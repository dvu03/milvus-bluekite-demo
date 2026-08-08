import React from 'react';
import { TECH_FEATURES } from '../data/mockData';

export default function TechnologyPreview() {
  const getIcon = (id) => {
    switch (id) {
      case 'tech_1': return '💨'; // Breathable
      case 'tech_2': return '↔️'; // Stretch
      case 'tech_3': return '⚡'; // Dry
      case 'tech_4': return '☁️'; // Light
      case 'tech_5': return '🛡️'; // Easy Care
      default: return '✦';
    }
  };

  return (
    <section className="section tech-preview-section">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head">
          <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>Đột Phá Kỹ Thuật Dệt</span>
          <h2>Công nghệ vải cho những ngày luôn chuyển động</h2>
          <p className="lead">
            Chúng tôi ứng dụng các giải pháp xử lý sợi vải thông minh để mang lại cảm giác thoải mái nhất 
            cho làn da nam giới Việt Nam trước thời tiết nóng ẩm đặc trưng.
          </p>
        </div>

        {/* Tech Features Grid */}
        <div className="grid-5 tech-features-grid">
          {TECH_FEATURES.map((tech) => (
            <div key={tech.id} className="tech-feature-card card">
              <div className="tech-icon-circle">
                <span className="tech-emoji">{getIcon(tech.id)}</span>
              </div>
              <h3 className="serif tech-feature-title">{tech.name}</h3>
              <p className="tech-feature-desc">{tech.desc}</p>
              
              {/* Decorative Tech Meter */}
              <div className="tech-meter-container">
                <div className="tech-meter-bar">
                  <div 
                    className="tech-meter-fill animate-width" 
                    style={{ 
                      width: tech.id === 'tech_1' ? '92%' : 
                             tech.id === 'tech_2' ? '88%' : 
                             tech.id === 'tech_3' ? '95%' : 
                             tech.id === 'tech_4' ? '90%' : '85%',
                      backgroundColor: 'var(--bluekite-blue)'
                    }}
                  ></div>
                </div>
                <div className="tech-meter-labels">
                  <span>Hiệu năng</span>
                  <span>
                    {tech.id === 'tech_1' ? '92%' : 
                     tech.id === 'tech_2' ? '88%' : 
                     tech.id === 'tech_3' ? '95%' : 
                     tech.id === 'tech_4' ? '90%' : '85%'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tech Callout */}
        <div className="tech-callout-banner card">
          <div className="banner-visual-left">
            <span className="banner-badge-icon">🔬</span>
          </div>
          <div className="banner-text-content">
            <h4 className="serif">Vải Airmax Tech &amp; ClubDry™ độc quyền</h4>
            <p className="muted">
              Hỗ trợ tối ưu hóa nhiệt độ cơ thể, giữ phom dáng áo phẳng phiu suốt cả ngày, không gây bết dính mồ hôi. 
              Áp dụng chính thức trên các sản phẩm Golf The Club và Bluekite Tech Sport.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
