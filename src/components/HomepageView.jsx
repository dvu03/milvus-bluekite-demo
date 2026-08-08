import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS, COLLECTIONS, BUNDLES, JOURNAL_ARTICLES } from '../data/mockData';

export default function HomepageView({ 
  onNavigate, 
  onAddToCart, 
  onToggleWishlist, 
  wishlist, 
  onOpenQuickView 
}) {
  // Best Sellers Tab state
  const [activeTab, setActiveTab] = useState('president');
  const filteredBestSellers = PRODUCTS.filter(p => p.collection === activeTab).slice(0, 4);

  // Hero Campaign Slides data & states
  const HERO_SLIDES = [
    {
      image: '/images/hero_lifestyle.png',
      title: 'Mặc đúng phong cách.\nĐúng với vị trí của bạn.',
      desc: 'Khám phá những dòng sản phẩm được thiết kế tối ưu cho công việc, chuyển động và phong cách sống hiện đại của nam giới.',
      badge: 'BOARDROOM EXECUTIVE'
    },
    {
      image: '/images/theclub_lifestyle.png',
      title: 'Tự tin trên fairway.\nLịch lãm tại clubhouse.',
      desc: 'Chất vải thun lạnh ClubDry co giãn 4 chiều mang đến hiệu năng tối đa cùng phom dáng Athletic thời thượng.',
      badge: 'THE CLUB GOLF'
    },
    {
      image: '/images/techsport_lifestyle.png',
      title: 'Chuyển động dẻo dai.\nChất liệu đột phá.',
      desc: 'Sợi rỗng Airmax siêu nhẹ kết hợp phom dáng thông minh, đồng hành cùng nhịp độ di chuyển không ngừng.',
      badge: 'BLUEKITE TECH SPORT'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Parallax scroll handler
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Slide rotation (respects reduced-motion preference)
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let interval;
    if (!mediaQuery.matches) {
      interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % HERO_SLIDES.length);
      }, 7000);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (interval) clearInterval(interval);
    };
  }, []);

  // Complete the Look state on Homepage (Executive Monday)
  const mainProduct = PRODUCTS.find(p => p.id === 'pres_polo_01') || PRODUCTS[0];
  const trouserProduct = PRODUCTS.find(p => p.id === 'office_pant_01');
  const shortProduct = PRODUCTS.find(p => p.id === 'tech_short_01');

  const [lookConfig, setLookConfig] = useState({
    'pres_polo_01': { active: true, size: 'M', color: 'Navy', price: 850000 },
    'office_pant_01': { active: true, size: 'M', color: 'Black', price: 550000 },
    'tech_short_01': { active: false, size: 'M', color: 'Black', price: 290000 }
  });

  const toggleLookItem = (id) => {
    setLookConfig(prev => ({
      ...prev,
      [id]: { ...prev[id], active: !prev[id].active }
    }));
  };

  const updateLookItem = (id, field, value) => {
    setLookConfig(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  const activeLookIds = Object.keys(lookConfig).filter(id => lookConfig[id].active);
  const lookSubtotal = activeLookIds.reduce((sum, id) => sum + lookConfig[id].price, 0);
  const isLookComboEligible = activeLookIds.length === 3; // all items selected
  const lookDiscountedTotal = isLookComboEligible ? Math.round(lookSubtotal * 0.85) : lookSubtotal;
  const lookSavings = isLookComboEligible ? lookSubtotal - lookDiscountedTotal : 0;

  const handleBuyOutfit = () => {
    if (activeLookIds.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm trong outfit.');
      return;
    }

    activeLookIds.forEach(id => {
      const p = PRODUCTS.find(prod => prod.id === id);
      const cfg = lookConfig[id];
      if (p) {
        onAddToCart({
          id: p.id,
          name: p.name,
          price: isLookComboEligible ? Math.round(p.price * 0.85) : p.price,
          image: p.images[0],
          color: cfg.color,
          size: cfg.size,
          quantity: 1
        });
      }
    });

    alert('Đã thêm toàn bộ các sản phẩm outfit được chọn vào giỏ hàng với giá ưu đãi!');
  };

  // Newsletter Submit State
  const [newsEmail, setNewsEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsEmail) return;
    setIsSubscribed(true);
  };

  return (
    <div className="homepage-editorial-view animate-fade-in">
      
      {/* 1. Header is rendered in App.jsx */}

      {/* 2. Hero Campaign Section (Eton-Style Large Rotating Campaign Images) */}
      <section className="hero-editorial-section" style={{ position: 'relative', height: '88vh', overflow: 'hidden', backgroundColor: '#000' }}>
        {/* Slide campaign images */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: currentSlide === idx ? 1 : 0,
              transition: 'opacity 1.5s ease-in-out',
              zIndex: currentSlide === idx ? 1 : 0
            }}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="premium-hero-img"
              style={{ 
                width: '100%', 
                height: '115%', // taller to support parallax translation
                objectFit: 'cover', 
                opacity: 0.85,
                transform: `translateY(${window.innerWidth > 768 ? Math.min(scrollY * 0.12, 30) : 0}px)`
              }} 
            />
          </div>
        ))}

        {/* Text Readability Overlay */}
        <div className="hero-editorial-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.1) 100%)', zIndex: 2 }}></div>
        
        {/* Cinematic Content overlay */}
        <div className="hero-editorial-content" style={{ position: 'absolute', bottom: '12%', left: '8%', right: '8%', color: 'var(--white)', zIndex: 10, maxWidth: '640px' }}>
          <span className="eyebrow hero-fade-1" style={{ color: 'var(--milvus-gold)', display: 'block', marginBottom: '12px', letterSpacing: '0.25em' }}>
            {HERO_SLIDES[currentSlide].badge}
          </span>
          <h1 className="serif text-white hero-fade-2" style={{ fontSize: '56px', lineHeight: '1.1', margin: '0 0 16px', fontWeight: '400', letterSpacing: '-0.02em', whiteSpace: 'pre-line' }}>
            {HERO_SLIDES[currentSlide].title}
          </h1>
          <p className="lead text-white hero-fade-3" style={{ opacity: 0.9, marginBottom: '32px', fontSize: '16px', lineHeight: '1.6' }}>
            {HERO_SLIDES[currentSlide].desc}
          </p>
          <div className="hero-fade-4" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-gold" style={{ padding: '16px 36px', fontSize: '13px' }} onClick={() => onNavigate('products')}>
              KHÁM PHÁ BỘ SƯU TẬP
            </button>
            <button className="btn btn-outline" style={{ color: 'var(--white)', borderColor: 'var(--white)', padding: '16px 36px', fontSize: '13px' }} onClick={() => onNavigate('style-finder')}>
              TÌM PHONG CÁCH CÁ NHÂN
            </button>
          </div>
        </div>

        {/* Small Campaign Slide Progress Indicators */}
        <div style={{ position: 'absolute', bottom: '4%', left: '50%', transform: 'translateX(-50%)', zIndex: 10, display: 'flex', gap: '8px' }}>
          {HERO_SLIDES.map((_, idx) => (
            <span
              key={idx}
              style={{
                width: '32px',
                height: '2px',
                background: currentSlide === idx ? 'var(--white)' : 'rgba(255,255,255,0.3)',
                transition: 'background 0.5s ease',
                cursor: 'pointer'
              }}
              onClick={() => setCurrentSlide(idx)}
            />
          ))}
        </div>
      </section>

      {/* 3. Popular / Four Product Worlds Editorial Intro */}
      <section className="section container" style={{ padding: '100px 24px 60px' }}>
        <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 80px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Brand Gateway</span>
          <h2 className="serif" style={{ fontSize: '38px', marginTop: '10px' }}>Bản Sắc Hệ Sinh Thái Thời Trang</h2>
          <p className="lead" style={{ marginTop: '16px' }}>
            Hai thương hiệu hỗ trợ lẫn nhau. Bốn dòng sản phẩm chuyên biệt đưa bạn qua mọi hoạt động sống và làm việc suốt ngày dài.
          </p>
        </div>

        {/* Brand Stories & Spotlights */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '120px' }}>
          
          {/* MILVUS BRAND CHAPTER */}
          <div>
            <div className="brand-chapter-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '40px' }}>
              <div>
                <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Milvus Premium</span>
                <h3 className="serif" style={{ fontSize: '32px', color: 'var(--milvus-navy)', margin: '4px 0 0' }}>Sự Chỉn Chu &amp; Phong Thái Dẫn Đầu</h3>
              </div>
              <span className="muted" style={{ fontSize: '13px', fontStyle: 'italic' }}>Dành cho CEO &amp; Doanh nhân</span>
            </div>

            {/* Spotlight 1: President (Full-width editorial layout) */}
            <div className="grid-2" style={{ gap: '48px', alignItems: 'center', marginBottom: '80px' }}>
              <div className="look-img-wrapper" style={{ maxHeight: '420px', borderRadius: 0 }}>
                <img src="/images/president_lifestyle.png" alt="Milvus President Collection" />
              </div>
              <div>
                <span className="eyebrow" style={{ color: 'var(--milvus-navy)' }}>MILVUS PRESIDENT</span>
                <h4 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>Công sở cao cấp chuẩn mực</h4>
                <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8', marginBottom: '24px' }}>
                  Kiến tạo phong thái đĩnh đạc bằng chất liệu cao cấp nhất: Polo dệt cotton ngọc trai Mercerized mềm mát bóng mượt 
                  và sơ mi chống nhăn vĩnh viễn Non-Iron. Logo thêu chìm đồng màu cùng dịch vụ thêu tên cá nhân độc quyền.
                </p>
                <button className="btn btn-outline" onClick={() => onNavigate('collection', 'president')}>
                  Khám phá President &rarr;
                </button>
              </div>
            </div>

            {/* Spotlight 2: The Club (Two-image grid layout) */}
            <div className="grid-2" style={{ gap: '48px', alignItems: 'center' }}>
              <div style={{ order: 2 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxHeight: '400px', overflow: 'hidden' }}>
                  <img src="/images/theclub_lifestyle.png" alt="Milvus The Club Golf" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <img src="/images/bundle_golf.png" alt="Milvus The Club Detail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              </div>
              <div style={{ order: 1 }}>
                <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>MILVUS THE CLUB</span>
                <h4 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>Thể thao cao cấp ngoài văn phòng</h4>
                <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8', marginBottom: '24px' }}>
                  Cân bằng giữa hiệu năng thể thao chuyên nghiệp và diện mạo lịch lãm. Chất thun lạnh ClubDry độc quyền 
                  thấm hút mồ hôi siêu tốc cùng phom dáng Athletic tối ưu cú swing golf, sẵn sàng cho những buổi gặp mặt tại clubhouse.
                </p>
                <button className="btn btn-outline" onClick={() => onNavigate('collection', 'theclub')}>
                  Khám phá The Club &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* BLUEKITE BRAND CHAPTER */}
          <div>
            <div className="brand-chapter-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border)', paddingBottom: '16px', marginBottom: '40px' }}>
              <div>
                <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>Bluekite Tech-Wear</span>
                <h3 className="serif" style={{ fontSize: '32px', color: 'var(--bluekite-blue)', margin: '4px 0 0' }}>Chuyển Động &amp; Tiện Lợi Hàng Ngày</h3>
              </div>
              <span className="muted" style={{ fontSize: '13px', fontStyle: 'italic' }}>Dành cho nhịp sống hiện đại</span>
            </div>

            {/* Spotlight 3: Bluekite Office (Lifestyle image + Product strip layout) */}
            <div className="grid-2" style={{ gap: '48px', alignItems: 'center', marginBottom: '80px' }}>
              <div className="look-img-wrapper" style={{ maxHeight: '420px', borderRadius: 0 }}>
                <img src="/images/office_lifestyle.png" alt="Bluekite Office Collection" />
              </div>
              <div>
                <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>BLUEKITE OFFICE</span>
                <h4 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>Công sở phổ thông năng động</h4>
                <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8', marginBottom: '24px' }}>
                  Smart officewear thiết kế tinh giản dành riêng cho thế hệ văn phòng trẻ. Quần tây Flex co giãn ẩn ẩn và polo mềm mịn 
                  bền màu, giặt máy thoải mái không bai nhão. Tiết kiệm thời gian, tối ưu sự tự tin mỗi sáng đi làm.
                </p>
                
                {/* Product Strip */}
                <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
                  {PRODUCTS.filter(p => p.collection === 'office').slice(0, 2).map(prod => (
                    <div key={prod.id} style={{ display: 'flex', gap: '10px', background: 'var(--bg-light)', padding: '8px', width: '50%' }}>
                      <img src={prod.images[0]} alt={prod.name} style={{ width: '45px', height: '45px', objectFit: 'cover' }} />
                      <div>
                        <span style={{ fontSize: '11px', display: 'block', fontWeight: '800' }}>{prod.name}</span>
                        <span style={{ fontSize: '10px', color: 'var(--muted)' }}>{prod.price.toLocaleString('vi-VN')}đ</span>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-outline" style={{ marginTop: '24px' }} onClick={() => onNavigate('collection', 'office')}>
                  Khám phá Bluekite Office &rarr;
                </button>
              </div>
            </div>

            {/* Spotlight 4: Tech Sport (Lifestyle image + technology callout) */}
            <div className="grid-2" style={{ gap: '48px', alignItems: 'center' }}>
              <div style={{ order: 2 }}>
                <div className="look-img-wrapper" style={{ maxHeight: '420px', borderRadius: 0 }}>
                  <img src="/images/techsport_lifestyle.png" alt="Bluekite Tech Sport" />
                </div>
              </div>
              <div style={{ order: 1 }}>
                <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>BLUEKITE TECH SPORT</span>
                <h4 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>Thể thao công nghệ dệt dẻo dai</h4>
                <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8', marginBottom: '20px' }}>
                  Thiết kế tối ưu hiệu năng cơ lý cho vali di chuyển xa hay hoạt động outdoor. Sợi Nylon Airmax siêu nhẹ, co giãn 4 chiều, 
                  giặt nhanh khô và cản nước nhẹ. Tự do vận động tuyệt đối.
                </p>

                {/* Tech Callout List */}
                <div style={{ background: '#FAF6ED', padding: '16px', borderRadius: '4px', borderLeft: '3px solid var(--bluekite-blue)', marginBottom: '24px', fontSize: '12px' }}>
                  <strong>Cột mốc sợi dệt:</strong> Thoáng khí (Breathable) · Co giãn (Stretch) · Khô nhanh (Quick Dry) · Siêu nhẹ (Lightweight).
                </div>
                
                <button className="btn btn-outline" onClick={() => onNavigate('collection', 'techsport')}>
                  Khám phá Tech Sport &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Prominent Discovery CTA (Xem tất cả sản phẩm) */}
          <div style={{ textAlign: 'center', marginTop: '80px', borderTop: '1px solid var(--border-light)', paddingTop: '40px' }}>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)', display: 'block', marginBottom: '16px', letterSpacing: '0.15em' }}>Product Catalog</span>
            <h3 className="serif" style={{ fontSize: '28px', marginBottom: '24px', color: 'var(--milvus-navy)', fontWeight: '400' }}>Khám Phá Toàn Bộ Bộ Sưu Tập</h3>
            <button 
              className="btn btn-outline" 
              style={{ padding: '16px 36px', fontSize: '13px', cursor: 'pointer' }}
              onClick={() => onNavigate('products')}
            >
              Xem tất cả sản phẩm &rarr;
            </button>
          </div>

        </div>
      </section>

      {/* 4. Editorial Quote Image Banner */}
      <section className="section-alt" style={{ padding: 0, height: '40vh', overflow: 'hidden', position: 'relative' }}>
        <img 
          src="/images/look_executive.png" 
          alt="Milvus Editorial Chapter" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(12, 35, 64, 0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="serif text-white text-center" style={{ fontSize: '26px', fontStyle: 'italic', letterSpacing: '0.05em', padding: '0 20px', maxWidth: '800px', lineHeight: '1.4' }}>
            “Thời trang không chỉ là trang phục bạn mặc. Đó là phong cách sống, là bản lĩnh định hình vị thế dẫn đầu.”
          </span>
        </div>
      </section>

      {/* 5. Best Sellers Grid (Product Chapter) */}
      <section className="section" style={{ padding: '100px 24px' }}>
        <div className="container">
          <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
            <span className="eyebrow">Best Sellers</span>
            <h2>Những sản phẩm bán chạy nhất</h2>
          </div>

          {/* Minimal tab buttons */}
          <div className="best-sellers-tabs-container" style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
            <div className="best-sellers-tabs" style={{ border: 0, gap: '24px' }}>
              {Object.values(COLLECTIONS).map(col => (
                <button
                  key={col.id}
                  className={`best-sellers-tab ${activeTab === col.id ? 'active' : ''}`}
                  style={{ 
                    border: 0,
                    borderBottom: activeTab === col.id ? `2px solid ${col.accentColor}` : '2px solid transparent',
                    background: 'transparent',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    borderRadius: 0
                  }}
                  onClick={() => setActiveTab(col.id)}
                >
                  <span style={{ fontSize: '11px', display: 'block', color: 'var(--muted)', fontWeight: '700' }}>{col.brand}</span>
                  <span className="serif" style={{ fontSize: '16px', fontWeight: 'bold', color: activeTab === col.id ? col.accentColor : 'var(--mid)' }}>{col.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Product cards grid */}
          <div className="grid-4 grid-mobile-2">
            {filteredBestSellers.map(prod => (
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
      </section>

      {/* 6. Shop by Occasion / Lifestyles */}
      <section className="section section-alt" style={{ padding: '100px 24px' }}>
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow">Lifestyle Occasions</span>
            <h2>Mặc theo cách bạn sống</h2>
            <p className="lead">Khám phá các phối đồ được khuyên dùng riêng cho từng bối cảnh sinh hoạt và công tác của bạn.</p>
          </div>

          <div className="grid-3" style={{ gap: '30px' }}>
            <div className="lifestyle-editorial-card" onClick={() => onNavigate('lifestyle', 'work')}>
              <div className="img-box" style={{ overflow: 'hidden', aspectRatio: '4/5', marginBottom: '16px' }}>
                <img src="/images/president_lifestyle.png" alt="Work Occasion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Occasion 01</span>
              <h4 className="serif" style={{ fontSize: '20px', margin: '4px 0 8px' }}>WORK · Phòng họp &amp; Đối tác</h4>
              <p className="muted" style={{ fontSize: '13px' }}>Phong cách chỉn chu, đĩnh đạc của dòng President.</p>
            </div>

            <div className="lifestyle-editorial-card" onClick={() => onNavigate('lifestyle', 'golf')}>
              <div className="img-box" style={{ overflow: 'hidden', aspectRatio: '4/5', marginBottom: '16px' }}>
                <img src="/images/theclub_lifestyle.png" alt="Golf Occasion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Occasion 02</span>
              <h4 className="serif" style={{ fontSize: '20px', margin: '4px 0 8px' }}>GOLF · Sân cỏ &amp; Clubhouse</h4>
              <p className="muted" style={{ fontSize: '13px' }}>Chất năng động thể thao hòa trộn nét lịch lãm.</p>
            </div>

            <div className="lifestyle-editorial-card" onClick={() => onNavigate('lifestyle', 'travel')}>
              <div className="img-box" style={{ overflow: 'hidden', aspectRatio: '4/5', marginBottom: '16px' }}>
                <img src="/images/techsport_lifestyle.png" alt="Travel Occasion" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Occasion 03</span>
              <h4 className="serif" style={{ fontSize: '20px', margin: '4px 0 8px' }}>TRAVEL · Công tác &amp; Sân bay</h4>
              <p className="muted" style={{ fontSize: '13px' }}>Nhẹ bén, cản nhăn nhàu cho vali dịch chuyển.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn btn-outline" onClick={() => onNavigate('lifestyle')}>
              Xem tất cả lối sống &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 7. Complete the Look Outfit Customizer */}
      <section className="section container" style={{ padding: '100px 24px' }}>
        <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
          <span className="eyebrow">Executive Monday Setup</span>
          <h2>Trải Nghiệm Mua Sắm Trọn Bộ</h2>
          <p className="lead">
            Một outfit phối sẵn cho khởi đầu tuần mới chuẩn mực. Điều chỉnh size/màu và thêm trọn bộ vào giỏ hàng chỉ trong 1 click.
          </p>
        </div>

        <div className="pdp-outfit-container">
          {/* Left Large Campaign Outfit Photo */}
          <div className="look-image-col">
            <div className="look-img-wrapper" style={{ maxHeight: '520px' }}>
              <img src="/images/look_executive.png" alt="Outfit Setup Campaign" className="look-img" />
            </div>
          </div>

          {/* Right Selectors Form */}
          <div className="outfit-builder-card card" style={{ padding: '36px', border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.04)' }}>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Outfit Customizer</span>
            <h3 className="serif" style={{ fontSize: '24px', margin: '4px 0 24px', color: 'var(--milvus-navy)' }}>
              Boardroom Monday Outfit
            </h3>

            {/* Item 1 */}
            <div className="outfit-row-item">
              <div className={`outfit-checkbox ${lookConfig['pres_polo_01'].active ? 'active' : ''}`} onClick={() => toggleLookItem('pres_polo_01')}>
                {lookConfig['pres_polo_01'].active && '✓'}
              </div>
              <div className="outfit-item-img">
                <img src={mainProduct.images[0]} alt={mainProduct.name} />
              </div>
              <div>
                <span className="outfit-item-name">{mainProduct.name}</span>
                {lookConfig['pres_polo_01'].active && (
                  <div className="outfit-item-selects">
                    <select value={lookConfig['pres_polo_01'].size} onChange={(e) => updateLookItem('pres_polo_01', 'size', e.target.value)} className="outfit-select-box">
                      {mainProduct.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select value={lookConfig['pres_polo_01'].color} onChange={(e) => updateLookItem('pres_polo_01', 'color', e.target.value)} className="outfit-select-box">
                      {mainProduct.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                )}
              </div>
              <span className="outfit-item-price">{mainProduct.price.toLocaleString('vi-VN')}đ</span>
            </div>

            {/* Item 2 */}
            <div className="outfit-row-item">
              <div className={`outfit-checkbox ${lookConfig['office_pant_01'].active ? 'active' : ''}`} onClick={() => toggleLookItem('office_pant_01')}>
                {lookConfig['office_pant_01'].active && '✓'}
              </div>
              <div className="outfit-item-img">
                <img src={trouserProduct.images[0]} alt={trouserProduct.name} />
              </div>
              <div>
                <span className="outfit-item-name">{trouserProduct.name}</span>
                {lookConfig['office_pant_01'].active && (
                  <div className="outfit-item-selects">
                    <select value={lookConfig['office_pant_01'].size} onChange={(e) => updateLookItem('office_pant_01', 'size', e.target.value)} className="outfit-select-box">
                      {trouserProduct.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select value={lookConfig['office_pant_01'].color} onChange={(e) => updateLookItem('office_pant_01', 'color', e.target.value)} className="outfit-select-box">
                      {trouserProduct.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                )}
              </div>
              <span className="outfit-item-price">{trouserProduct.price.toLocaleString('vi-VN')}đ</span>
            </div>

            {/* Item 3 */}
            <div className="outfit-row-item">
              <div className={`outfit-checkbox ${lookConfig['tech_short_01'].active ? 'active' : ''}`} onClick={() => toggleLookItem('tech_short_01')}>
                {lookConfig['tech_short_01'].active && '✓'}
              </div>
              <div className="outfit-item-img">
                <img src={shortProduct.images[0]} alt={shortProduct.name} />
              </div>
              <div>
                <span className="outfit-item-name">{shortProduct.name}</span>
                {lookConfig['tech_short_01'].active && (
                  <div className="outfit-item-selects">
                    <select value={lookConfig['tech_short_01'].size} onChange={(e) => updateLookItem('tech_short_01', 'size', e.target.value)} className="outfit-select-box">
                      {shortProduct.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select value={lookConfig['tech_short_01'].color} onChange={(e) => updateLookItem('tech_short_01', 'color', e.target.value)} className="outfit-select-box">
                      {shortProduct.colors.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>
                )}
              </div>
              <span className="outfit-item-price">{shortProduct.price.toLocaleString('vi-VN')}đ</span>
            </div>

            {/* Summary */}
            <div className="outfit-pricing-summary" style={{ marginTop: '24px' }}>
              <div className="price-row">
                <span>Tổng tiền cộng lẻ:</span>
                <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
              </div>
              
              {isLookComboEligible ? (
                <>
                  <div className="price-row text-success">
                    <span>Ưu đãi Combo Outfit (Giảm 15%):</span>
                    <span>- {lookSavings.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="price-row total-row text-navy">
                    <span>Giá trọn bộ outfit:</span>
                    <span>{lookDiscountedTotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="price-row total-row">
                    <span>Tổng tạm tính:</span>
                    <span>{lookSubtotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="look-alert-banner">
                    💡 <em>Chọn đầy đủ cả 3 món để được áp dụng giảm giá <strong>15%</strong> trọn bộ outfit!</em>
                  </div>
                </>
              )}
            </div>

            <div style={{ marginTop: '24px' }}>
              <button className="btn btn-primary-milvus btn-block" onClick={handleBuyOutfit}>
                Thêm Toàn Bộ Outfit Vào Giỏ Hàng
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Suggested Combo Bundles (Bundle Preview) */}
      <section className="section section-alt" style={{ padding: '100px 24px' }}>
        <div className="container">
          <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
            <span className="eyebrow">Premium Sets</span>
            <h2>Combo Tiết Kiệm Gợi Ý</h2>
            <p className="lead">Mua trọn bộ set đồ phối sẵn nhận ưu đãi chiết khấu trực tiếp và quà tặng hộp President sang trọng.</p>
          </div>
          <div className="grid-3">
            {BUNDLES.map(bun => (
              <div 
                key={bun.id} 
                className="card" 
                style={{ padding: '24px', borderLeft: `5px solid ${bun.accent}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}
              >
                <div>
                  <span className="eyebrow" style={{ color: bun.accent, fontSize: '10px' }}>{bun.tag}</span>
                  <h4 className="serif" style={{ fontSize: '20px', margin: '8px 0' }}>{bun.name}</h4>
                  <p className="muted" style={{ fontSize: '12px', minHeight: '36px' }}>{bun.items}</p>
                  <blockquote style={{ borderLeft: `2px solid ${bun.accent}`, paddingLeft: '10px', fontSize: '12px', fontStyle: 'italic', margin: '12px 0', borderRight: 0, paddingRight: 0 }}>
                    "{bun.hook}"
                  </blockquote>
                </div>
                <div style={{ marginTop: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px' }}>
                    <span className="old-price" style={{ fontSize: '13px' }}>{bun.oldPrice.toLocaleString('vi-VN')}đ</span>
                    <span className="current-price" style={{ fontSize: '20px', fontWeight: '800', color: bun.accent }}>{bun.price.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <button 
                    className="btn btn-primary-milvus btn-block" 
                    style={{ backgroundColor: bun.accent, borderColor: bun.accent }}
                    onClick={() => onNavigate('bundle', bun.id)}
                  >
                    Xem Chi Tiết Combo &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Fabric / Material Story Section */}
      <section className="section container" style={{ padding: '100px 24px' }}>
        <div className="sec-head text-center" style={{ maxWidth: '680px', margin: '0 auto 80px' }}>
          <span className="eyebrow">Material &amp; Craft</span>
          <h2>Chất Liệu Làm Nên Phong Cách</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {/* Fabric 1: Mercerized Cotton */}
          <div className="grid-2" style={{ alignItems: 'center', gap: '60px' }}>
            <div className="look-img-wrapper" style={{ maxHeight: '360px', borderRadius: 0 }}>
              <img src="/images/president_lifestyle.png" alt="Mercerized Cotton structure" />
            </div>
            <div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>MILVUS CRAFTSMANSHIP</span>
              <h3 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>
                Cotton Ngọc Trai Mercerized
              </h3>
              <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8' }}>
                Sợi cotton tự nhiên được xử lý kiềm bóng qua hai lần dệt giúp loại bỏ lông tơ xơ vải thừa, đem lại cấu trúc bóng mượt tựa ngọc trai, 
                đứng dáng đứng vai và hoàn toàn kháng bay màu sau nhiều lần giặt.
              </p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <span className="badge" style={{ background: '#FAF6ED', color: 'var(--milvus-gold)' }}>92% Mercerized Cotton</span>
                <span className="badge" style={{ background: '#FAF6ED', color: 'var(--milvus-gold)' }}>Kháng bết dính</span>
              </div>
            </div>
          </div>

          {/* Fabric 2: Airmax Tech Nylon */}
          <div className="grid-2" style={{ alignItems: 'center', gap: '60px' }}>
            <div className="look-img-wrapper" style={{ order: 2, maxHeight: '360px', borderRadius: 0 }}>
              <img src="/images/techsport_lifestyle.png" alt="Airmax Tech structure" />
            </div>
            <div style={{ order: 1 }}>
              <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>BLUEKITE INNOVATION</span>
              <h3 className="serif" style={{ fontSize: '28px', marginTop: '4px', marginBottom: '16px' }}>
                Sợi Rỗng Thể Thao Airmax
              </h3>
              <p className="muted" style={{ fontSize: '14px', lineHeight: '1.8' }}>
                Sợi nylon thể thao rỗng lõi giúp giảm trọng lượng sản phẩm tới 30%, kết hợp dệt dạng lưới tổ ong tạo lưu lượng gió đối lưu, 
                thúc đẩy quá trình mao dẫn bay hơi nước làm mát da nhanh gấp 3 lần cotton thường.
              </p>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <span className="badge" style={{ background: '#FAF6ED', color: 'var(--bluekite-blue)' }}>Lưới Micro-pore</span>
                <span className="badge" style={{ background: '#FAF6ED', color: 'var(--bluekite-blue)' }}>Thoát ẩm Dry-Fit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Style Finder CTA Banner */}
      <section className="section container" style={{ padding: '40px 24px' }}>
        <div 
          className="style-finder-banner card" 
          style={{ 
            background: 'linear-gradient(135deg, #0C2340 0%, #1E53A4 100%)',
            textAlign: 'left',
            padding: '60px',
            borderRadius: 0
          }}
        >
          <div className="style-finder-accent-bg"></div>
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px' }}>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Style Finder Quiz</span>
            <h2 className="serif text-white" style={{ fontSize: '36px', margin: '8px 0 16px', fontWeight: '400' }}>
              Tìm Dòng Sản Phẩm Phù Hợp Phong Cách Sống
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', lineHeight: '1.6', marginBottom: '28px' }}>
              Bạn đang tìm phom dáng sơ mi thẳng thớm cho phòng họp hay áo polo thể thao mát mẻ cho những vòng fairway chơi golf ngoài trời? 
              Trả lời 3 câu hỏi nhanh để tìm ra tủ đồ thuộc về bạn.
            </p>
            <button className="btn btn-gold" onClick={() => onNavigate('style-finder')} style={{ padding: '16px 36px' }}>
              Bắt đầu trắc nghiệm phong cách &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* 11. Journal Editorial Excerpts */}
      <section className="section container" style={{ padding: '100px 24px' }}>
        <div className="sec-head" style={{ marginBottom: '60px' }}>
          <span className="eyebrow">Editorial Journal</span>
          <h2>Bản tin thời trang &amp; Phong cách sống</h2>
        </div>

        <div className="grid-3 journal-grid">
          {JOURNAL_ARTICLES.slice(0, 3).map(art => (
            <div 
              key={art.id} 
              className="journal-card card-premium-editorial" 
              onClick={() => onNavigate('journal', art.slug)}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ overflow: 'hidden', aspectRatio: '16/10', backgroundColor: 'var(--bg-light)', marginBottom: '16px' }}>
                <img src={art.image} alt={art.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)', fontSize: '10px', display: 'block', marginBottom: '4px' }}>
                {art.category}
              </span>
              <h4 className="serif" style={{ fontSize: '18px', color: 'var(--milvus-navy)', margin: '0 0 8px', fontWeight: '400', lineHeight: '1.3' }}>
                {art.title}
              </h4>
              <span style={{ fontSize: '11px', color: 'var(--muted)', fontWeight: '700' }}>⏱️ {art.readTime}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Newsletter / VIP Club Gifting Signup */}
      <section className="section section-alt" style={{ padding: '100px 24px', borderTop: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '620px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Milvus x Bluekite VIP Club</span>
          <h2 className="serif" style={{ fontSize: '36px', marginTop: '10px' }}>Gia nhập hội viên</h2>
          <p className="lead" style={{ marginTop: '14px', marginBottom: '32px' }}>
            Nhận mã chiết khấu 5% cho đơn hàng đầu tiên, đặc quyền Early Access các bộ sưu tập giới hạn, 
            và cẩm nang phối đồ hàng tuần.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <input 
                type="email" 
                className="outfit-select-box"
                style={{ width: '320px', height: '48px', padding: '0 16px', boxSizing: 'border-box', border: '1px solid var(--border)' }}
                placeholder="Nhập email của bạn..."
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary-milvus" style={{ padding: '0 24px', height: '48px' }}>
                Đăng ký hội viên
              </button>
            </form>
          ) : (
            <div className="submit-success-box animate-fade-in" style={{ padding: '10px 0' }}>
              <h3 className="serif text-success" style={{ fontSize: '20px', margin: '0 0 6px' }}>Chào mừng bạn đến với VIP Club!</h3>
              <p className="muted" style={{ fontSize: '13px' }}>
                Mã giảm giá hội viên đã được gửi tới email <strong>{newsEmail}</strong>. Khám phá các đặc quyền tại trang hội viên.
              </p>
              <button className="btn btn-outline" style={{ marginTop: '16px', padding: '10px 24px' }} onClick={() => onNavigate('membership')}>
                Xem trang hội viên &rarr;
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
