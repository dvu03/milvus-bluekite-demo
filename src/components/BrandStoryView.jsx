import React from 'react';

export default function BrandStoryView({ onNavigate }) {
  return (
    <div className="brand-story-page animate-fade-in">
      {/* Banner */}
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Our Legacy &amp; Vision</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Bản sắc và Kiến trúc thương hiệu</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Milvus Group kiến tạo hệ sinh thái thời trang nam cao cấp, kết hợp giữa tay nghề may mặc 
            chỉn chu truyền thống và công nghệ vải co giãn, khô thoáng tân tiến nhất.
          </p>
        </div>
      </section>

      {/* Brand Architecture details */}
      <section className="section container" style={{ maxWidth: '1000px', padding: '60px 24px' }}>
        <div className="brand-story-sections" style={{ display: 'flex', flexDirection: 'column', gap: '60px' }}>
          {/* Ecosystem Relationship Intro */}
          <div className="card" style={{ padding: '32px', background: '#FAF6ED', borderLeft: '4px solid var(--milvus-gold)' }}>
            <h3 className="serif" style={{ fontSize: '22px', color: 'var(--milvus-navy)' }}>
              Kiến Trúc Hệ Sinh Thái Milvus × Bluekite
            </h3>
            <p className="lead" style={{ fontSize: '15px', marginTop: '10px', lineHeight: '1.6' }}>
              <strong>Bluekite là thương hiệu con (sub-brand) trực thuộc hệ sinh thái thương hiệu Milvus.</strong> 
              Trong khi Milvus định vị ở phân khúc thời trang cao cấp với các tiêu chuẩn dệt may nghiêm ngặt và tính độc quyền, 
              Bluekite kế thừa trọn vẹn kỹ nghệ cắt may và tinh thần chất lượng của công ty mẹ, đồng thời tập trung nghiên cứu 
              và tối ưu các tính năng sợi vải thể thao công nghệ dệt mới phục vụ cuộc sống năng động hàng ngày của giới trẻ văn phòng.
            </p>
          </div>

          {/* MILVUS Story Card */}
          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            <div>
              <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>MILVUS BRAND</span>
              <h2 className="serif" style={{ fontSize: '32px', marginTop: '4px', color: 'var(--milvus-navy)' }}>
                Sự Tinh Tế Của Người Dẫn Đầu
              </h2>
              <p style={{ marginTop: '14px', lineHeight: '1.7', color: 'var(--mid)' }}>
                Milvus là đại diện tiêu biểu cho tinh thần may mặc thượng hạng. Tập trung vào hai dòng sản phẩm cốt lõi: 
                <strong>President</strong> (Sơ mi Non-iron, Polo Mercerized dệt cotton ngọc trai bóng mịn) kiến tạo phong thái chỉn chu tại văn phòng, 
                và <strong>The Club</strong> (Trang phục chơi golf cao cấp co giãn 4 chiều kháng UV50+) tạo điểm nhấn phong thái ngoài sân cỏ.
              </p>
              
              <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <span className="badge" style={{ background: '#0C234012', color: '#0C2340' }}>Premium</span>
                <span className="badge" style={{ background: '#0C234012', color: '#0C2340' }}>Executive</span>
                <span className="badge" style={{ background: '#0C234012', color: '#0C2340' }}>Craftsmanship</span>
                <span className="badge" style={{ background: '#0C234012', color: '#0C2340' }}>Leadership</span>
              </div>
            </div>
            
            <div className="look-img-wrapper" style={{ maxHeight: '340px' }}>
              <img src="/images/president_lifestyle.png" alt="Milvus brand story" />
            </div>
          </div>

          {/* BLUEKITE Story Card */}
          <div className="grid-2" style={{ alignItems: 'center', gap: '40px' }}>
            <div className="look-img-wrapper" style={{ maxHeight: '340px', order: 2 }}>
              <img src="/images/techsport_lifestyle.png" alt="Bluekite brand story" />
            </div>

            <div style={{ order: 1 }}>
              <span className="eyebrow" style={{ color: 'var(--bluekite-blue)' }}>BLUEKITE BRAND</span>
              <h2 className="serif" style={{ fontSize: '32px', marginTop: '4px', color: 'var(--bluekite-blue)' }}>
                Thời Trang Công Nghệ Chuyển Động Hàng Ngày
              </h2>
              <p style={{ marginTop: '14px', lineHeight: '1.7', color: 'var(--mid)' }}>
                Bluekite mang đến triết lý thiết kế tối giản, hiện đại và tập trung hoàn hảo vào hiệu năng sử dụng thực tế. 
                Hai nhánh chính: <strong>Office</strong> (Trang phục công sở co giãn Flex-Waist chống nhăn nhẹ, giá cả tiếp cận) 
                và <strong>Tech Sport</strong> (Quần shorts, polo dệt vi sinh khô thoáng Dry-Fit siêu nhẹ) sẵn sàng cho lối sống năng động, dịch chuyển mỗi ngày.
              </p>
              
              <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <span className="badge" style={{ background: '#0F62FE12', color: '#0F62FE' }}>Modern</span>
                <span className="badge" style={{ background: '#0F62FE12', color: '#0F62FE' }}>Everyday</span>
                <span className="badge" style={{ background: '#0F62FE12', color: '#0F62FE' }}>Technology</span>
                <span className="badge" style={{ background: '#0F62FE12', color: '#0F62FE' }}>Movement</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
