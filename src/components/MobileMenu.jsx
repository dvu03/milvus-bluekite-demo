import React from 'react';

export default function MobileMenu({ isOpen, onClose, onNavigate, onOpenQuiz }) {
  if (!isOpen) return null;

  return (
    <div className="mobile-menu-dropdown animate-fade-in">
      <div className="mobile-menu-inner">
        <button 
          className="mobile-nav-link" 
          onClick={() => { onNavigate('home'); onClose(); }}
        >
          Trang chủ
        </button>

        <button 
          className="mobile-nav-link" 
          onClick={() => { onNavigate('products'); onClose(); }}
          style={{ color: 'var(--milvus-gold)', fontWeight: '800' }}
        >
          Tất cả sản phẩm
        </button>

        {/* Milvus Accordion */}
        <details className="mobile-accordion">
          <summary className="mobile-accordion-title">MILVUS</summary>
          <div className="mobile-accordion-content">
            <button onClick={() => { onNavigate('collection', 'president'); onClose(); }}>
              President (Công sở cao cấp)
            </button>
            <button onClick={() => { onNavigate('collection', 'theclub'); onClose(); }}>
              The Club (Thể thao cao cấp)
            </button>
          </div>
        </details>

        {/* Bluekite Accordion */}
        <details className="mobile-accordion">
          <summary className="mobile-accordion-title">BLUEKITE</summary>
          <div className="mobile-accordion-content">
            <button onClick={() => { onNavigate('collection', 'office'); onClose(); }}>
              Office (Công sở phổ thông)
            </button>
            <button onClick={() => { onNavigate('collection', 'techsport'); onClose(); }}>
              Tech Sport (Thể thao công nghệ vải)
            </button>
          </div>
        </details>

        <button 
          className="mobile-nav-link" 
          onClick={() => { onNavigate('lifestyle'); onClose(); }}
        >
          Lifestyle Hub
        </button>
        <button 
          className="mobile-nav-link" 
          onClick={() => { onNavigate('bundle'); onClose(); }}
        >
          Bundle &amp; Pack
        </button>
        <button 
          className="mobile-nav-link" 
          onClick={() => { onNavigate('journal'); onClose(); }}
        >
          Editorial Journal
        </button>

        <div className="mobile-menu-cta-wrapper">
          <button 
            className="btn btn-gold btn-block"
            onClick={() => { onOpenQuiz(); onClose(); }}
          >
            Tìm phong cách
          </button>
        </div>
      </div>
    </div>
  );
}
