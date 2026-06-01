import React from 'react';
import './components.css';

export function LessonCard({ stage, title, description }) {
  return (
    <div className="lesson-card full-width animate-entrance">
      <div className="lesson-content">
        <div className="lesson-tag">{stage}</div>
        <h2 className="lesson-title">{title}</h2>
        <p className="lesson-desc">{description}</p>
        <button className="lesson-btn">Start Lesson →</button>
      </div>
    </div>
  );
}
