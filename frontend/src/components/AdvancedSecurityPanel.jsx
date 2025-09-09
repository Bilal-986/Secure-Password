import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const AdvancedSecurityPanel = () => {
  const { user } = useAuth();
  const [securityScore, setSecurityScore] = useState(85);
  const [breachAlerts, setBreachAlerts] = useState([]);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    biometricAuth: false,
    autoLock: true,
    sessionTimeout: 30,
    passwordHistory: 10,
    breachMonitoring: true,
    securityNotifications: true
  });

  useEffect(() => {
    // Simulate security data
    setBreachAlerts([
      { id: 1, site: 'example.com', date: '2024-01-15', severity: 'high', status: 'resolved' },
      { id: 2, site: 'test.org', date: '2024-01-10', severity: 'medium', status: 'monitoring' }
    ]);
  }, []);

  const handleSettingChange = (setting, value) => {
    setSecuritySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const getSecurityScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="floating-card p-8 animate-fade-in shadow-3d card-3d">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold gradient-text">Advanced Security</h3>
        <div className="flex items-center gap-2">
          <div className={`text-3xl font-black ${getSecurityScoreColor(securityScore)}`}>
            {securityScore}
          </div>
          <span className="text-gray-600">/100</span>
        </div>
      </div>

      {/* Security Score Visualization */}
      <div className="mb-8">
        <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000"
            style={{ width: `${securityScore}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600">Your security score is based on password strength, breach monitoring, and security settings.</p>
      </div>

      {/* Security Settings */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Security Settings</h4>
          
          <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200">
            <div>
              <h5 className="font-medium text-gray-800">Two-Factor Authentication</h5>
              <p className="text-sm text-gray-600">Add an extra layer of security</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.twoFactorAuth}
                onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200">
            <div>
              <h5 className="font-medium text-gray-800">Biometric Authentication</h5>
              <p className="text-sm text-gray-600">Use fingerprint or face ID</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.biometricAuth}
                onChange={(e) => handleSettingChange('biometricAuth', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200">
            <div>
              <h5 className="font-medium text-gray-800">Auto-Lock</h5>
              <p className="text-sm text-gray-600">Lock app after inactivity</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.autoLock}
                onChange={(e) => handleSettingChange('autoLock', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Advanced Options</h4>
          
          <div className="p-4 bg-white/50 rounded-xl border border-gray-200">
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Session Timeout (minutes)
            </label>
            <input
              type="range"
              min="5"
              max="120"
              value={securitySettings.sessionTimeout}
              onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
              className="w-full slider"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>5 min</span>
              <span>{securitySettings.sessionTimeout} min</span>
              <span>120 min</span>
            </div>
          </div>

          <div className="p-4 bg-white/50 rounded-xl border border-gray-200">
            <label className="block text-sm font-medium text-gray-800 mb-2">
              Password History (count)
            </label>
            <input
              type="range"
              min="5"
              max="20"
              value={securitySettings.passwordHistory}
              onChange={(e) => handleSettingChange('passwordHistory', parseInt(e.target.value))}
              className="w-full slider"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>5</span>
              <span>{securitySettings.passwordHistory}</span>
              <span>20</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200">
            <div>
              <h5 className="font-medium text-gray-800">Breach Monitoring</h5>
              <p className="text-sm text-gray-600">Monitor for data breaches</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={securitySettings.breachMonitoring}
                onChange={(e) => handleSettingChange('breachMonitoring', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Breach Alerts */}
      <div>
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Recent Breach Alerts</h4>
        <div className="space-y-3">
          {breachAlerts.map((alert) => (
            <div key={alert.id} className="flex items-center justify-between p-4 bg-white/50 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                  {alert.severity}
                </div>
                <div>
                  <h5 className="font-medium text-gray-800">{alert.site}</h5>
                  <p className="text-sm text-gray-600">{alert.date}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  alert.status === 'resolved' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {alert.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdvancedSecurityPanel; 