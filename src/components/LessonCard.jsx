import React from 'react';
import { useNavigate } from 'react-router-dom';
import './components.css';

export function LessonCard({ stage, title, description, lessonId }) {
  const navigate = useNavigate();

  return (
    <div className="lesson-card full-width animate-entrance">
      <div className="lesson-content">
        <div className="lesson-tag">{stage}</div>
        <h2 className="lesson-title">{title}</h2>
        <p className="lesson-desc">{description}</p>
        <button 
          className="lesson-btn"
          onClick={() => navigate(`/lesson/${lessonId}`)}
        >
          Start Lesson →
        </button>
      </div>
    </div>
  );
}
