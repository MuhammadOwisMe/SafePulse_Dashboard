import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'dashboard'>('landing');

  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <LandingPage key="landing" onLogin={() => setView('login')} />
        ) : view === 'login' ? (
          <LoginPage key="login" onBack={() => setView('landing')} onLogin={() => setView('dashboard')} />
        ) : (
          <DashboardPage key="dashboard" onLogout={() => setView('login')} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
