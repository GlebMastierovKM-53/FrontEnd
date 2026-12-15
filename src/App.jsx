import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import DonatePage from './pages/DonatePage.jsx';
import CabinetPage from './pages/CabinetPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ecopulse_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Автоматичне визначення нічного часу (вимога Лаб №5 — динамічна зміна дизайну в нічний час)
  const [nightMode, setNightMode] = useState(() => {
    const hour = new Date().getHours();
    return hour >= 20 || hour < 6;
  });

  useEffect(() => {
    if (nightMode) {
      document.body.classList.add('night-mode');
    } else {
      document.body.classList.remove('night-mode');
    }
  }, [nightMode]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('ecopulse_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ecopulse_user');
  };

  return (
    <>
      <Header user={user} nightMode={nightMode} onToggleNight={() => setNightMode(!nightMode)} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage user={user} />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/cabinet" element={<CabinetPage user={user} onLogin={handleLogin} onLogout={handleLogout} />} />
        <Route path="/admin" element={<AdminPage user={user} />} />
      </Routes>
      <Footer />
    </>
  );
}
