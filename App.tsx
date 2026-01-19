import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Inventory from './components/Inventory';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import AdminPage from './components/AdminPage';

const App: React.FC = () => {
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin-page';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/admin-page" element={<AdminPage />} />
        </Routes>
      </main>
      {/* Hide Footer and WhatsApp button on Admin Page */}
      {!isAdminPage && <Footer />}
      {!isAdminPage && <FloatingWhatsApp />}
    </div>
  );
};

export default App;