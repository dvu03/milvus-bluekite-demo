import React, { useState } from 'react';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';

export default function Header({ onNavigate, onOpenQuiz, cartCount = 0, onOpenCart, onOpenSearch }) {
  const [activeBrandMenu, setActiveBrandMenu] = useState(null); // 'MILVUS', 'BLUEKITE', or null
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleBrandHover = (brand) => {
    setActiveBrandMenu(brand);
  };

  const handleBrandLeave = () => {
    setActiveBrandMenu(null);
  };

  return (
    <>
      <header className="sticky-header">
        <div className="container header-container">
          {/* Logo Brand Hierarchy */}
          <div className="logo-wrapper" onClick={() => onNavigate('home')}>
            <span className="logo-main">MILVUS</span>
            <span className="logo-sub-divider">×</span>
            <span className="logo-sub">BLUEKITE</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            <button className="nav-item" onClick={() => onNavigate('home')}>
              Trang chủ
            </button>
            
            <div 
              className="nav-item-dropdown"
              onMouseEnter={() => handleBrandHover('MILVUS')}
              onMouseLeave={handleBrandLeave}
            >
              <button className={`nav-item ${activeBrandMenu === 'MILVUS' ? 'active' : ''}`}>
                Milvus &nbsp;▼
              </button>
              <MegaMenu 
                brand="MILVUS" 
                isOpen={activeBrandMenu === 'MILVUS'} 
                onClose={handleBrandLeave}
                onSelectCollection={(colId) => {
                  if (colId === 'all') {
                    onNavigate('products');
                  } else {
                    onNavigate('collection', colId);
                  }
                }}
              />
            </div>

            <div 
              className="nav-item-dropdown"
              onMouseEnter={() => handleBrandHover('BLUEKITE')}
              onMouseLeave={handleBrandLeave}
            >
              <button className={`nav-item ${activeBrandMenu === 'BLUEKITE' ? 'active' : ''}`}>
                Bluekite &nbsp;▼
              </button>
              <MegaMenu 
                brand="BLUEKITE" 
                isOpen={activeBrandMenu === 'BLUEKITE'} 
                onClose={handleBrandLeave}
                onSelectCollection={(colId) => {
                  if (colId === 'all') {
                    onNavigate('products');
                  } else {
                    onNavigate('collection', colId);
                  }
                }}
              />
            </div>

            <button className="nav-item" onClick={() => onNavigate('lifestyle')}>
              Lifestyle
            </button>
            <button className="nav-item" onClick={() => onNavigate('bundle')}>
              Bundle
            </button>
            <button className="nav-item" onClick={() => onNavigate('journal')}>
              Journal
            </button>
          </nav>

          {/* Right Action Group */}
          <div className="header-actions">
            <button className="action-icon" aria-label="Tìm kiếm" onClick={onOpenSearch}>
              <span className="icon-svg">⌕</span>
            </button>
            <button 
              className="action-icon" 
              aria-label="Yêu thích" 
              onClick={() => {
                onNavigate('search'); // Redirect to search to browse or show toast in App
                alert('Mẹo: Bạn có thể click biểu tượng Trái tim (♥) ở thẻ sản phẩm để lưu yêu thích!');
              }}
            >
              <span className="icon-svg">♡</span>
            </button>
            <button className="action-icon cart-icon-btn" aria-label="Giỏ hàng" onClick={onOpenCart}>
              <span className="icon-svg">🛍️</span>
              <span className="cart-badge">{cartCount}</span>
            </button>
            
            <button className="btn btn-gold header-cta" onClick={() => onNavigate('style-finder')}>
              Tìm phong cách
            </button>

            {/* Mobile Hamburger Button */}
            <button 
              className="mobile-hamb" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu di động"
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Accordion Menu */}
        <MobileMenu 
          isOpen={isMobileMenuOpen} 
          onClose={() => setIsMobileMenuOpen(false)} 
          onNavigate={onNavigate} 
          onOpenQuiz={onOpenQuiz} 
        />
      </header>
    </>
  );
}
