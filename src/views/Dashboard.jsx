import React from 'react';
import { MetricCard } from '../components/MetricCard';
import { LessonCard } from '../components/LessonCard';
import { useUser } from '../context/UserContext';

export function Dashboard() {
  const { user } = useUser();

  return (
    <>
      <LessonCard 
        stage="STAGE 1: THE GROUND FLOOR"
        title="The ₹100 Note Time Machine"
        description="Why does a ₹10 Vada Pav now cost ₹20? Learn how inflation is silently stealing your wealth and how to stop it."
        lessonId="lesson-1"
      />
      
      <div className="dashboard-grid">
        <MetricCard 
          title="Financial Health Score"
          value={user.healthScore.toString()}
          icon="🛡️"
          trend="up"
          trendLabel="+15 this week"
        />
        <MetricCard 
          title="Emergency Fund"
          value={`₹${user.emergencyFund.toLocaleString()}`}
          icon="💰"
          trend="up"
          trendLabel="60% to goal"
        />
        <MetricCard 
          title="Current Level"
          value={`Lvl ${user.level}`}
          icon="⭐"
          trend=""
          trendLabel={`${user.xp} / ${user.level * 500} XP`}
        />
      </div>
    </>
  );
}
