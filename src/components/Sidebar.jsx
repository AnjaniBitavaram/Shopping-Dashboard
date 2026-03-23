
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingCart, Package, Users, FileText,
  Store, ChevronDown, Settings, HelpCircle, ShieldAlert
} from 'lucide-react';
import './Sidebar.css';
import { useUI } from '../context/UIContext';
import clsx from 'clsx';
import PremiumModal from './PremiumModal';

const Sidebar = () => {
  const { isSidebarOpen, toggleSidebar } = useUI();
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  return (
    <aside className={clsx('sidebar', { 'sidebar-closed': !isSidebarOpen })}>
      <div className="sidebar-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="logo">
          <ShieldAlert size={28} color="var(--accent-blue)" />
          <h2>Shopeers</h2>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          <NavLink to="/" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <ShoppingCart size={20} />
            <span>Orders</span>
            <span className="badge">46</span>
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <Package size={20} />
            <span>Products</span>
          </NavLink>
          <NavLink to="/customers" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <Users size={20} />
            <span>Customers</span>
          </NavLink>
          <NavLink to="/content" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <FileText size={20} />
            <span>Content</span>
          </NavLink>
          <NavLink to="/store" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <Store size={20} />
            <span>Online Store</span>
          </NavLink>

          <div className="section-title">Finances <ChevronDown size={16} /></div>
          <NavLink to="/invoices" className={({ isActive }) => clsx('nav-item', 'sub-item', { active: isActive })}>Invoices</NavLink>
          <NavLink to="/transactions" className={({ isActive }) => clsx('nav-item', 'sub-item', { active: isActive })}>Transactions</NavLink>
          <NavLink to="/reports" className={({ isActive }) => clsx('nav-item', 'sub-item', { active: isActive })}>Reports</NavLink>

          <div className="spacer" style={{ margin: '16px 0' }} />
          <NavLink to="/analytics" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <LayoutDashboard size={20} />
            <span>Analytics</span>
          </NavLink>
          <NavLink to="/discounts" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <ShoppingCart size={20} />
            <span>Discounts</span>
          </NavLink>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul>
          <NavLink to="/settings" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
          <NavLink to="/support" className={({ isActive }) => clsx('nav-item', { active: isActive })}>
            <HelpCircle size={20} />
            <span>Help & Support</span>
          </NavLink>
        </ul>

        <div className="premium-box" onClick={() => setIsPremiumModalOpen(true)} style={{ cursor: 'pointer' }}>
          <ShieldAlert size={24} color="#fff" />
          <h4>Upgrade to Premium!</h4>
          <p>Upgrade your account and unlock all of the benefits.</p>
          <button className="premium-btn">Upgrade premium</button>
        </div>
      </div>

      <PremiumModal isOpen={isPremiumModalOpen} onClose={() => setIsPremiumModalOpen(false)} />
    </aside>
  );
};

export default Sidebar;

