/**
 * Hertzymetry React Native App
 * Industrial IoT Predictive Maintenance Dashboard
 * Mirrors the web dashboard at hertzymetry-web
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { DeviceProvider } from './src/context/DeviceContext';
import { WebSocketProvider } from './src/context/WebSocketContext';
import AppNavigator from './src/navigation/AppNavigator';
import ToastManager from './src/components/shared/ToastManager';

function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <DeviceProvider>
            <WebSocketProvider>
              <AppNavigator />
              <ToastManager />
            </WebSocketProvider>
          </DeviceProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

export default App;
