import React from 'react';
import { View, Text } from 'react-native';
import Card from '../../../components/shared/Card';
import { styles } from '../DashboardScreen.styles';

function SeverityBadge({ score, colors }) {
  if (typeof score !== 'number' || score === 0) {
    return (
      <View style={[styles.criticalBadge, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder }]}>
        <Text style={[styles.criticalBadgeText, { color: colors.dangerText }]}>CRITICAL</Text>
      </View>
    );
  }
  if (score >= 85) {
    return (
      <View style={[styles.criticalBadge, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder }]}>
        <Text style={[styles.criticalBadgeText, { color: colors.dangerText }]}>🔴 {score}%</Text>
      </View>
    );
  }
  if (score >= 60) {
    return (
      <View style={[styles.criticalBadge, { backgroundColor: colors.warningLight, borderColor: colors.warningBorder }]}>
        <Text style={[styles.criticalBadgeText, { color: colors.warningText }]}>🟠 {score}%</Text>
      </View>
    );
  }
  return (
    <View style={[styles.criticalBadge, { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder }]}>
      <Text style={[styles.criticalBadgeText, { color: colors.primaryText }]}>🟡 {score}%</Text>
    </View>
  );
}

export default function AnomalyLog({ logs, colors }) {
  return (
    <Card style={styles.logCard} noPadding>
      <View style={[styles.logHeader, { borderBottomColor: colors.borderLight }]}>
        <View>
          <Text style={[styles.chartTitle, { color: colors.textPrimary }]}>AI Anomaly Log</Text>
          <Text style={[styles.chartSubtitle, { color: colors.textTertiary }]}>Session-level anomaly events</Text>
        </View>
        {logs.length > 0 && (
          <View style={[styles.eventBadge, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder }]}>
            <Text style={[styles.eventBadgeText, { color: colors.dangerText }]}>
              {logs.length} event{logs.length !== 1 ? 's' : ''}
            </Text>
          </View>
        )}
      </View>

      {logs.length === 0 ? (
        <View style={styles.emptyLog}>
          <Text style={{ fontSize: 28 }}>🛡️</Text>
          <Text style={[styles.emptyLogText, { color: colors.textTertiary }]}>No anomalies detected this session.</Text>
        </View>
      ) : (
        logs.slice(0, 10).map((log, index) => (
          <View key={index} style={[styles.tableRow, { borderBottomColor: colors.borderLight }]}>
            <View style={styles.logLeft}>
              <View style={[styles.deviceBadge, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                <Text style={[styles.deviceBadgeText, { color: colors.textPrimary }]}>{log.deviceId}</Text>
              </View>
              <Text style={[styles.logTime, { color: colors.textSecondary }]}>
                {log.time}
              </Text>
            </View>
            <SeverityBadge score={log.anomalyScore} colors={colors} />
          </View>
        ))
      )}
    </Card>
  );
}
