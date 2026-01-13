import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import BottomNav from './components/BottomNav';
import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import Quiz from './pages/Quiz';
import QuizResult from './pages/QuizResult';
import Home from './pages/Home';
import Unlock from './pages/Unlock';
import Routines from './pages/Routines';
import Understand from './pages/Understand';
import Chat from './pages/Chat';

function Layout() {
  return (
    <div className="app-container">
      <div className="screen-container" style={{ paddingBottom: '90px', paddingTop: '20px' }}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  );
}

function AppContent() {
  const { user } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5s Splash
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Splash />;

  return (
    <Routes>
      <Route path="/" element={
        user?.onboardingCompleted ? <Navigate to="/app/home" replace /> : <Navigate to="/onboarding" replace />
      } />

      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/result" element={<QuizResult />} />
      <Route path="/chat" element={<Chat />} />

      <Route path="/app" element={<Layout />}>
        <Route path="home" element={<Home />} />
        <Route path="unlock" element={<Unlock />} />
        <Route path="routines" element={<Routines />} />
        <Route path="understand" element={<Understand />} />
        <Route index element={<Navigate to="home" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}
