import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../context/ThemeContext';
import { styles } from './StatusBadge.styles';

export default function StatusBadge({ status, size = 'normal' }) {
  const { colors } = useTheme();

  const statusStyles = {
    Active: { bg: colors.successLight, border: colors.successBorder, text: colors.successText, dot: colors.success },
    Standby: { bg: colors.warningLight, border: colors.warningBorder, text: colors.warningText, dot: colors.warning },
    Warning: { bg: colors.warningLight, border: colors.warningBorder, text: colors.warningText, dot: colors.warning },
    Critical: { bg: colors.dangerLight, border: colors.dangerBorder, text: colors.dangerText, dot: colors.danger },
    Offline: { bg: colors.surfaceAlt, border: colors.border, text: colors.textSecondary, dot: colors.textTertiary },
  };

  const s = statusStyles[status] || statusStyles.Offline;
  const isSmall = size === 'small';

  return (
    <View style={[styles.badge, { backgroundColor: s.bg, borderColor: s.border }, isSmall && styles.badgeSmall]}>
      <View style={[styles.dot, { backgroundColor: s.dot }, isSmall && styles.dotSmall]} />
      <Text style={[styles.text, { color: s.text }, isSmall && styles.textSmall]}>{status}</Text>
    </View>
  );
}

