import React, { useState, useEffect } from 'react';

const AdvancedPasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [settings, setSettings] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeSimilar: false,
    excludeAmbiguous: false,
    customChars: '',
    algorithm: 'random',
    pattern: '',
    selectedPhrase: '',
    customPhrase: ''
  });
  const [strength, setStrength] = useState({ score: 0, label: '', color: '' });
  const [history, setHistory] = useState([]);

  const algorithms = {
    random: 'Random Generation',
    pronounceable: 'Pronounceable',
    memorable: 'Memorable Phrases',
    custom: 'Custom Pattern',
    customChars: 'Custom Characters'
  };

  const predefinedPhrases = [
    'iloveyou',
    'thisispassword',
    'fuckyou',
    'youcantgetit',
    'mypassword',
    'secret123',
    'admin123',
    'password123',
    'qwerty123',
    'abc123',
    'letmein',
    'welcome',
    'monkey',
    'dragon',
    'master',
    'hello123',
    'sunshine',
    'princess',
    'football',
    'baseball',
    'basketball',
    'superman',
    'batman',
    'spiderman',
    'ironman',
    'captain',
    'warrior',
    'ninja',
    'samurai',
    'knight',
    'wizard',
    'magic',
    'fantasy',
    'adventure',
    'journey',
    'destiny',
    'freedom',
    'liberty',
    'justice',
    'peace',
    'harmony',
    'serenity',
    'tranquility',
    'wisdom',
    'knowledge',
    'strength',
    'courage',
    'honor',
    'loyalty',
    'friendship'
  ];

  const generatePassword = () => {
    let newPassword = '';
    
    switch (settings.algorithm) {
      case 'pronounceable':
        newPassword = generatePronounceablePassword();
        break;
      case 'memorable':
        newPassword = generateMemorablePassword();
        break;
      case 'custom':
        newPassword = generateCustomPatternPassword();
        break;
      case 'customChars':
        newPassword = generateCustomCharsPassword();
        break;
      default:
        newPassword = generateRandomPassword();
    }

    setPassword(newPassword);
    updateStrength(newPassword);
    addToHistory(newPassword);
  };

  const generateRandomPassword = () => {
    let chars = '';
    if (settings.uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (settings.lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (settings.numbers) chars += '0123456789';
    if (settings.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (settings.customChars) chars += settings.customChars;

    if (settings.excludeSimilar) {
      chars = chars.replace(/[il1Lo0O]/g, '');
    }
    if (settings.excludeAmbiguous) {
      chars = chars.replace(/[{}[\]()/\\'"`~,;:.<>]/g, '');
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const generateCustomCharsPassword = () => {
    if (!settings.customChars.trim()) {
      return generateRandomPassword();
    }

    let customChars = settings.customChars;
    let availableChars = '';

    // Apply case settings to custom characters
    if (settings.lowercase) {
      availableChars += customChars.toLowerCase();
    }
    if (settings.uppercase) {
      availableChars += customChars.toUpperCase();
    }

    // Add numbers if selected
    if (settings.numbers) {
      availableChars += '0123456789';
    }

    // Add symbols if selected
    if (settings.symbols) {
      availableChars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    }

    // Remove duplicates
    availableChars = [...new Set(availableChars)].join('');

    if (availableChars.length === 0) {
      return 'No characters available with current settings';
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += availableChars.charAt(Math.floor(Math.random() * availableChars.length));
    }
    return result;
  };

  const generatePronounceablePassword = () => {
    const vowels = 'aeiou';
    const consonants = 'bcdfghjklmnpqrstvwxyz';
    let result = '';
    
    for (let i = 0; i < length; i++) {
      if (i % 2 === 0) {
        result += consonants.charAt(Math.floor(Math.random() * consonants.length));
      } else {
        result += vowels.charAt(Math.floor(Math.random() * vowels.length));
      }
    }
    
    // Add some numbers and symbols
    if (settings.numbers) {
      result = result.slice(0, -2) + Math.floor(Math.random() * 100);
    }
    if (settings.symbols) {
      result = result.slice(0, -1) + '!@#$%^&*'[Math.floor(Math.random() * 8)];
    }
    
    return result;
  };

  const generateMemorablePassword = () => {
    // Use selected phrase, custom phrase, or fallback to default
    let basePhrase = '';
    
    if (settings.selectedPhrase) {
      basePhrase = settings.selectedPhrase;
    } else if (settings.customPhrase.trim()) {
      basePhrase = settings.customPhrase.trim();
    } else {
      // Fallback to default memorable generation
      const words = ['secure', 'password', 'manager', 'protect', 'digital', 'vault', 'shield', 'guard', 'defend', 'safety'];
      basePhrase = words[Math.floor(Math.random() * words.length)];
    }

    let result = basePhrase;
    
    // Apply case settings
    if (settings.uppercase && settings.lowercase) {
      // Mix case randomly
      result = result.split('').map(char => 
        Math.random() > 0.5 ? char.toUpperCase() : char.toLowerCase()
      ).join('');
    } else if (settings.uppercase) {
      result = result.toUpperCase();
    } else if (settings.lowercase) {
      result = result.toLowerCase();
    }
    
    // Add numbers if selected
    if (settings.numbers) {
      result += Math.floor(Math.random() * 1000);
    }
    
    // Add symbols if selected
    if (settings.symbols) {
      result += '!@#$%^&*'[Math.floor(Math.random() * 8)];
    }
    
    // Ensure minimum length by repeating or extending
    while (result.length < length) {
      if (result.length < length - 2) {
        result += basePhrase.charAt(Math.floor(Math.random() * basePhrase.length));
      } else {
        result += Math.random().toString(36).charAt(2);
      }
    }
    
    return result.slice(0, length);
  };

  const generateCustomPatternPassword = () => {
    if (!settings.pattern) return generateRandomPassword();
    
    let result = '';
    const pattern = settings.pattern.toLowerCase();
    
    for (let char of pattern) {
      switch (char) {
        case 'l':
          result += 'abcdefghijklmnopqrstuvwxyz'[Math.floor(Math.random() * 26)];
          break;
        case 'u':
          result += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
          break;
        case 'd':
          result += '0123456789'[Math.floor(Math.random() * 10)];
          break;
        case 's':
          result += '!@#$%^&*()_+-=[]{}|;:,.<>?'[Math.floor(Math.random() * 30)];
          break;
        default:
          result += char;
      }
    }
    
    return result;
  };

  const updateStrength = (pass) => {
    let score = 0;
    
    // Length bonus
    if (pass.length >= 8) score += 10;
    if (pass.length >= 12) score += 10;
    if (pass.length >= 16) score += 10;
    
    // Character variety bonus
    if (/[a-z]/.test(pass)) score += 10;
    if (/[A-Z]/.test(pass)) score += 10;
    if (/[0-9]/.test(pass)) score += 10;
    if (/[^A-Za-z0-9]/.test(pass)) score += 10;
    
    // Complexity bonus
    if (pass.length >= 8 && /[a-z]/.test(pass) && /[A-Z]/.test(pass) && /[0-9]/.test(pass)) score += 20;
    
    // Penalty for common patterns
    if (/(.)\1{2,}/.test(pass)) score -= 10; // Repeated characters
    if (/123|abc|qwe/i.test(pass)) score -= 15; // Common sequences
    
    score = Math.max(0, Math.min(100, score));
    
    let label, color;
    if (score >= 80) {
      label = 'Very Strong';
      color = 'text-green-600';
    } else if (score >= 60) {
      label = 'Strong';
      color = 'text-blue-600';
    } else if (score >= 40) {
      label = 'Medium';
      color = 'text-yellow-600';
    } else {
      label = 'Weak';
      color = 'text-red-600';
    }
    
    setStrength({ score, label, color });
  };

  const addToHistory = (pass) => {
    setHistory(prev => [pass, ...prev.slice(0, 4)]);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  useEffect(() => {
    generatePassword();
  }, [length, settings]);

  return (
    <div className="floating-card p-8 animate-fade-in shadow-3d card-3d">
      <h3 className="text-2xl font-bold gradient-text mb-6">Advanced Password Generator</h3>

      {/* Generated Password Display */}
      <div className="mb-6">
        <div className="flex items-center gap-3 p-4 bg-white/50 rounded-xl border border-gray-200">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 bg-transparent text-lg font-mono text-gray-800 outline-none"
          />
          <button
            onClick={() => copyToClipboard(password)}
            className="p-2 text-gray-600 hover:text-blue-600 transition-colors micro-bounce"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
        
        {/* Strength Indicator */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Strength:</span>
            <span className={`text-sm font-bold ${strength.color}`}>{strength.label}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-1000 ${
                strength.score >= 80 ? 'bg-green-500' :
                strength.score >= 60 ? 'bg-blue-500' :
                strength.score >= 40 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${strength.score}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Algorithm Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">Generation Algorithm</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(algorithms).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSettings(prev => ({ ...prev, algorithm: key }))}
              className={`p-3 rounded-xl border transition-all duration-200 text-sm font-medium ${
                settings.algorithm === key
                  ? 'bg-blue-100 border-blue-300 text-blue-700'
                  : 'bg-white/50 border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Length Slider */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Password Length: {length}
        </label>
        <input
          type="range"
          min="8"
          max="64"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
          className="w-full slider"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>8</span>
          <span>16</span>
          <span>32</span>
          <span>64</span>
        </div>
      </div>

      {/* Character Options */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Character Types</h4>
          <div className="space-y-2">
            {[
              { key: 'uppercase', label: 'Uppercase (A-Z)' },
              { key: 'lowercase', label: 'Lowercase (a-z)' },
              { key: 'numbers', label: 'Numbers (0-9)' },
              { key: 'symbols', label: 'Symbols (!@#$%^&*)' }
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings[key]}
                  onChange={(e) => setSettings(prev => ({ ...prev, [key]: e.target.checked }))}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Advanced Options</h4>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.excludeSimilar}
                onChange={(e) => setSettings(prev => ({ ...prev, excludeSimilar: e.target.checked }))}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Exclude similar characters (l, 1, I, O, 0)</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={settings.excludeAmbiguous}
                onChange={(e) => setSettings(prev => ({ ...prev, excludeAmbiguous: e.target.checked }))}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">Exclude ambiguous characters</span>
            </label>
          </div>
        </div>
      </div>

      {/* Custom Characters */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Characters (e.g., your name "john")
        </label>
        <input
          type="text"
          value={settings.customChars}
          onChange={(e) => setSettings(prev => ({ ...prev, customChars: e.target.value }))}
          placeholder="Enter custom characters like your name"
          className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <p className="text-xs text-gray-600 mt-1">
          {settings.algorithm === 'customChars' 
            ? 'Passwords will be generated using only these characters with selected case options'
            : 'These characters will be added to the available character pool'
          }
        </p>
      </div>

      {/* Memorable Phrases Options */}
      {settings.algorithm === 'memorable' && (
        <div className="mb-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Predefined Phrase
            </label>
            <select
              value={settings.selectedPhrase}
              onChange={(e) => setSettings(prev => ({ 
                ...prev, 
                selectedPhrase: e.target.value,
                customPhrase: e.target.value ? '' : prev.customPhrase // Clear custom phrase if predefined is selected
              }))}
              className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">-- Choose a phrase --</option>
              {predefinedPhrases.map((phrase, index) => (
                <option key={index} value={phrase}>{phrase}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Or Enter Your Own Phrase
            </label>
            <input
              type="text"
              value={settings.customPhrase}
              onChange={(e) => setSettings(prev => ({ 
                ...prev, 
                customPhrase: e.target.value,
                selectedPhrase: e.target.value ? '' : prev.selectedPhrase // Clear predefined if custom is entered
              }))}
              placeholder="Enter your own memorable phrase"
              className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-600 mt-1">
              If neither is selected, a random memorable word will be used
            </p>
          </div>
        </div>
      )}

      {/* Custom Pattern (for custom algorithm) */}
      {settings.algorithm === 'custom' && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Custom Pattern (l=lowercase, u=uppercase, d=digit, s=symbol)
          </label>
          <input
            type="text"
            value={settings.pattern}
            onChange={(e) => setSettings(prev => ({ ...prev, pattern: e.target.value }))}
            placeholder="Example: lllluuudss"
            className="w-full px-3 py-2 bg-white/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}

      {/* Generate Button */}
      <button
        onClick={generatePassword}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 micro-bounce"
      >
        Generate New Password
      </button>

      {/* Password History */}
      {history.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Passwords</h4>
          <div className="space-y-2">
            {history.map((pass, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-white/30 rounded-lg">
                <span className="font-mono text-sm text-gray-600">{pass}</span>
                <button
                  onClick={() => copyToClipboard(pass)}
                  className="text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedPasswordGenerator; 