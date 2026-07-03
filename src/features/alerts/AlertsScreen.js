import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../context/ThemeContext';
import { useWebSocket } from '../../context/WebSocketContext';
import Card from '../../components/shared/Card';
import { styles } from './AlertsScreen.styles';

export default function AlertsScreen() {
  const { colors } = useTheme();
  const { anomalyLogs } = useWebSocket();

  const userJson = null; // Will be loaded from AsyncStorage
  const [operatorInitials, setOperatorInitials] = useState('SZ');
  const [filter, setFilter] = useState('ALL');
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    (async () => {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const u = JSON.parse(userStr);
        if (u.name) setOperatorInitials(u.name.split(' ').map((n) => n[0]).join('').toUpperCase());
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      const cached = await AsyncStorage.getItem('incident_logs');
      if (cached) {
        setAlerts(JSON.parse(cached));
      } else {
        const staticAlerts = [
          { id: 1, time: '18:42:15', deviceId: 'heavy_motor_001', status: 'Anomalous', severity: 'HIGH', message: 'Vibration amplitude crossed 2.5 mm/s tolerance', resolution: null },
          { id: 2, time: '16:10:48', deviceId: 'pump_control_002', status: 'Predicted Failure', severity: 'CRITICAL', message: 'Anomaly score > 94% on bearing temperature index', resolution: { user: 'JD', time: '16:15:30', status: 'Acknowledged' } },
          { id: 3, time: '14:22:04', deviceId: 'heavy_motor_001', status: 'Anomalous', severity: 'MEDIUM', message: 'Spike registered on Axis-Z acceleration', resolution: null },
          { id: 4, time: '11:05:33', deviceId: 'temp_node_003', status: 'Healthy / Normal', severity: 'INFO', message: 'Node online - initial system handshake established', resolution: { user: 'SYS', time: '11:05:33', status: 'Auto-Resolved' } },
        ];
        setAlerts(staticAlerts);
        await AsyncStorage.setItem('incident_logs', JSON.stringify(staticAlerts));
      }
    })();
  }, []);

  // Merge live anomaly logs
  useEffect(() => {
    if (anomalyLogs.length === 0) return;
    setAlerts((prev) => {
      const newItems = anomalyLogs.filter((log) =>
        !prev.some((item) => item.time === log.time && item.deviceId === log.deviceId)
      ).map((log, index) => ({
        id: `live_${log.time}_${index}`,
        time: log.time,
        deviceId: log.deviceId,
        status: log.status,
        severity: log.status === 'Predicted Failure' ? 'CRITICAL' : 'HIGH',
        message: 'Live telemetry anomaly: limit breach on motor node.',
        resolution: null,
      }));
      if (newItems.length > 0) {
        const updated = [...newItems, ...prev];
        AsyncStorage.setItem('incident_logs', JSON.stringify(updated));
        return updated;
      }
      return prev;
    });
  }, [anomalyLogs]);

  const handleAcknowledge = (id, type) => {
    const timeString = new Date().toLocaleTimeString('en-US', { hour12: false });
    const updated = alerts.map((alert) => {
      if (alert.id === id) {
        return { ...alert, resolution: { user: operatorInitials, time: timeString, status: type } };
      }
      return alert;
    });
    setAlerts(updated);
    AsyncStorage.setItem('incident_logs', JSON.stringify(updated));
  };

  const handleRemove = (id) => {
    const updated = alerts.filter((alert) => alert.id !== id);
    setAlerts(updated);
    AsyncStorage.setItem('incident_logs', JSON.stringify(updated));
  };

  const handleForceRefresh = async () => {
    await AsyncStorage.removeItem('incident_logs');
    // Reload defaults
    const staticAlerts = [
      { id: 1, time: '18:42:15', deviceId: 'heavy_motor_001', status: 'Anomalous', severity: 'HIGH', message: 'Vibration amplitude crossed 2.5 mm/s tolerance', resolution: null },
      { id: 2, time: '16:10:48', deviceId: 'pump_control_002', status: 'Predicted Failure', severity: 'CRITICAL', message: 'Anomaly score > 94%', resolution: { user: 'JD', time: '16:15:30', status: 'Acknowledged' } },
      { id: 3, time: '14:22:04', deviceId: 'heavy_motor_001', status: 'Anomalous', severity: 'MEDIUM', message: 'Spike on Axis-Z', resolution: null },
      { id: 4, time: '11:05:33', deviceId: 'temp_node_003', status: 'Healthy / Normal', severity: 'INFO', message: 'Node online', resolution: { user: 'SYS', time: '11:05:33', status: 'Auto-Resolved' } },
    ];
    setAlerts(staticAlerts);
    await AsyncStorage.setItem('incident_logs', JSON.stringify(staticAlerts));
  };

  const filteredAlerts = alerts.filter((a) => {
    if (filter === 'ALL') return true;
    return a.severity === filter;
  });

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'CRITICAL': return { bg: colors.dangerLight, border: colors.dangerBorder, text: colors.dangerText };
      case 'HIGH': return { bg: colors.warningLight, border: colors.warningBorder, text: colors.warningText };
      case 'MEDIUM': return { bg: colors.primaryLight, border: colors.primaryBorder, text: colors.primaryText };
      default: return { bg: colors.surfaceAlt, border: colors.border, text: colors.textTertiary };
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>System Alerts & Incidents</Text>
          <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Real-time incident feed and edge node events.</Text>
        </View>
        <TouchableOpacity onPress={handleForceRefresh} style={[styles.refreshBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.refreshBtnText, { color: colors.textPrimary }]}>🔄 Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.filterRow}>
          {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'INFO'].map((lvl) => (
            <TouchableOpacity
              key={lvl}
              onPress={() => setFilter(lvl)}
              style={[styles.filterChip, filter === lvl ? { backgroundColor: colors.primary } : { backgroundColor: colors.surfaceAlt }]}
            >
              <Text style={[styles.filterChipText, { color: filter === lvl ? '#fff' : colors.textSecondary }]}>{lvl}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Alert Items */}
      {filteredAlerts.length > 0 ? (
        filteredAlerts.map((alert) => {
          const sevStyle = getSeverityStyle(alert.severity);
          const isCritical = alert.status.includes('Failure') || alert.status === 'Anomalous';
          return (
            <Card key={alert.id} noPadding>
              <View style={styles.alertContainer}>
                {/* Header: Device & Severity */}
                <View style={styles.alertHeader}>
                  <View style={styles.alertHeaderLeft}>
                    <Text style={[styles.alertDevice, { color: colors.textPrimary }]}>{alert.deviceId}</Text>
                    <Text style={[styles.alertTime, { color: colors.textTertiary }]}>{alert.time}</Text>
                  </View>
                  <View style={[styles.severityBadge, { backgroundColor: sevStyle.bg, borderColor: sevStyle.border }]}>
                    <Text style={[styles.severityText, { color: sevStyle.text }]}>{alert.severity}</Text>
                  </View>
                </View>

                {/* Body: Status & Message */}
                <View style={styles.alertBody}>
                  <Text style={[styles.alertStatus, { color: isCritical ? colors.dangerText : colors.successText }]}>
                    {isCritical ? '🔴' : '🟢'} {alert.status}
                  </Text>
                  <Text style={[styles.alertMessage, { color: colors.textSecondary }]} numberOfLines={3}>{alert.message}</Text>
                </View>

                {/* Footer: Resolution & Actions */}
                <View style={styles.alertFooter}>
                  <View style={styles.resolutionContainer}>
                    {alert.resolution ? (
                      <View style={styles.resolutionRow}>
                        <Text style={[styles.resolutionText, { color: colors.successText }]}>
                          ✅ {alert.resolution.status}
                        </Text>
                        <Text style={[styles.resolutionMeta, { color: colors.textTertiary }]}>
                          By "{alert.resolution.user}" @ {alert.resolution.time}
                        </Text>
                      </View>
                    ) : (
                      <Text style={[styles.awaitingText, { color: colors.warningText }]}>🛡️ Awaiting Action</Text>
                    )}
                  </View>

                  <View style={styles.actionCol}>
                    {!alert.resolution && (
                      <>
                        <TouchableOpacity
                          onPress={() => handleAcknowledge(alert.id, 'Acknowledged')}
                          style={[styles.actionBtn, { backgroundColor: colors.primaryLight }]}
                        >
                          <Text style={[styles.actionBtnText, { color: colors.primaryText }]}>Ack</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => handleAcknowledge(alert.id, 'Resolved')}
                          style={[styles.actionBtn, { backgroundColor: colors.successLight }]}
                        >
                          <Text style={[styles.actionBtnText, { color: colors.successText }]}>Resolve</Text>
                        </TouchableOpacity>
                      </>
                    )}
                    <TouchableOpacity onPress={() => handleRemove(alert.id)} style={styles.deleteBtn}>
                      <Text style={{ color: colors.textTertiary, fontSize: 18 }}>🗑</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Card>
          );
        })
      ) : (
        <Card>
          <Text style={[styles.emptyText, { color: colors.textTertiary }]}>No matching alert incidents found.</Text>
        </Card>
      )}
    </ScrollView>
  );
}

