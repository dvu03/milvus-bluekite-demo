import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="main-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <div className="logo-wrapper footer-logo" onClick={() => onNavigate('home')}>
              <span className="logo-main text-white">MILVUS</span>
              <span className="logo-sub-divider text-gold">×</span>
              <span className="logo-sub text-white">BLUEKITE</span>
            </div>
            <p className="footer-tagline serif">Dressed to Lead.</p>
            <p className="footer-brand-desc">
              Hệ sinh thái thời trang nam cao cấp Việt Nam - Từ công sở đỉnh cao đến thể thao năng động.
            </p>
            <div className="footer-social-row">
              <a href="#" className="social-icon-link" aria-label="Facebook">FB</a>
              <a href="#" className="social-icon-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-icon-link" aria-label="TikTok">TK</a>
              <a href="#" className="social-icon-link" aria-label="Zalo">ZL</a>
            </div>
          </div>

          {/* Column 1: Milvus */}
          <div className="footer-link-col">
            <h4>MILVUS</h4>
            <ul className="footer-links">
              <li><button onClick={() => onNavigate('collection', 'president')}>President (Công sở cao cấp)</button></li>
              <li><button onClick={() => onNavigate('collection', 'theclub')}>The Club (Thể thao cao cấp)</button></li>
              <li><button onClick={() => onNavigate('about')}>Về Milvus</button></li>
              <li><button onClick={() => onNavigate('journal')}>Tuyển dụng &amp; Tin tức</button></li>
            </ul>
          </div>

          {/* Column 2: Bluekite */}
          <div className="footer-link-col">
            <h4>BLUEKITE</h4>
            <ul className="footer-links">
              <li><button onClick={() => onNavigate('collection', 'office')}>Office (Công sở phổ thông)</button></li>
              <li><button onClick={() => onNavigate('collection', 'techsport')}>Tech Sport (Vải công nghệ)</button></li>
              <li><button onClick={() => onNavigate('about')}>Về Bluekite</button></li>
              <li><button onClick={() => onNavigate('technology')}>Phát triển bền vững</button></li>
            </ul>
          </div>

          {/* Column 3: Shopping */}
          <div className="footer-link-col">
            <h4>MUA SẮM</h4>
            <ul className="footer-links">
              <li><button onClick={() => alert('Mẹo: Nhấn nút "Bảng Size & Hướng dẫn đo" ngay trong trang chi tiết sản phẩm bất kỳ để tra cứu số đo của bạn.')}>Hướng dẫn chọn size</button></li>
              <li><button onClick={() => onNavigate('membership')}>Chính sách hội viên</button></li>
              <li><button onClick={() => onNavigate('membership')}>Giao hàng &amp; Vận chuyển</button></li>
              <li><button onClick={() => onNavigate('membership')}>Phương thức thanh toán</button></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div className="footer-link-col">
            <h4>HỖ TRỢ</h4>
            <ul className="footer-links">
              <li><a href="https://zalo.me" target="_blank" rel="noopener noreferrer">Tư vấn Zalo OA</a></li>
              <li><button onClick={() => onNavigate('corporate')}>Liên hệ Hotline B2B</button></li>
              <li><button onClick={() => onNavigate('corporate')}>Hệ thống Showroom B2B</button></li>
              <li><button onClick={() => onNavigate('style-finder')}>Tìm phong cách cá nhân</button></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>&copy; {new Date().getFullYear()} Milvus Fashion &amp; Bluekite. Bảo lưu mọi quyền.</span>
          </div>
          <div className="footer-bottom-right">
            <a href="#">Chính sách bảo mật</a>
            <span className="dot-divider">&middot;</span>
            <a href="#">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
