import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { API_BASE_URL } from '../../config/api';
import { styles } from './CalibrationScreen.styles';

export default function CalibrationScreen({ route, navigation }) {
  const { deviceId } = route.params || {};
  const { isDark, colors } = useTheme();
  const { token } = useAuth(); // If auth is needed for manual fetch
  
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('none');
  const [startTime, setStartTime] = useState(null);
  const [baseline, setBaseline] = useState(null);
  
  // Note: For charts in React Native, usually you'd use react-native-gifted-charts
  // but for simplicity here we just show the state.

  const fetchCalibrationData = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/calibration/report/${deviceId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setStatus(data.status);
      setStartTime(data.startTime);
      setBaseline(data.baselineProfile);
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
  }, [deviceId, status, fetchCalibrationData]);

  const handleStart = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/calibration/start`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ deviceId })
      });
      if (!res.ok) throw new Error('Failed to start calibration');
      Alert.alert('Success', 'Calibration started');
      fetchCalibrationData();
    } catch (err) {
      Alert.alert('Error', 'Failed to start calibration');
    }
  };

  const handleStop = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/calibration/stop`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ deviceId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to stop calibration.');
      Alert.alert('Success', 'Calibration completed and locked');
      fetchCalibrationData();
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to stop calibration.');
    }
  };

  const handleExportCsv = async () => {
    try {
      Alert.alert('Exporting', 'Fetching calibration data...');
      const res = await fetch(`${API_BASE_URL}/api/calibration/export/${deviceId}`, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });
      
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to fetch CSV data');
      }
      
      const csvData = await res.text();
      
      const path = `${RNFS.DocumentDirectoryPath}/calibration_data_${deviceId}.csv`;
      await RNFS.writeFile(path, csvData, 'utf8');
      
      await Share.open({
        title: 'Export Calibration Data',
        url: `file://${path}`,
        type: 'text/csv',
        failOnCancel: false
      });
    } catch (err) {
      Alert.alert('Export Error', err.message || 'Failed to export CSV');
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, padding: 20 }]}>
        <View style={{ height: 40, width: '40%', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 6, marginBottom: 20 }} />
        <View style={{ height: 120, width: '100%', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 12, marginBottom: 20 }} />
        <View style={{ height: 250, width: '100%', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 12 }} />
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
            Calibration records the normal operating vibrations of the machine (max 48 hours) to create a baseline signature.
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

        <View style={[styles.baselineCard, { backgroundColor: colors.surface, borderColor: colors.border, marginTop: 10 }]}>
          <Text style={[styles.baselineTitle, { color: colors.textPrimary }]}>Data Export</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            Download up to 48 hours of high-frequency raw machine calibration data.
          </Text>
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border }]} 
            onPress={handleExportCsv}
          >
            <Text style={[styles.actionButtonText, { color: colors.textPrimary }]}>📥 Export CSV</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
