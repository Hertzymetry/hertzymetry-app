import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../../../context/ThemeContext';
import Card from '../../../../components/shared/Card';

export default function ActivityLogCard() {
  const { colors } = useTheme();

  return (
    <Card>
      <Text style={{ fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', color: colors.textPrimary, marginBottom: 12, letterSpacing: 0.5 }}>⏱️ Recent Activity [WIP]</Text>
      {[
        { action: 'Logged in from Mobile App', time: 'Just now' },
        { action: 'Updated ISO-10816 Class', time: '2 hours ago' },
        { action: 'Exported Calibration CSV', time: '1 day ago' },
      ].map((act, idx) => (
        <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8, borderBottomWidth: idx === 2 ? 0 : 1, borderBottomColor: colors.borderLight }}>
          <Text style={{ color: colors.primary, marginRight: 8, fontSize: 10 }}>●</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.textPrimary, fontSize: 12, fontWeight: '600' }}>{act.action}</Text>
            <Text style={{ color: colors.textTertiary, fontSize: 10, marginTop: 2, fontWeight: '500' }}>{act.time}</Text>
          </View>
        </View>
      ))}
    </Card>
  );
}
