import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './views/Dashboard';
import { Vault } from './views/Vault';
import { Lab } from './views/Lab';
import { Squads } from './views/Squads';
import { LessonView } from './views/LessonView';
import './App.css';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <div className="app-container">
          <Sidebar />
          <div className="main-content">
            <TopBar />
            <div className="content-scroll-area">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/vault" element={<Vault />} />
                <Route path="/lab" element={<Lab />} />
                <Route path="/squads" element={<Squads />} />
                <Route path="/lesson/:id" element={<LessonView />} />
              </Routes>
            </div>
          </div>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
