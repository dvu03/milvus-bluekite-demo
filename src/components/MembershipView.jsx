import React from 'react';
import { MEMBERSHIP_TIERS } from '../data/mockData';

export default function MembershipView({ onNavigate }) {
  return (
    <div className="membership-page animate-fade-in">
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Milvus x Bluekite Club</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Chương trình khách hàng thân thiết</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Trở thành hội viên để tận hưởng các đặc quyền mua sắm cao cấp: tích điểm tự động, 
            miễn phí vận chuyển trọn đời, thêu chữ ký cá nhân hóa và tham dự các sự kiện private golf.
          </p>
          <div className="reviews-disclaimer-wrapper" style={{ marginTop: '16px' }}>
            <span className="badge badge-gold">
              ⚠️ Chính sách hội viên thử nghiệm (Demo data)
            </span>
          </div>
        </div>
      </section>

      <section className="section container">
        {/* Tiers Grid */}
        <div className="grid-3" style={{ marginTop: '30px' }}>
          {MEMBERSHIP_TIERS.map((tier) => (
            <div 
              key={tier.name} 
              className="membership-tier-card card"
              style={{ 
                padding: '32px', 
                borderTop: `6px solid ${tier.accent}`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '440px'
              }}
            >
              <div>
                <span className="eyebrow" style={{ color: tier.accent }}>Hội viên</span>
                <h3 className="serif" style={{ fontSize: '24px', margin: '4px 0 10px' }}>{tier.name}</h3>
                <div style={{ padding: '8px 12px', background: 'var(--bg-light)', fontSize: '11px', fontWeight: '800', borderRadius: '4px', display: 'inline-block', marginBottom: '24px' }}>
                  🎯 Yêu cầu: {tier.requirement}
                </div>

                <ul style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: 'var(--mid)' }}>
                  {tier.benefits.map((b, idx) => (
                    <li key={idx} style={{ lineHeight: '1.4' }}>{b}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: '32px' }}>
                <button 
                  className="btn btn-outline btn-block"
                  style={{ borderColor: tier.accent, color: tier.accent }}
                  onClick={() => alert('Chương trình đăng ký hội viên sẽ khả dụng trong ứng dụng chính thức.')}
                >
                  Đăng ký hội viên
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
