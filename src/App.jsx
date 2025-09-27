import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import UserPage from './pages/UserPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import UserList from './pages/UserList.jsx';
import CategoryList from './pages/CategoryList.jsx';
import AdminLayout from './layouts/AdminLayout.jsx';
import UserLayout from './layouts/UserLayout.jsx';
import ManagerLayout from './layouts/ManagerLayout.jsx';
import ManagerPage from './pages/ManagerPage.jsx';
import { useAuth } from './context/AuthContext.jsx';

function PrivateRoute({ children, role }) {
  const { token, user } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) return <Navigate to="/" replace />;
  return children;
}

function AuthRoute({ children }) {
  const { token, user } = useAuth();
  if (token && user?.role === 'ADMIN') return <Navigate to="/admin" replace />;
  if (token && user?.role === 'USER') return <Navigate to="/user" replace />;
  return children;
}

const adminRoutes = [
  { path: '/admin', element: <AdminPage /> },
  { path: '/admin/users', element: <UserList /> },
  { path: '/admin/categories', element: <CategoryList /> },
];

const managerRoutes = [
  { path: '/manager', element: <ManagerPage /> },
  { path: '/manager/categories', element: <CategoryList /> },
];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
        <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
        <Route path="/user" element={<PrivateRoute role="USER"><UserLayout><UserPage /></UserLayout></PrivateRoute>} />
        {adminRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={
            <PrivateRoute role="ADMIN">
              <AdminLayout>{element}</AdminLayout>
            </PrivateRoute>
          } />
        ))}
        {managerRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={
            <PrivateRoute role="MANAGER">
              <ManagerLayout>{element}</ManagerLayout>
            </PrivateRoute>
          } />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
