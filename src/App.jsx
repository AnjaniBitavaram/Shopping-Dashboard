import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { useUI } from './context/UIContext';
import Dashboard from './components/Dashboard';
import { GenericDataPage } from './pages/GenericDataPage';
import { SettingsPage } from './pages/SettingsPage';
import { SupportPage } from './pages/SupportPage';

function App() {
  const { isDarkMode } = useUI();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-scroll-area">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<GenericDataPage title="Orders" />} />
            <Route path="/products" element={<GenericDataPage title="Products" />} />
            <Route path="/customers" element={<GenericDataPage title="Customers" />} />
            <Route path="/content" element={<GenericDataPage title="Content" />} />
            <Route path="/store" element={<GenericDataPage title="Online Store" />} />
            <Route path="/invoices" element={<GenericDataPage title="Invoices" />} />
            <Route path="/transactions" element={<GenericDataPage title="Transactions" />} />
            <Route path="/reports" element={<GenericDataPage title="Reports" />} />
            <Route path="/analytics" element={<GenericDataPage title="Analytics" />} />
            <Route path="/discounts" element={<GenericDataPage title="Discounts" />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/support" element={<SupportPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
