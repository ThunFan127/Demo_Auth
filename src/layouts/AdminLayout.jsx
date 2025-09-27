import React from 'react';
import AdminNavbar from '../components/AdminNavbar.jsx';

const AdminLayout = ({ children }) => (
  <div>
    <AdminNavbar />
    {children}
  </div>
);

export default AdminLayout;
