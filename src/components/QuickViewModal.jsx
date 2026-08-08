import React, { useState, useEffect } from 'react';

export default function QuickViewModal({ product, isOpen, onClose, onAddToCart, onNavigate }) {
  if (!isOpen || !product) return null;

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Reset local state when product changes
  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize('');
    setQuantity(1);
  }, [product]);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Vui lòng chọn kích cỡ (Size) của sản phẩm trước khi thêm vào giỏ.');
      return;
    }
    const color = product.colors[selectedColorIdx]?.name || '';
    onAddToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[selectedColorIdx] || product.images[0],
      color,
      size: selectedSize,
      quantity
    });
    onClose();
  };

  const handleGoToDetails = () => {
    onNavigate('product', product.slug);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Đóng">✕</button>
        
        <div className="quick-view-grid">
          {/* Left image */}
          <div className="quick-view-img-box">
            <img 
              src={product.images[selectedColorIdx] || product.images[0]} 
              alt={product.name} 
            />
          </div>

          {/* Right info */}
          <div className="quick-view-info">
            <div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>
                {product.brand} · {product.collection === 'president' ? 'President' : product.collection === 'theclub' ? 'The Club' : product.collection === 'office' ? 'Office' : 'Tech Sport'}
              </span>
              <h2 className="serif quick-view-title">{product.name}</h2>
              <div className="quick-view-price">
                {product.price.toLocaleString('vi-VN')}đ
                {product.compareAtPrice > product.price && (
                  <span className="pdp-price-compare" style={{ marginLeft: '10px', fontSize: '15px' }}>
                    {product.compareAtPrice.toLocaleString('vi-VN')}đ
                  </span>
                )}
              </div>
              <p className="muted" style={{ fontSize: '12px', margin: '8px 0 16px' }}>
                {product.description}
              </p>

              {/* Color swatches */}
              <div className="pdp-selection-group">
                <span className="pdp-group-label">
                  Màu sắc: <span className="pdp-group-value">{product.colors[selectedColorIdx]?.name}</span>
                </span>
                <div className="swatches">
                  {product.colors.map((color, idx) => (
                    <span
                      key={idx}
                      className={`swatch ${selectedColorIdx === idx ? 'active' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() => setSelectedColorIdx(idx)}
                    ></span>
                  ))}
                </div>
              </div>

              {/* Size selector */}
              <div className="pdp-selection-group">
                <span className="pdp-group-label">
                  Kích cỡ: <span className="pdp-group-value">{selectedSize || 'Chưa chọn'}</span>
                </span>
                <div className="pdp-sizes-grid">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      className={`pdp-size-btn ${selectedSize === s ? 'active' : ''}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="pdp-selection-group" style={{ marginBottom: '16px' }}>
                <span className="pdp-group-label">Số lượng</span>
                <div className="quantity-control" style={{ width: 'max-content' }}>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
              <button className="btn btn-primary-milvus btn-block" onClick={handleAddToCart}>
                Thêm Vào Giỏ hàng
              </button>
              <button className="btn btn-outline btn-block" onClick={handleGoToDetails}>
                Xem chi tiết đầy đủ &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
