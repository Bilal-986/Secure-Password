// Password strength checker
export const checkPasswordStrength = (password) => {
  let score = 0;
  let feedback = [];
  
  if (password.length >= 8) score++;
  else feedback.push("At least 8 characters");
  
  if (/[a-z]/.test(password)) score++;
  else feedback.push("Lowercase letters");
  
  if (/[A-Z]/.test(password)) score++;
  else feedback.push("Uppercase letters");
  
  if (/\d/.test(password)) score++;
  else feedback.push("Numbers");
  
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
  else feedback.push("Special characters");
  
  let strength = '';
  let color = '';
  
  if (score < 3) {
    strength = 'Weak';
    color = 'error';
  } else if (score < 4) {
    strength = 'Fair';
    color = 'warning';
  } else if (score < 5) {
    strength = 'Good';
    color = 'info';
  } else {
    strength = 'Strong';
    color = 'success';
  }
  
  return { score, strength, color, feedback };
};

// Copy to clipboard utility
export const copyToClipboard = async (text) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    }
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};

// Format date utility
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Debounce utility
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}; 