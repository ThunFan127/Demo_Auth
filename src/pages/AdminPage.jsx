import React from 'react';
import { Typography } from 'antd';

const { Title } = Typography;

const AdminPage = () => {
  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Admin Page</Title>
      <p>Chào mừng bạn đến trang quản trị!</p>
    </div>
  );
};

export default AdminPage;
