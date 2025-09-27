import React from 'react';
import { Typography } from 'antd';
import UserNavbar from '../components/UserNavbar.jsx';

const { Title } = Typography;

const UserPage = () => (
  <div style={{ padding: 24 }}>
    <UserNavbar />
    <Title level={2}>User Page</Title>
    <p>Chào mừng bạn đến trang người dùng!</p>
  </div>
);

export default UserPage;
