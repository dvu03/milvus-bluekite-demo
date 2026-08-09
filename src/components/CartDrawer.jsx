import React from 'react';
import { PRODUCTS } from '../data/mockData';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem, onNavigate }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Cart recommendations (find products that aren't already in the cart)
  const inCartIds = cartItems.map(item => item.id);
  const recommendations = PRODUCTS.filter(p => !inCartIds.includes(p.id)).slice(0, 2);

  const handleCheckout = () => {
    alert('Thanh toán giả lập thành công! Cảm ơn bạn đã trải nghiệm demo.');
  };

  const handleQuickAddRecommended = (prod) => {
    onUpdateQty(prod.id, 1, {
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
    <div className="cart-drawer-overlay" onClick={onClose}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="cart-header">
          <h2>Giỏ Hàng ({cartItems.reduce((c, i) => c + i.quantity, 0)})</h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Đóng">✕</button>
        </div>

        {/* Items List */}
        <div className="cart-items-list">
          {cartItems.length > 0 ? (
            cartItems.map((item, idx) => (
              <div key={`${item.id}-${item.color}-${item.size}-${item.embroidery ? `${item.embroidery.text}-${item.embroidery.position}-${item.embroidery.color}` : 'none'}`} className="cart-item-row animate-fade-in">
                <div className="cart-item-img-box">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <div>
                    <div className="cart-item-title-row">
                      <span className="cart-item-name">{item.name}</span>
                      <button 
                        className="cart-item-remove-btn"
                        onClick={() => onRemoveItem(item.id, item.color, item.size, item.embroidery)}
                      >
                        Xóa
                      </button>
                    </div>
                    <p className="cart-item-meta">
                      Phân loại: {item.color} · Size: {item.size}
                    </p>
                    {item.embroidery && (
                      <p className="cart-item-meta" style={{ color: 'var(--milvus-gold)', fontSize: '10px', marginTop: '2px', fontWeight: '800' }}>
                        ✍️ Thêu chữ ký: "{item.embroidery.text || 'VIP'}" ({item.embroidery.position} / {item.embroidery.color})
                      </p>
                    )}
                  </div>

                  <div className="cart-item-qty-row">
                    <div className="quantity-control">
                      <button onClick={() => onUpdateQty(item.id, -1, item)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.id, 1, item)}>+</button>
                    </div>
                    <span className="cart-item-price">
                      {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="cart-empty-view">
              <span className="cart-empty-icon">🛒</span>
              <h3>Giỏ hàng của bạn đang trống.</h3>
              <p className="muted">Khám phá những sản phẩm phù hợp với phong cách của bạn.</p>
              <button 
                className="btn btn-primary-milvus" 
                onClick={() => { onNavigate('collection', 'president'); onClose(); }}
              >
                Khám phá các bộ sưu tập
              </button>
            </div>
          )}
        </div>

        {/* Cross Sell Recommendations in Cart */}
        {cartItems.length > 0 && recommendations.length > 0 && (
          <div className="cart-suggestions">
            <h4>Hoàn thiện outfit của bạn</h4>
            <div className="suggestions-list">
              {recommendations.map(prod => (
                <div 
                  key={prod.id} 
                  className="cross-sell-prod-card" 
                  onClick={() => {
                    handleQuickAddRecommended(prod);
                  }}
                  style={{ padding: '8px', background: 'var(--white)', border: '1px solid var(--border-light)' }}
                >
                  <div className="cross-sell-img-box" style={{ width: '50px', height: '50px' }}>
                    <img src={prod.images[0]} alt={prod.name} />
                  </div>
                  <div className="cross-sell-details" style={{ flex: 1 }}>
                    <span className="prod-name" style={{ fontSize: '13px' }}>{prod.name}</span>
                    <span className="prod-price" style={{ fontSize: '12px' }}>{prod.price.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <button 
                    className="cart-suggestion-add-btn" 
                    style={{ fontSize: '10px', padding: '4px 8px' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuickAddRecommended(prod);
                    }}
                  >
                    + Thêm
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div className="cart-footer-summary">
            <div className="cart-summary-row">
              <span>Tạm tính:</span>
              <span>{subtotal.toLocaleString('vi-VN')}đ</span>
            </div>
            <div className="cart-summary-row">
              <span>Vận chuyển:</span>
              <span className="text-success">Miễn phí ship toàn quốc</span>
            </div>
            <div className="cart-summary-row grand-total">
              <span>Tổng thanh toán:</span>
              <span>{subtotal.toLocaleString('vi-VN')}đ</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button className="btn btn-primary-milvus btn-block" onClick={handleCheckout}>
                Tiến Hành Thanh Toán &rarr;
              </button>
              <button className="btn btn-outline btn-block" onClick={onClose}>
                Tiếp tục mua sắm
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
