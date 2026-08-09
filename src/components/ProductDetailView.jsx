import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS, REVIEWS, COLLECTIONS } from '../data/mockData';

export default function ProductDetailView({ 
  productSlug, 
  onNavigate, 
  onAddToCart, 
  onToggleWishlist, 
  wishlist, 
  onOpenQuickView 
}) {
  const product = PRODUCTS.find(p => p.slug === productSlug) || PRODUCTS[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all');

  // Custom Embroidery state
  const [hasEmbroidery, setHasEmbroidery] = useState(false);
  const [embroideryText, setEmbroideryText] = useState('');
  const [embroideryPosition, setEmbroideryPosition] = useState('Ngực trái');
  const [embroideryColor, setEmbroideryColor] = useState('Chỉ vàng');

  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const mainCta = document.getElementById('pdp-main-add-to-cart');
      if (mainCta) {
        const rect = mainCta.getBoundingClientRect();
        if (rect.bottom < 0) {
          setShowSticky(true);
        } else {
          setShowSticky(false);
        }
      } else {
        setShowSticky(window.scrollY > 600);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Complete the Look configuration
  const relatedIds = product.relatedProducts || [];
  const relatedItems = PRODUCTS.filter(p => relatedIds.includes(p.id));

  const [lookSelections, setLookSelections] = useState({}); // prod_id -> { active: boolean, size: string, color: string }

  // Recently Viewed logic
  useEffect(() => {
    // Add current product to recently viewed list in localStorage
    const recent = JSON.parse(localStorage.getItem('milvusRecent') || '[]');
    const updated = [product.id, ...recent.filter(id => id !== product.id)].slice(0, 5);
    localStorage.setItem('milvusRecent', JSON.stringify(updated));

    // Reset selectors on product change
    setActiveImageIdx(0);
    setSelectedColorIdx(0);
    setSelectedSize('');
    setQuantity(1);

    // Initialize complete the look states
    const initialLook = {};
    relatedItems.forEach(item => {
      initialLook[item.id] = {
        active: true,
        size: 'M',
        color: item.colors[0]?.name || 'Standard',
        price: item.price
      };
    });
    setLookSelections(initialLook);
  }, [product]);

  // Load recently viewed products
  const recentIds = JSON.parse(localStorage.getItem('milvusRecent') || '[]').filter(id => id !== product.id);
  const recentlyViewedProducts = PRODUCTS.filter(p => recentIds.includes(p.id));

  // Cross sells (products from other collections of the same brand)
  const crossSells = PRODUCTS.filter(p => p.brand === product.brand && p.collection !== product.collection).slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Vui lòng chọn kích cỡ (Size) của sản phẩm trước khi thêm vào giỏ hàng.');
      return false;
    }
    const finalPrice = hasEmbroidery ? product.price + 100000 : product.price;
    const finalName = hasEmbroidery 
      ? `${product.name} (Thêu chữ ký: ${embroideryText || 'VIP'})` 
      : product.name;
    onAddToCart({
      id: product.id,
      name: finalName,
      price: finalPrice,
      image: product.images[selectedColorIdx] || product.images[0],
      color: product.colors[selectedColorIdx]?.name || 'Standard',
      size: selectedSize,
      quantity,
      embroidery: hasEmbroidery ? { text: embroideryText, position: embroideryPosition, color: embroideryColor } : null
    });
    return true;
  };

  const handleBuyNow = () => {
    const success = handleAddToCart();
    if (success) {
      alert('Mua ngay thành công! Tiến hành thanh toán ở giỏ hàng.');
    }
  };

  // Complete the Look calculations
  const lookActiveItems = Object.keys(lookSelections).filter(id => lookSelections[id].active);
  const lookSubtotal = lookActiveItems.reduce((sum, id) => {
    const item = relatedItems.find(p => p.id === id);
    return sum + (item ? item.price : 0);
  }, product.price);

  // Apply bundle price if all items are selected
  const isLookBundleEligible = lookActiveItems.length === relatedItems.length && relatedItems.length > 0;
  const lookBundlePrice = isLookBundleEligible ? Math.round(lookSubtotal * 0.85) : lookSubtotal;
  const lookSavings = isLookBundleEligible ? lookSubtotal - lookBundlePrice : 0;

  const handleAddOutfitToCart = () => {
    if (!selectedSize) {
      alert('Vui lòng chọn kích cỡ (Size) của sản phẩm chính trước khi thêm cả outfit vào giỏ hàng.');
      return;
    }
    // Add main product
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[selectedColorIdx] || product.images[0],
      color: product.colors[selectedColorIdx]?.name || 'Standard',
      size: selectedSize,
      quantity: 1
    });

    // Add selected related items
    lookActiveItems.forEach(id => {
      const item = relatedItems.find(p => p.id === id);
      const sel = lookSelections[id];
      if (item) {
        onAddToCart({
          id: item.id,
          name: item.name,
          price: isLookBundleEligible ? Math.round(item.price * 0.85) : item.price,
          image: item.images[0],
          color: sel.color,
          size: sel.size,
          quantity: 1
        });
      }
    });

    alert('Đã thêm toàn bộ outfit được phối vào giỏ hàng với giá ưu đãi!');
  };

  const toggleLookItem = (id) => {
    setLookSelections(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        active: !prev[id].active
      }
    }));
  };

  const updateLookItemSelect = (id, field, value) => {
    setLookSelections(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        [field]: value
      }
    }));
  };

  const isWishlisted = wishlist.includes(product.id);

  // Reviews filtering
  let filteredReviews = REVIEWS;
  if (reviewFilter === '5star') {
    filteredReviews = REVIEWS.filter(r => r.stars === 5);
  }

  return (
    <div className="pdp-section-wrapper">
      <section className="section pdp-section">
        <div className="container pdp-grid">
          {/* Left Column: Image Gallery */}
          <div className="pdp-gallery-container">
            <div className="pdp-main-image-wrapper">
              <img 
                src={product.images[activeImageIdx] || product.images[0]} 
                alt={product.name} 
                className="pdp-main-image animate-fade-in"
              />
              <button 
                className={`pdp-wishlist-toggle ${isWishlisted ? 'active' : ''}`}
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Yêu thích"
              >
                {isWishlisted ? '♥' : '♡'}
              </button>
              <div className="mobile-gallery-hint">swipe to view details</div>
            </div>

            {/* Thumbnail Strip */}
            <div className="pdp-thumbnails-strip">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  className={`pdp-thumb-btn ${activeImageIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <img src={img} alt={`View ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Information panel */}
          <div className="pdp-info-panel">
            <div className="pdp-title-section">
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>
                {product.brand} · {product.collection === 'president' ? 'President' : product.collection === 'theclub' ? 'The Club' : product.collection === 'office' ? 'Office' : 'Tech Sport'}
              </span>
              <h1 className="serif">{product.name}</h1>
              <p className="muted" style={{ fontSize: '13px' }}>{product.type}</p>
              
              <div className="pdp-rating-row" style={{ marginTop: '8px' }}>
                <span className="star-gold">★★★★★</span>
                <span>{product.rating} ({REVIEWS.length} đánh giá)</span>
                <span className="dot-divider">&middot;</span>
                <span className="badge badge-gold">Đã xác minh</span>
              </div>

              <div className="pdp-price-row">
                <span className="pdp-price-current">
                  {product.price.toLocaleString('vi-VN')}đ
                </span>
                {product.compareAtPrice > product.price && (
                  <span className="pdp-price-compare">
                    {product.compareAtPrice.toLocaleString('vi-VN')}đ
                  </span>
                )}
              </div>
            </div>

            {/* Swatch color selectors */}
            <div className="pdp-selection-group">
              <span className="pdp-group-label">
                Màu sắc: <span className="pdp-group-value">{product.colors[selectedColorIdx]?.name}</span>
              </span>
              <div className="swatches">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    className={`swatch ${selectedColorIdx === idx ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => {
                      setSelectedColorIdx(idx);
                      // Sync gallery with color if matching index exists
                      if (idx < product.images.length) setActiveImageIdx(idx);
                    }}
                    title={color.name}
                  ></button>
                ))}
              </div>
            </div>

            {/* Size Selectors */}
            <div className="pdp-selection-group">
              <div className="pdp-size-label-row">
                <span className="pdp-group-label" style={{ marginBottom: 0 }}>
                  Kích cỡ: <span className="pdp-group-value">{selectedSize || 'Chưa chọn'}</span>
                </span>
                <button className="pdp-size-guide-btn" onClick={() => setIsSizeGuideOpen(true)}>
                  Bảng Size &amp; Hướng dẫn đo &rarr;
                </button>
              </div>
              <div className="pdp-sizes-grid" style={{ marginTop: '10px' }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`pdp-size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Embroidery (Thêu tên) Option */}
            <div className="embroidery" style={{ border: '1px dashed rgba(201, 168, 76, 0.7)', backgroundColor: '#FFFBF0', borderRadius: '12px', padding: '16px', margin: '20px 0' }}>
              <div className="embro-row" style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <input 
                  type="checkbox" 
                  id="embro" 
                  checked={hasEmbroidery}
                  onChange={(e) => setHasEmbroidery(e.target.checked)}
                  style={{ marginTop: '4px' }}
                />
                <label htmlFor="embro" style={{ cursor: 'pointer', fontSize: '13px' }}>
                  <strong>Thêu chữ ký cá nhân hóa (+100.000đ)</strong>
                  <span style={{ display: 'block', fontSize: '11px', color: 'var(--muted)', marginTop: '2px' }}>
                    Cá nhân hóa thêu chữ ký viết tắt ở ngực áo hoặc cổ tay áo President.
                  </span>
                </label>
              </div>

              {hasEmbroidery && (
                <div className="embro-inputs">
                  <input 
                    type="text"
                    className="input" 
                    placeholder="Chữ ký (tối đa 20 ký tự)"
                    maxLength={20}
                    value={embroideryText}
                    onChange={(e) => setEmbroideryText(e.target.value)}
                    style={{ width: '100%', height: '42px', border: '1px solid var(--border)', borderRadius: '0', padding: '0 12px', boxSizing: 'border-box', fontSize: '12px' }}
                  />
                  <select 
                    className="select"
                    value={embroideryPosition}
                    onChange={(e) => setEmbroideryPosition(e.target.value)}
                    style={{ width: '100%', height: '42px', border: '1px solid var(--border)', borderRadius: '0', padding: '0 12px', boxSizing: 'border-box', background: '#fff', fontSize: '12px' }}
                  >
                    <option value="Ngực trái">Ngực trái</option>
                    <option value="Cổ tay">Cổ tay</option>
                  </select>
                  <select 
                    className="select"
                    value={embroideryColor}
                    onChange={(e) => setEmbroideryColor(e.target.value)}
                    style={{ width: '100%', height: '42px', border: '1px solid var(--border)', borderRadius: '0', padding: '0 12px', boxSizing: 'border-box', background: '#fff', fontSize: '12px' }}
                  >
                    <option value="Chỉ vàng">Chỉ vàng</option>
                    <option value="Chỉ navy">Chỉ navy</option>
                  </select>
                </div>
              )}
            </div>

            {/* Quantity */}
            <div className="pdp-selection-group">
              <span className="pdp-group-label pdp-qty-label">Số lượng</span>
              <div className="quantity-control" style={{ width: 'max-content' }}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pdp-main-ctas">
              <button 
                id="pdp-main-add-to-cart"
                className="btn btn-primary-milvus btn-block" 
                onClick={handleAddToCart}
                style={{ padding: '16px' }}
              >
                🛒 Thêm vào giỏ hàng
              </button>
              <button 
                className="btn btn-gold btn-block" 
                onClick={handleBuyNow}
                style={{ padding: '16px' }}
              >
                ⚡ Mua ngay
              </button>
              <a 
                href="https://zalo.me" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline btn-block" 
                style={{ padding: '16px', background: '#FFFFFF', border: '1px solid #E4E1DB', color: 'var(--bluekite-blue)' }}
              >
                💬 Tư vấn qua Zalo OA trước khi mua
              </a>
            </div>

            {/* Service reassurances */}
            <div className="pdp-reassurances">
              <div className="reassurance-item">
                <span className="reassurance-icon">🚚</span>
                <strong>Miễn phí giao hàng</strong>
                <p style={{ fontSize: '10px' }}>Đơn hàng từ 500.000đ</p>
              </div>
              <div className="reassurance-item">
                <span className="reassurance-icon">🔄</span>
                <strong>Đổi trả 30 ngày</strong>
                <p style={{ fontSize: '10px' }}>Thủ tục nhanh chóng</p>
              </div>
              <div className="reassurance-item">
                <span className="reassurance-icon">📦</span>
                <strong>Đóng gói quà tặng</strong>
                <p style={{ fontSize: '10px' }}>Hộp quà President sang trọng</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Story / Origin block */}
      <section className="section pdp-story-section section-alt">
        <div className="container">
          <div className="pdp-story-container card">
            <div className="story-avatar-symbol serif">
              {product.name.split(' ')[1]?.[0] || 'M'}
            </div>
            <div className="pdp-story-content">
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Cảm Hứng Thiết Kế</span>
              <h2>Câu chuyện &amp; Bản sắc của {product.name}</h2>
              <p>{product.origin}</p>
              
              <div className="story-quote-italic">
                “Từng chi tiết cổ áo, vạt áo và đường thêu chìm đều được thiết kế để định hình phong thái của người mặc.”
              </div>
              
              <p style={{ marginTop: '16px', fontSize: '13px', fontStyle: 'italic' }}>
                * Nội dung trên là dữ liệu mô phỏng nhằm phục vụ mục đích thiết kế giao diện cao cấp.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fabric Technology spec bars */}
      <section className="section pdp-fabric-section">
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Chất Liệu &amp; Công Nghệ Vải</span>
            <h2>Chất lượng dệt tối ưu</h2>
          </div>
          
          <div className="grid-3 pdp-specs-grid">
            <div className="card tech-feature-card">
              <span style={{ fontSize: '32px' }}>🔬</span>
              <h3 className="serif" style={{ marginTop: '12px' }}>Cấu trúc sợi</h3>
              <p className="muted">{product.fabric}</p>
              <div className="spec-bar-meter">
                <div className="spec-bar-fill" style={{ width: '92%', backgroundColor: 'var(--milvus-navy)' }}></div>
              </div>
              <span style={{ fontSize: '11px', fontWeight: '800' }}>Tỷ lệ tối ưu: 92%</span>
            </div>

            <div className="card tech-feature-card">
              <span style={{ fontSize: '32px' }}>⚡</span>
              <h3 className="serif" style={{ marginTop: '12px' }}>Tính năng sợi</h3>
              <p className="muted">{product.technology}</p>
              <div className="spec-bar-meter">
                <div className="spec-bar-fill" style={{ width: '85%', backgroundColor: 'var(--milvus-gold)' }}></div>
              </div>
              <span style={{ fontSize: '11px', fontWeight: '800' }}>Hiệu năng mát: 85%</span>
            </div>

            <div className="card tech-feature-card">
              <span style={{ fontSize: '32px' }}>🏷️</span>
              <h3 className="serif" style={{ marginTop: '12px' }}>Phom dáng</h3>
              <p className="muted">{product.fit}</p>
              <div className="spec-bar-meter">
                <div className="spec-bar-fill" style={{ width: '90%', backgroundColor: 'var(--milvus-green)' }}></div>
              </div>
              <span style={{ fontSize: '11px', fontWeight: '800' }}>Độ chuẩn phom: 90%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Complete the look outfit customizer */}
      {relatedItems.length > 0 && (
        <section className="section pdp-outfit-section section-alt">
          <div className="container">
            <div className="sec-head">
              <span className="eyebrow">Trải Nghiệm Mua Sắm Trọn Bộ</span>
              <h2>Mặc đẹp dễ dàng - Complete The Look</h2>
              <p className="lead">
                Chúng tôi gợi ý cách kết hợp {product.name} cùng các sản phẩm đồng điệu để tạo thành một outfit hoàn chỉnh.
              </p>
            </div>

            <div className="pdp-outfit-container">
              {/* Left: Outfit main image preview */}
              <div className="look-image-col">
                <div className="look-img-wrapper" style={{ maxHeight: '520px' }}>
                  <img src={product.images[2] || product.images[0]} alt="Outfit preview" className="look-img" />
                </div>
              </div>

              {/* Right: Outfit builder list with checkboxes, size/color selectors */}
              <div className="outfit-builder-card card">
                <span className="eyebrow">Outfit Customizer</span>
                <h3 className="serif" style={{ fontSize: '24px', margin: '4px 0 20px', color: 'var(--milvus-navy)' }}>
                  Executive Monday Setup
                </h3>

                {/* Main Product row (fixed included) */}
                <div className="outfit-row-item">
                  <div className="outfit-checkbox active" style={{ cursor: 'default' }}>✓</div>
                  <div className="outfit-item-img">
                    <img src={product.images[0]} alt={product.name} />
                  </div>
                  <div>
                    <span className="outfit-item-name">{product.name}</span>
                    <div className="outfit-item-selects">
                      <span className="outfit-select-box">Size: {selectedSize}</span>
                      <span className="outfit-select-box">Màu: {product.colors[selectedColorIdx]?.name}</span>
                    </div>
                  </div>
                  <span className="outfit-item-price">{product.price.toLocaleString('vi-VN')}đ</span>
                </div>

                {/* Related items rows */}
                {relatedItems.map(item => {
                  const sel = lookSelections[item.id] || { active: false, size: 'M', color: item.colors[0]?.name };
                  return (
                    <div key={item.id} className="outfit-row-item">
                      <div 
                        className={`outfit-checkbox ${sel.active ? 'active' : ''}`}
                        onClick={() => toggleLookItem(item.id)}
                      >
                        {sel.active && '✓'}
                      </div>
                      <div className="outfit-item-img" onClick={() => toggleLookItem(item.id)}>
                        <img src={item.images[0]} alt={item.name} />
                      </div>
                      <div>
                        <span className="outfit-item-name" onClick={() => toggleLookItem(item.id)}>{item.name}</span>
                        {sel.active && (
                          <div className="outfit-item-selects">
                            {/* Size selector */}
                            <select 
                              value={sel.size} 
                              onChange={(e) => updateLookItemSelect(item.id, 'size', e.target.value)}
                              className="outfit-select-box"
                            >
                              {item.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            
                            {/* Color selector */}
                            <select 
                              value={sel.color} 
                              onChange={(e) => updateLookItemSelect(item.id, 'color', e.target.value)}
                              className="outfit-select-box"
                            >
                              {item.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                            </select>
                          </div>
                        )}
                      </div>
                      <span className="outfit-item-price">{item.price.toLocaleString('vi-VN')}đ</span>
                    </div>
                  );
                })}

                {/* Pricing Summary */}
                <div className="outfit-pricing-summary">
                  <div className="price-row">
                    <span>Tổng cộng giá lẻ:</span>
                    <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  
                  {isLookBundleEligible ? (
                    <>
                      <div className="price-row text-success">
                        <span>Ưu đãi Combo Outfit (Giảm 15%):</span>
                        <span>- {lookSavings.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="price-row total-row text-navy">
                        <span>Tổng giá Combo Outfit:</span>
                        <span>{lookBundlePrice.toLocaleString('vi-VN')}đ</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="price-row total-row">
                        <span>Tổng tạm tính:</span>
                        <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="look-alert-banner">
                        💡 <em>Chọn đầy đủ các món gợi ý để nhận chiết khấu thêm <strong>15%</strong> cho cả outfit!</em>
                      </div>
                    </>
                  )}
                </div>

                <div style={{ marginTop: '20px' }}>
                  <button className="btn btn-primary-milvus btn-block" onClick={handleAddOutfitToCart}>
                    Thêm Toàn Bộ Outfit Vào Giỏ Hàng
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Styling Guide Section */}
      <section className="section section-alt pdp-styling-guide-section" style={{ borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
            <span className="eyebrow">STYLING GUIDE</span>
            <h2>Gợi Ý Phối Đồ Chỉn Chu</h2>
            <p className="lead">Các gợi ý kết hợp trang phục tối ưu diện mạo cho từng hoàn cảnh công tác và đời sống thường nhật.</p>
          </div>
          <div className="grid-3" style={{ gap: '24px' }}>
            <div className="card" style={{ padding: '24px', background: 'var(--white)', border: 'none' }}>
              <div style={{ aspectRatio: '4/3', backgroundColor: 'var(--bg-light)', display: 'grid', placeItems: 'center', fontSize: '32px', marginBottom: '16px' }}>👔</div>
              <h4 className="serif" style={{ fontSize: '18px', margin: '0 0 10px' }}>The Boardroom</h4>
              <ul className="muted" style={{ paddingLeft: '18px', fontSize: '13px', lineHeight: '1.8' }}>
                <li>Áo polo/sơ mi phối hợp</li>
                <li>Quần tây tối màu lịch lãm</li>
                <li>Giày da hoặc Derby đen</li>
              </ul>
              <span className="tag" style={{ display: 'inline-block', background: 'var(--bg-light)', color: 'var(--mid)', fontSize: '11px', padding: '4px 8px', borderRadius: '4px', marginTop: '12px' }}>Họp đối tác / Gặp VIP</span>
            </div>

            <div className="card" style={{ padding: '24px', background: 'var(--white)', border: 'none' }}>
              <div style={{ aspectRatio: '4/3', backgroundColor: 'var(--bg-light)', display: 'grid', placeItems: 'center', fontSize: '32px', marginBottom: '16px' }}>💼</div>
              <h4 className="serif" style={{ fontSize: '18px', margin: '0 0 10px' }}>Business Casual</h4>
              <ul className="muted" style={{ paddingLeft: '18px', fontSize: '13px', lineHeight: '1.8' }}>
                <li>Áo polo/sơ mi dệt kim</li>
                <li>Quần kaki màu sáng trung tính</li>
                <li>Giày lười Oxford nâu trầm</li>
              </ul>
              <span className="tag" style={{ display: 'inline-block', background: 'var(--bg-light)', color: 'var(--mid)', fontSize: '11px', padding: '4px 8px', borderRadius: '4px', marginTop: '12px' }}>Văn phòng năng động</span>
            </div>

            <div className="card" style={{ padding: '24px', background: 'var(--white)', border: 'none' }}>
              <div style={{ aspectRatio: '4/3', backgroundColor: 'var(--bg-light)', display: 'grid', placeItems: 'center', fontSize: '32px', marginBottom: '16px' }}>⛳</div>
              <h4 className="serif" style={{ fontSize: '18px', margin: '0 0 10px' }}>Smart Casual / Outdoor</h4>
              <ul className="muted" style={{ paddingLeft: '18px', fontSize: '13px', lineHeight: '1.8' }}>
                <li>Áo thun polo dệt ngọc trai hoặc thun ClubDry</li>
                <li>Quần shorts co giãn hoặc Jeans nhẹ</li>
                <li>Giày thể thao trắng sạch tối giản</li>
              </ul>
              <span className="tag" style={{ display: 'inline-block', background: 'var(--bg-light)', color: 'var(--mid)', fontSize: '11px', padding: '4px 8px', borderRadius: '4px', marginTop: '12px' }}>Cuối tuần / Fairway golf</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Suggestions Section */}
      <section className="section pdp-bundle-suggest-section">
        <div className="container">
          <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
            <span className="eyebrow">BUNDLE SUGGEST</span>
            <h2>Combo Tiết Kiệm Gợi Ý Có Sản Phẩm Này</h2>
            <p className="lead">Mua theo set phối sẵn để nhận ưu đãi lên đến 15% kèm đóng gói quà tặng President GiftBox sang trọng.</p>
          </div>
          <div className="grid-2">
            <div className="card" style={{ padding: '24px', borderLeft: '4px solid var(--milvus-gold)', borderRight: 'none', borderTop: 'none', borderBottom: 'none', background: 'var(--white)' }}>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Milvus President Pack</span>
              <h3 className="serif" style={{ fontSize: '24px', margin: '8px 0' }}>Executive Set</h3>
              <p className="muted" style={{ fontSize: '13px' }}>Combo cao cấp đầy đủ cho CEO - sản phẩm bạn đang xem được bao gồm sẵn trong set.</p>
              <div style={{ display: 'grid', gap: '8px', margin: '16px 0', fontSize: '13px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--border-light)', paddingBottom: '6px' }}>
                  <span>✓ {product.name}</span>
                  <strong>{product.price.toLocaleString('vi-VN')}đ</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--border-light)', paddingBottom: '6px' }}>
                  <span>Sơ mi công sở cao cấp</span>
                  <span>890.000đ</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Hộp quà tặng President &amp; Thiệp viết tay</span>
                  <span className="text-success" style={{ color: 'var(--club)' }}>Tặng kèm</span>
                </div>
              </div>
              <span className="save" style={{ display: 'inline-block', padding: '4px 8px', background: '#E1F5EE', color: 'var(--club)', fontSize: '10px', fontWeight: '800', borderRadius: '4px', marginBottom: '16px' }}>Tiết kiệm 15%</span>
              <button className="btn btn-primary-milvus btn-block" onClick={() => onNavigate('bundle', 'bundle_exec')}>Mua combo này &rarr;</button>
            </div>

            <div className="card" style={{ padding: '24px', borderLeft: '4px solid var(--bluekite-blue)', borderRight: 'none', borderTop: 'none', borderBottom: 'none', background: 'var(--white)' }}>
              <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>Gift Premium Pack</span>
              <h3 className="serif" style={{ fontSize: '24px', margin: '8px 0' }}>Boss Gift Set</h3>
              <p className="muted" style={{ fontSize: '13px' }}>Dành tặng đối tác hoặc sếp, bao gồm thêu tên cá nhân hóa theo yêu cầu.</p>
              <div style={{ display: 'grid', gap: '8px', margin: '16px 0', fontSize: '13px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--border-light)', paddingBottom: '6px' }}>
                  <span>✓ {product.name}</span>
                  <strong>{product.price.toLocaleString('vi-VN')}đ</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed var(--border-light)', paddingBottom: '6px' }}>
                  <span>Sơ mi lụa hoặc Polo The Club</span>
                  <span>890.000đ</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Thêu chữ ký tùy chỉnh + Hộp quà Boss</span>
                  <span className="text-success" style={{ color: 'var(--club)' }}>Tặng kèm</span>
                </div>
              </div>
              <span className="save" style={{ display: 'inline-block', padding: '4px 8px', background: '#E1F5EE', color: 'var(--club)', fontSize: '10px', fontWeight: '800', borderRadius: '4px', marginBottom: '16px' }}>Personalized Pack</span>
              <button className="btn btn-outline btn-block" onClick={() => onNavigate('corporate')}>Yêu cầu tư vấn B2B &rarr;</button>
            </div>
          </div>
        </div>
      </section>

      {/* Review details */}
      <section className="section pdp-reviews-section" style={{ borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Đánh Giá Phản Hồi</span>
            <h2>Đánh giá từ khách hàng</h2>
          </div>

          <div className="pdp-reviews-box" style={{ marginBottom: '24px' }}>
            <div className="reviews-summary-circle">
              <span className="big-rating-number">4.9</span>
              <span className="star-gold" style={{ fontSize: '20px', margin: '4px 0' }}>★★★★★</span>
              <p className="muted" style={{ fontSize: '12px' }}>Dựa trên {REVIEWS.length} đánh giá thực tế</p>
            </div>
            
            <div style={{ flex: 1 }}>
              <div className="breakdown-row">
                <span>5 sao</span>
                <div className="breakdown-bar"><div className="breakdown-fill" style={{ width: '92%' }}></div></div>
                <span>92%</span>
              </div>
              <div className="breakdown-row">
                <span>4 sao</span>
                <div className="breakdown-bar"><div className="breakdown-fill" style={{ width: '8%' }}></div></div>
                <span>8%</span>
              </div>
              <div className="breakdown-row">
                <span>3 sao</span>
                <div className="breakdown-bar"><div className="breakdown-fill" style={{ width: '0%' }}></div></div>
                <span>0%</span>
              </div>
            </div>
          </div>

          {/* Tag Cloud */}
          <div className="review-tag-cloud" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '40px', padding: '16px', background: 'var(--bg-light)', borderRadius: '12px' }}>
            <strong style={{ fontSize: '12px', color: 'var(--milvus-navy)', alignSelf: 'center' }}>Từ khóa phổ biến:</strong>
            <span className="tag-pill" style={{ background: '#fff', border: '1px solid var(--border-light)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', color: 'var(--mid)' }}>Chất vải tốt (32)</span>
            <span className="tag-pill" style={{ background: '#fff', border: '1px solid var(--border-light)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', color: 'var(--mid)' }}>Form đứng dáng (28)</span>
            <span className="tag-pill" style={{ background: '#fff', border: '1px solid var(--border-light)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', color: 'var(--mid)' }}>Màu chuẩn ảnh (21)</span>
            <span className="tag-pill" style={{ background: '#fff', border: '1px solid var(--border-light)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', color: 'var(--mid)' }}>Giao hàng nhanh (19)</span>
            <span className="tag-pill" style={{ background: '#fff', border: '1px solid var(--border-light)', fontSize: '11px', padding: '6px 12px', borderRadius: '4px', color: 'var(--mid)' }}>Đáng tiền (17)</span>
          </div>

          <div className="reviews-filters-strip">
            <button 
              className={`filter-btn ${reviewFilter === 'all' ? 'active' : ''}`}
              onClick={() => setReviewFilter('all')}
            >
              Tất cả ({REVIEWS.length})
            </button>
            <button 
              className={`filter-btn ${reviewFilter === '5star' ? 'active' : ''}`}
              onClick={() => setReviewFilter('5star')}
            >
              Chỉ 5 sao
            </button>
            <span className="badge badge-gold" style={{ marginLeft: 'auto', alignSelf: 'center' }}>
              ⚠️ Dữ liệu review thử nghiệm
            </span>
          </div>

          <div className="grid-2">
            {filteredReviews.map((rev) => (
              <article key={rev.id} className="review-card-premium card" style={{ padding: '24px' }}>
                <div className="review-card-top" style={{ marginBottom: '12px' }}>
                  <div className="review-stars">
                    {Array.from({ length: rev.stars }).map((_, i) => (
                      <span key={i} className="star-gold">★</span>
                    ))}
                  </div>
                  <span className="badge-verified">✓ {rev.badge}</span>
                </div>
                <p className="review-quote-text" style={{ fontSize: '13px', margin: '8px 0 16px' }}>
                  <i>"{rev.comment || rev.quote}"</i>
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div className="review-avatar-circle" style={{ width: '30px', height: '30px', fontSize: '10px' }}>
                    {rev.avatar}
                  </div>
                  <div>
                    <span className="review-user-name" style={{ fontSize: '12px' }}>{rev.name}</span>
                    <span className="review-user-role" style={{ fontSize: '9px', display: 'block' }}>{rev.role} · {rev.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed PDP products */}
      {recentlyViewedProducts.length > 0 && (
        <section className="section pdp-recently-viewed-section section-alt">
          <div className="container">
            <div className="sec-head" style={{ marginBottom: '32px' }}>
              <span className="eyebrow">Lịch Sử Của Bạn</span>
              <h2>Sản phẩm bạn vừa xem</h2>
            </div>
            <div className="grid-4 grid-mobile-2">
              {recentlyViewedProducts.map(prod => (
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
          </div>
        </section>
      )}

      {/* Cross Sells recommendations */}
      {crossSells.length > 0 && (
        <section className="section pdp-cross-sell-section">
          <div className="container">
            <div className="sec-head" style={{ marginBottom: '32px' }}>
              <span className="eyebrow">Có Thể Bạn Thích</span>
              <h2>Khám phá sản phẩm tương tự</h2>
            </div>
            <div className="grid-4 grid-mobile-2">
              {crossSells.map(prod => (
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
          </div>
        </section>
      )}

      {/* Mobile Sticky bottom CTA panel */}
      {showSticky && (
        <div className="pdp-mobile-sticky-bar">
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <img 
              src={product.images[selectedColorIdx] || product.images[0]} 
              alt={product.name} 
              style={{ width: '36px', height: '48px', objectFit: 'cover', background: 'var(--bg-light)' }} 
            />
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '12px', fontWeight: '800', display: 'block', color: 'var(--milvus-navy)' }}>
                {product.name.length > 18 ? product.name.substring(0, 16) + '...' : product.name}
              </span>
              <span style={{ fontSize: '10px', color: 'var(--muted)' }}>
                {selectedSize || 'Chưa chọn size'}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--milvus-navy)', marginRight: '4px' }}>
              {product.price.toLocaleString('vi-VN')}đ
            </span>
            <button 
              className="btn btn-outline" 
              style={{ height: '40px', display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: '12px', margin: 0 }} 
              onClick={handleAddToCart}
            >
              + Giỏ
            </button>
          </div>
        </div>
      )}

      {/* Size Guide modal */}
      {isSizeGuideOpen && (
        <div className="modal-overlay" onClick={() => setIsSizeGuideOpen(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '520px' }}>
            <button className="modal-close-btn" onClick={() => setIsSizeGuideOpen(false)}>✕</button>
            <h3 className="serif" style={{ fontSize: '24px', marginBottom: '16px' }}>Bảng Chọn Size Áo Nam</h3>
            <table className="sizeTable" style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Size</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Ngực (cm)</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Vai (cm)</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Chiều cao (cm)</th>
                  <th style={{ padding: '10px', textAlign: 'left' }}>Cân nặng (kg)</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '10px' }}>S</td>
                  <td style={{ padding: '10px' }}>88-92</td>
                  <td style={{ padding: '10px' }}>42</td>
                  <td style={{ padding: '10px' }}>160-167</td>
                  <td style={{ padding: '10px' }}>50-58</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '10px' }}>M</td>
                  <td style={{ padding: '10px' }}>92-96</td>
                  <td style={{ padding: '10px' }}>44</td>
                  <td style={{ padding: '10px' }}>168-173</td>
                  <td style={{ padding: '10px' }}>59-68</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '10px' }}>L</td>
                  <td style={{ padding: '10px' }}>96-100</td>
                  <td style={{ padding: '10px' }}>46</td>
                  <td style={{ padding: '10px' }}>174-178</td>
                  <td style={{ padding: '10px' }}>69-78</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '10px' }}>XL</td>
                  <td style={{ padding: '10px' }}>100-106</td>
                  <td style={{ padding: '10px' }}>48</td>
                  <td style={{ padding: '10px' }}>179-184</td>
                  <td style={{ padding: '10px' }}>79-88</td>
                </tr>
                <tr>
                  <td style={{ padding: '10px' }}>XXL</td>
                  <td style={{ padding: '10px' }}>106-112</td>
                  <td style={{ padding: '10px' }}>50</td>
                  <td style={{ padding: '10px' }}>185-190</td>
                  <td style={{ padding: '10px' }}>89-98</td>
                </tr>
              </tbody>
            </table>
            <p className="muted" style={{ fontSize: '11px', marginTop: '16px' }}>
              * Số đo mang tính tham khảo tương đối. Nếu quý khách phân vân giữa hai size, khuyên chọn size lớn hơn để có trải nghiệm thoải mái nhất.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
