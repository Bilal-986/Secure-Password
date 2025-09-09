import api from './api';

// Get all passwords for the authenticated user
export const getPasswords = async () => {
  const response = await api.get('/passwords/');
  // Handle paginated response
  return response.data.results || response.data;
};

// Get a specific password by ID
export const getPassword = async (id) => {
  const response = await api.get(`/passwords/${id}/detail/`);
  return response.data;
};

// Create a new password
export const createPassword = async (passwordData) => {
  const response = await api.post('/passwords/', passwordData);
  return response.data;
};

// Update an existing password
export const updatePassword = async (id, passwordData) => {
  const response = await api.put(`/passwords/${id}/`, passwordData);
  return response.data;
};

// Delete a password
export const deletePassword = async (id) => {
  const response = await api.delete(`/passwords/${id}/`);
  return response.data;
};

// Generate a new password
export const generatePassword = async (options) => {
  const response = await api.post('/passwords/generate/', options);
  return response.data;
};

// Search passwords
export const searchPasswords = async (query) => {
  const response = await api.get(`/passwords/search/?q=${encodeURIComponent(query)}`);
  // Handle paginated response
  return response.data.results || response.data;
};

// Copy password to clipboard
export const copyPassword = async (id) => {
  const response = await api.post(`/passwords/${id}/copy/`);
  return response.data;
};

// Get password statistics
export const getPasswordStats = async () => {
  const response = await api.get('/passwords/stats/');
  return response.data;
};

// Legacy export for backward compatibility
class PasswordService {
  async getPasswords() {
    return getPasswords();
  }

  async getPassword(id) {
    return getPassword(id);
  }

  async createPassword(passwordData) {
    return createPassword(passwordData);
  }

  async updatePassword(id, passwordData) {
    return updatePassword(id, passwordData);
  }

  async deletePassword(id) {
    return deletePassword(id);
  }

  async generatePassword(options) {
    return generatePassword(options);
  }

  async searchPasswords(query) {
    return searchPasswords(query);
  }

  async copyPassword(id) {
    return copyPassword(id);
  }

  async getPasswordStats() {
    return getPasswordStats();
  }
}

export const passwordService = new PasswordService(); 