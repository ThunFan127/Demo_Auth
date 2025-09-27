import React, { useState } from 'react';
import { Form, Input, Button, Typography, message, Space } from 'antd';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { ENDPOINTS } from '../constants/endpoints.js';

const { Title } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  // Hàm decodeJWT để lấy role từ token JWT
  function decodeJWT(token) {
    if (!token) return null;
    try {
      const payload = token.split('.')[1];
      const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
      const roles = decoded.roles || [];
      let role = Array.isArray(roles) ? roles[0] : roles;
      if (role && typeof role === 'string' && role.startsWith('ROLE_')) {
        role = role.replace('ROLE_', '');
      }
      return { email: decoded.sub, role };
    } catch {
      return null;
    }
  }

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post(ENDPOINTS.LOGIN, values);
      if (res.data && res.data.token) {
        login(res.data.token);
        message.success('Đăng nhập thành công!');
        setTimeout(() => {
          // Lấy role từ context sau khi login
          const role = decodeJWT(res.data.token)?.role;
          if (role === 'ADMIN') {
            navigate('/admin', { replace: true });
          } else if (role === 'USER') {
            navigate('/user', { replace: true });
          } else if (role === 'MANAGER') {
            navigate('/manager', { replace: true });
          } else {
            navigate('/', { replace: true });
          }
        }, 100);
      } else {
        message.error('Đăng nhập thất bại!');
      }
    } catch (err) {
      message.error('Sai email hoặc mật khẩu!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '60px auto', padding: 24, background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #f0f1f2' }}>
      <Title level={3} style={{ textAlign: 'center' }}>Đăng nhập</Title>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true, message: 'Vui lòng nhập email!' }]}> 
          <Input type="email" autoComplete="email" />
        </Form.Item>
        <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}> 
          <Input.Password autoComplete="current-password" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>Đăng nhập</Button>
        </Form.Item>
      </Form>
      <div style={{ textAlign: 'center' }}>
        <Space direction="vertical">
          <Button type="link" onClick={() => navigate('/register')}>Chưa có tài khoản? Đăng ký</Button>
          <Button type="link" onClick={() => navigate('/')}>Về trang chủ</Button>
        </Space>
      </div>
    </div>
  );
};

export default Login;
