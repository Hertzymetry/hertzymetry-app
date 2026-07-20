import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, StyleSheet, StatusBar, Platform } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { useWebSocket } from '../../../context/WebSocketContext';
import { useAuth } from '../../../context/AuthContext';
import { useDevices } from '../../../context/DeviceContext';
import { styles } from './Header.styles';

export default function Header() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { isConnected } = useWebSocket();
  const { devices, activeDevice, setActiveDevice, getDeviceLabel } = useDevices();
  const { user } = useAuth();
  const [showNodePicker, setShowNodePicker] = useState(false);

  const initials = user?.name ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase() : 'U';

  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.surface} />
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.borderLight }]}>
        {/* Left: Brand */}
        <View style={styles.brandRow}>
          <View style={styles.brandIcon}>
            <Text style={styles.brandIconText}>⚡</Text>
          </View>
          <View>
            <Text style={[styles.brandTitle, { color: colors.textPrimary }]}>Hertzymetry</Text>
            <Text style={[styles.brandSub, { color: colors.textTertiary }]}>IIoT Control Console</Text>
          </View>
        </View>

        {/* Right: Controls */}
        <View style={styles.controlRow}>
          {/* Connection Status */}
          <View style={{ alignItems: 'flex-end', marginRight: 8 }}>
            <View style={[
              styles.connectionBadge,
              isConnected
                ? { backgroundColor: colors.successLight, borderColor: colors.successBorder }
                : { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder },
            ]}>
              <View style={[styles.connectionDot, { backgroundColor: isConnected ? colors.success : colors.danger }]} />
              <Text style={[styles.connectionText, { color: isConnected ? colors.successText : colors.dangerText }]}>
                {isConnected ? 'LIVE' : 'OFF'}
              </Text>
            </View>
            <Text style={{ fontSize: 8, color: colors.textTertiary, marginTop: 2, fontWeight: 'bold' }}>
              SYNC: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </Text>
          </View>

          {/* Refresh Button */}
          <TouchableOpacity onPress={() => {}} style={[styles.iconBtn, { backgroundColor: colors.surfaceAlt, marginRight: 8 }]}>
            <Text style={styles.iconBtnText}>🔄</Text>
          </TouchableOpacity>

          {/* Theme Toggle */}
          <TouchableOpacity onPress={toggleTheme} style={[styles.iconBtn, { backgroundColor: colors.surfaceAlt, marginRight: 8 }]}>
            <Text style={styles.iconBtnText}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>

          {/* User Avatar */}
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarSmallText}>{initials}</Text>
          </View>
        </View>
      </View>

      {/* Node Selector Bar */}
      <View style={[styles.nodeBar, { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight }]}>
        <Text style={[styles.nodeLabel, { color: colors.textTertiary }]}>Active Node:</Text>
        <TouchableOpacity onPress={() => setShowNodePicker(true)} style={[styles.nodeSelector, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.nodeSelectorText, { color: colors.primaryText }]}>
            {getDeviceLabel(activeDevice) || 'Select Device'}
          </Text>
          <Text style={{ fontSize: 10, color: colors.textTertiary }}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Node Picker Modal */}
      <Modal visible={showNodePicker} transparent animationType="fade" onRequestClose={() => setShowNodePicker(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowNodePicker(false)}>
          <View style={[styles.pickerBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.pickerTitle, { color: colors.textPrimary }]}>Select Active Node</Text>
            {devices.length === 0 ? (
              <Text style={{ padding: 16, color: colors.textSecondary, textAlign: 'center' }}>No devices claimed yet.</Text>
            ) : (
              <FlatList
                data={devices}
                keyExtractor={(item) => item.serialNumber}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => { setActiveDevice(item.serialNumber); setShowNodePicker(false); }}
                    style={[styles.pickerItem, activeDevice === item.serialNumber && { backgroundColor: colors.primaryLight }]}
                  >
                    <View>
                      <Text style={[styles.pickerItemLabel, { color: colors.textPrimary }]}>{item.label}</Text>
                      <Text style={[styles.pickerItemSub, { color: colors.textTertiary }]}>{item.location}</Text>
                    </View>
                    {activeDevice === item.serialNumber && <Text style={{ fontSize: 14, color: colors.primary }}>✓</Text>}
                  </TouchableOpacity>
                )}
              />
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

