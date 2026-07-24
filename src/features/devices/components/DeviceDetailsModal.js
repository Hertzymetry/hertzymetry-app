import React from 'react';
import { View, Text, TouchableOpacity, Modal, Switch } from 'react-native';
import { styles } from '../DevicesScreen.styles';

export default function DeviceDetailsModal({
  selectedDevice,
  setSelectedDevice,
  colors,
  isAdmin,
  handleRemoveDevice,
  executeReboot,
  isRebooting,
  verboseLogging,
  setVerboseLogging,
  navigation
}) {
  if (!selectedDevice) return null;

  return (
    <Modal visible={true} transparent animationType="fade" onRequestClose={() => setSelectedDevice(null)}>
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
              {[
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
  );
}
