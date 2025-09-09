# Secure Password Manager

A modern, secure password manager built with Django REST API backend and React + Vite frontend. This application allows users to generate, store, and manage their passwords with encryption and strong security features.

## Features

### 🔐 Security Features
- **Strong Password Requirements**: Enforces strong password policies during signup
- **Encrypted Storage**: All passwords are encrypted using Fernet encryption before storage
- **Secure Authentication**: User authentication with Django REST Framework and token-based auth
- **Session Management**: Secure user sessions with automatic token management

### 🎯 Core Functionality
- **User Registration & Login**: Secure account creation and authentication
- **Password Generation**: Customizable password generator with options for:
  - Length (8-50 characters)
  - Uppercase letters
  - Lowercase letters
  - Numbers
  - Special symbols
- **Password Management**: 
  - Save passwords with site names, usernames, and notes
  - View encrypted passwords securely
  - Edit existing password entries
  - Delete passwords with confirmation
- **Search & Organization**: 
  - Search through saved passwords by site name, username, or notes
  - Organized dashboard with all passwords in one place
- **Quick Actions**:
  - Copy passwords to clipboard with one click
  - Toggle password visibility
  - Real-time password strength indicators

### 🎨 User Interface
- **Modern Design**: Clean, responsive interface using Material-UI
- **Mobile Friendly**: Fully responsive design that works on all devices
- **Interactive Elements**: Real-time password strength indicators, smooth animations
- **User Experience**: Intuitive navigation and clear visual feedback

## Tech Stack

### Backend
- **Django 5.2.5**: Web framework
- **Django REST Framework**: API framework
- **Django CORS Headers**: Cross-origin resource sharing
- **Cryptography**: Password encryption
- **SQLite**: Database (can be easily changed to PostgreSQL/MySQL)

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and development server
- **Material-UI (MUI)**: Component library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **React Hot Toast**: Notifications

## Installation & Setup

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env file with your configuration
   ```

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Create superuser (optional)**
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the backend server**
   ```bash
   python manage.py runserver
   ```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/profile/` - Get user profile
- `POST /api/auth/change-password/` - Change user password

### Password Management
- `GET /api/passwords/` - List passwords
- `POST /api/passwords/` - Create new password
- `GET /api/passwords/{id}/` - Get password details
- `PUT /api/passwords/{id}/` - Update password
- `DELETE /api/passwords/{id}/` - Delete password
- `POST /api/passwords/generate/` - Generate password
- `GET /api/passwords/search/` - Search passwords
- `POST /api/passwords/{id}/copy/` - Copy password
- `GET /api/passwords/stats/` - Get password statistics

## Usage

### Getting Started
1. **Create an Account**: Navigate to the registration page and create a new account
2. **Login**: Use your credentials to access the dashboard
3. **Generate Passwords**: Use the password generator to create strong passwords
4. **Save Passwords**: Store passwords with site names, usernames, and optional notes
5. **Manage Passwords**: View, edit, copy, or delete your saved passwords

### Password Generator
- Adjust the slider to set password length (8-50 characters)
- Check/uncheck options for character types
- Click "Generate Password" to create a new password
- Use "Copy" to copy the generated password to clipboard

### Managing Saved Passwords
- **View**: Click the eye icon to view a password (requires authentication)
- **Copy**: Click the copy icon to copy a password to clipboard
- **Edit**: Click the edit icon to modify password details
- **Delete**: Click the trash icon to remove a password (with confirmation)

### Search Functionality
- Use the search bar to find passwords by site name, username, or notes
- Search is real-time and updates results as you type
- Click the "X" button to clear search results

## Security Features

### Password Encryption
- All passwords are encrypted using Fernet (symmetric encryption)
- Encryption key is configurable via environment variables
- Passwords are never stored in plain text

### Password Strength Validation
The application enforces strong password requirements:
- Minimum 8 characters
- At least one lowercase letter
- At least one uppercase letter
- At least one number
- At least one special character

### User Authentication
- Passwords are hashed using Django's built-in security functions
- Token-based authentication with automatic expiration
- Secure logout functionality

## File Structure

```
Secure-Password/
├── backend/                 # Django backend
│   ├── password_manager/    # Django project settings
│   ├── accounts/           # User authentication app
│   ├── passwords/          # Password management app
│   ├── requirements.txt    # Python dependencies
│   └── manage.py          # Django management script
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── contexts/      # React contexts
│   │   └── utils/         # Utility functions
│   ├── package.json       # Node.js dependencies
│   └── vite.config.js     # Vite configuration
└── README.md              # Project documentation
```

## Environment Variables

### Backend (.env)
```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ENCRYPTION_KEY=your-32-character-encryption-key-here
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Security Considerations

- Change the default SECRET_KEY and ENCRYPTION_KEY in production
- Use HTTPS in production environments
- Regularly update dependencies
- Consider implementing rate limiting
- Add two-factor authentication for enhanced security
- Implement password expiration policies
- Regular security audits

## Future Enhancements

- [ ] Two-factor authentication (2FA)
- [ ] Password sharing between users
- [ ] Password categories and tags
- [ ] Export/import functionality
- [ ] Password strength analysis
- [ ] Dark mode theme
- [ ] Mobile app
- [ ] Browser extension
- [ ] Password breach checking
- [ ] Backup and restore functionality

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository. 