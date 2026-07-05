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
import messaging from '@react-native-firebase/messaging';
import { Alert } from 'react-native';

function App() {
  React.useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      // Handle foreground messages
      if (remoteMessage.data?.type === 'CRITICAL_ALERT') {
        Alert.alert(
          remoteMessage.notification?.title || 'CRITICAL ANOMALY',
          remoteMessage.notification?.body || 'Machine failure predicted!',
          [{ text: 'Acknowledge', style: 'destructive' }]
        );
      } else {
        Alert.alert('New Notification', remoteMessage.notification?.body || 'You have a new message.');
      }
    });
    return unsubscribe;
  }, []);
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
