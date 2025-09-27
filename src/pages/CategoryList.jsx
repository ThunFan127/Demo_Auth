import React, { useEffect, useState } from 'react';
import { Table, Typography, Spin, message } from 'antd';
import axios from 'axios';
import { API_BASE_URL } from '../constants/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';

const { Title } = Typography;

const CATEGORY_LIST_ENDPOINT = API_BASE_URL + '/api/v1/categories';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  useEffect(() => {
    fetchCategories();
    // eslint-disable-next-line
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await axios.get(CATEGORY_LIST_ENDPOINT, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCategories(res.data);
    } catch (err) {
      message.error('Không thể tải danh sách category!');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Tên danh mục', dataIndex: 'name', key: 'name' },
    // Thêm các cột khác nếu API trả về
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={2}>Danh sách danh mục</Title>
      {loading ? <Spin /> : (
        <Table rowKey="id" columns={columns} dataSource={categories} pagination={{ pageSize: 8 }} />
      )}
    </div>
  );
};

export default CategoryList;
