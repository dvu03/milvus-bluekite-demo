import React, { useState, useEffect } from 'react';
import { BUNDLES, PRODUCTS } from '../data/mockData';

export default function BundleDetailView({ bundleId, onNavigate, onAddToCart }) {
  const bundle = BUNDLES.find(b => b.id === bundleId) || BUNDLES[0];

  // Map bundle product IDs to actual product records
  const initialProducts = PRODUCTS.filter(p => bundle.products.includes(p.id));

  const [itemsConfig, setItemsConfig] = useState([]);
  const [bundleQuantity, setBundleQuantity] = useState(1);

  useEffect(() => {
    // Reset configuration when bundle changes
    const initialConfig = initialProducts.map(p => ({
      product: p,
      selectedSize: 'M',
      selectedColorIdx: 0,
      active: true
    }));
    setItemsConfig(initialConfig);
    setBundleQuantity(1);
  }, [bundle]);

  const toggleItemActive = (prodId) => {
    setItemsConfig(prev => prev.map(item => {
      if (item.product.id === prodId) {
        return { ...item, active: !item.active };
      }
      return item;
    }));
  };

  const updateItemSelect = (prodId, field, value) => {
    setItemsConfig(prev => prev.map(item => {
      if (item.product.id === prodId) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  // Pricing calculations
  const activeItems = itemsConfig.filter(i => i.active);
  const isBundleFull = activeItems.length === itemsConfig.length;

  const originalTotal = activeItems.reduce((sum, item) => sum + item.product.price, 0);

  // If the user keeps all items, they get the designated bundle price. Otherwise, they pay sum of selected items' prices.
  const bundlePrice = isBundleFull ? bundle.price : originalTotal;
  const savings = isBundleFull ? bundle.oldPrice - bundle.price : 0;

  const handleAddBundleToCart = () => {
    if (activeItems.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm trong bundle.');
      return;
    }

    activeItems.forEach(item => {
      // If the full bundle is active, we apply the discounted price ratio to each item
      const itemPrice = isBundleFull 
        ? Math.round(item.product.price * (bundle.price / originalTotal))
        : item.product.price;

      onAddToCart({
        id: item.product.id,
        name: item.product.name,
        price: itemPrice,
        image: item.product.images[item.selectedColorIdx] || item.product.images[0],
        color: item.product.colors[item.selectedColorIdx]?.name || 'Standard',
        size: item.selectedSize,
        quantity: bundleQuantity
      });
    });

    alert(`Đã thêm combo "${bundle.name}" vào giỏ hàng thành công!`);
  };

  return (
    <div className="bundle-detail-page animate-fade-in">
      <div className="container">
        {/* Breadcrumbs */}
        <div className="breadcrumbs" style={{ color: 'var(--muted)', marginBottom: '24px' }}>
          <span onClick={() => onNavigate('home')}>Trang chủ</span> / <span onClick={() => onNavigate('lifestyle')}>Bundle</span> / <strong>{bundle.name}</strong>
        </div>

        <div className="bundle-detail-grid">
          {/* Left Column: List of items to customize */}
          <div className="bundle-customizer-panel">
            <h2 className="serif" style={{ fontSize: '32px', color: 'var(--milvus-navy)' }}>Tùy chỉnh các món trong Set</h2>
            <p className="muted" style={{ fontSize: '14px', marginBottom: '12px' }}>
              Quý khách vui lòng chọn màu sắc và kích cỡ phù hợp cho từng sản phẩm dưới đây:
            </p>

            {itemsConfig.map((item) => {
              const prod = item.product;
              return (
                <div 
                  key={prod.id} 
                  className={`bundle-custom-item-card card ${item.active ? '' : 'disabled-look'}`}
                  style={{ opacity: item.active ? 1 : 0.6 }}
                >
                  <div className="bundle-custom-item-img">
                    <img 
                      src={prod.images[item.selectedColorIdx] || prod.images[0]} 
                      alt={prod.name} 
                    />
                  </div>

                  <div>
                    <span className="bundle-item-label">{prod.brand} COLLECTION</span>
                    <h3 className="bundle-item-name">{prod.name}</h3>
                    
                    {item.active ? (
                      <div className="bundle-item-selectors">
                        {/* Size Dropdown */}
                        <div>
                          <label className="pdp-group-label" style={{ fontSize: '10px' }}>Kích cỡ</label>
                          <select 
                            value={item.selectedSize}
                            onChange={(e) => updateItemSelect(prod.id, 'selectedSize', e.target.value)}
                            className="outfit-select-box"
                            style={{ padding: '6px 12px', minWidth: '80px' }}
                          >
                            {prod.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>

                        {/* Color Dropdown */}
                        <div>
                          <label className="pdp-group-label" style={{ fontSize: '10px' }}>Màu sắc</label>
                          <select 
                            value={item.selectedColorIdx}
                            onChange={(e) => updateItemSelect(prod.id, 'selectedColorIdx', Number(e.target.value))}
                            className="outfit-select-box"
                            style={{ padding: '6px 12px', minWidth: '120px' }}
                          >
                            {prod.colors.map((c, i) => <option key={i} value={i}>{c.name}</option>)}
                          </select>
                        </div>
                      </div>
                    ) : (
                      <p className="text-danger" style={{ fontSize: '12px', marginTop: '8px' }}>
                        * Sản phẩm này đã bị loại bỏ khỏi set combo.
                      </p>
                    )}

                    {/* Remove trigger */}
                    <button 
                      className="bundle-item-remove-trigger"
                      onClick={() => toggleItemActive(prod.id)}
                    >
                      {item.active ? 'Loại bỏ khỏi set' : 'Thêm lại vào set'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Summary & Purchase Box */}
          <div className="bundle-summary-panel card">
            <div className="bundle-summary-header">
              <span className="badge" style={{ backgroundColor: `${bundle.accent}12`, color: bundle.accent }}>
                {bundle.tag}
              </span>
              <h3 className="serif bundle-summary-title" style={{ marginTop: '8px' }}>{bundle.name}</h3>
              <span className="bundle-summary-for">Khuyên dùng: {bundle.for}</span>
            </div>

            <blockquote className="bundle-quote" style={{ borderLeftColor: bundle.accent }}>
              “{bundle.hook}”
            </blockquote>

            {/* Set configuration summary list */}
            <div style={{ margin: '24px 0', borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
              <span className="pdp-group-label">Chi tiết cấu hình set</span>
              <ul style={{ paddingLeft: '18px', fontSize: '13px', color: 'var(--mid)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {activeItems.map(item => (
                  <li key={item.product.id}>
                    <strong>{item.product.name}</strong> - Size {item.selectedSize}, màu {item.product.colors[item.selectedColorIdx]?.name}
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity Selector for Bundle */}
            <div className="pdp-selection-group" style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
              <span className="pdp-group-label">Số lượng Set Combo</span>
              <div className="quantity-control" style={{ width: 'max-content' }}>
                <button onClick={() => setBundleQuantity(Math.max(1, bundleQuantity - 1))}>−</button>
                <span>{bundleQuantity}</span>
                <button onClick={() => setBundleQuantity(bundleQuantity + 1)}>+</button>
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="outfit-pricing-summary" style={{ marginTop: '16px' }}>
              <div className="price-row">
                <span>Tổng giá lẻ:</span>
                <span>{(originalTotal * bundleQuantity).toLocaleString('vi-VN')}đ</span>
              </div>
              
              {isBundleFull ? (
                <>
                  <div className="price-row text-success">
                    <span>Ưu đãi Combo Set:</span>
                    <span>- {(savings * bundleQuantity).toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="price-row total-row grand-total" style={{ borderTopColor: 'var(--border)', margin: 0, padding: '10px 0 0', color: bundle.accent }}>
                    <span>Tổng cộng Combo:</span>
                    <span>{(bundlePrice * bundleQuantity).toLocaleString('vi-VN')}đ</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="price-row total-row">
                    <span>Tổng tiền thanh toán:</span>
                    <span>{(bundlePrice * bundleQuantity).toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="look-alert-banner">
                    💡 <em>Để được áp dụng giá trọn gói combo tiết kiệm hơn, vui lòng chọn lại tất cả sản phẩm trong set.</em>
                  </div>
                </>
              )}
            </div>

            <div style={{ marginTop: '24px' }}>
              <button 
                className="btn btn-primary-milvus btn-block" 
                onClick={handleAddBundleToCart}
                style={{ backgroundColor: bundle.accent }}
              >
                Mua cả Set Combo &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
