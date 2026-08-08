import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { LIFESTYLES, PRODUCTS, BUNDLES } from '../data/mockData';

export default function LifestyleDetailView({ lifestyleId, onNavigate, onAddToCart, wishlist = [], onToggleWishlist, onOpenQuickView }) {
  const lifestyle = LIFESTYLES[lifestyleId] || LIFESTYLES.work;

  // Filter products by lifestyle tag
  const recommendedProducts = PRODUCTS.filter(p => p.lifestyle === lifestyle.id);

  // Link to specific bundle if exists
  const recommendedBundle = BUNDLES.find(b => b.id === lifestyle.bundleId) || BUNDLES[0];

  // Look checklist states
  const lookProducts = PRODUCTS.filter(p => lifestyle.products.includes(p.id));
  const [selectedItems, setSelectedItems] = useState({});

  useEffect(() => {
    // Reset selections when lifestyle changes
    const initialSelect = {};
    lookProducts.forEach(p => {
      initialSelect[p.id] = {
        active: true,
        size: 'M',
        color: p.colors[0]?.name || 'Standard'
      };
    });
    setSelectedItems(initialSelect);
  }, [lifestyleId]);

  const toggleItem = (id) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        active: !prev[id].active
      }
    }));
  };

  const updateSelect = (id, field, value) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const activeIds = Object.keys(selectedItems).filter(id => selectedItems[id].active);
  const lookSubtotal = activeIds.reduce((sum, id) => {
    const p = lookProducts.find(item => item.id === id);
    return sum + (p ? p.price : 0);
  }, 0);

  const isBundleEligible = activeIds.length === lookProducts.length && lookProducts.length > 0;
  const lookDiscountedTotal = isBundleEligible ? Math.round(lookSubtotal * 0.85) : lookSubtotal;
  const lookSavings = isBundleEligible ? lookSubtotal - lookDiscountedTotal : 0;

  const handleBuyOutfit = () => {
    if (activeIds.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm để mua.');
      return;
    }

    activeIds.forEach(id => {
      const p = lookProducts.find(item => item.id === id);
      const sel = selectedItems[id];
      if (p) {
        onAddToCart({
          id: p.id,
          name: p.name,
          price: isBundleEligible ? Math.round(p.price * 0.85) : p.price,
          image: p.images[0],
          color: sel.color,
          size: sel.size,
          quantity: 1
        });
      }
    });

    alert(`Đã thêm outfit hoàn chỉnh của lối sống "${lifestyle.name}" vào giỏ hàng!`);
  };

  const otherLifestyles = Object.values(LIFESTYLES).filter(l => l.id !== lifestyle.id).slice(0, 3);

  return (
    <div className="lifestyle-detail-page animate-fade-in">
      {/* Editorial Banner */}
      <section 
        className="collection-hero-banner"
        style={{ '--col-accent-color': 'var(--milvus-navy)' }}
      >
        <div className="container collection-hero-inner">
          <div className="collection-hero-copy">
            <div className="breadcrumbs">
              <span onClick={() => onNavigate('lifestyle')}>Lifestyle Hub</span> / <strong>{lifestyle.name}</strong>
            </div>
            <span className="eyebrow text-white opacity-80">Phối Đồ Theo Bối Cảnh</span>
            <h1 className="serif text-white">{lifestyle.tagline}</h1>
            <p className="text-white opacity-90 lead" style={{ marginTop: '8px' }}>
              {lifestyle.description}
            </p>
          </div>
          <div className="collection-hero-visual" style={{ height: '280px' }}>
            <img src={lifestyle.image} alt={lifestyle.name} className="collection-hero-img" />
          </div>
        </div>
      </section>

      {/* Story & Philosophy */}
      <section className="section container">
        <div className="pdp-story-container card" style={{ background: '#FAF6ED', borderLeft: '4px solid var(--milvus-gold)' }}>
          <div className="story-avatar-symbol serif" style={{ backgroundColor: 'var(--white)', color: 'var(--milvus-gold)' }}>
            💡
          </div>
          <div className="pdp-story-content">
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Triết lý tủ đồ</span>
            <h2>Phối đồ thông minh bối cảnh {lifestyle.name}</h2>
            <p className="lead">{lifestyle.story}</p>
            <div className="finder-note" style={{ marginTop: '10px' }}>
              * Dữ liệu mô phỏng hỗ trợ trải nghiệm thiết kế.
            </div>
          </div>
        </div>
      </section>

      {/* Complete the look outfit builder */}
      {lookProducts.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="sec-head">
              <span className="eyebrow">Lookbook gợi ý</span>
              <h2>Gợi ý Outfit: {lifestyle.lookTitle}</h2>
              <p className="lead">Phối sẵn trọn bộ tối ưu cho bối cảnh này. Có thể điều chỉnh phân loại size/màu của từng sản phẩm.</p>
            </div>

            <div className="pdp-outfit-container">
              <div className="look-image-col">
                <div className="look-img-wrapper" style={{ maxHeight: '480px' }}>
                  <img src={lifestyle.image} alt="Look preview" className="look-img" />
                </div>
              </div>

              <div className="outfit-builder-card card">
                <span className="eyebrow">Outfit builder</span>
                <h3 className="serif" style={{ fontSize: '24px', margin: '4px 0 20px', color: 'var(--milvus-navy)' }}>
                  {lifestyle.lookTitle}
                </h3>

                {lookProducts.map(prod => {
                  const sel = selectedItems[prod.id] || { active: false, size: 'M', color: prod.colors[0]?.name };
                  return (
                    <div key={prod.id} className="outfit-row-item">
                      <div 
                        className={`outfit-checkbox ${sel.active ? 'active' : ''}`}
                        onClick={() => toggleItem(prod.id)}
                      >
                        {sel.active && '✓'}
                      </div>
                      <div className="outfit-item-img" onClick={() => toggleItem(prod.id)}>
                        <img src={prod.images[0]} alt={prod.name} />
                      </div>
                      <div>
                        <span className="outfit-item-name" onClick={() => toggleItem(prod.id)}>{prod.name}</span>
                        {sel.active && (
                          <div className="outfit-item-selects">
                            <select
                              value={sel.size}
                              onChange={(e) => updateSelect(prod.id, 'size', e.target.value)}
                              className="outfit-select-box"
                            >
                              {prod.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>

                            <select
                              value={sel.color}
                              onChange={(e) => updateSelect(prod.id, 'color', e.target.value)}
                              className="outfit-select-box"
                            >
                              {prod.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                            </select>
                          </div>
                        )}
                      </div>
                      <span className="outfit-item-price">{prod.price.toLocaleString('vi-VN')}đ</span>
                    </div>
                  );
                })}

                <div className="outfit-pricing-summary">
                  <div className="price-row">
                    <span>Tổng tiền lẻ:</span>
                    <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
                  </div>

                  {isBundleEligible ? (
                    <>
                      <div className="price-row text-success">
                        <span>Ưu đãi trọn bộ (Giảm 15%):</span>
                        <span>- {lookSavings.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="price-row total-row text-navy">
                        <span>Giá trọn bộ outfit:</span>
                        <span>{lookDiscountedTotal.toLocaleString('vi-VN')}đ</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="price-row total-row">
                        <span>Tạm tính:</span>
                        <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="look-alert-banner">
                        💡 <em>Chọn đầy đủ {lookProducts.length} sản phẩm để nhận chiết khấu thêm <strong>15%</strong> cho cả outfit!</em>
                      </div>
                    </>
                  )}
                </div>

                <div style={{ marginTop: '20px' }}>
                  <button className="btn btn-primary-milvus btn-block" onClick={handleBuyOutfit}>
                    Thêm Toàn Bộ Outfit Vào Giỏ Hàng
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recommended individual products list */}
      <section className="section container">
        <div className="sec-head">
          <span className="eyebrow">Dòng Sản Phẩm Đề Xuất</span>
          <h2>Các thiết kế khuyên dùng cho bối cảnh này</h2>
        </div>

        <div className="grid-4 grid-mobile-2">
          {recommendedProducts.map(prod => (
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
      </section>

      {/* Suggested Bundle Promo */}
      {recommendedBundle && (
        <section className="section section-alt">
          <div className="container" style={{ maxWidth: '800px' }}>
            <div className="card" style={{ padding: '32px', borderLeft: `6px solid ${recommendedBundle.accent}` }}>
              <span className="badge" style={{ backgroundColor: `${recommendedBundle.accent}12`, color: recommendedBundle.accent }}>
                Combo gợi ý bối cảnh
              </span>
              <h3 className="serif" style={{ fontSize: '28px', marginTop: '10px' }}>Set combo: {recommendedBundle.name}</h3>
              <p className="muted" style={{ margin: '8px 0 16px' }}>{recommendedBundle.items}</p>
              <blockquote className="bundle-quote" style={{ borderLeftColor: recommendedBundle.accent, marginBottom: '20px' }}>
                “{recommendedBundle.hook}”
              </blockquote>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="old-price">{recommendedBundle.oldPrice.toLocaleString('vi-VN')}đ</span>
                  <div className="current-price" style={{ color: recommendedBundle.accent, fontSize: '24px', fontWeight: '800' }}>
                    {recommendedBundle.price.toLocaleString('vi-VN')}đ
                  </div>
                </div>
                <button 
                  className="btn btn-primary-milvus" 
                  style={{ backgroundColor: recommendedBundle.accent }}
                  onClick={() => onNavigate('bundle', recommendedBundle.id)}
                >
                  Tùy chỉnh &amp; Mua ngay &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cross-lifestyles recommendations */}
      <section className="section container">
        <div className="sec-head" style={{ marginBottom: '32px' }}>
          <span className="eyebrow">Khám Phá Thêm</span>
          <h2>Các bối cảnh sống khác của bạn</h2>
        </div>
        
        <div className="grid-3">
          {otherLifestyles.map(l => (
            <div 
              key={l.id} 
              className="lifestyle-card-premium card" 
              onClick={() => onNavigate('lifestyle', l.id)}
              style={{ minHeight: '200px' }}
            >
              <div className="lifestyle-img-bg-wrapper">
                <img src={l.image} alt={l.name} className="lifestyle-img-bg" />
                <div className="lifestyle-overlay" style={{ background: `linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)` }}></div>
              </div>
              <div className="lifestyle-card-info" style={{ padding: '16px' }}>
                <span className="eyebrow" style={{ color: 'var(--milvus-gold)', fontSize: '10px' }}>{l.name}</span>
                <h4 className="serif text-white">{l.tagline}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
