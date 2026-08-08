import React, { useState } from 'react';

export default function ProductCard({ 
  product, 
  onNavigate, 
  onOpenQuickView, 
  onToggleWishlist, 
  wishlist = [] 
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const displayImage = isHovered && product.images && product.images[1] 
    ? product.images[1] 
    : (product.images ? product.images[0] : '');

  const handleQuickAddClick = (e) => {
    e.stopPropagation();
    onOpenQuickView(product);
  };

  return (
    <article 
      className="product-card card-premium-editorial animate-fade-in"
      onClick={() => onNavigate('product', product.slug)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ cursor: 'pointer', background: 'transparent', border: 'none', boxShadow: 'none' }}
    >
      {/* Product Image Wrapper */}
      <div className="product-card-img-container" style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4', backgroundColor: 'var(--bg-light)' }}>
        {/* Wishlist toggle */}
        <button 
          className={`pdp-wishlist-toggle ${isWishlisted ? 'active' : ''}`}
          style={{ 
            position: 'absolute', 
            top: '12px', 
            right: '12px', 
            zIndex: 10,
            background: 'rgba(255,255,255,0.85)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>

        {/* Product image */}
        <img 
          src={displayImage} 
          alt={product.name} 
          className="product-card-main-img" 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover', 
            transition: 'transform 0.5s ease, opacity 0.3s ease',
            transform: isHovered ? 'scale(1.03)' : 'scale(1)'
          }} 
        />

        {/* Hover Quick Actions (Desktop only) */}
        <div className="product-hover-overlay-bar">
          <button 
            className="btn btn-primary-milvus btn-quick-view-overlay"
            onClick={handleQuickAddClick}
          >
            Thêm Nhanh &nbsp;+
          </button>
        </div>
      </div>

      {/* Info Block (Minimalist & Spacing Focused) */}
      <div className="product-card-info-box" style={{ paddingTop: '14px' }}>
        <span className="eyebrow product-card-collection-tag" style={{ color: 'var(--muted)', fontSize: '11px', display: 'block', marginBottom: '4px' }}>
          {product.brand} · {product.collection === 'president' ? 'President' : product.collection === 'theclub' ? 'The Club' : product.collection === 'office' ? 'Office' : 'Tech Sport'}
        </span>
        <h4 className="serif product-card-name" style={{ fontSize: '15px', color: 'var(--milvus-navy)', margin: '0 0 6px', fontWeight: '400', lineHeight: '1.4' }}>
          {product.name}
        </h4>
        <div className="product-card-price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="product-card-price" style={{ fontSize: '14px', fontWeight: '700', color: 'var(--milvus-navy)' }}>
            {product.price.toLocaleString('vi-VN')}đ
          </span>
          {/* Mobile quick add button */}
          <button 
            className="mobile-quick-add-btn"
            style={{ 
              display: 'none', 
              fontSize: '11px', 
              padding: '4px 10px', 
              borderRadius: '4px',
              background: 'var(--milvus-navy)',
              color: 'var(--white)',
              border: 'none',
              cursor: 'pointer'
            }}
            onClick={handleQuickAddClick}
          >
            + Giỏ
          </button>
        </div>

        {/* Color swatches dots */}
        <div className="swatches" style={{ marginTop: '8px', display: 'flex', gap: '6px' }}>
          {product.colors.map((color, idx) => (
            <span 
              key={idx} 
              className="swatch-dot" 
              style={{ 
                backgroundColor: color.hex, 
                width: '10px', 
                height: '10px', 
                borderRadius: '50%',
                display: 'inline-block',
                border: '1px solid var(--border-light)'
              }}
            ></span>
          ))}
        </div>
      </div>
    </article>
  );
}
