// Danh sách endpoint API
export const API_BASE_URL = 'http://localhost:8080';

export const ENDPOINTS = {
  LOGIN: API_BASE_URL + '/api/auth/login',
  REGISTER: API_BASE_URL + '/api/auth/register',
  ADMIN_USERS: API_BASE_URL + '/api/admin/users',
  ADMIN_USER_STATUS: (id) => API_BASE_URL + `/api/admin/users/${id}/status`,
  ADMIN_USER_DELETE: (id) => API_BASE_URL + `/api/admin/users/${id}`,
  ADMIN_USER_CREATE: API_BASE_URL + '/api/admin/users',
  CATEGORY_LIST: API_BASE_URL + '/api/categories',
  // Thêm các endpoint khác nếu cần
};
