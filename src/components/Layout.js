import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Home, Package, TrendingUp, FileText, User } from 'lucide-react';
import { colors } from '../theme';
import './Layout.css';

const Layout = () => {
  const navigate = useNavigate();

  const navItems = [
    { path: '/home', icon: Home, label: '首页' },
    { path: '/products', icon: Package, label: '产品' },
    { path: '/leads', icon: TrendingUp, label: '商机' },
    { path: '/orders', icon: FileText, label: '订单' },
    { path: '/profile', icon: User, label: '我的' },
  ];

  return (
    <div className="layout">
      <main className="main-content">
        <Outlet />
      </main>
      <nav className="bottom-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={22} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
