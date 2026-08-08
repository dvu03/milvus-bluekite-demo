import React, { useState } from 'react';
import { COLLECTIONS } from '../data/mockData';

export default function StyleQuizModal({ isOpen, onClose, onNavigate }) {
  if (!isOpen) return null;

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizResult, setQuizResult] = useState(null);

  const questions = [
    {
      id: 1,
      title: 'Môi trường làm việc hàng ngày của bạn diễn ra ở đâu?',
      options: [
        { text: 'Phòng họp, gặp gỡ đối tác lớn và các sự kiện trang trọng', value: 'president' },
        { text: 'Văn phòng sáng tạo, coworking space linh hoạt', value: 'office' },
        { text: 'Sân golf, các khu resort kết hợp công việc (business leisure)', value: 'theclub' },
        { text: 'Di chuyển ngoài trời nhiều, đi công tác liên tục', value: 'techsport' }
      ]
    },
    {
      id: 2,
      title: 'Hoạt động yêu thích của bạn vào cuối tuần là gì?',
      options: [
        { text: 'Chơi golf, giao lưu tại clubhouse', value: 'theclub' },
        { text: 'Cà phê họp mặt bạn bè, mua sắm giải trí', value: 'office' },
        { text: 'Đi du lịch trải nghiệm, hoạt động dã ngoại', value: 'techsport' },
        { text: 'Ăn tối sang trọng, tham gia tiệc cưới/sự kiện lớn', value: 'president' }
      ]
    },
    {
      id: 3,
      title: 'Cảm giác mặc nào bạn ưu tiên số một?',
      options: [
        { text: 'Chỉn chu tuyệt đối, đứng phom và sang trọng', value: 'president' },
        { text: 'Thoải mái nhẹ nhàng, co giãn năng động', value: 'techsport' },
        { text: 'Lịch sự vừa phải nhưng vẫn trẻ trung, dễ phối đồ', value: 'office' },
        { text: 'Đẳng cấp thể thao, thoáng mát tuyệt đối', value: 'theclub' }
      ]
    },
    {
      id: 4,
      title: 'Bạn thường lựa chọn ngân sách và phân khúc nào?',
      options: [
        { text: 'Cao cấp (Premium) - Đóng gói hộp quà, thêu tên riêng', value: 'president' },
        { text: 'Dễ tiếp cận (Accessible) - Giá tốt cho giới trẻ công sở', value: 'office' },
        { text: 'Cao cấp thể thao (Golf Luxury) - Đầu tư tối đa cho chất liệu', value: 'theclub' },
        { text: 'Trung cấp năng động - Tập trung vào công nghệ vải', value: 'techsport' }
      ]
    }
  ];

  const handleSelectOption = (value) => {
    const updatedAnswers = [...answers, value];
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate result based on answers (majority or weighted)
      const counts = updatedAnswers.reduce((acc, val) => {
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

      setQuizResult(winner);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setQuizResult(null);
  };

  const handleGoToResult = () => {
    onNavigate('collection', quizResult);
    onClose();
    handleReset();
  };

  const resultInfo = quizResult ? COLLECTIONS[quizResult.toUpperCase()] : null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>✕</button>
        
        {!quizResult ? (
          <div className="quiz-flow">
            <div className="quiz-progress-bar">
              <div 
                className="quiz-progress-fill" 
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            <span className="eyebrow quiz-step-label">
              Câu hỏi {currentStep + 1} / {questions.length}
            </span>
            
            <h2 className="serif quiz-question-title">
              {questions[currentStep].title}
            </h2>

            <div className="quiz-options-list">
              {questions[currentStep].options.map((opt, idx) => (
                <button
                  key={idx}
                  className="quiz-option-btn card"
                  onClick={() => handleSelectOption(opt.value)}
                >
                  <span className="quiz-option-text">{opt.text}</span>
                  <span className="quiz-option-arrow">&rarr;</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="quiz-result-view animate-fade-in">
            <span className="eyebrow result-eyebrow">Kết quả phong cách của bạn</span>
            <h2 className="serif result-title">Dòng sản phẩm phù hợp nhất:</h2>
            
            <div className="result-card card" style={{ borderLeft: `6px solid ${resultInfo?.accentColor}` }}>
              <div className="result-img-wrapper">
                <img src={resultInfo?.image} alt={resultInfo?.name} className="result-img" />
              </div>
              <div className="result-details">
                <span className="badge" style={{ backgroundColor: `${resultInfo?.accentColor}15`, color: resultInfo?.accentColor }}>
                  {resultInfo?.brand}
                </span>
                <h3 className="serif result-collection-name">{resultInfo?.name}</h3>
                <p className="result-tagline"><strong>{resultInfo?.tagline}</strong></p>
                <p className="result-desc">{resultInfo?.description}</p>
                <p className="result-target">🎯 <strong>Mục tiêu:</strong> {resultInfo?.target}</p>
              </div>
            </div>

            <div className="result-actions-row">
              <button className="btn btn-outline" onClick={handleReset}>
                Làm lại trắc nghiệm
              </button>
              <button 
                className="btn btn-primary-milvus" 
                onClick={handleGoToResult}
                style={{ backgroundColor: resultInfo?.accentColor }}
              >
                Khám phá {resultInfo?.name} &rarr;
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
