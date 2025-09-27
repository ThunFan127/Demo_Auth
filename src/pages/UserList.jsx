import React, { useEffect, useState } from 'react';
import { Table, Switch, Typography, message, Spin, Button, Modal, Form, Input, Select } from 'antd';
import axios from 'axios';
import { ENDPOINTS, API_BASE_URL } from '../constants/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';

const { Title } = Typography;

// ...existing code...

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  // Xóa user theo id
  const handleDelete = async (id) => {
    Modal.confirm({
      title: 'Bạn có chắc muốn xóa người dùng này?',
      onOk: async () => {
        try {
          await axios.delete(ENDPOINTS.ADMIN_USER_DELETE(id), {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUsers((prev) => prev.filter(u => u.id !== id));
          message.success('Xóa người dùng thành công!');
        } catch (err) {
          if (err.response && err.response.status === 403) {
            message.error('Không thể xóa tài khoản admin!');
          } else if (err.response && err.response.data && err.response.data.message) {
            message.error('Lỗi: ' + err.response.data.message);
          } else {
            message.error('Xóa người dùng thất bại!');
          }
        }
      }
    });
  };
  // Thêm user mới
  const handleAddUser = async (values) => {
    try {
      await axios.post(ENDPOINTS.ADMIN_USER_CREATE, values, {
        headers: { Authorization: `Bearer ${token}` }
      });
      message.success('Thêm người dùng thành công!');
      setIsModalOpen(false);
      form.resetFields();
      fetchUsers();
    } catch {
      message.error('Thêm người dùng thất bại!');
    }
  };
  const { token } = useAuth();

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
  const res = await axios.get(ENDPOINTS.ADMIN_USERS, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Lọc bỏ user có role ADMIN khỏi danh sách
      const filtered = res.data.filter(u => !u.roles.some(r => r.name === 'ADMIN' || r.name === 'ROLE_ADMIN'));
      setUsers(filtered);
    } catch (err) {
      message.error('Không thể tải danh sách user!');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (checked, user) => {
    try {
  await axios.patch(ENDPOINTS.ADMIN_USER_STATUS(user.id), { status: checked }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers((prev) => prev.map(u => u.id === user.id ? { ...u, status: checked } : u));
      message.success('Cập nhật trạng thái thành công!');
    } catch (err) {
      message.error('Cập nhật trạng thái thất bại!');
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Địa chỉ', dataIndex: 'address', key: 'address' },
    { title: 'Số điện thoại', dataIndex: 'phone', key: 'phone' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status, user) => (
        <Switch checked={status} onChange={(checked) => handleStatusChange(checked, user)} />
      )
    },
    {
      title: 'Roles',
      dataIndex: 'roles',
      key: 'roles',
      render: (roles) => roles.map(r => r.name).join(', ')
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, user) => (
        <Button danger onClick={() => handleDelete(user.id)}>Xóa</Button>
      )
    }
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Danh sách người dùng</Title>
      <Button type="primary" style={{ marginBottom: 16 }} onClick={() => setIsModalOpen(true)}>
        Thêm người dùng mới
      </Button>
      {loading ? <Spin /> : (
        <Table rowKey="id" columns={columns} dataSource={users} pagination={{ pageSize: 8 }} />
      )}
      <Modal
        title="Thêm người dùng mới"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleAddUser}>
          <Form.Item name="fullName" label="Họ tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="password" label="Mật khẩu" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ">
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại">
            <Input />
          </Form.Item>
          <Form.Item name="roleIds" label="Role" rules={[{ required: true, message: 'Chọn ít nhất một role!' }]}> 
            <Select mode="multiple" placeholder="Chọn role theo id">
              <Select.Option value={2}>User</Select.Option>
              <Select.Option value={3}>Manager</Select.Option>
              <Select.Option value={1}>Admin</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue={true} valuePropName="checked">
            <Switch checkedChildren="Hoạt động" unCheckedChildren="Khóa" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>Thêm mới</Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserList;
