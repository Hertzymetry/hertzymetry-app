import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Card from '../../../components/shared/Card';
import StatusBadge from '../../../components/shared/StatusBadge';
import { styles } from '../DevicesScreen.styles';

export default function DeviceList({ filteredDevices, setSelectedDevice, colors }) {
  if (filteredDevices.length === 0) {
    return (
      <Card>
        <Text style={[styles.emptyText, { color: colors.textTertiary }]}>No devices found matching current filters.</Text>
      </Card>
    );
  }

  return filteredDevices.map((device) => (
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
  ));
}
