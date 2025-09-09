import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getPasswords, searchPasswords, getPasswordStats } from '../services/passwordService';
import { formatDate } from '../utils/passwordUtils';
import PasswordGenerator from '../components/PasswordGenerator';
import AdvancedPasswordGenerator from '../components/AdvancedPasswordGenerator';
import PasswordList from '../components/PasswordList';
import AdvancedSecurityPanel from '../components/AdvancedSecurityPanel';
import AddPasswordModal from '../components/AddPasswordModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [passwords, setPasswords] = useState([]);
  const [filteredPasswords, setFilteredPasswords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState({
    total_passwords: 0,
    recent_passwords: 0,
    unique_sites: 0
  });

  useEffect(() => {
    loadPasswords();
    loadStats();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      handleSearch();
    } else {
      setFilteredPasswords(passwords);
    }
  }, [searchQuery, passwords]);

  const loadPasswords = async () => {
    try {
      setLoading(true);
      const data = await getPasswords();
      // Ensure data is an array
      const passwordsArray = Array.isArray(data) ? data : [];
      setPasswords(passwordsArray);
      setFilteredPasswords(passwordsArray);
    } catch (error) {
      toast.error('Failed to load passwords');
      console.error('Error loading passwords:', error);
      // Set empty arrays on error
      setPasswords([]);
      setFilteredPasswords([]);
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const data = await getPasswordStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setFilteredPasswords(passwords);
      return;
    }

    try {
      const data = await searchPasswords(searchQuery);
      // Ensure data is an array
      const searchResults = Array.isArray(data) ? data : [];
      setFilteredPasswords(searchResults);
    } catch (error) {
      toast.error('Search failed');
      console.error('Error searching passwords:', error);
      setFilteredPasswords([]);
    }
  };

  const handlePasswordAdded = () => {
    setShowAddModal(false);
    loadPasswords();
    loadStats();
    toast.success('Password added successfully!');
  };

  const handlePasswordUpdated = () => {
    loadPasswords();
    loadStats();
    toast.success('Password updated successfully!');
  };

  const handlePasswordDeleted = () => {
    loadPasswords();
    loadStats();
    toast.success('Password deleted successfully!');
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z' },
    { id: 'generator', label: 'Generator', icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4' },
    { id: 'security', label: 'Security', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'generator':
        return <AdvancedPasswordGenerator />;
      case 'security':
        return <AdvancedSecurityPanel />;
      default:
        return (
          <>
            {/* Enhanced Stats Cards */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
                  value: stats.total_passwords,
                  label: "Total Passwords",
                  gradient: "from-blue-500 to-blue-600",
                  delay: "0s"
                },
                {
                  icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
                  value: stats.recent_passwords,
                  label: "Added This Week",
                  gradient: "from-green-500 to-emerald-600",
                  delay: "0.1s"
                },
                {
                  icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9",
                  value: stats.unique_sites,
                  label: "Unique Sites",
                  gradient: "from-purple-500 to-pink-600",
                  delay: "0.2s"
                }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className="floating-card p-8 text-center animate-fade-in hover-lift group card-3d shadow-3d"
                  style={{ animationDelay: stat.delay }}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${stat.gradient} rounded-2xl mb-6 shadow-lg animate-bounce-slow group-hover:animate-glow transition-all duration-300 micro-bounce`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} />
                    </svg>
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300 group-hover:animate-heartbeat">{stat.value}</h3>
                  <p className="text-gray-600 font-semibold">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Enhanced Search and Add Section */}
            <div className="flex flex-col md:flex-row gap-8 mb-16 justify-center items-center">
              <div className="relative max-w-lg w-full group animate-fade-in" style={{ animationDelay: '0.3s' }}>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search your passwords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-8 py-6 bg-gradient-to-r from-white/90 via-blue-50/50 to-purple-50/30 backdrop-blur-xl border border-blue-200/50 rounded-3xl shadow-2xl focus:ring-4 focus:ring-blue-500/30 focus:border-transparent transition-all duration-300 text-gray-900 placeholder-gray-500 text-lg font-medium pr-16 hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] micro-bounce"
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 micro-bounce">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute left-6 top-1/2 transform -translate-y-1/2">
                    <svg className="w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowAddModal(true)}
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg px-12 py-6 rounded-3xl shadow-2xl hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.25)] transform hover:-translate-y-2 transition-all duration-300 flex items-center gap-4 animate-fade-in neon-glow ripple-effect micro-bounce"
                style={{ animationDelay: '0.4s' }}
              >
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:animate-rotate-slow">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                Add Password
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </button>
            </div>

            {/* Enhanced Password List */}
            <div className="floating-card p-10 animate-fade-in shadow-3d card-3d" style={{ animationDelay: '0.6s' }}>
              <h2 className="text-4xl font-black text-center mb-10 gradient-text text-shadow">
                Your Passwords
              </h2>
              <PasswordList
                passwords={filteredPasswords}
                loading={loading}
                onPasswordUpdated={handlePasswordUpdated}
                onPasswordDeleted={handlePasswordDeleted}
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      {/* Enhanced Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        
        {/* Additional floating elements */}
        <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-br from-pink-400/15 to-rose-400/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-gradient-to-tr from-cyan-400/15 to-blue-400/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '6s' }}></div>
        
        {/* Aurora gradient elements */}
        <div className="absolute top-1/3 left-1/3 w-16 h-16 aurora-gradient rounded-full blur-xl animate-float" style={{ animationDelay: '8s' }}></div>
        <div className="absolute bottom-1/3 right-1/3 w-20 h-20 rainbow-gradient rounded-full blur-xl animate-float" style={{ animationDelay: '10s' }}></div>
      </div>

      {/* Enhanced Header */}
      <div className="relative z-10 geometric-pattern backdrop-blur-xl shadow-3d border-b border-white/40">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl mb-6 shadow-2xl animate-bounce-slow neon-glow card-3d">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-black gradient-text mb-4 text-shadow animate-slide-up">
              Welcome back, {user?.full_name || user?.username || user?.email}!
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Advanced Password Management & Security
            </p>
          </div>
        </div>
      </div>

      {/* Advanced Navigation Tabs */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 micro-bounce ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-white/50 text-gray-700 hover:bg-white/70 border border-gray-200'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16">
        {renderTabContent()}
      </div>

      {/* Add Password Modal */}
      {showAddModal && (
        <AddPasswordModal
          onClose={() => setShowAddModal(false)}
          onPasswordAdded={handlePasswordAdded}
        />
      )}
    </div>
  );
};

export default Dashboard; 