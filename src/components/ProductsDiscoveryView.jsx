import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { COLLECTIONS, PRODUCTS } from '../data/mockData';

export default function ProductsDiscoveryView({ 
  onNavigate, 
  onAddToCart, 
  onToggleWishlist, 
  wishlist, 
  onOpenQuickView 
}) {
  const [activeCollectionId, setActiveCollectionId] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterSize, setFilterSize] = useState('all');
  const [filterColor, setFilterColor] = useState('all');
  const [filterPrice, setFilterPrice] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Filter products
  let filtered = [...PRODUCTS];

  if (activeCollectionId !== 'all') {
    filtered = filtered.filter(p => p.collection === activeCollectionId);
  }
  if (filterCategory !== 'all') {
    // Check for "Golf" or "Active" or general category matching
    if (filterCategory === 'GOLF') {
      filtered = filtered.filter(p => p.collection === 'theclub' || p.category === 'SPORT');
    } else if (filterCategory === 'ACTIVE') {
      filtered = filtered.filter(p => p.collection === 'techsport' || p.category === 'SPORT');
    } else {
      filtered = filtered.filter(p => p.category === filterCategory);
    }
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
    filtered.reverse(); // simulated newest
  } else if (sortBy === 'popular') {
    filtered.sort((a, b) => (b.isHero ? 1 : 0) - (a.isHero ? 1 : 0));
  }

  const collectionsList = [
    { id: 'all', name: 'Tất cả' },
    { id: 'president', name: 'Milvus President' },
    { id: 'theclub', name: 'Milvus The Club' },
    { id: 'office', name: 'Bluekite Office' },
    { id: 'techsport', name: 'Bluekite Tech Sport' }
  ];

  return (
    <div className="products-discovery-page animate-fade-in">
      
      {/* Editorial Catalog Hero */}
      <section className="collection-hero-banner" style={{ '--col-accent-color': '#0C2340', padding: '60px 0' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <div className="breadcrumbs" style={{ justifyContent: 'center' }}>
            <span onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>Trang chủ</span> / <strong>Tất cả sản phẩm</strong>
          </div>
          <span className="eyebrow text-white opacity-80" style={{ letterSpacing: '0.2em' }}>COLLECTION</span>
          <h1 className="serif text-white" style={{ fontSize: '42px', marginTop: '10px' }}>Khám phá sản phẩm</h1>
          <p className="text-white opacity-90 lead" style={{ marginTop: '16px' }}>
            Những lựa chọn được tuyển chọn cho công sở, golf, di chuyển và phong cách sống hiện đại của nam giới.
          </p>
        </div>
      </section>

      {/* Collection switcher chips */}
      <div className="container" style={{ marginTop: '30px', textAlign: 'center' }}>
        <div className="tier-switcher" style={{ display: 'inline-flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {collectionsList.map(col => (
            <button
              key={col.id}
              className={`tier-chip ${activeCollectionId === col.id ? 'active' : ''}`}
              style={{
                border: '1px solid var(--border)',
                background: activeCollectionId === col.id ? 'var(--milvus-navy)' : 'var(--white)',
                color: activeCollectionId === col.id ? 'var(--white)' : 'var(--mid)',
                borderRadius: '0',
                padding: '10px 20px',
                fontSize: '12px',
                fontWeight: '800',
                cursor: 'pointer',
                letterSpacing: '0.03em'
              }}
              onClick={() => setActiveCollectionId(col.id)}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and Sort bar */}
      <div className="collection-filter-bar" style={{ marginTop: '30px' }}>
        <div className="container filter-bar-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Desktop Filters */}
          <div className="filter-options" style={{ display: 'flex', gap: '12px' }}>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="sort-select">
              <option value="all">Danh mục: Tất cả</option>
              <option value="POLO">Áo Polo</option>
              <option value="SHIRT">Áo Sơ Mi</option>
              <option value="TROUSER">Quần Tây / Shorts</option>
              <option value="GOLF">Thể thao Golf</option>
              <option value="ACTIVE">Năng động Active</option>
            </select>

            <select value={filterSize} onChange={(e) => setFilterSize(e.target.value)} className="sort-select">
              <option value="all">Kích thước: Tất cả</option>
              <option value="S">S</option>
              <option value="M">M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
              <option value="XXL">XXL</option>
            </select>

            <select value={filterColor} onChange={(e) => setFilterColor(e.target.value)} className="sort-select">
              <option value="all">Màu sắc: Tất cả</option>
              <option value="Navy">Màu Navy</option>
              <option value="Gold">Màu Vàng cát</option>
              <option value="White">Màu Trắng</option>
              <option value="Black">Màu Đen</option>
              <option value="Grey">Màu Xám</option>
            </select>

            <select value={filterPrice} onChange={(e) => setFilterPrice(e.target.value)} className="sort-select">
              <option value="all">Giá thành: Tất cả</option>
              <option value="low">Dưới 500.000đ</option>
              <option value="high">Trên 500.000đ</option>
            </select>
          </div>

          {/* Sorting */}
          <div className="sort-option">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
              <option value="featured">Sắp xếp: Nổi bật</option>
              <option value="newest">Mới nhất</option>
              <option value="popular">Bán chạy nhất</option>
              <option value="price-asc">Giá thấp → cao</option>
              <option value="price-desc">Giá cao → thấp</option>
            </select>
          </div>

        </div>
      </div>

      {/* Product List Grid */}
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
            <div className="text-center py-20" style={{ padding: '80px 0' }}>
              <p className="muted">Không tìm thấy sản phẩm nào phù hợp với bộ lọc đã chọn.</p>
              <button 
                className="btn btn-outline" 
                style={{ marginTop: '20px' }}
                onClick={() => {
                  setActiveCollectionId('all');
                  setFilterCategory('all');
                  setFilterSize('all');
                  setFilterColor('all');
                  setFilterPrice('all');
                }}
              >
                Đặt lại bộ lọc
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
