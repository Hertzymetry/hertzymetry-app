import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../context/ThemeContext';
import { useWebSocket } from '../../context/WebSocketContext';
import Card from '../../components/shared/Card';
import { styles } from './AlertsScreen.styles';

  import { useAuth } from '../../context/AuthContext';
  import { API_BASE_URL } from '../../config/api';
  
  export default function AlertsScreen() {
    const { colors } = useTheme();
    const { anomalyLogs } = useWebSocket();
    const { token, user } = useAuth();
  
    const [operatorInitials, setOperatorInitials] = useState('SZ');
    const [filter, setFilter] = useState('ALL');
    const [alerts, setAlerts] = useState([]);
  
    useEffect(() => {
      if (user && user.name) {
        setOperatorInitials(user.name.split(' ').map((n) => n[0]).join('').toUpperCase());
      }
    }, [user]);
  
    const fetchAlerts = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/alert`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        if (response.ok) {
          const data = await response.json();
          // Map DB alerts to UI format
          const mapped = data.map(dbAlert => ({
            id: dbAlert._id,
            time: new Date(dbAlert.timestamp).toLocaleTimeString('en-US', { hour12: false }),
            deviceId: dbAlert.deviceId,
            status: dbAlert.status,
            severity: dbAlert.severity >= 100 ? 'CRITICAL' : dbAlert.severity >= 50 ? 'HIGH' : dbAlert.severity > 0 ? 'MEDIUM' : 'INFO',
            message: `Severity: ${dbAlert.severity}%. System detected abnormal telemetry.`,
            resolution: null
          }));
          setAlerts(mapped);
        }
      } catch (e) {
        console.error("Failed to fetch alerts:", e);
      }
    };
  
    useEffect(() => {
      fetchAlerts();
    }, [token]);
  
    // Merge live anomaly logs (from WebSocket)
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
          severity: log.status.includes('Failure') ? 'CRITICAL' : 'HIGH',
          message: `Severity: ${log.anomalyScore}%. Live telemetry anomaly detected.`,
          resolution: null,
        }));
        if (newItems.length > 0) {
          return [...newItems, ...prev];
        }
        return prev;
      });
    }, [anomalyLogs]);
  
    const handleAcknowledge = (id, type) => {
      // In a full implementation, this would hit a PUT /api/alerts/:id/resolve endpoint
      const timeString = new Date().toLocaleTimeString('en-US', { hour12: false });
      const updated = alerts.map((alert) => {
        if (alert.id === id) {
          return { ...alert, resolution: { user: operatorInitials, time: timeString, status: type } };
        }
        return alert;
      });
      setAlerts(updated);
    };
  
    const handleRemove = (id) => {
      // In a full implementation, this would hit a DELETE /api/alerts/:id endpoint
      const updated = alerts.filter((alert) => alert.id !== id);
      setAlerts(updated);
    };
  
    const handleForceRefresh = () => {
      fetchAlerts();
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
                          <Text style={[styles.actionText, { color: colors.infoText }]}>Ack [WIP]</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => handleAcknowledge(alert.id, 'Resolved')}
                          style={[styles.actionBtn, { backgroundColor: colors.successLight }]}
                        >
                          <Text style={[styles.actionText, { color: colors.successText }]}>Resolve [WIP]</Text>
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

