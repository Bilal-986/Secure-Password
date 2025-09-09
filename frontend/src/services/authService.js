import api from './api';

// Register a new user
export const register = async (userData) => {
  const response = await api.post('/auth/register/', userData);
  return response.data;
};

// Login user
export const login = async (credentials) => {
  const response = await api.post('/auth/login/', credentials);
  return response.data;
};

// Logout user
export const logout = async () => {
  const response = await api.post('/auth/logout/');
  return response.data;
};

// Get user profile
export const getProfile = async () => {
  const response = await api.get('/auth/profile/');
  return response.data;
};

// Update user profile
export const updateProfile = async (profileData) => {
  const formData = new FormData();
  
  // Add all profile fields to FormData
  Object.keys(profileData).forEach(key => {
    if (profileData[key] !== null && profileData[key] !== undefined) {
      if (key === 'profile_picture' && profileData[key] instanceof File) {
        formData.append(key, profileData[key]);
      } else if (key !== 'profile_picture') {
        formData.append(key, profileData[key]);
      }
    }
  });
  
  const response = await api.put('/auth/profile/update/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Change password
export const changePassword = async (passwordData) => {
  const response = await api.post('/auth/change-password/', passwordData);
  return response.data;
}; 