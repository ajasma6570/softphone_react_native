# Difuse Phone - VoIP Softphone App

A professional React Native VoIP phone application built with Expo and TypeScript.

## 🚀 Features

- **Professional Login Screen** with Difuse branding
- **Form Validation** with real-time error handling  
- **Authentication Context** with AsyncStorage persistence
- **Atomic Design Components** for reusable UI elements
- **Password Toggle** with eye/eye-off icons
- **Advanced Settings** display (Port & Protocol)
- **Loading States** with proper UX feedback
- **TypeScript Support** with strict type checking

## 📁 Project Structure

```
difuse-softphone/
├── app/
│   ├── _layout.tsx           # Root layout with AuthProvider
│   ├── index.tsx             # Authentication routing
│   ├── login.tsx             # Login screen route
│   └── (tabs)/
│       ├── _layout.tsx       # Tab navigation
│       ├── index.tsx         # Dialer screen (main)
│       └── explore.tsx       # Settings screen
├── components/
│   ├── atoms/                # Atomic design components
│   │   ├── DifuseLogo.tsx    # Hexagonal logo with diamond
│   │   ├── Button.tsx        # Reusable button component
│   │   ├── Input.tsx         # Standard input component
│   │   ├── PasswordInput.tsx # Password input with toggle
│   │   └── AdvancedSettings.tsx # Settings display
│   ├── organisms/
│   │   └── LoginForm.tsx     # Complete login form
│   └── auth/
│       └── LoginScreen.tsx   # Full login screen
├── contexts/
│   └── AuthContext.tsx       # Authentication state management
├── types/
│   └── auth.ts              # TypeScript interfaces
├── utils/
│   ├── validation.ts        # Form validation helpers
│   └── storage.ts           # AsyncStorage utilities
├── styles/
│   └── constants.ts         # Design system constants
└── hooks/
    └── auth/
        └── useAuth.ts       # Authentication hook
```

## 🎨 Design System

### Colors
- **Navy**: `#001B4D` (Primary brand color)
- **Purple**: `#6B5DB5` (Accent/CTA color)
- **Green**: `#4CAF50` (Success states)
- **Red**: `#FF6B6B` (Error states)
- **Light Gray**: `#F9F9F9` (Backgrounds)

### Typography
- **Sizes**: 13px (small), 14px (labels), 16px (inputs), 18px (buttons)
- **Weights**: 400 (regular), 600 (semibold), 700 (bold)

### Spacing
- **Scale**: 8px, 12px, 16px, 24px, 32px, 40px

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Expo CLI
- React Native development environment

### Setup Steps

1. **Clone and install dependencies:**
   ```bash
   cd difuse-softphone
   npm install
   ```

2. **Install required dependencies:**
   ```bash
   npm install @react-native-async-storage/async-storage react-native-vector-icons @types/react-native-vector-icons
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on device/simulator:**
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## 📱 Usage

### Login Credentials (Demo)
The app accepts any credentials for demonstration purposes. The login has an 80% success rate to simulate real-world scenarios.

**Sample credentials:**
- **Server**: `pbx.difusedns.com`
- **Username**: `1001` or any extension
- **Password**: Any password

### Navigation Flow
1. **App Start** → Authentication check
2. **Not Authenticated** → Login Screen
3. **Successful Login** → Dialer Screen
4. **Logout** → Back to Login Screen

## 🔧 Key Components

### Authentication Flow
```typescript
// Login with credentials
const success = await login({
  server: 'pbx.difusedns.com',
  username: '1001', 
  password: 'password123',
  port: 5060,
  protocol: 'UDP'
});

// Check authentication state
const { isAuthenticated, isLoading, credentials } = useAuth();

// Logout
await logout();
```

### Form Validation
```typescript
// Validates required fields and formats
const errors = validateLoginForm({
  server: 'pbx.difusedns.com',
  username: '1001',
  password: 'password123'
});
```

### Component Usage
```typescript
// Reusable button
<Button
  title="Connect"
  onPress={handleLogin}
  loading={isLoading}
  disabled={isLoading}
  fullWidth
  size="large"
/>

// Password input with toggle
<PasswordInput
  label="Password"
  value={password}
  onChangeText={setPassword}
  placeholder="••••••••"
  error={validationErrors.password}
  required
/>
```

## 🧪 Testing

### Component Tests (Stubs)
```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

### Manual Testing Scenarios
1. **Valid Login** - Enter valid credentials and verify navigation
2. **Invalid Login** - Test validation errors and failure states
3. **Network Error** - Test offline scenarios
4. **Session Persistence** - Kill app and verify auto-login
5. **Logout Flow** - Test logout and credential clearing

## 📝 Type Safety

All components use strict TypeScript interfaces:

```typescript
interface Credentials {
  server: string;
  username: string; 
  password: string;
  port?: number;
  protocol?: 'UDP' | 'TCP' | 'TLS';
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  credentials: Credentials | null;
  login: (credentials: Credentials) => Promise<boolean>;
  logout: () => Promise<void>;
}
```

## 🚀 Production Considerations

### Security
- [ ] Implement actual API authentication
- [ ] Add certificate pinning for HTTPS
- [ ] Encrypt stored credentials
- [ ] Add biometric authentication
- [ ] Implement session timeout

### Performance
- [ ] Add lazy loading for screens
- [ ] Implement image optimization
- [ ] Add offline capability
- [ ] Optimize bundle size

### UX Improvements
- [ ] Add haptic feedback
- [ ] Implement dark mode
- [ ] Add accessibility features
- [ ] Include onboarding flow

## 📄 License

This project is proprietary software for Difuse Communications.

## 🤝 Contributing

1. Follow the established component structure
2. Add TypeScript interfaces for all new features
3. Include unit tests for utility functions
4. Update documentation for API changes
5. Follow the design system constants

---

**Built with ❤️ for Difuse Communications**