import React, { useState } from 'react';
import { generatePassword } from '../services/passwordService';
import { copyToClipboard } from '../utils/passwordUtils';
import toast from 'react-hot-toast';

const PasswordGenerator = () => {
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    try {
      setGenerating(true);
      const response = await generatePassword({
        length,
        include_uppercase: includeUppercase,
        include_lowercase: includeLowercase,
        include_numbers: includeNumbers,
        include_symbols: includeSymbols
      });
      setGeneratedPassword(response.password);
      toast.success('Password generated successfully!');
    } catch (error) {
      toast.error('Failed to generate password');
      console.error('Error generating password:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (generatedPassword) {
      try {
        await copyToClipboard(generatedPassword);
        toast.success('Password copied to clipboard!');
      } catch (error) {
        toast.error('Failed to copy password');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Password Display */}
      {generatedPassword && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200/50 shadow-lg">
          <div className="text-center">
            <label className="block text-sm font-medium text-gray-700 mb-4">Generated Password</label>
            <div className="flex items-center justify-center space-x-3">
              <input
                type={showPassword ? 'text' : 'password'}
                value={generatedPassword}
                readOnly
                className="flex-1 max-w-md px-4 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-sm font-mono text-lg text-center focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="p-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-sm text-gray-400 hover:text-gray-600 hover:bg-white transition-all duration-300"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
              <button
                onClick={handleCopy}
                className="p-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl shadow-sm text-gray-400 hover:text-primary-600 hover:bg-white transition-all duration-300"
                title="Copy password"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Length Slider */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-4 mb-6">
          <label className="text-lg font-medium text-gray-700">Password Length</label>
          <div className="px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl shadow-lg">
            <span className="text-2xl font-bold text-white">{length}</span>
          </div>
        </div>
        <div className="max-w-md mx-auto">
          <div className="relative">
            <input
              type="range"
              min="8"
              max="50"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-3 appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-3">
              <span className="font-medium">8</span>
              <span className="font-medium">50</span>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            {length <= 12 && "Short password - suitable for basic accounts"}
            {length > 12 && length <= 20 && "Medium password - good for most accounts"}
            {length > 20 && length <= 30 && "Long password - excellent security"}
            {length > 30 && "Very long password - maximum security"}
          </div>
        </div>
      </div>

      {/* Character Options */}
      <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div className="space-y-4">
          <label className="flex items-center justify-center cursor-pointer p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200/50 hover:bg-white/80 transition-all duration-300">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mr-3"
            />
            <span className="text-sm font-medium text-gray-700">Uppercase Letters (A-Z)</span>
          </label>
          <label className="flex items-center justify-center cursor-pointer p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200/50 hover:bg-white/80 transition-all duration-300">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mr-3"
            />
            <span className="text-sm font-medium text-gray-700">Lowercase Letters (a-z)</span>
          </label>
        </div>
        <div className="space-y-4">
          <label className="flex items-center justify-center cursor-pointer p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200/50 hover:bg-white/80 transition-all duration-300">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mr-3"
            />
            <span className="text-sm font-medium text-gray-700">Numbers (0-9)</span>
          </label>
          <label className="flex items-center justify-center cursor-pointer p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200/50 hover:bg-white/80 transition-all duration-300">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500 mr-3"
            />
            <span className="text-sm font-medium text-gray-700">Symbols (!@#$%^&*)</span>
          </label>
        </div>
      </div>

      {/* Generate Button */}
      <div className="text-center">
        <button
          onClick={handleGenerate}
          disabled={generating || (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols)}
          className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {generating ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Generate Password
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default PasswordGenerator; 