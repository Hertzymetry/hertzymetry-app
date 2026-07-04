// Hertzymetry API Configuration
// Points to the same backend server used by the web dashboard.
// Users who sign up on the website can log in on the app with the same credentials.

import { Platform } from 'react-native';

// Android emulator uses 10.0.2.2 to reach host localhost
// For physical device testing, replace with your machine's LAN IP
const DEV_HOST = '192.168.31.68';

// Change this to your production server URL when deploying
const API_HOST = __DEV__ ? `http://${DEV_HOST}:3000` : 'https://hertzymetry-web.onrender.com';

export const API_BASE_URL = API_HOST;
export const WS_BASE_URL = __DEV__
  ? `ws://${DEV_HOST}:3000`
  : 'wss://hertzymetry-web.onrender.com';

// API Endpoints (same as web)
export const ENDPOINTS = {
  LOGIN: '/api/auth/login',
  SIGNUP: '/api/auth/signup',
  GOOGLE_LOGIN: '/api/auth/google',
  ME: '/api/auth/me',
  VIBRATE: '/api/vibrate',
  ALERT: '/api/alert',
};
