import React from 'react';
import { Button } from 'antd';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const UserNavbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => logout(() => navigate('/', { replace: true }));

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', padding: 16, background: '#fff' }}>
      <Button onClick={handleLogout}>Logout</Button>
    </div>
  );
};

export default UserNavbar;
