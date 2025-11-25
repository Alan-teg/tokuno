import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import DashboardPage from './components/DashboardPage';
import Sidebar from './components/Sidebar';
import NewsPage from './components/pages/NewsPage';
import CryptoDetailModal from './components/pages/CoinsDetail';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedCrypto, setSelectedCrypto] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Sidebar container */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 shadow-lg transform transition-transform duration-300 z-40
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <Sidebar activePage={activePage} setActivePage={(page) => { setActivePage(page); setIsSidebarOpen(false); }} />
      </aside>
      {/* Backdrop on mobile */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/40 z-30 ${isSidebarOpen ? 'block' : 'hidden'}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      />
      {/* Main content */}
      <main className="lg:ml-64 px-4 sm:px-6 py-6 overflow-y-auto">
        {activePage === 'dashboard' ? (
          <DashboardPage
            setSelectedCrypto={setSelectedCrypto}
            onOpenSidebar={() => setIsSidebarOpen(true)}
          />
        ) : (
          <NewsPage onOpenSidebar={() => setIsSidebarOpen(true)} />
        )}
      </main>
      <CryptoDetailModal crypto={selectedCrypto} onClose={() => setSelectedCrypto(null)} />
    </div>
  );
}
export default App;




