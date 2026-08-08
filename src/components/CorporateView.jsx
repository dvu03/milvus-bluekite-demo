import React, { useState } from 'react';

export default function CorporateView() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    need: 'uniform',
    quantity: '50'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert('Vui lòng điền đầy đủ thông tin liên hệ bắt buộc (Họ tên, SĐT, Email).');
      return;
    }
    setIsSubmitted(true);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="corporate-page animate-fade-in">
      {/* Banner Header */}
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Corporate &amp; B2B service</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Dịch vụ đồng phục doanh nghiệp &amp; Quà tặng đối tác</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Chúng tôi cung cấp các gói may mặc đồng phục polo, sơ mi thiết kế riêng cho doanh nghiệp, 
            hỗ trợ thêu logo thương hiệu sắc nét và đóng gói hộp quà tặng President sang trọng.
          </p>
        </div>
      </section>

      {/* Grid of features */}
      <section className="section container">
        <div className="grid-3" style={{ marginBottom: '60px' }}>
          <div className="card tech-feature-card" style={{ padding: '24px' }}>
            <span style={{ fontSize: '32px' }}>🏢</span>
            <h3 className="serif" style={{ fontSize: '18px', marginTop: '12px' }}>Đồng phục cao cấp</h3>
            <p className="muted" style={{ fontSize: '12px', marginTop: '8px' }}>
              Ứng dụng các chất liệu sợi Mercerized và Poly co giãn ẩn thoải mái, đảm bảo nhân sự mặc suốt ngày dài làm việc vẫn tự tin.
            </p>
          </div>

          <div className="card tech-feature-card" style={{ padding: '24px' }}>
            <span style={{ fontSize: '32px' }}>🧵</span>
            <h3 className="serif" style={{ fontSize: '18px', marginTop: '12px' }}>Thêu Logo &amp; Chữ ký</h3>
            <p className="muted" style={{ fontSize: '12px', marginTop: '8px' }}>
              Hệ thống thêu máy kỹ thuật số chuẩn xác giúp tái hiện sắc sảo logo thương hiệu lên tay áo, ngực áo hoặc cổ áo.
            </p>
          </div>

          <div className="card tech-feature-card" style={{ padding: '24px' }}>
            <span style={{ fontSize: '32px' }}>🎁</span>
            <h3 className="serif" style={{ fontSize: '18px', marginTop: '12px' }}>Hộp quà tặng B2B</h3>
            <p className="muted" style={{ fontSize: '12px', marginTop: '8px' }}>
              Đóng gói hộp cứng President cao cấp thắt nơ lụa kèm thiệp cảm ơn viết tay, gửi gắm trọn vẹn sự tri ân tới đối tác VIP.
            </p>
          </div>
        </div>

        {/* Contact Form area */}
        <div className="grid-2" style={{ alignItems: 'flex-start', gap: '48px' }}>
          <div>
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Liên hệ tư vấn B2B</span>
            <h2 className="serif" style={{ fontSize: '28px', marginTop: '4px', color: 'var(--milvus-navy)' }}>
              Nhận Báo Giá &amp; Áo Mẫu Demo
            </h2>
            <p style={{ marginTop: '12px', fontSize: '14px', lineHeight: '1.6', color: 'var(--mid)' }}>
              Doanh nghiệp có nhu cầu đặt hàng số lượng lớn (từ 20 chiếc trở lên) vui lòng điền thông tin biểu mẫu kế bên. 
              Đội ngũ tư vấn viên dự án của Milvus Group sẽ liên hệ phản hồi, mang mẫu vải trực tiếp và tư vấn phom size tận nơi trong vòng 24 giờ làm việc.
            </p>
            <div style={{ marginTop: '24px', fontSize: '12px', color: 'var(--muted)' }}>
              📞 <strong>Hotline Dự án B2B:</strong> 1800 XXXX (Nhánh 3)<br />
              ✉️ <strong>Email:</strong> corporate@milvus-demo.com
            </div>
          </div>

          {/* Inquiry Form Card */}
          <div className="card" style={{ padding: '32px', background: 'var(--bg-light)', borderRadius: '8px' }}>
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label className="pdp-group-label" htmlFor="b2b-name">Họ và tên *</label>
                  <input 
                    id="b2b-name"
                    type="text" 
                    className="outfit-select-box" 
                    style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                    placeholder="Nguyễn Văn A"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="pdp-group-label" htmlFor="b2b-company">Tên doanh nghiệp / Đơn vị</label>
                  <input 
                    id="b2b-company"
                    type="text" 
                    className="outfit-select-box" 
                    style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                    placeholder="Công ty TNHH ABC"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label className="pdp-group-label" htmlFor="b2b-phone">Số điện thoại *</label>
                    <input 
                      id="b2b-phone"
                      type="tel" 
                      className="outfit-select-box" 
                      style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                      placeholder="0901234567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="pdp-group-label" htmlFor="b2b-email">Email liên hệ *</label>
                    <input 
                      id="b2b-email"
                      type="email" 
                      className="outfit-select-box" 
                      style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="pdp-group-label" htmlFor="b2b-need">Nhu cầu đặt hàng</label>
                  <select 
                    id="b2b-need"
                    value={formData.need} 
                    onChange={(e) => handleInputChange('need', e.target.value)}
                    className="outfit-select-box" 
                    style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                  >
                    <option value="uniform">May đồng phục nhân viên</option>
                    <option value="gift">Sản xuất hộp quà tặng VIP đối tác</option>
                    <option value="mix">Đồng phục kết hợp thêu chữ ký VIP</option>
                  </select>
                </div>

                <div>
                  <label className="pdp-group-label" htmlFor="b2b-quantity">Số lượng dự kiến</label>
                  <select 
                    id="b2b-quantity"
                    value={formData.quantity} 
                    onChange={(e) => handleInputChange('quantity', e.target.value)}
                    className="outfit-select-box" 
                    style={{ width: '100%', height: '40px', padding: '0 12px', display: 'block', boxSizing: 'border-box' }}
                  >
                    <option value="20-50">Từ 20 - 50 chiếc</option>
                    <option value="51-100">Từ 51 - 100 chiếc</option>
                    <option value="101-500">Từ 101 - 500 chiếc</option>
                    <option value="500+">Trên 500 chiếc</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary-milvus btn-block" style={{ height: '48px', marginTop: '10px' }}>
                  Gửi Yêu Cầu Liên Hệ &rarr;
                </button>
              </form>
            ) : (
              <div className="submit-success-box text-center animate-fade-in" style={{ padding: '20px 0' }}>
                <span style={{ fontSize: '48px' }}>🎉</span>
                <h3 className="serif text-success" style={{ fontSize: '22px', margin: '12px 0 8px' }}>Yêu cầu đã được gửi!</h3>
                <p className="muted" style={{ fontSize: '13px', lineHeight: '1.5' }}>
                  Cảm ơn anh/chị <strong>{formData.name}</strong> đã liên hệ. Thông tin dự án B2B của đơn vị <strong>{formData.company || 'Doanh nghiệp cá nhân'}</strong> đã được hệ thống ghi nhận.
                </p>
                <div style={{ background: 'var(--white)', padding: '16px', borderRadius: '6px', margin: '20px 0', textAlign: 'left', fontSize: '12px' }}>
                  <strong>Thông tin ghi nhận:</strong>
                  <ul style={{ paddingLeft: '18px', marginTop: '6px', color: 'var(--mid)' }}>
                    <li>Số điện thoại: {formData.phone}</li>
                    <li>Email: {formData.email}</li>
                    <li>Nhu cầu: {formData.need === 'uniform' ? 'May đồng phục' : 'Sản xuất hộp quà tặng VIP'}</li>
                    <li>Số lượng dự kiến: {formData.quantity} chiếc</li>
                  </ul>
                </div>
                <button className="btn btn-outline btn-block" onClick={() => setIsSubmitted(false)}>
                  Gửi yêu cầu khác
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
