import React from 'react';
import ManagerNavbar from '../components/ManagerNavbar.jsx';

const ManagerLayout = ({ children }) => (
  <div>
    <ManagerNavbar />
    {children}
  </div>
);

export default ManagerLayout;
