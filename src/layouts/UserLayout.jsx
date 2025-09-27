import React from 'react';
// Có thể thêm navbar hoặc sidebar cho user nếu cần

const UserLayout = ({ children }) => (
  <div>
    {/* Thêm navbar/sidebar cho user ở đây nếu muốn */}
    {children}
  </div>
);

export default UserLayout;
