import React, { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext();

export function UserProvider({ children }) {
  // Initial state mimicking a user at Level 5
  const [user, setUser] = useState({
    name: 'Riya',
    xp: 2150,
    level: 5,
    streak: 12,
    healthScore: 640,
    emergencyFund: 30000,
    completedLessons: []
  });

  // Calculate level based on XP (500 XP per level for simplicity)
  useEffect(() => {
    const newLevel = Math.floor(user.xp / 500) + 1;
    if (newLevel !== user.level) {
      setUser(prev => ({ ...prev, level: newLevel }));
      // In a real app, trigger a "Level Up" celebration here
    }
  }, [user.xp]);

  const addXP = (amount) => {
    setUser(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const completeLesson = (lessonId, xpReward) => {
    if (!user.completedLessons.includes(lessonId)) {
      setUser(prev => ({
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        xp: prev.xp + xpReward,
        healthScore: prev.healthScore + 5 // Small boost to health score
      }));
    }
  };

  return (
    <UserContext.Provider value={{ user, addXP, completeLesson }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
