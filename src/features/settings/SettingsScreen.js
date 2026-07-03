import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useWebSocket } from '../../context/WebSocketContext';
import Card from '../../components/shared/Card';
import { styles } from './SettingsScreen.styles';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const { addToast } = useWebSocket();

  const [thresholds, setThresholds] = useState({
    xLimit: '2.0',
    yLimit: '2.0',
    zLimit: '2.5',
    samplingInterval: '100',
    anomalyWindow: '5',
  });
  const [saved, setSaved] = useState(false);

  const getPercent = (val, max = 5.0) => {
    const num = parseFloat(val);
    if (isNaN(num)) return 0;
    return Math.min(Math.max((num / max) * 100, 0), 100);
  };

  const handleSave = () => {
    setSaved(true);
    addToast('Configuration Applied', 'Vibration limits and edge sampling parameters written to database.', 'success');
    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass = { backgroundColor: colors.surfaceAlt, borderColor: colors.border, color: colors.textPrimary };

  const axisFields = [
    { key: 'xLimit', label: 'Axis X Alert Limit (g)', color: '#ef4444' },
    { key: 'yLimit', label: 'Axis Y Alert Limit (g)', color: '#10b981' },
    { key: 'zLimit', label: 'Axis Z Alert Limit (g)', color: '#0ea5e9' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>System Settings & Tolerances</Text>
      <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>
        Configure vibration anomaly filters, thresholds, and ESP32 stream settings.
      </Text>

      <Card>
        {/* Section 1: Vibration Thresholds */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>⚠️ Vibration Thresholds (RMS)</Text>

        {axisFields.map((field) => {
          const percent = getPercent(thresholds[field.key]);
          return (
            <View key={field.key} style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>{field.label}</Text>
              <TextInput
                style={[styles.input, inputClass]}
                value={thresholds[field.key]}
                onChangeText={(val) => setThresholds((prev) => ({ ...prev, [field.key]: val }))}
                keyboardType="numeric"
              />
              <View style={styles.barSection}>
                <View style={[styles.barBg, { backgroundColor: colors.surfaceAlt }]}>
                  <View style={[styles.barFill, { width: `${percent}%` }]}>
                    <View style={[styles.barGradient, { backgroundColor: field.color, opacity: 0.7 }]} />
                  </View>
                </View>
                <View style={styles.barLabels}>
                  <Text style={[styles.barLabel, { color: colors.textTertiary }]}>0.0 g</Text>
                  <Text style={[styles.barLabel, { color: colors.textTertiary }]}>{parseFloat(thresholds[field.key]) || 0} g set</Text>
                  <Text style={[styles.barLabel, { color: colors.textTertiary }]}>5.0 g max</Text>
                </View>
              </View>
            </View>
          );
        })}

        {/* Section 2: Sampling */}
        <View style={[styles.divider, { borderColor: colors.borderLight }]} />
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>⚙️ Sampling & Logging Rules</Text>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Polling Interval (ms) ❓</Text>
          <TextInput
            style={[styles.input, inputClass]}
            value={thresholds.samplingInterval}
            onChangeText={(val) => setThresholds((prev) => ({ ...prev, samplingInterval: val }))}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Evaluation Window Size (cycles) ❓</Text>
          <TextInput
            style={[styles.input, inputClass]}
            value={thresholds.anomalyWindow}
            onChangeText={(val) => setThresholds((prev) => ({ ...prev, anomalyWindow: val }))}
            keyboardType="numeric"
          />
        </View>

        {/* Actions */}
        <View style={[styles.divider, { borderColor: colors.borderLight }]} />
        <View style={styles.actionRow}>
          <Text style={[styles.adminNote, { color: colors.textTertiary }]}>🛡️ Settings require admin privileges.</Text>
          <View style={styles.actionRight}>
            {saved && <Text style={[styles.savedText, { color: colors.successText }]}>Configuration applied!</Text>}
            <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, { backgroundColor: colors.primary }]}>
              <Text style={styles.saveBtnText}>💾 Save Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
}

