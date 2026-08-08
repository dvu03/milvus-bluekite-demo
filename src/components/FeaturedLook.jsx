import React, { useState, useEffect } from 'react';
import { FEATURED_LOOK } from '../data/mockData';

export default function FeaturedLook() {
  const [selectedItems, setSelectedItems] = useState(
    FEATURED_LOOK.products.reduce((acc, item) => {
      acc[item.id] = item.defaultOn;
      return acc;
    }, {})
  );

  const [pricing, setPricing] = useState({
    subtotal: 0,
    total: 0,
    savings: 0,
    isBundleEligible: false
  });

  const toggleItem = (id) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  useEffect(() => {
    // Count active items
    const activeIds = Object.keys(selectedItems).filter(id => selectedItems[id]);
    const isAllSelected = activeIds.length === FEATURED_LOOK.products.length;

    // Sum prices of active items
    const subtotal = activeIds.reduce((sum, id) => {
      const prod = FEATURED_LOOK.products.find(p => p.id === id);
      return sum + (prod ? prod.price : 0);
    }, 0);

    let total = subtotal;
    let savings = 0;

    if (isAllSelected) {
      // Apply bundle price if all items are selected
      total = FEATURED_LOOK.bundlePrice;
      savings = FEATURED_LOOK.saving;
    }

    setPricing({
      subtotal,
      total,
      savings,
      isBundleEligible: isAllSelected
    });
  }, [selectedItems]);

  const handlePurchase = () => {
    const activeProducts = FEATURED_LOOK.products.filter(p => selectedItems[p.id]);
    if (activeProducts.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm để tiếp tục.');
      return;
    }
    alert(`Đã thêm ${activeProducts.length} sản phẩm của outfit "Executive Monday" vào giỏ hàng với giá: ${pricing.total.toLocaleString('vi-VN')}đ.`);
  };

  return (
    <section className="section featured-look-section">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head">
          <span className="eyebrow">Gợi Ý Trang Phục</span>
          <h2>Mặc theo phong cách, không chỉ mua từng món</h2>
          <p className="lead">
            Một outfit phối sẵn hoàn chỉnh mang lại diện mạo đồng nhất, chỉn chu và giúp bạn tiết kiệm chi phí lẫn thời gian.
          </p>
        </div>

        <div className="featured-look-grid grid-2">
          {/* Left Column: Big lifestyle image */}
          <div className="look-image-col">
            <div className="look-img-wrapper">
              <img 
                src={FEATURED_LOOK.image} 
                alt="Executive Monday Styled Outfit" 
                className="look-img"
              />
              <div className="look-tag">
                <span className="eyebrow">Lookbook 2026</span>
                <h4 className="serif">Executive Monday</h4>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction checklist */}
          <div className="look-info-col card">
            <div className="look-info-header">
              <span className="badge badge-brand-milvus">Milvus President Accent</span>
              <h3 className="serif look-title">{FEATURED_LOOK.title}</h3>
              <p className="look-subtitle">{FEATURED_LOOK.subtitle}</p>
            </div>

            {/* Checklist of products */}
            <div className="look-checklist">
              {FEATURED_LOOK.products.map((item) => (
                <div 
                  key={item.id} 
                  className={`look-item-row ${selectedItems[item.id] ? 'checked' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div className="look-checkbox-box">
                    <span className={`look-checkbox ${selectedItems[item.id] ? 'active' : ''}`}>
                      {selectedItems[item.id] && '✓'}
                    </span>
                  </div>
                  <div className="look-item-details">
                    <span className="look-item-name">{item.name}</span>
                    <span className="look-item-price">
                      {item.price.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="look-price-summary">
              <div className="price-row">
                <span className="price-label">Tổng cộng các món:</span>
                <span className="price-value">{pricing.subtotal.toLocaleString('vi-VN')}đ</span>
              </div>
              
              {pricing.isBundleEligible ? (
                <>
                  <div className="price-row text-success">
                    <span className="price-label">Ưu đãi Bundle:</span>
                    <span className="price-value">- {pricing.savings.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="price-row total-row text-navy">
                    <span className="price-label">Giá trọn bộ outfit:</span>
                    <span className="price-value font-bold">{pricing.total.toLocaleString('vi-VN')}đ</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="price-row total-row">
                    <span className="price-label">Tạm tính:</span>
                    <span className="price-value font-bold">{pricing.total.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="look-alert-banner">
                    💡 <em>Chọn đầy đủ 3 món để áp dụng giá ưu đãi Bundle tiết kiệm ngay <strong>300.000đ</strong>!</em>
                  </div>
                </>
              )}
            </div>

            <div className="look-cta-wrapper">
              <button className="btn btn-primary-milvus btn-block" onClick={handlePurchase}>
                Mua cả outfit &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
