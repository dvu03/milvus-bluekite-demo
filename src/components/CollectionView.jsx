import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { COLLECTIONS, PRODUCTS } from '../data/mockData';

export default function CollectionView({ 
  collectionId, 
  onNavigate, 
  onAddToCart, 
  onToggleWishlist, 
  wishlist, 
  onOpenQuickView 
}) {
  const collection = COLLECTIONS[collectionId.toUpperCase()];
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterSize, setFilterSize] = useState('all');
  const [filterColor, setFilterColor] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  if (!collection) {
    return (
      <div className="container section text-center">
        <h2>Không tìm thấy bộ sưu tập</h2>
        <button className="btn btn-primary-milvus" onClick={() => onNavigate('home')}>
          Quay lại trang chủ
        </button>
      </div>
    );
  }

  // Filter products
  let filtered = PRODUCTS.filter(p => p.collection === collectionId);

  if (filterCategory !== 'all') {
    filtered = filtered.filter(p => p.category === filterCategory);
  }
  if (filterSize !== 'all') {
    filtered = filtered.filter(p => p.sizes.includes(filterSize));
  }
  if (filterColor !== 'all') {
    filtered = filtered.filter(p => p.colors.some(c => c.name === filterColor));
  }
  if (filterPrice !== 'all') {
    if (filterPrice === 'low') {
      filtered = filtered.filter(p => p.price < 500000);
    } else if (filterPrice === 'high') {
      filtered = filtered.filter(p => p.price >= 500000);
    }
  }

  // Sorting
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'newest') {
    // simulated sorting
    filtered.reverse();
  }

  const crossSells = PRODUCTS.filter(p => p.brand === collection.brand && p.collection !== collectionId).slice(0, 2);

  const handleQuickAdd = (prod, e) => {
    e.stopPropagation();
    onAddToCart({
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.images[0],
      color: prod.colors[0]?.name || 'Standard',
      size: 'M',
      quantity: 1
    });
  };

  return (
    <div className="collection-view-page animate-fade-in">
      {/* Editorial Collection Banner */}
      <section 
        className="collection-hero-banner"
        style={{ '--col-accent-color': collection.accentColor }}
      >
        <div className="container collection-hero-inner">
          <div className="collection-hero-copy">
            <div className="breadcrumbs">
              <span onClick={() => onNavigate('home')}>Trang chủ</span> / <span>{collection.brand}</span> / <strong>{collection.name}</strong>
            </div>
            <span className="eyebrow text-white opacity-80">{collection.brand} COLLECTION</span>
            <h1 className="serif text-white">{collection.name}</h1>
            <p className="text-white opacity-90 lead" style={{ marginTop: '8px', marginBottom: '16px' }}>
              {collection.description}
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <div className="target-badge-label" style={{ marginTop: 0 }}>
                <span>🎯 Phân khúc:</span> {collection.target}
              </div>
              <div className="target-badge-label" style={{ marginTop: 0, backgroundColor: 'rgba(197, 168, 92, 0.2)' }}>
                <span>✨ Đặc trưng:</span> {collection.usp}
              </div>
            </div>

            {/* Collection Switcher Chips */}
            <div className="tier-switcher" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '24px' }}>
              <button 
                className={`tier-chip ${collectionId === 'president' ? 'active' : ''}`}
                style={{ 
                  border: '1px solid rgba(255,255,255,0.26)',
                  background: collectionId === 'president' ? '#fff' : 'rgba(255,255,255,0.08)',
                  color: collectionId === 'president' ? 'var(--milvus-navy)' : '#fff',
                  borderRadius: '999px',
                  padding: '8px 16px',
                  fontSize: '11px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  letterSpacing: '0.03em'
                }}
                onClick={() => onNavigate('collection', 'president')}
              >
                Milvus President
              </button>
              <button 
                className={`tier-chip ${collectionId === 'theclub' ? 'active' : ''}`}
                style={{ 
                  border: '1px solid rgba(255,255,255,0.26)',
                  background: collectionId === 'theclub' ? '#fff' : 'rgba(255,255,255,0.08)',
                  color: collectionId === 'theclub' ? 'var(--milvus-navy)' : '#fff',
                  borderRadius: '999px',
                  padding: '8px 16px',
                  fontSize: '11px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  letterSpacing: '0.03em'
                }}
                onClick={() => onNavigate('collection', 'theclub')}
              >
                Milvus The Club
              </button>
              <button 
                className={`tier-chip ${collectionId === 'office' ? 'active' : ''}`}
                style={{ 
                  border: '1px solid rgba(255,255,255,0.26)',
                  background: collectionId === 'office' ? '#fff' : 'rgba(255,255,255,0.08)',
                  color: collectionId === 'office' ? 'var(--milvus-navy)' : '#fff',
                  borderRadius: '999px',
                  padding: '8px 16px',
                  fontSize: '11px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  letterSpacing: '0.03em'
                }}
                onClick={() => onNavigate('collection', 'office')}
              >
                Bluekite Office
              </button>
              <button 
                className={`tier-chip ${collectionId === 'techsport' ? 'active' : ''}`}
                style={{ 
                  border: '1px solid rgba(255,255,255,0.26)',
                  background: collectionId === 'techsport' ? '#fff' : 'rgba(255,255,255,0.08)',
                  color: collectionId === 'techsport' ? 'var(--milvus-navy)' : '#fff',
                  borderRadius: '999px',
                  padding: '8px 16px',
                  fontSize: '11px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  letterSpacing: '0.03em'
                }}
                onClick={() => onNavigate('collection', 'techsport')}
              >
                Bluekite Tech Sport
              </button>
            </div>
          </div>
          <div className="collection-hero-visual">
            <img src={collection.image} alt={collection.name} className="collection-hero-img" />
          </div>
        </div>
      </section>

      {/* Filter and Sort bar */}
      <div className="collection-filter-bar">
        <div className="container filter-bar-inner">
          {/* Desktop Filters */}
          <div className="filter-options">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="sort-select">
              <option value="all">Danh mục: Tất cả</option>
              <option value="POLO">Áo Polo</option>
              <option value="SHIRT">Áo Sơ Mi</option>
              <option value="TROUSER">Quần Tây / Shorts</option>
              <option value="SPORT">Thể Thao</option>
            </select>

            <select value={filterSize} onChange={(e) => setFilterSize(e.target.value)} className="sort-select">
              <option value="all">Size: Tất cả</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>

            <select value={filterColor} onChange={(e) => setFilterColor(e.target.value)} className="sort-select">
              <option value="all">Màu sắc: Tất cả</option>
              <option value="Navy">Xanh Navy</option>
              <option value="Gold">Champagne Gold</option>
              <option value="White">Trắng Tinh</option>
              <option value="Forest Green">Xanh Forest</option>
              <option value="Black">Đen Carbon</option>
              <option value="Modern Blue">Modern Blue</option>
            </select>

            <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)} className="sort-select">
              <option value="all">Giá bán: Tất cả</option>
              <option value="low">Dưới 500.000đ</option>
              <option value="high">Trên 500.000đ</option>
            </select>

            {/* Mobile Filter Sheet Trigger */}
            <button 
              className="btn btn-outline mobile-filter-trigger"
              style={{ display: 'none', padding: '8px 16px', borderRadius: '20px' }}
              onClick={() => setIsMobileFilterOpen(true)}
            >
              Bộ lọc &nbsp;⚙
            </button>
          </div>

          <div className="sort-option">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="featured">Sắp xếp: Nổi bật</option>
              <option value="newest">Mới nhất</option>
              <option value="price-asc">Giá thấp → cao</option>
              <option value="price-desc">Giá cao → thấp</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile Filters bottom sheet drawer */}
      {isMobileFilterOpen && (
        <div className="modal-overlay" onClick={() => setIsMobileFilterOpen(false)} style={{ alignItems: 'flex-end', padding: 0 }}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ 
              borderRadius: '24px 24px 0 0', 
              padding: '30px 24px', 
              animation: 'slideUp 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)' 
            }}
          >
            <button className="modal-close-btn" onClick={() => setIsMobileFilterOpen(false)}>✕</button>
            <h3 className="serif" style={{ marginBottom: '20px' }}>Bộ lọc sản phẩm</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label className="pdp-group-label">Danh mục</label>
                <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="sort-select btn-block">
                  <option value="all">Tất cả danh mục</option>
                  <option value="POLO">Áo Polo</option>
                  <option value="SHIRT">Áo Sơ Mi</option>
                  <option value="TROUSER">Quần Tây / Shorts</option>
                </select>
              </div>

              <div>
                <label className="pdp-group-label">Kích thước</label>
                <select value={filterSize} onChange={(e) => setFilterSize(e.target.value)} className="sort-select btn-block">
                  <option value="all">Tất cả size</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                </select>
              </div>

              <div>
                <label className="pdp-group-label">Giá thành</label>
                <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)} className="sort-select btn-block">
                  <option value="all">Tất cả giá</option>
                  <option value="low">Dưới 500.000đ</option>
                  <option value="high">Trên 500.000đ</option>
                </select>
              </div>
            </div>

            <button className="btn btn-primary-milvus btn-block" onClick={() => setIsMobileFilterOpen(false)}>
              Áp dụng bộ lọc
            </button>
          </div>
        </div>
      )}

      {/* Product list section */}
      <section className="section collection-products-section">
        <div className="container">
          {filtered.length > 0 ? (
            <div className="grid-4 grid-mobile-2">
              {filtered.map(prod => (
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
          ) : (
            <div className="text-center py-20">
              <p className="muted">Không tìm thấy sản phẩm nào phù hợp với bộ lọc đã chọn.</p>
            </div>
          )}

          {/* Bundle Strip (Combo gợi ý) */}
          <div className="bundle-strip card" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '24px', alignItems: 'center', background: 'linear-gradient(135deg, #FFFFFF 0%, #F7F5F0 100%)', border: '1px solid var(--border-light)', borderRadius: '16px', padding: '30px', margin: '60px 0', boxShadow: '0 8px 24px rgba(0,0,0,0.02)' }}>
            <div className="strip-icon" style={{ width: '58px', height: '58px', borderRadius: '12px', backgroundColor: collection.accentColor, color: '#fff', display: 'grid', placeItems: 'center', fontSize: '26px' }}>
              {collectionId === 'president' ? '♛' : collectionId === 'theclub' ? '⛳' : collectionId === 'office' ? '💼' : '⚡'}
            </div>
            <div className="strip-copy" style={{ textAlign: 'left' }}>
              <div className="eyebrow" style={{ color: collection.accentColor, fontSize: '10px' }}>ĐỀ XUẤT CHO BẠN</div>
              <h3 className="serif" style={{ fontSize: '22px', margin: '4px 0 8px' }}>
                {collectionId === 'president' ? 'The Chairman Set — Combo đầy đủ cho CEO' : collectionId === 'theclub' ? 'Golf Day Pack — Sẵn sàng cho Clubhouse' : collectionId === 'office' ? 'Startup Must-Pick — Đứng dáng & Tiết kiệm' : 'Smart Work Set — 5 ngày tối giản'}
              </h3>
              <p className="muted" style={{ fontSize: '13px' }}>
                {collectionId === 'president' ? 'The Lincoln + Sơ mi lụa + Hộp quà President cao cấp. Tiết kiệm 15% so với mua lẻ.' : collectionId === 'theclub' ? 'The Eisenhower + The Ford Active Polo + phụ kiện golf. Tiết kiệm 15%.' : collectionId === 'office' ? 'Kennedy Polo x2 + Quần tây Truman. Tiết kiệm 20%.' : 'Polo Tech Sport x2 + Short co giãn. Combo tối ưu di chuyển.'}
              </p>
            </div>
            <button className="btn btn-primary-milvus" style={{ backgroundColor: collection.accentColor, borderColor: collection.accentColor }} onClick={() => onNavigate('bundle')}>
              Xem chi tiết Combo &rarr;
            </button>
          </div>

          {/* Cross sell directory link */}
          {crossSells.length > 0 && (
            <div className="collection-cross-sell card" style={{ marginTop: '80px', border: '1px solid var(--border-light)', background: 'var(--white)' }}>
              <div className="cross-sell-inner grid-2" style={{ padding: '30px' }}>
                <div className="cross-sell-copy" style={{ textAlign: 'left' }}>
                  <span className="eyebrow" style={{ color: collection.accentColor }}>CÓ THỂ BẠN CŨNG THÍCH</span>
                  <h3 className="serif" style={{ fontSize: '28px', margin: '8px 0 12px' }}>
                    {collectionId === 'president' ? 'Golf cũng cần đẳng cấp.' : 
                     collectionId === 'theclub' ? 'Quay lại boardroom đĩnh đạc.' : 
                     collectionId === 'office' ? 'Sẵn sàng nâng lên President?' : 
                     'Phong cách công sở thông minh.'}
                  </h3>
                  <p className="muted" style={{ fontSize: '13px', lineHeight: '1.6' }}>
                    {collectionId === 'president' ? 'Từ boardroom đến clubhouse, The Club giữ đúng tinh thần lãnh đạo nhưng nhẹ hơn, thoáng hơn và linh hoạt hơn.' : 
                     collectionId === 'theclub' ? 'Khi rời khỏi sân golf, dòng President giúp bạn sẵn sàng bước vào phòng họp với phong thái chỉn chu nhất.' : 
                     collectionId === 'office' ? 'Khi bạn cần diện mạo đĩnh đạc của người đứng đầu, dòng President mang lại chất vải cotton ngọc trai bóng mượt.' : 
                     'Chuyển từ vải tech thun co giãn sang polo công sở gọn gàng cùng dòng Bluekite Office.'}
                  </p>
                  <button 
                    className="btn btn-outline" 
                    style={{ marginTop: '20px', borderColor: collection.accentColor, color: collection.accentColor }}
                    onClick={() => onNavigate('collection', 
                      collectionId === 'president' ? 'theclub' : 
                      collectionId === 'theclub' ? 'president' : 
                      collectionId === 'office' ? 'president' : 'office'
                    )}
                  >
                    {collectionId === 'president' ? 'Khám phá The Club →' : 
                     collectionId === 'theclub' ? 'Khám phá President →' : 
                     collectionId === 'office' ? 'Khám phá President →' : 
                     'Khám phá Bluekite Office →'}
                  </button>
                </div>
                <div className="cross-sell-products grid-2 grid-mobile-2">
                  {crossSells.map(prod => (
                    <div 
                      key={prod.id} 
                      className="cross-sell-prod-card"
                      onClick={() => onNavigate('product', prod.slug)}
                      style={{ cursor: 'pointer', border: '1px solid var(--border-light)', padding: '10px' }}
                    >
                      <div className="cross-sell-img-box" style={{ aspectRatio: '3/4', overflow: 'hidden', background: 'var(--bg-light)' }}>
                        <img src={prod.images[0]} alt={prod.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div className="cross-sell-details" style={{ marginTop: '8px' }}>
                        <span className="prod-name" style={{ fontSize: '12px', fontWeight: '800', display: 'block' }}>{prod.name}</span>
                        <span className="prod-price" style={{ fontSize: '11px', color: 'var(--muted)' }}>{prod.price.toLocaleString('vi-VN')}đ</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
