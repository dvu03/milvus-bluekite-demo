import React from 'react';
import { BUNDLES } from '../data/mockData';

export default function BundlePreview({ onNavigate }) {
  const handleBuyBundle = (bundleName) => {
    alert(`Đã thêm combo "${bundleName}" vào giỏ hàng với giá ưu đãi!`);
  };

  return (
    <section className="section bundle-preview-section">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head">
          <span className="eyebrow">Combo Ưu Đãi</span>
          <h2>Chọn sẵn một set. Mặc đẹp dễ dàng hơn.</h2>
          <p className="lead">
            Chúng tôi đóng gói sẵn các bộ trang phục cơ bản theo nhu cầu sử dụng thực tế. 
            Vừa đảm bảo sự ăn ý trong màu sắc chất liệu, vừa mang lại giá thành tốt nhất.
          </p>
        </div>

        {/* Bundles Grid */}
        <div className="grid-3 bundle-grid">
          {BUNDLES.map((bundle) => (
            <article 
              key={bundle.id} 
              className="bundle-card card" 
              style={{ '--bundle-border-accent': bundle.accent }}
            >
              {/* Tag header */}
              <div className="bundle-header-tag">
                <span className="badge" style={{ backgroundColor: `${bundle.accent}12`, color: bundle.accent }}>
                  {bundle.tag}
                </span>
                <span className="bundle-save-badge">{bundle.saveText}</span>
              </div>

              {/* Bundle Image */}
              <div className="bundle-img-wrapper">
                <img src={bundle.image} alt={bundle.name} className="bundle-img" />
              </div>

              {/* Content */}
              <div className="bundle-card-body">
                <h3 className="serif bundle-name">{bundle.name}</h3>
                <p className="bundle-target-label">Dành cho: <em>{bundle.for}</em></p>
                
                <div className="bundle-included-box">
                  <span className="included-title">Sản phẩm bao gồm:</span>
                  <p className="included-text">{bundle.items}</p>
                </div>

                <blockquote className="bundle-quote">
                  “{bundle.hook}”
                </blockquote>

                <div className="bundle-pricing-row">
                  <div className="prices">
                    <span className="old-price">
                      {bundle.oldPrice.toLocaleString('vi-VN')}đ
                    </span>
                    <span className="current-price" style={{ color: bundle.accent }}>
                      {bundle.price.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                  <button 
                    className="btn btn-outline bundle-action-btn"
                    onClick={() => handleBuyBundle(bundle.name)}
                    style={{ 
                      '--hover-bg': bundle.accent,
                      '--hover-text': '#fff'
                    }}
                  >
                    Mua Set &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
