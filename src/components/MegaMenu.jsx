import React from 'react';
import { COLLECTIONS } from '../data/mockData';

export default function MegaMenu({ brand, isOpen, onClose, onSelectCollection }) {
  if (!isOpen) return null;

  // Filter collections by brand
  const collectionsList = Object.values(COLLECTIONS).filter(
    (col) => col.brand === brand
  );

  return (
    <div className="mega-menu-overlay" onMouseLeave={onClose} onClick={onClose}>
      <div 
        className="mega-menu-container" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="container mega-menu-content">
          <div className="mega-menu-header">
            <span className="eyebrow">Dòng Sản Phẩm {brand}</span>
            <p className="mega-menu-brand-desc">
              {brand === 'MILVUS' 
                ? 'Phân khúc thời trang nam cao cấp dành cho doanh nhân và quý ông lịch lãm.' 
                : 'Thương hiệu con của Milvus - Thiết kế trẻ trung, hiện đại và ứng dụng công nghệ vải.'}
            </p>
          </div>

          <div className="mega-menu-grid">
            {collectionsList.map((col) => (
              <div 
                key={col.id} 
                className="mega-menu-card"
                onClick={() => {
                  onSelectCollection(col.id);
                  onClose();
                }}
              >
                <div className="mega-menu-img-wrapper">
                  <img src={col.image} alt={col.name} className="mega-menu-img" />
                  <div className="mega-menu-badge" style={{ backgroundColor: col.accentColor }}>
                    {col.name === 'President' || col.name === 'The Club' ? 'MILVUS' : 'BLUEKITE'}
                  </div>
                </div>
                <div className="mega-menu-details">
                  <h3 className="serif mega-menu-title">{col.name}</h3>
                  <span className="mega-menu-tagline">{col.tagline}</span>
                  <p className="mega-menu-desc">{col.description}</p>
                  <div className="mega-menu-target">
                    <strong>Đối tượng:</strong> {col.target}
                  </div>
                  <span className="mega-menu-cta" style={{ color: col.accentColor }}>
                    Khám phá bộ sưu tập &rarr;
                  </span>
                </div>
              </div>
            ))}

            {/* Editorial Highlight Column */}
            <div className="mega-menu-highlight">
              <div className="highlight-content">
                <span className="eyebrow" style={{ color: brand === 'MILVUS' ? 'var(--milvus-gold)' : 'var(--bluekite-blue)' }}>
                  Phong Cách Tuần Này
                </span>
                <h4 className="serif highlight-title">
                  {brand === 'MILVUS' ? 'Bản Sắc Nhà Lãnh Đạo' : 'Năng Động Mỗi Ngày'}
                </h4>
                <p className="highlight-text">
                  {brand === 'MILVUS' 
                    ? 'Khám phá triết lý thời trang Old Money tối giản nhưng giàu sức thuyết phục.' 
                    : 'Chất liệu chống nhăn Flex-wear giúp bạn duy trì diện mạo tươm tất từ 8h sáng tới tối muộn.'}
                </p>
                <button 
                  className="btn-text-link" 
                  style={{ color: brand === 'MILVUS' ? 'var(--milvus-gold)' : 'var(--bluekite-blue)' }}
                  onClick={() => {
                    onSelectCollection(collectionsList[0]?.id);
                    onClose();
                  }}
                >
                  Xem ngay xu hướng &rarr;
                </button>
              </div>
            </div>
          </div>
          <div className="mega-menu-footer" style={{ borderTop: '1px solid var(--border-light)', marginTop: '24px', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn btn-outline" 
              style={{ fontSize: '12px', padding: '8px 20px', cursor: 'pointer' }}
              onClick={() => {
                onSelectCollection('all');
                onClose();
              }}
            >
              Xem tất cả sản phẩm của {brand} &rarr;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
