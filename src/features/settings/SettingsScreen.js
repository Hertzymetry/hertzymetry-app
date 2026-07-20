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
    aiSensitivity: '3',
    machineClass: 'Class II',
    samplingInterval: '100',
    anomalyWindow: '5',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    addToast('Configuration Applied', 'Vibration limits and edge sampling parameters written to database.', 'success');
    setTimeout(() => setSaved(false), 3000);
  };

  const inputClass = { backgroundColor: colors.surfaceAlt, borderColor: colors.border, color: colors.textPrimary };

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
        {/* Section 1: AI Anomaly & Calibration Models */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>⚠️ AI Anomaly \u0026 Calibration Models</Text>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>AI Sensitivity (Sigma \u03c3)</Text>
          <TextInput
            style={[styles.input, inputClass]}
            value={thresholds.aiSensitivity}
            onChangeText={(val) => setThresholds((prev) => ({ ...prev, aiSensitivity: val }))}
            placeholder="e.g. 3"
            placeholderTextColor={colors.textTertiary}
            keyboardType="numeric"
          />
          <Text style={{ fontSize: 10, color: colors.textTertiary, marginTop: 4 }}>Controls deviation from baseline (1-5)</Text>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>ISO-10816 Machine Class</Text>
          <TextInput
            style={[styles.input, inputClass]}
            value={thresholds.machineClass}
            onChangeText={(val) => setThresholds((prev) => ({ ...prev, machineClass: val }))}
            placeholder="e.g. Class II"
            placeholderTextColor={colors.textTertiary}
          />
          <Text style={{ fontSize: 10, color: colors.textTertiary, marginTop: 4 }}>Sets absolute safety cutoff limits.</Text>
        </View>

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
              <Text style={styles.saveBtnText}>💾 Save Settings [WIP]</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
}

