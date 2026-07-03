import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../DashboardScreen.styles';

export default function HealthBanner({ isAnomalous, deviceId, colors }) {
  if (isAnomalous) {
    return (
      <View style={[styles.bannerDanger, { borderColor: 'rgba(239,68,68,0.3)' }]}>
        <View style={styles.bannerIconBox}>
          <Text style={styles.bannerIcon}>⚠️</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.bannerTitle, { color: colors.dangerText }]}>CRITICAL: ANOMALY DETECTED</Text>
          <Text style={[styles.bannerDesc, { color: colors.dangerText }]}>
            Node [{deviceId}] has exceeded safe operational parameters. Immediate inspection required.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.bannerSafe, { backgroundColor: colors.successLight, borderColor: colors.successBorder }]}>
      <Text style={styles.bannerSafeIcon}>🛡️</Text>
      <Text style={[styles.bannerSafeText, { color: colors.textSecondary }]}>
        System Nominal — All nodes reporting healthy.
      </Text>
    </View>
  );
}
