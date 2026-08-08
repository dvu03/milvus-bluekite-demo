import React from 'react';
import { REVIEWS } from '../data/mockData';

export default function ReviewsPreview() {
  return (
    <section className="section reviews-preview-section section-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="sec-head">
          <span className="eyebrow">Đánh Giá Từ Khách Hàng</span>
          <h2>Khách hàng nói gì về chúng tôi</h2>
          <p className="lead">
            Những trải nghiệm chân thực của các doanh nhân, tay golf và giới công sở sau khi mặc sản phẩm của Milvus và Bluekite.
          </p>
        </div>

        {/* Disclaimer Tag */}
        <div className="reviews-disclaimer-wrapper">
          <span className="badge badge-gold reviews-disclaimer-badge">
            ⚠️ Dữ liệu đánh giá thử nghiệm (Demo Mock Data)
          </span>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid-3 reviews-grid">
          {REVIEWS.map((rev) => (
            <article key={rev.id} className="review-card-premium card">
              {/* Star Rating & Quote mark */}
              <div className="review-card-top">
                <div className="review-stars">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <span key={i} className="star-gold">★</span>
                  ))}
                </div>
                <span className="quote-mark-large serif">“</span>
              </div>

              {/* Review Text */}
              <p className="review-quote-text">
                <i>{rev.quote}</i>
              </p>

              <hr className="review-divider" />

              {/* Customer Info */}
              <div className="review-user-row">
                <div className="review-avatar-circle">
                  {rev.avatar}
                </div>
                <div className="review-user-meta">
                  <span className="review-user-name">{rev.name}</span>
                  <span className="review-user-role">{rev.role}</span>
                </div>
                <span className="badge-verified" title="Người mua thực tế">
                  ✓ {rev.badge}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
