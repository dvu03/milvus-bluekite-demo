import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS, COLLECTIONS, LIFESTYLES, JOURNAL_ARTICLES } from '../data/mockData';

export default function SearchView({ initialQuery = '', onNavigate, onOpenQuickView, wishlist = [], onToggleWishlist }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState({
    products: [],
    collections: [],
    lifestyles: [],
    journals: []
  });

  // Re-run search whenever query changes
  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      setResults({ products: [], collections: [], lifestyles: [], journals: [] });
      return;
    }

    // Match products
    const matchedProducts = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(trimmed) ||
      p.category.toLowerCase().includes(trimmed) ||
      p.description.toLowerCase().includes(trimmed) ||
      p.brand.toLowerCase().includes(trimmed) ||
      p.collection.toLowerCase().includes(trimmed) ||
      p.fabric.toLowerCase().includes(trimmed) ||
      p.technology.toLowerCase().includes(trimmed) ||
      p.origin.toLowerCase().includes(trimmed)
    );

    // Match collections
    const matchedCollections = Object.values(COLLECTIONS).filter(col => 
      col.name.toLowerCase().includes(trimmed) ||
      col.brand.toLowerCase().includes(trimmed) ||
      col.tagline.toLowerCase().includes(trimmed) ||
      col.target.toLowerCase().includes(trimmed) ||
      col.usp.toLowerCase().includes(trimmed)
    );

    // Match lifestyles
    const matchedLifestyles = Object.values(LIFESTYLES).filter(l => 
      l.name.toLowerCase().includes(trimmed) ||
      l.tagline.toLowerCase().includes(trimmed) ||
      l.description.toLowerCase().includes(trimmed) ||
      l.story.toLowerCase().includes(trimmed)
    );

    // Match journals
    const matchedJournals = JOURNAL_ARTICLES.filter(art => 
      art.title.toLowerCase().includes(trimmed) ||
      art.category.toLowerCase().includes(trimmed) ||
      art.desc.toLowerCase().includes(trimmed)
    );

    setResults({
      products: matchedProducts,
      collections: matchedCollections,
      lifestyles: matchedLifestyles,
      journals: matchedJournals
    });
  }, [query]);

  const popularSearches = ['Polo', 'Golf', 'Công sở', 'Công nghệ', 'Travel'];
  const hasResults = results.products.length > 0 || results.collections.length > 0 || results.lifestyles.length > 0 || results.journals.length > 0;

  return (
    <div className="search-page-view animate-fade-in">
      {/* Search Input bar */}
      <section className="section section-alt" style={{ padding: '40px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <div style={{ position: 'relative' }}>
            <input 
              type="text" 
              className="outfit-select-box"
              style={{ width: '100%', height: '52px', padding: '0 48px 0 20px', fontSize: '16px', borderRadius: '30px', boxSizing: 'border-box' }}
              placeholder="Nhập từ khóa tìm kiếm (ví dụ: Polo, Golf, Công sở, Công nghệ...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span style={{ position: 'absolute', right: '20px', top: '16px', fontSize: '20px', color: 'var(--muted)' }}>⌕</span>
          </div>

          {/* Quick searches */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', marginTop: '16px' }}>
            <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: '700' }}>Tìm kiếm phổ biến:</span>
            {popularSearches.map(term => (
              <button 
                key={term} 
                className="badge" 
                style={{ background: 'var(--bg-light)', border: '1px solid var(--border-light)', cursor: 'pointer' }}
                onClick={() => setQuery(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        {query.trim() === '' ? (
          /* Empty search initial state */
          <div className="search-initial-promo text-center" style={{ padding: '40px 0' }}>
            <h3 className="serif" style={{ fontSize: '24px', color: 'var(--milvus-navy)', marginBottom: '12px' }}>
              Bắt đầu tìm kiếm thời trang nam cao cấp
            </h3>
            <p className="muted" style={{ maxWidth: '520px', margin: '0 auto 32px' }}>
              Hãy tìm kiếm sản phẩm theo tên, danh mục (Polo, Sơ mi), lối sống (Golf, Du lịch) hoặc đặc tính công nghệ dệt.
            </p>

            <span className="eyebrow">Đề xuất bộ sưu tập</span>
            <div className="grid-4 grid-mobile-2" style={{ marginTop: '16px' }}>
              {Object.values(COLLECTIONS).map(col => (
                <div 
                  key={col.id} 
                  className="card" 
                  style={{ padding: '16px', cursor: 'pointer' }}
                  onClick={() => onNavigate('collection', col.id)}
                >
                  <strong style={{ fontSize: '14px', display: 'block', color: col.accentColor }}>{col.brand} {col.name}</strong>
                  <span className="muted" style={{ fontSize: '11px' }}>{col.tagline}</span>
                </div>
              ))}
            </div>
          </div>
        ) : hasResults ? (
          /* Match results lists */
          <div className="search-results-lists" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            
            {/* Products matches */}
            {results.products.length > 0 && (
              <div>
                <h3 className="serif" style={{ fontSize: '22px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '16px' }}>
                  Sản phẩm tìm thấy ({results.products.length})
                </h3>
                <div className="grid-4 grid-mobile-2">
                  {results.products.map(prod => (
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

            {/* Collections matches */}
            {results.collections.length > 0 && (
              <div>
                <h3 className="serif" style={{ fontSize: '22px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '16px' }}>
                  Bộ sưu tập ({results.collections.length})
                </h3>
                <div className="grid-2">
                  {results.collections.map(col => (
                    <div 
                      key={col.id} 
                      className="card" 
                      style={{ padding: '24px', display: 'flex', gap: '20px', alignItems: 'center', cursor: 'pointer', borderLeft: `5px solid ${col.accentColor}` }}
                      onClick={() => onNavigate('collection', col.id)}
                    >
                      <div style={{ flex: 1 }}>
                        <span className="eyebrow" style={{ color: col.accentColor, fontSize: '10px' }}>{col.brand}</span>
                        <h4 className="serif" style={{ fontSize: '18px', margin: '4px 0' }}>{col.name} - {col.tagline}</h4>
                        <p className="muted" style={{ fontSize: '12px' }}>{col.description}</p>
                      </div>
                      <button className="btn btn-outline" style={{ fontSize: '12px', padding: '6px 12px' }}>
                        Xem &rarr;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Lifestyles matches */}
            {results.lifestyles.length > 0 && (
              <div>
                <h3 className="serif" style={{ fontSize: '22px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '16px' }}>
                  Lối sống &amp; Phối đồ ({results.lifestyles.length})
                </h3>
                <div className="grid-3">
                  {results.lifestyles.map(l => (
                    <div 
                      key={l.id} 
                      className="lifestyle-card-premium card" 
                      onClick={() => onNavigate('lifestyle', l.id)}
                      style={{ minHeight: '180px' }}
                    >
                      <div className="lifestyle-img-bg-wrapper">
                        <img src={l.image} alt={l.name} className="lifestyle-img-bg" />
                        <div className="lifestyle-overlay" style={{ background: `linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)` }}></div>
                      </div>
                      <div className="lifestyle-card-info" style={{ padding: '16px' }}>
                        <span className="eyebrow" style={{ color: 'var(--milvus-gold)', fontSize: '10px' }}>{l.name}</span>
                        <h4 className="serif text-white">{l.tagline}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Journals matches */}
            {results.journals.length > 0 && (
              <div>
                <h3 className="serif" style={{ fontSize: '22px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '16px' }}>
                  Bài viết &amp; Tạp chí ({results.journals.length})
                </h3>
                <div className="grid-3">
                  {results.journals.map(art => (
                    <div 
                      key={art.id} 
                      className="card" 
                      style={{ padding: '16px', cursor: 'pointer' }}
                      onClick={() => onNavigate('journal', art.slug)}
                    >
                      <span className="eyebrow" style={{ fontSize: '9px', color: 'var(--milvus-gold)' }}>{art.category}</span>
                      <h4 className="serif" style={{ fontSize: '14px', margin: '4px 0', height: '36px', overflow: 'hidden' }}>{art.title}</h4>
                      <span style={{ fontSize: '11px', color: 'var(--muted)' }}>⏱️ {art.readTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        ) : (
          /* Empty matches state */
          <div className="search-empty-state text-center" style={{ padding: '60px 0' }}>
            <span style={{ fontSize: '48px' }}>🔍</span>
            <h3 className="serif text-danger" style={{ fontSize: '22px', margin: '12px 0 8px' }}>
              Không tìm thấy kết quả phù hợp cho "{query}"
            </h3>
            <p className="muted" style={{ maxWidth: '520px', margin: '0 auto 32px' }}>
              Vui lòng kiểm tra lại chính tả hoặc tìm kiếm bằng các từ khóa phổ biến bên dưới.
            </p>

            <span className="eyebrow">Khám phá các sản phẩm nổi bật</span>
            <div className="grid-4 grid-mobile-2" style={{ marginTop: '16px' }}>
              {PRODUCTS.slice(0, 4).map(prod => (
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
