import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { COLLECTIONS, PRODUCTS } from '../data/mockData';

export default function StyleFinderView({ onNavigate, wishlist = [], onToggleWishlist, onOpenQuickView }) {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState([]);
  const [result, setResult] = useState(null);

  const questions = [
    {
      title: 'Bạn thường mặc trong hoàn cảnh nào?',
      options: [
        { text: 'Phòng họp, gặp gỡ đối tác lớn và tiệc công sở', value: 'president' },
        { text: 'Sân golf, câu lạc bộ ngoài trời (leisure sport)', value: 'theclub' },
        { text: 'Văn phòng hàng ngày, coworking space năng động', value: 'office' },
        { text: 'Công tác xa, di chuyển nhiều, hoạt động ngoài trời', value: 'techsport' }
      ]
    },
    {
      title: 'Bạn ưu tiên điều gì nhất ở trang phục?',
      options: [
        { text: 'Sự sang trọng đẳng cấp và phom tailored', value: 'president' },
        { text: 'Tính chuyên biệt thể thao và chống tia UV', value: 'theclub' },
        { text: 'Sự chỉn chu lịch sự nhưng trẻ trung dễ phối đồ', value: 'office' },
        { text: 'Chất vải công nghệ, nhẹ bén và thoải mái tối đa', value: 'techsport' }
      ]
    },
    {
      title: 'Bạn muốn phong cách của mình thể hiện điều gì?',
      options: [
        { text: 'Executive (Quyền lực & Quyết đoán)', value: 'president' },
        { text: 'Sport (Khỏe khoắn & Lịch lãm thể thao)', value: 'theclub' },
        { text: 'Smart (Thông minh & Đa năng)', value: 'office' },
        { text: 'Modern (Hiện đại & Chuyển động)', value: 'techsport' }
      ]
    }
  ];

  const handleSelectOption = (value) => {
    const updated = [...selections];
    updated[step] = value;
    setSelections(updated);
  };

  const handleNext = () => {
    if (!selections[step]) {
      alert('Vui lòng chọn một phương án trước khi tiếp tục.');
      return;
    }
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Calculate quiz results
      const counts = selections.reduce((acc, val) => {
        acc[val] = (acc[val] || 0) + 1;
        return acc;
      }, {});

      let winner = 'president';
      let maxCount = 0;
      Object.keys(counts).forEach(key => {
        if (counts[key] > maxCount) {
          maxCount = counts[key];
          winner = key;
        }
      });
      setResult(winner);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleReset = () => {
    setStep(0);
    setSelections([]);
    setResult(null);
  };

  const recommendedCollection = result ? COLLECTIONS[result.toUpperCase()] : null;
  const recommendedProds = result ? PRODUCTS.filter(p => p.collection === result).slice(0, 3) : [];

  return (
    <div className="style-finder-page animate-fade-in">
      <section className="section section-alt" style={{ padding: '60px 0', borderBottom: '1px solid var(--border)' }}>
        <div className="container text-center" style={{ maxWidth: '720px' }}>
          <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Style finder quiz</span>
          <h1 className="serif" style={{ fontSize: '42px', marginTop: '10px' }}>Tìm dòng sản phẩm phù hợp</h1>
          <p className="lead" style={{ marginTop: '16px' }}>
            Chỉ với 3 câu hỏi nhanh về nhu cầu sử dụng, chúng tôi sẽ gợi ý chính xác dòng sản phẩm 
            đáp ứng hoàn hảo phong cách sống của bạn.
          </p>
        </div>
      </section>

      <section className="section container" style={{ maxWidth: '640px', padding: '48px 24px' }}>
        {!result ? (
          <div className="quiz-flow-card card" style={{ padding: '40px' }}>
            {/* Progress bar */}
            <div className="quiz-progress-bar">
              <div 
                className="quiz-progress-fill" 
                style={{ width: `${((step + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <span className="eyebrow" style={{ color: 'var(--milvus-navy)' }}>
              Bước {step + 1} / {questions.length}
            </span>
            <h2 className="serif quiz-question-title" style={{ fontSize: '26px', marginTop: '8px' }}>
              {questions[step].title}
            </h2>

            <div className="quiz-options-list" style={{ marginTop: '24px' }}>
              {questions[step].options.map((opt, idx) => {
                const isSelected = selections[step] === opt.value;
                return (
                  <button
                    key={idx}
                    className={`quiz-option-btn card ${isSelected ? 'active' : ''}`}
                    onClick={() => handleSelectOption(opt.value)}
                    style={{ 
                      borderWidth: isSelected ? '2px' : '1px',
                      borderColor: isSelected ? 'var(--milvus-navy)' : 'var(--border)',
                      backgroundColor: isSelected ? 'var(--milvus-gold-light)' : 'var(--white)'
                    }}
                  >
                    <span className="quiz-option-text">{opt.text}</span>
                    <span>{isSelected ? '●' : '○'}</span>
                  </button>
                );
              })}
            </div>

            {/* Stepper controls */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
              <button 
                className="btn btn-outline" 
                onClick={handleBack}
                disabled={step === 0}
                style={{ opacity: step === 0 ? 0.4 : 1 }}
              >
                &larr; Quay lại
              </button>
              
              <button 
                className="btn btn-primary-milvus" 
                onClick={handleNext}
              >
                {step === questions.length - 1 ? 'Xem kết quả' : 'Tiếp tục &rarr;'}
              </button>
            </div>
          </div>
        ) : (
          <div className="quiz-result-view animate-fade-in">
            <span className="eyebrow" style={{ color: 'var(--milvus-gold)' }}>Chúng tôi đề xuất cho bạn</span>
            <h2 className="serif result-title" style={{ fontSize: '32px', margin: '8px 0 24px' }}>
              {recommendedCollection?.brand} {recommendedCollection?.name}
            </h2>

            <div className="result-card card" style={{ borderLeft: `6px solid ${recommendedCollection?.accentColor}`, gridTemplateColumns: '1fr', gap: '20px', padding: '24px' }}>
              <div className="result-img-wrapper" style={{ maxHeight: '240px', borderRadius: '8px' }}>
                <img src={recommendedCollection?.image} alt={recommendedCollection?.name} />
              </div>
              <div className="result-details">
                <span className="badge" style={{ backgroundColor: `${recommendedCollection?.accentColor}12`, color: recommendedCollection?.accentColor }}>
                  {recommendedCollection?.tagline}
                </span>
                <p className="result-desc" style={{ marginTop: '12px', fontSize: '14px', lineHeight: '1.6' }}>
                  {recommendedCollection?.description}
                </p>
                <p style={{ fontSize: '13px', margin: '8px 0' }}>🎯 <strong>Định vị:</strong> {recommendedCollection?.target}</p>
                <p style={{ fontSize: '13px' }}>✨ <strong>Đặc trưng sợi:</strong> {recommendedCollection?.usp}</p>
              </div>
            </div>

            {/* Suggested products */}
            <div style={{ margin: '36px 0' }}>
              <h3 className="serif" style={{ fontSize: '20px', color: 'var(--milvus-navy)', marginBottom: '16px' }}>
                Sản phẩm nổi bật khuyên dùng:
              </h3>
              <div className="grid-3 grid-mobile-2">
                {recommendedProds.map(prod => (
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

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={handleReset}>
                Làm lại trắc nghiệm
              </button>
              <button 
                className="btn btn-primary-milvus" 
                onClick={() => onNavigate('collection', recommendedCollection.id)}
                style={{ backgroundColor: recommendedCollection.accentColor }}
              >
                Khám phá {recommendedCollection.name} &rarr;
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
