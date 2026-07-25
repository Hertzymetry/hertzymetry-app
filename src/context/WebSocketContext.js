import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { Vibration, PermissionsAndroid, Platform, Alert } from 'react-native';
import { WS_BASE_URL, API_BASE_URL } from '../config/api';
import { useAuth } from './AuthContext';
import { useDevices } from './DeviceContext';
import messaging from '@react-native-firebase/messaging';

const MAX_DATA_POINTS = 150;
const THROTTLE_MS = 33; // ~30fps chart updates

const WebSocketContext = createContext();

export function WebSocketProvider({ children }) {
  const { isAuthenticated, token: authToken } = useAuth();
  const { activeDevice } = useDevices();
  
  const [dataStream, setDataStream] = useState([]);
  const [latestData, setLatestData] = useState({ x: 0, y: 0, z: 0, status: 'Healthy / Normal' });
  const [isConnected, setIsConnected] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [anomalyLogs, setAnomalyLogs] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [lastDataTime, setLastDataTime] = useState(Date.now());
  const [latestAnomalyScore, setLatestAnomalyScore] = useState(0);
  const [spectrums, setSpectrums] = useState({});
  const [diagnoses, setDiagnoses] = useState({});

  const activeDeviceRef = useRef(activeDevice);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  // Throttle buffer: accumulate raw data, flush to state at 15fps
  const rawBufferRef = useRef([]);
  const latestDataRef = useRef(latestData);

  // Reset data when active device changes
  useEffect(() => {
    activeDeviceRef.current = activeDevice;
    setDataStream([]);
    setLatestData({ x: 0, y: 0, z: 0, status: 'Healthy / Normal' });
    rawBufferRef.current = [];
  }, [activeDevice]);

  // 30fps throttle interval: flush buffered telemetry into chart state
  useEffect(() => {
    const interval = setInterval(() => {
      const buffer = rawBufferRef.current;
      if (buffer.length === 0) return;

      // Take all buffered points and flush
      rawBufferRef.current = [];

      setDataStream((prev) => {
        const newStream = [...prev, ...buffer];
        // Keep only the last MAX_DATA_POINTS
        if (newStream.length > MAX_DATA_POINTS) {
          return newStream.slice(newStream.length - MAX_DATA_POINTS);
        }
        return newStream;
      });
    }, THROTTLE_MS);

    return () => clearInterval(interval);
  }, []);

  const addToast = useCallback((title, desc, type = 'info') => {
    setToasts((prev) => [...prev, { id: Date.now() + Math.random(), title, desc, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const isAnomalous = latestData.status === 'Predicted Failure' || latestData.status === 'Anomalous';

  useEffect(() => {
    if (!isAuthenticated) {
      setIsConnected(false);
      return;
    }

    // FCM Permissions & Token Registration
    const registerFCM = async () => {
      try {
        if (Platform.OS === 'android' && Platform.Version >= 33) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
          );
          if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
            console.log('Notification permission denied by user');
            // Still continue, but they won't get push alerts
          }
        }

        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        if (enabled) {
          console.log('FCM Authorization status:', authStatus);
          const fcmToken = await messaging().getToken();
          console.log('FCM Token:', fcmToken);
          
          // Send to backend
          fetch(`${API_BASE_URL}/api/fcm-token`, {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify({ token: fcmToken })
          }).catch(console.error);
        }
      } catch (err) {
        console.log('FCM Setup Error:', err);
      }
    };
    registerFCM();

    // Foreground push notification handler (only when authenticated)
    const unsubscribeFCM = messaging().onMessage(async remoteMessage => {
      if (remoteMessage.data?.type === 'CRITICAL_ALERT') {
        Alert.alert(
          remoteMessage.notification?.title || '🚨 CRITICAL ANOMALY',
          remoteMessage.notification?.body || 'Machine failure predicted!',
          [{ text: 'Acknowledge', style: 'destructive' }]
        );
      } else if (remoteMessage.data?.type === 'INVITATION') {
        Alert.alert(
          remoteMessage.notification?.title || 'New Invitation',
          remoteMessage.notification?.body || 'You have been invited to a team.',
          [{ text: 'OK' }]
        );
      }
    });

    let ws;
    let isClosedDeliberately = false;

    const connectWebSocket = () => {
      ws = new WebSocket(WS_BASE_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setIsReconnecting(false);
        console.log('✅ Telemetry WebSocket connected!');
      };

      ws.onclose = () => {
        setIsConnected(false);
        if (!isClosedDeliberately) {
          setIsReconnecting(true);
          console.log('❌ WebSocket closed. Reconnecting in 3s...');
          reconnectTimeoutRef.current = setTimeout(connectWebSocket, 3000);
        }
      };

      ws.onerror = (e) => {
        console.log('WebSocket error:', e.message);
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);

          if (msg.type === 'telemetry') {
            const payload = msg.data;
            if (payload.deviceId && payload.deviceId !== activeDeviceRef.current) return;

            // Update latest data immediately (for hero cards)
            const newLatest = payload;
            latestDataRef.current = newLatest;
            setLatestData(newLatest);
            setLastDataTime(Date.now());

            // Buffer the point for throttled chart rendering
            if (payload.status !== 'Calibrating...') {
              const timestamp = new Date(payload.timestamp).getTime();
              const timeLabel = new Date(payload.timestamp).toLocaleTimeString('en-US', { hour12: false });
              const newPoint = {
                time: timeLabel,
                timestamp,
                x: payload.x,
                y: payload.y,
                z: payload.z,
                status: payload.status,
              };
              rawBufferRef.current.push(newPoint);
            }

          } else if (msg.type === 'spectrum') {
            const payload = msg.data;
            setSpectrums(prev => ({
              ...prev,
              [payload.deviceId]: {
                z: payload.bins,
                x: payload.binsX || [],
                y: payload.binsY || []
              }
            }));

          } else if (msg.type === 'diagnosis') {
            const payload = msg.data;
            setDiagnoses(prev => ({
              ...prev,
              [payload.deviceId]: payload
            }));

          } else if (msg.type === 'alert') {
            const payload = msg.data;
            if (payload.deviceId && payload.deviceId !== activeDeviceRef.current) return;

            setLatestData((prev) => ({ ...prev, status: payload.status }));

            const severityScore = typeof payload.anomalyScore === 'number' ? payload.anomalyScore : 0;
            setLatestAnomalyScore(severityScore);

            // Haptic buzz on anomaly alert (phone vibrates!)
            try {
              Vibration.vibrate([0, 200, 100, 200]);
            } catch (_) {}

            addToast(
              'Predictive Failure Alert',
              `Anomaly on "${payload.deviceId}". Severity: ${severityScore}%`,
              'alert'
            );

            setAnomalyLogs((prev) => {
              const newLog = {
                time: new Date().toLocaleTimeString('en-US', { hour12: false }),
                deviceId: payload.deviceId,
                status: payload.status,
                anomalyScore: severityScore,
              };
              return [newLog, ...prev].slice(0, 50);
            });
          }
        } catch (e) {
          console.error('Failed to parse WS message:', e);
        }
      };
    };

    connectWebSocket();

    return () => {
      isClosedDeliberately = true;
      if (wsRef.current) wsRef.current.close();
      if (reconnectTimeoutRef.current) clearTimeout(reconnectTimeoutRef.current);
      unsubscribeFCM();
    };
  }, [isAuthenticated, addToast]);

  return (
    <WebSocketContext.Provider
      value={{
        dataStream,
        latestData,
        isConnected,
        isReconnecting,
        anomalyLogs,
        isAnomalous,
        toasts,
        addToast,
        removeToast,
        lastDataTime,
        latestAnomalyScore,
        spectrums,
        diagnoses,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocket() {
  const ctx = useContext(WebSocketContext);
  if (!ctx) throw new Error('useWebSocket must be used within WebSocketProvider');
  return ctx;
}
