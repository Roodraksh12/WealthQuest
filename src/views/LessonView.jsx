import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { X } from 'lucide-react';
import '../components/components.css';

const slides = [
  {
    title: "The ₹100 Note Time Machine",
    content: "Imagine you found a crisp ₹100 note from the year 2010. Back then, you could buy two full meals at a decent local restaurant with it.",
    image: "🍔🍔"
  },
  {
    title: "The Silent Thief",
    content: "Fast forward to today. That exact same ₹100 note will barely buy you a single coffee at a cafe. The money hasn't changed. So what did?",
    image: "☕"
  },
  {
    title: "Inflation",
    content: "Inflation is the invisible tax that eats away at the purchasing power of your money every single day. If your money is just sitting in a savings account earning 3%, but inflation is 6%, you are actually LOSING wealth.",
    image: "📉"
  }
];

const quiz = {
  question: "If inflation is 6% and your bank gives you 4% interest, what is the 'real' return on your money?",
  options: [
    "+10% (You add them together)",
    "+4% (The bank return)",
    "-2% (You are losing purchasing power)",
    "0% (It balances out)"
  ],
  correctIndex: 2
};

export function LessonView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completeLesson } = useUser();
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isWrong, setIsWrong] = useState(false);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleQuizSubmit = () => {
    if (selectedOption === quiz.correctIndex) {
      completeLesson(id || 'lesson-1', 150); // Award 150 XP
      navigate('/');
    } else {
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 2000);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'var(--color-bg-light)', zIndex: 100,
      display: 'flex', flexDirection: 'column',
      animation: 'slideUpFade var(--transition-smooth) forwards'
    }}>
      <div style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {!showQuiz && slides.map((_, i) => (
            <div key={i} style={{
              width: '40px', height: '6px', borderRadius: '3px',
              backgroundColor: i <= currentSlide ? 'var(--color-primary)' : 'var(--color-border)',
              transition: 'all var(--transition-smooth)'
            }} />
          ))}
          {showQuiz && <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>Final Quiz!</div>}
        </div>
        <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)' }}>
          <X size={24} />
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        {!showQuiz ? (
          <div style={{ maxWidth: '600px', textAlign: 'center' }}>
            <div style={{ fontSize: '5rem', marginBottom: '2rem' }}>{slides[currentSlide].image}</div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{slides[currentSlide].title}</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>{slides[currentSlide].content}</p>
          </div>
        ) : (
          <div style={{ maxWidth: '600px', width: '100%' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>{quiz.question}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {quiz.options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedOption(i)}
                  style={{
                    padding: '1.5rem', borderRadius: 'var(--radius-md)',
                    border: `2px solid ${selectedOption === i ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    backgroundColor: selectedOption === i ? 'rgba(49, 46, 129, 0.05)' : 'white',
                    fontSize: '1.125rem', textAlign: 'left', fontWeight: 500,
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
            {isWrong && (
              <div style={{ color: 'var(--color-accent-coral)', textAlign: 'center', marginTop: '1rem', fontWeight: 600 }}>
                Not quite right. Think about what happens when inflation is higher than your return.
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
        {!showQuiz ? (
          <button className="lesson-btn" onClick={handleNext} style={{ width: '100%', maxWidth: '400px', padding: '1rem', fontSize: '1.125rem' }}>
            {currentSlide === slides.length - 1 ? "Take Quiz" : "Continue"}
          </button>
        ) : (
          <button 
            className="lesson-btn" 
            onClick={handleQuizSubmit} 
            disabled={selectedOption === null}
            style={{ 
              width: '100%', maxWidth: '400px', padding: '1rem', fontSize: '1.125rem',
              opacity: selectedOption === null ? 0.5 : 1
            }}
          >
            Submit Answer
          </button>
        )}
      </div>
    </div>
  );
}
