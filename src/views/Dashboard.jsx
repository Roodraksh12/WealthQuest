import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';
import { MetricCard } from '../components/MetricCard';
import { LessonCard } from '../components/LessonCard';

export function Dashboard() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <TopBar />
        <div className="content-scroll-area">
          <LessonCard 
            stage="STAGE 1: THE GROUND FLOOR"
            title="The ₹100 Note Time Machine"
            description="Why does a ₹10 Vada Pav now cost ₹20? Learn how inflation is silently stealing your wealth and how to stop it."
          />
          
          <div className="dashboard-grid">
            <MetricCard 
              title="Financial Health Score"
              value="640"
              icon="🛡️"
              trend="up"
              trendLabel="+15 this week"
            />
            <MetricCard 
              title="Emergency Fund"
              value="₹30,000"
              icon="💰"
              trend="up"
              trendLabel="60% to goal"
            />
            <MetricCard 
              title="Current Level"
              value="Lvl 5"
              icon="⭐"
              trend=""
              trendLabel="The Conscious Tracker"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
