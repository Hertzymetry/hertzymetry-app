import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../../context/ThemeContext';
import Card from '../../../../components/shared/Card';

export default function NotificationPreferencesCard() {
  const { colors } = useTheme();

  return (
    <Card>
      <Text style={{ fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', color: colors.textPrimary, marginBottom: 12, letterSpacing: 0.5 }}>🔔 Notification Preferences [WIP]</Text>
      {[
        { label: 'Critical Anomalies (Push)', enabled: true },
        { label: 'Calibration Complete', enabled: true },
        { label: 'Weekly Summary Report', enabled: false },
      ].map((notif, idx) => (
        <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: idx === 2 ? 0 : 1, borderBottomColor: colors.borderLight }}>
          <Text style={{ color: colors.textSecondary, fontSize: 13, fontWeight: '600' }}>{notif.label}</Text>
          <View style={{ width: 40, height: 20, borderRadius: 10, backgroundColor: notif.enabled ? colors.primary : colors.surfaceAlt, padding: 2, justifyContent: 'center' }}>
            <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: '#fff', alignSelf: notif.enabled ? 'flex-end' : 'flex-start' }} />
          </View>
        </View>
      ))}
    </Card>
  );
}
