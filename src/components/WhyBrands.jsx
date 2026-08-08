import React from 'react';

export default function WhyBrands() {
  return (
    <section className="section why-brands-section section-alt">
      <div className="container">
        {/* Section Header */}
        <div className="sec-head">
          <span className="eyebrow">Hệ Thống Thương Hiệu</span>
          <h2>Triết lý đằng sau Milvus × Bluekite</h2>
          <p className="lead">
            Hợp tác kiến tạo nên một tủ đồ nam giới hoàn chỉnh. 
            Milvus mang lại đẳng cấp hội nghị, trong khi Bluekite nâng đỡ những trải nghiệm dịch chuyển hàng ngày của bạn.
          </p>
        </div>

        {/* Brand Stories Grid */}
        <div className="grid-2 why-brands-grid">
          {/* Milvus Column */}
          <div className="brand-story-card card milvus-story-theme">
            <div className="story-header">
              <span className="eyebrow card-subtitle">Milvus Premium</span>
              <h3 className="serif story-title">Dressed to Lead</h3>
              <p className="story-intro">Thời trang công sở và thể thao cao cấp</p>
            </div>
            
            <div className="story-content">
              <p className="story-text">
                Milvus sinh ra để đồng hành cùng các CEO, doanh nhân và những nhà lãnh đạo thế hệ mới. 
                Chúng tôi tập trung vào sự hoàn mỹ trong đường kim mũi chỉ, cấu trúc vai áo đứng dáng 
                và phom ôm gọn tailored tôn vinh sự đĩnh đạc của người đứng đầu.
              </p>
              
              <ul className="story-bullets">
                <li>
                  <span className="bullet-icon">✦</span>
                  <div>
                    <strong>Tinh Thần Lãnh Đạo (Leadership):</strong> Thiết kế tôn lên phong thái đĩnh đạc và uy tín cá nhân.
                  </div>
                </li>
                <li>
                  <span className="bullet-icon">✦</span>
                  <div>
                    <strong>Chất Liệu Tuyển Chọn (Craftsmanship):</strong> Sợi vải Mercerized Cotton, Piqué Luxury nhập khẩu.
                  </div>
                </li>
                <li>
                  <span className="bullet-icon">✦</span>
                  <div>
                    <strong>Cá Nhân Hóa Độc Quyền (Personalized):</strong> Thêu chữ ký cá nhân theo yêu cầu cho các dòng President.
                  </div>
                </li>
              </ul>
            </div>

            <div className="story-brand-signoff">
              <span className="signoff-label">ĐỊNH VỊ:</span>
              <span className="signoff-value">Premium & Executive</span>
            </div>
          </div>

          {/* Bluekite Column */}
          <div className="brand-story-card card bluekite-story-theme">
            <div className="story-header">
              <span className="eyebrow card-subtitle" style={{ color: 'var(--bluekite-blue)' }}>
                Bluekite Sub-Brand
              </span>
              <h3 className="serif story-title" style={{ color: 'var(--bluekite-blue)' }}>
                Modern Performance
              </h3>
              <p className="story-intro">Thời trang công sở & thể thao công nghệ thông minh</p>
            </div>
            
            <div className="story-content">
              <p className="story-text">
                Là thương hiệu nhánh đầy tự hào của Milvus, Bluekite đưa những cải tiến kỹ thuật dệt tiên tiến 
                vào thời trang công sở hàng ngày. Hướng đến nhịp sống năng động, dịch chuyển của những người trẻ chuyên nghiệp.
              </p>
              
              <ul className="story-bullets">
                <li>
                  <span className="bullet-icon" style={{ color: 'var(--bluekite-blue)' }}>✦</span>
                  <div>
                    <strong>Công Nghệ Sợi Vải (Technology):</strong> Tích hợp Airmax Tech, Flex-wear chống nhăn nhúm hiệu quả.
                  </div>
                </li>
                <li>
                  <span className="bullet-icon" style={{ color: 'var(--bluekite-blue)' }}>✦</span>
                  <div>
                    <strong>Tính Năng Tối Ưu (Everyday Care):</strong> Thoáng khí vượt trội, co giãn 4 chiều, giặt máy dễ dàng.
                  </div>
                </li>
                <li>
                  <span className="bullet-icon" style={{ color: 'var(--bluekite-blue)' }}>✦</span>
                  <div>
                    <strong>Dễ Tiếp Cận (Accessible):</strong> Mức giá dễ chịu cho giới trẻ văn phòng bắt đầu xây dựng phong cách riêng.
                  </div>
                </li>
              </ul>
            </div>

            <div className="story-brand-signoff">
              <span className="signoff-label" style={{ color: 'var(--bluekite-blue)' }}>ĐỊNH VỊ:</span>
              <span className="signoff-value" style={{ color: 'var(--bluekite-blue)' }}>Modern & Active</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
