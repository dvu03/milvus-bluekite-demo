import React from 'react';
import { JOURNAL_ARTICLES } from '../data/mockData';

export default function JournalView({ onNavigate }) {
  return (
    <div className="journal-page animate-fade-in">
      {/* Editorial Header */}
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Editorial journal</span>
          <h1 className="serif" style={{ fontSize: '48px', marginTop: '10px' }}>Phong cách của người dẫn đầu</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Chia sẻ các bí quyết chọn size, hướng dẫn phối màu sắc công sở, cẩm nang thời trang đi du lịch 
            và cách bảo quản chất liệu vải công nghệ cao bền vững lâu dài.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section container">
        <div className="grid-3 journal-grid">
          {JOURNAL_ARTICLES.map((art) => (
            <article key={art.id} className="journal-card card">
              {/* Image box */}
              <div className="product-img-wrapper" style={{ aspectRatio: '16/10' }}>
                <img src={art.image} alt={art.title} className="product-card-img" />
              </div>

              {/* Info content */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: 'calc(100% - 200px)', justifyContent: 'space-between' }}>
                <div>
                  <span className="eyebrow" style={{ fontSize: '10px', color: 'var(--milvus-gold)', marginBottom: '6px' }}>
                    {art.category}
                  </span>
                  <h3 
                    className="serif" 
                    style={{ fontSize: '20px', lineHeight: '1.3', color: 'var(--milvus-navy)', cursor: 'pointer' }}
                    onClick={() => onNavigate('journal', art.slug)}
                  >
                    {art.title}
                  </h3>
                  <p className="muted" style={{ fontSize: '12px', marginTop: '8px', lineHeight: '1.5' }}>
                    {art.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '18px', borderTop: '1px solid var(--border-light)', paddingTop: '12px' }}>
                  <span style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: '700' }}>
                    ⏱️ {art.readTime}
                  </span>
                  <button 
                    className="btn-text-link"
                    style={{ color: 'var(--milvus-navy)', fontWeight: '800' }}
                    onClick={() => onNavigate('journal', art.slug)}
                  >
                    Đọc bài &rarr;
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
