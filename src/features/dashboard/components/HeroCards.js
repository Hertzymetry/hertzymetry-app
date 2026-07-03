import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import Card from '../../../components/shared/Card';
import { styles } from '../DashboardScreen.styles';

const CARD_CONFIG = [
  { label: 'X-Axis', key: 'x', color: '#ef4444' },
  { label: 'Y-Axis', key: 'y', color: '#10b981' },
  { label: 'Z-Axis', key: 'z', color: '#0ea5e9' },
];

export default function HeroCards({ latestData, dataStream, colors }) {
  const [peaks, setPeaks] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    setPeaks((prev) => ({
      x: Math.max(prev.x, Math.abs(latestData.x ?? 0)),
      y: Math.max(prev.y, Math.abs(latestData.y ?? 0)),
      z: Math.max(prev.z, Math.abs(latestData.z ?? 0)),
    }));
  }, [latestData]);

  return (
    <View style={styles.heroRow}>
      {CARD_CONFIG.map((card) => {
        const value = latestData[card.key];
        const barWidth = Math.min((Math.abs(value || 0) / 2) * 100, 100);
        return (
          <Card key={card.key} style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <View style={styles.heroLabelRow}>
                <View style={[styles.heroDot, { backgroundColor: card.color }]} />
                <Text style={[styles.heroLabel, { color: colors.textTertiary }]}>{card.label}</Text>
              </View>
            </View>
            <View style={styles.heroValueRow}>
              <Text style={[styles.heroValue, { color: colors.textPrimary }]}>
                {value?.toFixed(3) || '0.000'}
              </Text>
              <Text style={[styles.heroUnit, { color: colors.textTertiary }]}>g</Text>
            </View>
            <Text style={[styles.heroPeak, { color: colors.textTertiary }]}>
              Peak: <Text style={{ color: colors.textSecondary, fontFamily: 'monospace' }}>{peaks[card.key].toFixed(1)}</Text>
            </Text>
            <View style={[styles.heroBarBg, { backgroundColor: colors.surfaceAlt }]}>
              <View style={[styles.heroBarFill, { backgroundColor: card.color, width: `${barWidth}%`, opacity: 0.6 }]} />
            </View>
          </Card>
        );
      })}
    </View>
  );
}
