import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HomepageView from './components/HomepageView';
import Footer from './components/Footer';
import StyleQuizModal from './components/StyleQuizModal';

// Phase 2 components
import CollectionView from './components/CollectionView';
import ProductDetailView from './components/ProductDetailView';
import BundleDetailView from './components/BundleDetailView';
import BundleHubView from './components/BundleHubView';
import ProductsDiscoveryView from './components/ProductsDiscoveryView';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import Toast from './components/Toast';

// Phase 3 components
import LifestyleHubView from './components/LifestyleHubView';
import LifestyleDetailView from './components/LifestyleDetailView';
import TechnologyView from './components/TechnologyView';
import JournalView from './components/JournalView';
import JournalDetailView from './components/JournalDetailView';
import StyleFinderView from './components/StyleFinderView';
import MembershipView from './components/MembershipView';
import BrandStoryView from './components/BrandStoryView';
import CorporateView from './components/CorporateView';
import SearchView from './components/SearchView';

export default function App() {
  // Routing states
  const [route, setRoute] = useState({ page: 'home', arg: null });
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // E-commerce states
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('milvusCart') || '[]');
  });
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem('milvusWishlist') || '[]');
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Toast helper
  const showToast = (message, type = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const handleDismissToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('milvusCart', JSON.stringify(cart));
  }, [cart]);

  // Persist Wishlist
  useEffect(() => {
    localStorage.setItem('milvusWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Hash Router Parser
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      
      if (hash === '#/' || hash === '#/home') {
        setRoute({ page: 'home', arg: null });
      } else if (hash.startsWith('#/milvus/president')) {
        setRoute({ page: 'collection', arg: 'president' });
      } else if (hash.startsWith('#/milvus/the-club')) {
        setRoute({ page: 'collection', arg: 'theclub' });
      } else if (hash.startsWith('#/bluekite/office')) {
        setRoute({ page: 'collection', arg: 'office' });
      } else if (hash.startsWith('#/bluekite/tech-sport')) {
        setRoute({ page: 'collection', arg: 'techsport' });
      } else if (hash.startsWith('#/product/')) {
        const slug = hash.replace('#/product/', '');
        setRoute({ page: 'product', arg: slug });
      } else if (hash.startsWith('#/bundle/')) {
        const bundleId = hash.replace('#/bundle/', '');
        setRoute({ page: 'bundle-detail', arg: bundleId });
      } else if (hash.startsWith('#/lifestyle/')) {
        const styleId = hash.replace('#/lifestyle/', '');
        setRoute({ page: 'lifestyle-detail', arg: styleId });
      } else if (hash === '#/lifestyle') {
        setRoute({ page: 'lifestyle-hub', arg: null });
      } else if (hash === '#/technology') {
        setRoute({ page: 'technology', arg: null });
      } else if (hash.startsWith('#/journal/')) {
        const artSlug = hash.replace('#/journal/', '');
        setRoute({ page: 'journal-detail', arg: artSlug });
      } else if (hash === '#/journal') {
        setRoute({ page: 'journal-list', arg: null });
      } else if (hash === '#/style-finder') {
        setRoute({ page: 'style-finder', arg: null });
      } else if (hash === '#/membership') {
        setRoute({ page: 'membership', arg: null });
      } else if (hash === '#/about') {
        setRoute({ page: 'about', arg: null });
      } else if (hash === '#/corporate') {
        setRoute({ page: 'corporate', arg: null });
      } else if (hash === '#/search') {
        setRoute({ page: 'search', arg: null });
      } else if (hash === '#/bundle') {
        setRoute({ page: 'bundle-hub', arg: null });
      } else if (hash === '#/products') {
        setRoute({ page: 'products', arg: null });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // parse initial hash

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page, arg = null) => {
    setIsSearchOpen(false); // close search overlay if navigating
    
    if (page === 'home') {
      window.location.hash = '#/';
    } else if (page === 'collection') {
      if (arg === 'president') window.location.hash = '#/milvus/president';
      else if (arg === 'theclub') window.location.hash = '#/milvus/the-club';
      else if (arg === 'office') window.location.hash = '#/bluekite/office';
      else if (arg === 'techsport') window.location.hash = '#/bluekite/tech-sport';
    } else if (page === 'product') {
      window.location.hash = `#/product/${arg}`;
    } else if (page === 'bundle' && arg) {
      window.location.hash = `#/bundle/${arg}`;
    } else if (page === 'bundle') {
      window.location.hash = '#/bundle';
    } else if (page === 'lifestyle' && arg) {
      window.location.hash = `#/lifestyle/${arg}`;
    } else if (page === 'lifestyle') {
      window.location.hash = '#/lifestyle';
    } else if (page === 'technology') {
      window.location.hash = '#/technology';
    } else if (page === 'journal' && arg) {
      window.location.hash = `#/journal/${arg}`;
    } else if (page === 'journal') {
      window.location.hash = '#/journal';
    } else if (page === 'style-finder') {
      window.location.hash = '#/style-finder';
    } else if (page === 'membership') {
      window.location.hash = '#/membership';
    } else if (page === 'about') {
      window.location.hash = '#/about';
    } else if (page === 'corporate') {
      window.location.hash = '#/corporate';
    } else if (page === 'products') {
      window.location.hash = '#/products';
    } else if (page === 'search') {
      window.location.hash = '#/search';
    }
  };

  // Cart operations
  const isEmbroideryEqual = (emb1, emb2) => {
    if (!emb1 && !emb2) return true;
    if (!emb1 || !emb2) return false;
    return emb1.text === emb2.text && emb1.position === emb2.position && emb1.color === emb2.color;
  };

  const handleAddToCart = (newItem) => {
    setCart(prev => {
      const matchIdx = prev.findIndex(
        item => item.id === newItem.id && 
                item.color === newItem.color && 
                item.size === newItem.size &&
                isEmbroideryEqual(item.embroidery, newItem.embroidery)
      );

      if (matchIdx > -1) {
        const updated = [...prev];
        updated[matchIdx].quantity += newItem.quantity;
        return updated;
      }

      return [...prev, newItem];
    });

    showToast(`Đã thêm ${newItem.name} (${newItem.color} - Size ${newItem.size}) vào giỏ hàng!`);
    setIsCartOpen(true); // Automatically open cart drawer to show addition
  };

  const handleUpdateQty = (id, change, itemConfig) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id && 
            item.color === itemConfig.color && 
            item.size === itemConfig.size &&
            isEmbroideryEqual(item.embroidery, itemConfig.embroidery)) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean);
    });
  };

  const handleRemoveItem = (id, color, size, embroidery = null) => {
    setCart(prev => prev.filter(item => !(
      item.id === id && 
      item.color === color && 
      item.size === size && 
      isEmbroideryEqual(item.embroidery, embroidery)
    )));
    showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'info');
  };

  // Wishlist toggle
  const handleToggleWishlist = (id) => {
    setWishlist(prev => {
      const isPresent = prev.includes(id);
      if (isPresent) {
        showToast('Đã xóa sản phẩm khỏi danh sách yêu thích.', 'info');
        return prev.filter(item => item !== id);
      } else {
        showToast('Đã thêm sản phẩm vào danh sách yêu thích!');
        return [...prev, id];
      }
    });
  };

  const handleOpenQuiz = () => setIsQuizOpen(true);
  const handleCloseQuiz = () => setIsQuizOpen(false);

  return (
    <div className="app-layout">
      {/* Header */}
      <Header 
        onNavigate={handleNavigate} 
        onOpenQuiz={handleOpenQuiz} 
        cartCount={cart.reduce((c, i) => c + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Main Content Router */}
      <main className="main-content">
        {route.page === 'home' && (
          <HomepageView 
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'collection' && (
          <CollectionView 
            collectionId={route.arg}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'products' && (
          <ProductsDiscoveryView 
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailView 
            productSlug={route.arg}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlist={wishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'bundle-detail' && (
          <BundleDetailView 
            bundleId={route.arg}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.page === 'bundle-hub' && (
          <BundleHubView 
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'lifestyle-hub' && (
          <LifestyleHubView 
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'lifestyle-detail' && (
          <LifestyleDetailView 
            lifestyleId={route.arg}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'technology' && (
          <TechnologyView 
            onNavigate={handleNavigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'journal-list' && (
          <JournalView 
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'journal-detail' && (
          <JournalDetailView 
            articleSlug={route.arg}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'style-finder' && (
          <StyleFinderView 
            onNavigate={handleNavigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onOpenQuickView={setQuickViewProduct}
          />
        )}

        {route.page === 'membership' && (
          <MembershipView 
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'about' && (
          <BrandStoryView 
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'corporate' && (
          <CorporateView />
        )}

        {route.page === 'search' && (
          <SearchView 
            onNavigate={handleNavigate}
            onOpenQuickView={setQuickViewProduct}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onNavigate={handleNavigate}
      />

      {/* Quick View Modal */}
      <QuickViewModal 
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onNavigate={handleNavigate}
      />

      {/* Style Quiz Modal (Secondary fallback) */}
      <StyleQuizModal 
        isOpen={isQuizOpen}
        onClose={handleCloseQuiz}
        onNavigate={handleNavigate}
      />

      {/* Search Overlay Modal (Desktop/Mobile overlay wrapper) */}
      {isSearchOpen && (
        <div className="modal-overlay search-overlay-modal" onClick={() => setIsSearchOpen(false)}>
          <div 
            className="modal-content" 
            onClick={(e) => e.stopPropagation()} 
            style={{ 
              width: '100%', 
              maxWidth: '840px', 
              borderRadius: '16px', 
              padding: '24px', 
              maxHeight: '90vh', 
              overflowY: 'auto',
              boxShadow: 'var(--shadow-deep)'
            }}
          >
            <button className="modal-close-btn" onClick={() => setIsSearchOpen(false)}>✕</button>
            <h3 className="serif" style={{ marginBottom: '16px', color: 'var(--milvus-navy)' }}>Tìm kiếm nhanh</h3>
            <SearchView 
              onNavigate={handleNavigate}
              onOpenQuickView={(prod) => {
                setQuickViewProduct(prod);
                setIsSearchOpen(false);
              }}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
            />
          </div>
        </div>
      )}

      {/* Toast Notifications */}
      <Toast 
        toasts={toasts} 
        onDismiss={handleDismissToast} 
      />
    </div>
  );
}
