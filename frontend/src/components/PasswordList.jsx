import React, { useState } from 'react';
import { getPassword, updatePassword, deletePassword, copyPassword } from '../services/passwordService';
import { formatDate, copyToClipboard } from '../utils/passwordUtils';
import toast from 'react-hot-toast';

const PasswordList = ({ passwords, loading, onPasswordUpdated, onPasswordDeleted }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [showPassword, setShowPassword] = useState({});
  const [viewingPassword, setViewingPassword] = useState(null);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewPasswordVisible, setViewPasswordVisible] = useState(false);

  const handleEdit = (password) => {
    setEditingId(password.id);
    setEditForm({
      site_name: password.site_name,
      username: password.username,
      password: '',
      notes: password.notes || ''
    });
  };

  const handleSave = async () => {
    try {
      await updatePassword(editingId, editForm);
      setEditingId(null);
      setEditForm({});
      onPasswordUpdated();
    } catch (error) {
      toast.error('Failed to update password');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this password?')) {
      try {
        await deletePassword(id);
        onPasswordDeleted();
      } catch (error) {
        toast.error('Failed to delete password');
      }
    }
  };

  const handleCopy = async (id) => {
    try {
      const { password } = await copyPassword(id);
      await copyToClipboard(password);
      toast.success('Password copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy password');
    }
  };

  const handleView = async (password) => {
    try {
      // Get the decrypted password from the backend
      const { password: decryptedPassword } = await copyPassword(password.id);
      
      // Create a new object with the decrypted password
      const passwordWithDecrypted = {
        ...password,
        password: decryptedPassword
      };
      
      setViewingPassword(passwordWithDecrypted);
      setViewModalOpen(true);
      setViewPasswordVisible(false);
    } catch (error) {
      toast.error('Failed to load password details');
    }
  };

  const togglePasswordVisibility = (id) => {
    setShowPassword(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 animate-pulse border border-white/20">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="h-6 bg-gray-200 rounded-xl w-1/3 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
              </div>
              <div className="flex space-x-3">
                <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>
                <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>
                <div className="h-10 w-10 bg-gray-200 rounded-xl"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!passwords || !Array.isArray(passwords) || passwords.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-32 h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">No passwords yet</h3>
        <p className="text-gray-600 text-lg">Start by adding your first password to get organized.</p>
      </div>
    );
  }

  // Function to get site logo based on site name
  const getSiteLogo = (siteName) => {
    const site = siteName.toLowerCase();
    
    if (site.includes('google')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          G
        </div>
      );
    } else if (site.includes('youtube')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          YT
        </div>
      );
    } else if (site.includes('tiktok')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          TT
        </div>
      );
    } else if (site.includes('facebook')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          FB
        </div>
      );
    } else if (site.includes('binance')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          B
        </div>
      );
    } else if (site.includes('email') || site.includes('gmail') || site.includes('outlook')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          @
        </div>
      );
    } else if (site.includes('twitter') || site.includes('x.com')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-black to-gray-800 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          X
        </div>
      );
    } else if (site.includes('instagram')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          IG
        </div>
      );
    } else if (site.includes('linkedin')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          IN
        </div>
      );
    } else if (site.includes('github')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-gray-800 to-black rounded-xl flex items-center justify-center text-white font-bold text-sm">
          GH
        </div>
      );
    } else if (site.includes('amazon')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          A
        </div>
      );
    } else if (site.includes('netflix')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-700 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          N
        </div>
      );
    } else if (site.includes('spotify')) {
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          S
        </div>
      );
    } else {
      // Default logo for unknown sites
      return (
        <div className="w-10 h-10 bg-gradient-to-r from-gray-500 to-gray-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          {siteName.charAt(0).toUpperCase()}
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
              {/* Table Header */}
        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
          <div className="grid grid-cols-12 gap-4 text-sm font-semibold text-gray-700">
            <div className="col-span-2">Site</div>
            <div className="col-span-3">Username</div>
            <div className="col-span-3">Notes</div>
            <div className="col-span-2">Updated</div>
            <div className="col-span-2">Actions</div>
          </div>
        </div>

      {/* Password Rows */}
      {Array.isArray(passwords) && passwords.map((password) => (
        <div key={password.id} className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 hover:shadow-xl hover:bg-white/90 transition-all duration-300 border border-white/20">
          {editingId === password.id ? (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                  <input
                    type="text"
                    value={editForm.site_name}
                    onChange={(e) => setEditForm({...editForm, site_name: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                  <input
                    type="text"
                    value={editForm.username}
                    onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="Leave blank to keep current password"
                  value={editForm.password}
                  onChange={(e) => setEditForm({...editForm, password: e.target.value})}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                <textarea
                  value={editForm.notes}
                  onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                  className="input-field"
                  rows="3"
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => {
                    setEditingId(null);
                    setEditForm({});
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
                          <div className="grid grid-cols-12 gap-4 items-center">
                {/* Site Column */}
                <div className="col-span-2">
                  <div className="flex items-center space-x-3">
                    {getSiteLogo(password.site_name)}
                    <div>
                      <h3 className="font-semibold text-gray-900">{password.site_name}</h3>
                    </div>
                  </div>
                </div>

              {/* Username Column */}
              <div className="col-span-3">
                <p className="text-gray-700 font-medium">{password.username}</p>
              </div>

              {/* Notes Column */}
              <div className="col-span-3">
                <p className="text-gray-600 text-sm truncate" title={password.notes}>
                  {password.notes || "No notes"}
                </p>
              </div>

              {/* Updated Column */}
              <div className="col-span-2">
                <p className="text-xs text-gray-500">{formatDate(password.updated_at)}</p>
              </div>

                              {/* Actions Column */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleView(password)}
                    className="p-2 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg shadow-sm text-gray-400 hover:text-green-600 hover:bg-white transition-all duration-300"
                    title="View details"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleCopy(password.id)}
                    className="p-2 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg shadow-sm text-gray-400 hover:text-primary-600 hover:bg-white transition-all duration-300"
                    title="Copy password"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleEdit(password)}
                    className="p-2 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg shadow-sm text-gray-400 hover:text-blue-600 hover:bg-white transition-all duration-300"
                    title="Edit password"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(password.id)}
                    className="p-2 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-lg shadow-sm text-gray-400 hover:text-red-600 hover:bg-white transition-all duration-300"
                    title="Delete password"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* View Password Modal */}
      {viewModalOpen && viewingPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-8 max-w-md w-full shadow-2xl border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                {getSiteLogo(viewingPassword.site_name)}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{viewingPassword.site_name}</h2>
                  <p className="text-sm text-gray-500">Password Details</p>
                </div>
              </div>
              <button
                onClick={() => setViewModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={viewingPassword.username}
                    readOnly
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-mono"
                  />
                  <button
                    onClick={() => copyToClipboard(viewingPassword.username)}
                    className="p-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                    title="Copy username"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="flex items-center space-x-2">
                  <input
                    type={viewPasswordVisible ? 'text' : 'password'}
                    value={viewingPassword.password}
                    readOnly
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-mono"
                  />
                  <button
                    onClick={() => setViewPasswordVisible(!viewPasswordVisible)}
                    className="p-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors"
                    title={viewPasswordVisible ? 'Hide password' : 'Show password'}
                  >
                    {viewPasswordVisible ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                  <button
                    onClick={() => copyToClipboard(viewingPassword.password)}
                    className="p-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                    title="Copy password"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Notes */}
              {viewingPassword.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={viewingPassword.notes}
                    readOnly
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 resize-none"
                    rows="3"
                  />
                </div>
              )}

              {/* Created/Updated Info */}
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-500">
                <div>
                  <span className="font-medium">Created:</span>
                  <p>{formatDate(viewingPassword.created_at)}</p>
                </div>
                <div>
                  <span className="font-medium">Updated:</span>
                  <p>{formatDate(viewingPassword.updated_at)}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setViewModalOpen(false);
                    handleEdit(viewingPassword);
                  }}
                  className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors font-medium"
                >
                  Edit Password
                </button>
                <button
                  onClick={() => setViewModalOpen(false)}
                  className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-xl hover:bg-gray-600 transition-colors font-medium"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PasswordList; 