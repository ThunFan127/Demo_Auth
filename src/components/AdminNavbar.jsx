import React from 'react';
import { Menu, Button } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const items = [
  { key: 'dashboard', label: 'Dashboard', path: '/admin' },
  { key: 'users', label: 'Quản lý người dùng', path: '/admin/users' },
  { key: 'categories', label: 'Quản lý danh mục', path: '/admin/categories' },
];

const AdminNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const handleLogout = () => logout(() => navigate('/', { replace: true }));

  return (
    <div style={{ display: 'flex', alignItems: 'center', background: '#fff', padding: '0 16px' }}>
      <Menu
        mode="horizontal"
        selectedKeys={[items.find(i => location.pathname.startsWith(i.path))?.key]}
        items={items.map(i => ({ ...i, onClick: () => navigate(i.path) }))}
        style={{ flex: 1, background: 'transparent' }}
      />
      <Button onClick={handleLogout} style={{ marginLeft: 16 }}>Logout</Button>
    </div>
  );
};

export default AdminNavbar;
