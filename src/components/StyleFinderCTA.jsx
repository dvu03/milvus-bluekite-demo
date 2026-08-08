import React from 'react';

export default function StyleFinderCTA({ onOpenQuiz }) {
  return (
    <section className="section style-finder-section">
      <div className="container">
        <div className="style-finder-banner card">
          {/* Decorative Background Accents */}
          <div className="style-finder-accent-bg"></div>

          <div className="style-finder-content">
            <span className="eyebrow finder-eyebrow">Trải Nghiệm Cá Nhân Hóa</span>
            <h2 className="serif finder-title">Chưa biết mình thuộc dòng nào?</h2>
            <p className="finder-desc">
              Trả lời vài câu hỏi nhanh để tìm dòng sản phẩm phù hợp nhất với vóc dáng, tính cách công việc và lối sống hàng ngày của bạn.
            </p>
            <div className="finder-cta-wrapper">
              <button className="btn btn-gold finder-btn" onClick={onOpenQuiz}>
                Tìm phong cách ngay &rarr;
              </button>
            </div>
            <div className="finder-note">
              ⏱️ <em>Hoàn thành trong 1 phút · Nhận kết quả và ưu đãi tức thì</em>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
