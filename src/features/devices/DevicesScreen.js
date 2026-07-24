import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, Switch, Alert } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useDevices } from '../../context/DeviceContext';
import Card from '../../components/shared/Card';
import { styles } from './DevicesScreen.styles';
import DevicesFilter from './components/DevicesFilter';
import DeviceList from './components/DeviceList';
import DeviceDetailsModal from './components/DeviceDetailsModal';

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
        <DevicesFilter 
          statusFilter={statusFilter} 
          setStatusFilter={setStatusFilter} 
          colors={colors} 
        />

        {/* Device Cards */}
        <DeviceList 
          filteredDevices={filteredDevices} 
          setSelectedDevice={setSelectedDevice} 
          colors={colors} 
        />
      </ScrollView>

      {/* Diagnostics Modal */}
      <DeviceDetailsModal 
        selectedDevice={selectedDevice}
        setSelectedDevice={setSelectedDevice}
        colors={colors}
        isAdmin={isAdmin}
        handleRemoveDevice={handleRemoveDevice}
        executeReboot={executeReboot}
        isRebooting={isRebooting}
        verboseLogging={verboseLogging}
        setVerboseLogging={setVerboseLogging}
        navigation={navigation}
      />
    </View>
  );
}


