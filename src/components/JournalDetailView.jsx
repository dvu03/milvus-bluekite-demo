import React from 'react';
import ProductCard from './ProductCard';
import { JOURNAL_ARTICLES, PRODUCTS } from '../data/mockData';

export default function JournalDetailView({ articleSlug, onNavigate, onAddToCart, wishlist = [], onToggleWishlist, onOpenQuickView }) {
  const article = JOURNAL_ARTICLES.find(a => a.slug === articleSlug) || JOURNAL_ARTICLES[0];

  // Load related products
  const relatedProds = PRODUCTS.filter(p => article.relatedProducts?.includes(p.id));

  const handleQuickAdd = (prod) => {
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
    <div className="journal-detail-page animate-fade-in">
      {/* Banner Hero */}
      <section 
        className="collection-hero-banner"
        style={{ '--col-accent-color': 'var(--milvus-navy)', padding: '48px 0' }}
      >
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="breadcrumbs">
            <span onClick={() => onNavigate('journal')}>Journal Hub</span> / <strong>Chi tiết bài viết</strong>
          </div>
          <span className="eyebrow text-white opacity-80" style={{ marginTop: '12px' }}>
            {article.category}
          </span>
          <h1 className="serif text-white" style={{ fontSize: '38px', lineHeight: '1.2', margin: '8px 0 16px' }}>
            {article.title}
          </h1>
          <div style={{ display: 'flex', gap: '16px', color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>
            <span>📅 Ngày viết: {article.date}</span>
            <span>⏱️ Thời gian đọc: {article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Main content body */}
      <section className="section container" style={{ maxWidth: '800px', padding: '48px 24px' }}>
        {/* Large visual illustration */}
        <div className="look-img-wrapper" style={{ maxHeight: '360px', marginBottom: '32px', borderRadius: '12px' }}>
          <img src={article.image} alt={article.title} />
        </div>

        {/* Text Paragraphs */}
        <div className="article-body-text" style={{ display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '16px', lineHeight: '1.8', color: 'var(--mid)' }}>
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="finder-note" style={{ marginTop: '24px', padding: '12px', borderLeft: '3px solid var(--milvus-gold)' }}>
          📌 <em>Bài viết này là tư liệu mock-up nhằm minh họa cấu trúc tạp chí thời trang (editorial) của website Milvus × Bluekite.</em>
        </div>

        {/* Shop the look at bottom */}
        {relatedProds.length > 0 && (
          <div className="shop-the-look-journal" style={{ marginTop: '64px', borderTop: '1px solid var(--border)', paddingTop: '40px' }}>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Gợi ý mua sắm</span>
            <h3 className="serif" style={{ fontSize: '28px', color: 'var(--milvus-navy)', marginBottom: '24px' }}>
              Sản phẩm có trong bài viết
            </h3>

            <div className="grid-3 grid-mobile-2">
              {relatedProds.map(prod => (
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
        )}
      </section>
    </div>
  );
}
