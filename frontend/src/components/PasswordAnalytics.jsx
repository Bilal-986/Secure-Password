import React, { useState, useEffect } from 'react';

const PasswordAnalytics = ({ passwords }) => {
  const [analytics, setAnalytics] = useState({
    weakPasswords: 0,
    reusedPasswords: 0,
    oldPasswords: 0,
    strongPasswords: 0,
    categories: {},
    strengthDistribution: {
      weak: 0,
      medium: 0,
      strong: 0,
      veryStrong: 0
    }
  });

  useEffect(() => {
    if (passwords && passwords.length > 0) {
      calculateAnalytics();
    }
  }, [passwords]);

  const calculateAnalytics = () => {
    const weak = passwords.filter(p => p.strength === 'weak').length;
    const medium = passwords.filter(p => p.strength === 'medium').length;
    const strong = passwords.filter(p => p.strength === 'strong').length;
    const veryStrong = passwords.filter(p => p.strength === 'very_strong').length;

    // Calculate reused passwords (simplified logic)
    const reused = passwords.filter(p => 
      passwords.filter(p2 => p2.password === p.password).length > 1
    ).length;

    // Calculate old passwords (older than 90 days)
    const old = passwords.filter(p => {
      const daysSinceUpdate = (new Date() - new Date(p.updated_at)) / (1000 * 60 * 60 * 24);
      return daysSinceUpdate > 90;
    }).length;

    // Calculate categories
    const categories = passwords.reduce((acc, p) => {
      const category = p.category || 'Other';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {});

    setAnalytics({
      weakPasswords: weak,
      reusedPasswords: reused,
      oldPasswords: old,
      strongPasswords: strong + veryStrong,
      categories,
      strengthDistribution: { weak, medium, strong, veryStrong }
    });
  };

  const getStrengthColor = (strength) => {
    switch (strength) {
      case 'weak': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'strong': return 'text-green-600 bg-green-100';
      case 'veryStrong': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRecommendation = () => {
    if (analytics.weakPasswords > 0) {
      return {
        type: 'warning',
        message: `You have ${analytics.weakPasswords} weak passwords that need to be updated.`,
        action: 'Update weak passwords'
      };
    }
    if (analytics.reusedPasswords > 0) {
      return {
        type: 'warning',
        message: `You have ${analytics.reusedPasswords} reused passwords. Consider using unique passwords for each account.`,
        action: 'Generate unique passwords'
      };
    }
    if (analytics.oldPasswords > 0) {
      return {
        type: 'info',
        message: `You have ${analytics.oldPasswords} passwords that haven't been updated in over 90 days.`,
        action: 'Review old passwords'
      };
    }
    return {
      type: 'success',
      message: 'Great job! Your passwords are secure and up to date.',
      action: 'Continue monitoring'
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className="floating-card p-8 animate-fade-in shadow-3d card-3d">
      <h3 className="text-2xl font-bold gradient-text mb-6">Password Analytics</h3>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="text-center p-4 bg-white/50 rounded-xl border border-gray-200">
          <div className="text-2xl font-bold text-red-600">{analytics.weakPasswords}</div>
          <div className="text-sm text-gray-600">Weak Passwords</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl border border-gray-200">
          <div className="text-2xl font-bold text-yellow-600">{analytics.reusedPasswords}</div>
          <div className="text-sm text-gray-600">Reused</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">{analytics.oldPasswords}</div>
          <div className="text-sm text-gray-600">Old (>90 days)</div>
        </div>
        <div className="text-center p-4 bg-white/50 rounded-xl border border-gray-200">
          <div className="text-2xl font-bold text-green-600">{analytics.strongPasswords}</div>
          <div className="text-sm text-gray-600">Strong</div>
        </div>
      </div>

      {/* Strength Distribution Chart */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Password Strength Distribution</h4>
        <div className="space-y-3">
          {Object.entries(analytics.strengthDistribution).map(([strength, count]) => (
            <div key={strength} className="flex items-center gap-3">
              <div className="w-20 text-sm font-medium capitalize">{strength}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-1000 ${
                    strength === 'weak' ? 'bg-red-500' :
                    strength === 'medium' ? 'bg-yellow-500' :
                    strength === 'strong' ? 'bg-green-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${(count / passwords.length) * 100}%` }}
                ></div>
              </div>
              <div className="w-12 text-sm text-gray-600">{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Distribution */}
      <div className="mb-8">
        <h4 className="text-lg font-semibold text-gray-800 mb-4">Password Categories</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(analytics.categories).map(([category, count]) => (
            <div key={category} className="p-3 bg-white/50 rounded-xl border border-gray-200 text-center">
              <div className="text-lg font-bold text-gray-800">{count}</div>
              <div className="text-sm text-gray-600 capitalize">{category}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Recommendation */}
      <div className={`p-4 rounded-xl border ${
        recommendation.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
        recommendation.type === 'success' ? 'bg-green-50 border-green-200' :
        'bg-blue-50 border-blue-200'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
            recommendation.type === 'warning' ? 'bg-yellow-500' :
            recommendation.type === 'success' ? 'bg-green-500' :
            'bg-blue-500'
          }`}>
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              {recommendation.type === 'warning' ? (
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              ) : recommendation.type === 'success' ? (
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              )}
            </svg>
          </div>
          <div className="flex-1">
            <h5 className="font-medium text-gray-800 mb-1">Security Recommendation</h5>
            <p className="text-sm text-gray-600 mb-2">{recommendation.message}</p>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
              {recommendation.action} →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordAnalytics; 