import React from 'react';
import { Button, Typography, Space } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <Title level={2}>Chào mừng bạn đến với website!</Title>
      <Paragraph>Hãy đăng nhập hoặc đăng ký để sử dụng các chức năng của hệ thống.</Paragraph>
      <Space direction="vertical">
        <Button type="primary" onClick={() => navigate('/login')}>Đăng nhập</Button>
        <Button onClick={() => navigate('/register')}>Đăng ký</Button>
      </Space>
    </div>
  );
};

export default Home;
