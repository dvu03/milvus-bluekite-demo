import React, { useState } from 'react';
import { PRODUCTS, COLLECTIONS } from '../data/mockData';

export default function BestSellers() {
  const [activeTab, setActiveTab] = useState('president');
  const [selectedColors, setSelectedColors] = useState({}); // product_id -> color_index

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const selectColor = (productId, colorIndex) => {
    setSelectedColors(prev => ({
      ...prev,
      [productId]: colorIndex
    }));
  };

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    alert(`Đã thêm "${product.name}" vào giỏ hàng thành công!`);
  };

  // Filter products by collection matching the active tab
  const filteredProducts = PRODUCTS.filter(p => p.collection === activeTab);

  return (
    <section className="section best-sellers-section section-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head">
          <span className="eyebrow">Xu Hướng Mua Sắm</span>
          <h2>Những sản phẩm được lựa chọn nhiều nhất</h2>
          <p className="lead">
            Tổng hợp các thiết kế được nam giới công sở và giới chơi golf ưa chuộng nhất nhờ phom dáng chuẩn xác và chất liệu tối ưu.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="best-sellers-tabs-container">
          <div className="best-sellers-tabs">
            {Object.values(COLLECTIONS).map(col => (
              <button
                key={col.id}
                className={`best-sellers-tab ${activeTab === col.id ? 'active' : ''}`}
                style={{ 
                  '--active-border-color': col.accentColor,
                  '--active-text-color': col.accentColor 
                }}
                onClick={() => handleTabChange(col.id)}
              >
                <span className="tab-brand">{col.brand}</span>
                <span className="tab-name serif">{col.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid-4 grid-mobile-2 best-sellers-grid">
          {filteredProducts.map(prod => {
            const currentColorIdx = selectedColors[prod.id] || 0;
            const currentColor = prod.colors[currentColorIdx];
            
            return (
              <article key={prod.id} className="product-card card">
                {/* Image Block */}
                <div className="product-img-wrapper">
                  <span className={`badge product-badge ${prod.brand === 'MILVUS' ? 'badge-gold' : 'badge-brand-bluekite'}`}>
                    {prod.brand}
                  </span>
                  
                  {prod.isHero && (
                    <span className="badge hero-badge">
                      ★ Hero
                    </span>
                  )}

                  <img src={prod.image} alt={prod.name} className="product-card-img" />

                  {/* Desktop Hover Quick Actions */}
                  <div className="product-hover-actions">
                    <button 
                      className="btn btn-white btn-block btn-quick-add"
                      onClick={(e) => handleQuickAdd(prod, e)}
                    >
                      Thêm Nhanh +
                    </button>
                  </div>
                </div>

                {/* Details Block */}
                <div className="product-info">
                  <span className="product-collection-tag">
                    {prod.brand} · {prod.collection === 'president' ? 'President' : prod.collection === 'theclub' ? 'The Club' : prod.collection === 'office' ? 'Office' : 'Tech Sport'}
                  </span>
                  <h3 className="product-name">{prod.name}</h3>
                  <p className="product-type-desc">{prod.type}</p>
                  
                  {/* Swatches selection */}
                  <div className="swatches">
                    {prod.colors.map((color, idx) => (
                      <span
                        key={idx}
                        className={`swatch ${currentColorIdx === idx ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={(e) => {
                          e.stopPropagation();
                          selectColor(prod.id, idx);
                        }}
                        title={`Màu ${idx + 1}`}
                      ></span>
                    ))}
                  </div>

                  <div className="product-card-footer">
                    <span className="product-price">
                      {prod.price.toLocaleString('vi-VN')}đ
                    </span>
                    
                    {/* Mobile Touch-friendly Quick Add Button (Visible only on mobile/tablet) */}
                    <button 
                      className="mobile-quick-add-btn" 
                      onClick={(e) => handleQuickAdd(prod, e)}
                      aria-label="Thêm nhanh vào giỏ"
                    >
                      + Giỏ Hàng
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
