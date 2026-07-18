import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import api from '../../config/api'; // Or whatever api is used
import { styles } from './CalibrationScreen.styles';

export default function CalibrationScreen({ route, navigation }) {
  const { deviceId } = route.params;
  const { colors } = useTheme();
  const { token } = useAuth(); // If auth is needed for manual fetch
  
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('none');
  const [startTime, setStartTime] = useState(null);
  const [baseline, setBaseline] = useState(null);
  
  // Note: For charts in React Native, usually you'd use react-native-gifted-charts
  // but for simplicity here we just show the state.

  const fetchCalibrationData = async () => {
    try {
      const res = await api.get(`/calibration/report/${deviceId}`);
      setStatus(res.data.status);
      setStartTime(res.data.startTime);
      setBaseline(res.data.baselineProfile);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCalibrationData();
    let interval;
    if (status === 'calibrating') {
      interval = setInterval(fetchCalibrationData, 60000);
    }
    return () => clearInterval(interval);
  }, [deviceId, status]);

  const handleStart = async () => {
    try {
      await api.post('/calibration/start', { deviceId });
      Alert.alert('Success', 'Calibration started');
      fetchCalibrationData();
    } catch (err) {
      Alert.alert('Error', 'Failed to start calibration');
    }
  };

  const handleStop = async () => {
    try {
      await api.post('/calibration/stop', { deviceId });
      Alert.alert('Success', 'Calibration completed and locked');
      fetchCalibrationData();
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to stop calibration. Did you wait 1 hour?';
      Alert.alert('Error', msg);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity style={[styles.backButton, { backgroundColor: colors.surfaceAlt }]} onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.textPrimary }}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={[styles.title, { color: colors.primary }]}>Machine Calibration</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Device: {deviceId}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.statusCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.statusLabel, { color: colors.textPrimary }]}>Current Status:</Text>
          
          <View style={[styles.badge, 
            status === 'calibrating' ? { backgroundColor: 'rgba(245, 158, 11, 0.2)' } :
            status === 'completed' ? { backgroundColor: 'rgba(16, 185, 129, 0.2)' } :
            { backgroundColor: colors.surfaceAlt }
          ]}>
            <Text style={[styles.badgeText, 
              status === 'calibrating' ? { color: '#f59e0b' } :
              status === 'completed' ? { color: '#10b981' } :
              { color: colors.textSecondary }
            ]}>
              {status}
            </Text>
          </View>

          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Calibration records the normal operating vibrations of the machine for a minimum of 1 hour (max 48 hours) to create a baseline signature.
          </Text>

          {status === 'calibrating' && startTime && (
            <Text style={{ color: '#f59e0b', marginBottom: 20 }}>
              Started: {new Date(startTime).toLocaleString()}
            </Text>
          )}

          <View style={styles.buttonRow}>
            {status !== 'calibrating' && (
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]} onPress={handleStart}>
                <Text style={styles.actionButtonText}>▶ Start Calibration</Text>
              </TouchableOpacity>
            )}
            {status === 'calibrating' && (
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.error }]} onPress={handleStop}>
                <Text style={styles.actionButtonText}>⏹ Stop & Save</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {baseline && (
          <View style={[styles.baselineCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.baselineTitle, { color: '#10b981' }]}>Baseline Profile Locked</Text>
            
            <View style={styles.baselineGrid}>
              <View style={[styles.baselineItem, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.baselineItemLabel, { color: colors.textTertiary }]}>Mean X</Text>
                <Text style={[styles.baselineItemValue, { color: colors.textPrimary }]}>{baseline.meanX?.toFixed(3)}</Text>
              </View>
              <View style={[styles.baselineItem, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.baselineItemLabel, { color: colors.textTertiary }]}>Mean Y</Text>
                <Text style={[styles.baselineItemValue, { color: colors.textPrimary }]}>{baseline.meanY?.toFixed(3)}</Text>
              </View>
              <View style={[styles.baselineItem, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.baselineItemLabel, { color: colors.textTertiary }]}>Mean Z</Text>
                <Text style={[styles.baselineItemValue, { color: colors.textPrimary }]}>{baseline.meanZ?.toFixed(3)}</Text>
              </View>
              <View style={[styles.baselineItem, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                <Text style={[styles.baselineItemLabel, { color: colors.textTertiary }]}>RMS Velocity</Text>
                <Text style={[styles.baselineItemValue, { color: colors.primary }]}>{baseline.meanRmsVelocity?.toFixed(3)}</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
