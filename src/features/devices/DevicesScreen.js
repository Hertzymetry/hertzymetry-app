import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, Switch, Alert } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useDevices } from '../../context/DeviceContext';
import Card from '../../components/shared/Card';
import StatusBadge from '../../components/shared/StatusBadge';
import { styles } from './DevicesScreen.styles';

export default function DevicesScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const { devices, loading, releaseDevice } = useDevices();
  const isAdmin = user?.role === 'admin';
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [verboseLogging, setVerboseLogging] = useState(true);
  const [isRebooting, setIsRebooting] = useState(false);

  const filteredDevices = devices.filter((device) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      device.serialNumber.toLowerCase().includes(term) ||
      device.label.toLowerCase().includes(term) ||
      device.location.toLowerCase().includes(term);
    
    // Status mapping (since backend status is active/offline/maintenance)
    let displayStatus = device.status.charAt(0).toUpperCase() + device.status.slice(1);
    
    if (statusFilter === 'ALL') return matchesSearch;
    if (statusFilter === 'ACTIVE') return matchesSearch && displayStatus === 'Active';
    if (statusFilter === 'STANDBY') return matchesSearch && displayStatus === 'Standby';
    if (statusFilter === 'WARNING') return matchesSearch && (displayStatus === 'Warning' || displayStatus === 'Critical');
    if (statusFilter === 'OFFLINE') return matchesSearch && displayStatus === 'Offline';
    return matchesSearch;
  });

  const stats = [
    { label: 'Total Fleet Nodes', val: devices.length, emoji: '🔧', color: colors.primaryText, bg: colors.primaryLight, border: colors.primaryBorder },
    { label: 'Active Streams', val: devices.filter((d) => d.status === 'active').length, emoji: '📡', color: colors.successText, bg: colors.successLight, border: colors.successBorder },
    { label: 'Warning / Critical', val: devices.filter((d) => d.status === 'maintenance').length, emoji: '⚠️', color: colors.warningText, bg: colors.warningLight, border: colors.warningBorder },
    { label: 'Offline / Standby', val: devices.filter((d) => d.status === 'offline').length, emoji: '💤', color: colors.textSecondary, bg: colors.surfaceAlt, border: colors.border },
  ];

  const executeReboot = () => {
    setIsRebooting(true);
    setTimeout(() => {
      setIsRebooting(false);
      Alert.alert('Reboot Command', `ESP32 controller "${selectedDevice.id}" reboot command acknowledged via Over-The-Air pipeline.`);
    }, 2000);
  };

  const handleRemoveDevice = () => {
    if (!selectedDevice) return;
    Alert.alert(
      'Remove Device',
      `Are you sure you want to remove "${selectedDevice.label}"? This will reset the device WiFi credentials and reboot the hardware back into setup mode.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: async () => {
            try {
              const dev = selectedDevice;
              setSelectedDevice(null);
              await releaseDevice(dev._id);
              Alert.alert('Success', 'Device removed successfully');
            } catch (e) {
              Alert.alert('Error', e.message);
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, padding: 20 }]}>
        <View style={{ height: 40, width: '60%', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 6, marginBottom: 10 }} />
        <View style={{ height: 20, width: '40%', backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 6, marginBottom: 20 }} />
        
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {[1,2,3,4].map(i => (
            <View key={i} style={{ width: '48%', height: 100, backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 12, marginBottom: 15 }} />
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={[styles.titleSection, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
          <View>
            <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>Devices & Connected Nodes</Text>
            <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Manage and monitor hardware telemetry transmitters.</Text>
          </View>
          {isAdmin && (
            <TouchableOpacity 
              style={{ backgroundColor: colors.primary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8 }}
              onPress={() => navigation.navigate('AddDevice')}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold' }}>+ Add Device</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats Row */}
        <View style={styles.statsGrid}>
          {stats.map((item, idx) => (
            <Card key={idx} style={styles.statCard}>
              <Text style={[styles.statLabel, { color: colors.textTertiary }]}>{item.label}</Text>
              <View style={styles.statRow}>
                <Text style={[styles.statValue, { color: colors.textPrimary }]}>{item.val}</Text>
                <View style={[styles.statIconBox, { backgroundColor: item.bg, borderColor: item.border }]}>
                  <Text style={styles.statEmoji}>{item.emoji}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* Search */}
        <View style={[styles.searchBar, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={[styles.searchInput, { color: colors.textPrimary }]}
            placeholder="Search by name, ID, type..."
            placeholderTextColor={colors.textTertiary}
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <View style={styles.filterRow}>
            {['ALL', 'ACTIVE', 'STANDBY', 'WARNING', 'OFFLINE'].map((status) => (
              <TouchableOpacity
                key={status}
                onPress={() => setStatusFilter(status)}
                style={[
                  styles.filterChip,
                  statusFilter === status
                    ? { backgroundColor: colors.primary }
                    : { backgroundColor: colors.surfaceAlt },
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: statusFilter === status ? '#fff' : colors.textSecondary },
                  ]}
                >
                  {status}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Device Cards */}
        {filteredDevices.length > 0 ? (
          filteredDevices.map((device) => (
            <Card key={device._id || device.serialNumber} noPadding>
              <View style={[styles.deviceHeader, { borderBottomColor: colors.borderLight }]}>
                <View style={{ flex: 1 }}>
                  <View style={[styles.typeBadge, { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder }]}>
                    <Text style={[styles.typeText, { color: colors.primaryText }]}>SENSOR NODE</Text>
                  </View>
                  <Text style={[styles.deviceName, { color: colors.textPrimary }]}>{device.label}</Text>
                  <Text style={[styles.deviceMeta, { color: colors.textTertiary }]}>{device.serialNumber} • {device.location}</Text>
                </View>
                <StatusBadge status={device.status.charAt(0).toUpperCase() + device.status.slice(1)} size="small" />
              </View>

              <View style={styles.deviceBody}>
                <View style={styles.deviceGrid}>
                  <View style={styles.deviceField}>
                    <Text style={[styles.fieldLabel, { color: colors.textTertiary }]}>IP Address</Text>
                    <Text style={[styles.fieldValue, { color: colors.textPrimary }]}>{device.ipAddress || 'Unknown'}</Text>
                  </View>
                  <View style={styles.deviceField}>
                    <Text style={[styles.fieldLabel, { color: colors.textTertiary }]}>Signal Strength</Text>
                    <Text style={[styles.fieldValue, { color: colors.textPrimary }]}>{device.signalStrength ? `${device.signalStrength} dBm` : 'Unknown'}</Text>
                  </View>
                  <View style={styles.deviceField}>
                    <Text style={[styles.fieldLabel, { color: colors.textTertiary }]}>Sampling Rate</Text>
                    <Text style={[styles.fieldValue, { color: colors.textPrimary }]}>{device.samplingRate ? `${device.samplingRate} Hz` : 'Unknown'}</Text>
                  </View>
                  <View style={styles.deviceField}>
                    <Text style={[styles.fieldLabel, { color: colors.textTertiary }]}>Last Seen</Text>
                    <Text style={[styles.fieldValue, { color: colors.textPrimary }]}>
                      {device.lastSeenAt ? new Date(device.lastSeenAt).toLocaleTimeString() : 'Never'}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[styles.deviceFooter, { backgroundColor: colors.surfaceAlt, borderTopColor: colors.borderLight }]}>
                <Text style={[styles.firmwareText, { color: colors.textTertiary }]}>✅ Firmware {device.firmware}</Text>
                <TouchableOpacity onPress={() => setSelectedDevice(device)}>
                  <Text style={[styles.diagLink, { color: colors.primaryText }]}>Diagnostics ↗</Text>
                </TouchableOpacity>
              </View>
            </Card>
          ))
        ) : (
          <Card>
            <Text style={[styles.emptyText, { color: colors.textTertiary }]}>No devices found matching current filters.</Text>
          </Card>
        )}
      </ScrollView>

      {/* Diagnostics Modal */}
      <Modal visible={!!selectedDevice} transparent animationType="fade" onRequestClose={() => setSelectedDevice(null)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.modalHeader, { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight }]}>
              <View>
                <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>MCU Settings & Actions</Text>
                <Text style={[styles.modalSubtitle, { color: colors.textTertiary }]}>{selectedDevice?.id}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedDevice(null)}>
                <Text style={[styles.closeBtn, { color: colors.textTertiary }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={[styles.modalStats, { backgroundColor: colors.surfaceAlt, borderColor: colors.borderLight }]}>
                {selectedDevice && [
                  { label: 'IP Address', val: selectedDevice.ipAddress || 'N/A' },
                  { label: 'Heap Memory', val: selectedDevice.ramUsage ? `${selectedDevice.ramUsage} KB` : 'N/A' },
                  { label: 'Local Core Uptime', val: selectedDevice.uptime ? `${selectedDevice.uptime} mins` : 'N/A' },
                  { label: 'MCU Temperature', val: selectedDevice.mcuTemp ? `${selectedDevice.mcuTemp} °C` : 'N/A' },
                ].map((item, idx) => (
                  <View key={idx} style={[styles.modalStatItem, { borderBottomColor: colors.borderLight }]}>
                    <Text style={[styles.modalStatLabel, { color: colors.textTertiary }]}>{item.label}</Text>
                    <Text style={[styles.modalStatValue, { color: colors.textPrimary }]}>{item.val}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.toggleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.toggleTitle, { color: colors.textPrimary }]}>Verbose Console Logger</Text>
                  <Text style={[styles.toggleDesc, { color: colors.textTertiary }]}>Streams RAW stack logs to monitoring</Text>
                </View>
                <Switch
                  value={verboseLogging}
                  onValueChange={setVerboseLogging}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#fff"
                />
              </View>
            </View>

            <View style={[styles.modalFooter, { backgroundColor: colors.surfaceAlt, borderTopColor: colors.borderLight }]}>
              {isAdmin && (
                <TouchableOpacity
                  style={[styles.modalBtnDanger, { marginRight: 'auto' }]}
                  onPress={handleRemoveDevice}
                >
                  <Text style={styles.modalBtnDangerText}>🗑 Remove Device</Text>
                </TouchableOpacity>
              )}
              
              <TouchableOpacity
                style={[styles.modalBtnDanger, { opacity: isRebooting || selectedDevice?.status === 'Offline' ? 0.5 : 1 }]}
                onPress={executeReboot}
                disabled={isRebooting || selectedDevice?.status === 'Offline'}
              >
                <Text style={styles.modalBtnDangerText}>
                  {isRebooting ? '⟳ Rebooting...' : '⟳ Restart Node MCU'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: colors.primary, marginHorizontal: 8 }]}
                onPress={() => {
                  const id = selectedDevice.serialNumber;
                  setSelectedDevice(null);
                  navigation.navigate('Calibration', { deviceId: id });
                }}
              >
                <Text style={[styles.modalBtnText, { color: '#fff' }]}>⚙️ Calibrate</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { borderColor: colors.border }]}
                onPress={() => setSelectedDevice(null)}
              >
                <Text style={[styles.modalBtnText, { color: colors.textPrimary }]}>Close Window</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}


