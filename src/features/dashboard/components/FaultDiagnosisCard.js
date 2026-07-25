import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HEALTH_COLORS = {
  Healthy: '#10b981', // emerald-500
  Attention: '#0ea5e9', // sky-500
  Warning: '#f59e0b', // amber-500
  Critical: '#ef4444', // red-500
};

const HEALTH_ICONS = {
  Healthy: '✅',
  Attention: 'ℹ️',
  Warning: '⚠️',
  Critical: '🚨',
};

const URGENCY_STYLES = {
  critical: {
    bgLight: 'rgba(239, 68, 68, 0.1)',
    bgDark: 'rgba(239, 68, 68, 0.15)',
    border: 'rgba(239, 68, 68, 0.4)',
    badgeBg: '#ef4444',
    icon: '🔴',
  },
  high: {
    bgLight: 'rgba(245, 158, 11, 0.1)',
    bgDark: 'rgba(245, 158, 11, 0.15)',
    border: 'rgba(245, 158, 11, 0.4)',
    badgeBg: '#f59e0b',
    icon: '🟠',
  },
  medium: {
    bgLight: 'rgba(14, 165, 233, 0.1)',
    bgDark: 'rgba(14, 165, 233, 0.15)',
    border: 'rgba(14, 165, 233, 0.4)',
    badgeBg: '#0ea5e9',
    icon: '🔵',
  },
  low: {
    bgLight: 'rgba(100, 116, 139, 0.1)',
    bgDark: 'rgba(100, 116, 139, 0.15)',
    border: 'rgba(100, 116, 139, 0.4)',
    badgeBg: '#64748b',
    icon: '⚪',
  },
};

export default function FaultDiagnosisCard({ diagnosis, colors, isDark }) {
  if (!diagnosis) {
    return (
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>🔧 Fault Diagnosis</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Waiting for telemetry... The AI microservice will provide real-time fault diagnostics once data is received.
        </Text>
        <View style={styles.bufferingContainer}>
          <View style={[styles.bufferDot, { backgroundColor: '#3b82f6' }]} />
          <Text style={styles.bufferText}>Connecting to ML Engine...</Text>
        </View>
      </View>
    );
  }

  let normalizedDiagnosis = diagnosis;
  if (diagnosis && diagnosis.faultCode !== undefined) {
    const isHealthy = diagnosis.faultCode === 0;
    
    normalizedDiagnosis = {
      overallHealth: isHealthy ? 'Healthy' : (diagnosis.faultCode === 3 ? 'Critical' : 'Warning'),
      overallAction: isHealthy ? 'System operating normally' : 'Maintenance action required',
      severity: {
        rmsVelocity: undefined, 
        isDanger: diagnosis.faultCode === 3,
        isAlarm: diagnosis.faultCode !== 0 && diagnosis.faultCode !== 3
      },
      faultCount: isHealthy ? 0 : 1,
      faults: isHealthy ? [] : [{
        type: diagnosis.diagnosis,
        label: diagnosis.diagnosis,
        urgency: diagnosis.faultCode === 3 ? 'critical' : 'high',
        confidence: diagnosis.confidence,
        description: `AI Engine detected ${diagnosis.confidence}% probability of ${diagnosis.diagnosis}.`,
        action: 'Inspect equipment and verify.',
        timeEstimate: 'ASAP',
        activeFor: 'Just now',
        occurrences: 1
      }],
      peakFrequencies: []
    };
  }

  const { overallHealth, overallAction, severity, faults, peakFrequencies, faultCount } = normalizedDiagnosis;
  const healthColor = HEALTH_COLORS[overallHealth] || colors.textSecondary;
  const healthIcon = HEALTH_ICONS[overallHealth] || '❓';

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, padding: 0, overflow: 'hidden' }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.text }]}>🔧 Fault Diagnosis</Text>
          <View style={styles.healthStatus}>
            <Text style={styles.healthIcon}>{healthIcon}</Text>
            <Text style={[styles.healthText, { color: healthColor }]}>{overallHealth}</Text>
          </View>
        </View>
        <Text style={[styles.overallAction, { color: colors.textSecondary }]}>{overallAction}</Text>
      </View>

      {/* ISO 10816 Severity Bar */}
      {severity && severity.rmsVelocity !== undefined && (
        <View style={[styles.severityContainer, { borderBottomColor: colors.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)' }]}>
          <View style={styles.severityHeader}>
            <Text style={styles.severityTitle}>ISO 10816 VIBRATION SEVERITY</Text>
            <Text style={[styles.severityValue, { color: colors.text }]}>{severity.rmsVelocity} mm/s RMS</Text>
          </View>
          
          <View style={[styles.barBackground, { backgroundColor: isDark ? '#334155' : '#e2e8f0' }]}>
            <View 
              style={[
                styles.barFill, 
                { 
                  width: `${Math.min((severity.rmsVelocity / 10) * 100, 100)}%`,
                  backgroundColor: severity.isDanger ? '#ef4444' : severity.isAlarm ? '#f59e0b' : '#10b981'
                }
              ]} 
            />
          </View>
          
          <View style={styles.barLabels}>
            <Text style={[styles.barLabel, { color: '#10b981' }]}>Good</Text>
            <Text style={[styles.barLabel, { color: '#0ea5e9' }]}>Acceptable</Text>
            <Text style={[styles.barLabel, { color: '#f59e0b' }]}>Alarm</Text>
            <Text style={[styles.barLabel, { color: '#ef4444' }]}>Danger</Text>
          </View>
        </View>
      )}

      {/* Detected Faults */}
      <View style={styles.faultsContainer}>
        {faultCount === 0 ? (
          <View style={styles.noFaultsContainer}>
            <View style={styles.noFaultsIconBg}>
              <Text style={styles.noFaultsIcon}>✅</Text>
            </View>
            <View style={styles.noFaultsTextContainer}>
              <Text style={[styles.noFaultsTitle, { color: colors.text }]}>No Faults Detected</Text>
              <Text style={[styles.noFaultsDesc, { color: colors.textSecondary }]}>All vibration patterns are within normal operating parameters.</Text>
            </View>
          </View>
        ) : (
          <View style={styles.faultList}>
            <Text style={styles.faultCountText}>{faultCount} Fault{faultCount > 1 ? 's' : ''} Detected</Text>
            
            {faults.map((fault, i) => {
              const style = URGENCY_STYLES[fault.urgency] || URGENCY_STYLES.low;
              const bgCol = isDark ? style.bgDark : style.bgLight;
              
              return (
                <View key={fault.type} style={[styles.faultCard, { backgroundColor: bgCol, borderColor: style.border }]}>
                  <View style={styles.faultHeader}>
                    <View style={styles.faultTitleRow}>
                      <Text>{style.icon}</Text>
                      <Text style={[styles.faultTitle, { color: colors.text }]}>{fault.label}</Text>
                    </View>
                    <View style={[styles.confidenceBadge, { backgroundColor: style.badgeBg }]}>
                      <Text style={styles.confidenceText}>{fault.confidence}% confidence</Text>
                    </View>
                  </View>
                  
                  <Text style={[styles.faultDesc, { color: colors.textSecondary }]}>{fault.description}</Text>
                  
                  <View style={[styles.actionBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.6)', borderColor: colors.border }]}>
                    <Text style={[styles.actionTitle, { color: colors.text }]}>⚡ Recommended Action</Text>
                    <Text style={[styles.actionText, { color: colors.text }]}>{fault.action}</Text>
                  </View>
                  
                  <View style={styles.faultFooter}>
                    <Text style={styles.footerText}>⏱ {fault.timeEstimate}</Text>
                    <Text style={styles.footerText}>Active for {fault.activeFor} • {fault.occurrences} occurrence{fault.occurrences > 1 ? 's' : ''}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* Peak Frequencies Footer */}
      {peakFrequencies && peakFrequencies.length > 0 && (
        <View style={[styles.peaksContainer, { borderTopColor: colors.border, backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)' }]}>
          <Text style={styles.peaksTitle}>DOMINANT FREQUENCIES</Text>
          <View style={styles.peaksList}>
            {peakFrequencies.slice(0, 5).map((pf, i) => (
              <View key={i} style={[styles.peakBadge, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }]}>
                <Text style={[styles.peakText, { color: colors.textSecondary }]}>
                  {pf.freq} Hz ({pf.magnitude.toFixed(2)})
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  bufferingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  bufferDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#38bdf8',
    marginRight: 8,
  },
  bufferText: {
    fontSize: 12,
    color: '#94a3b8',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  healthIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  healthText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  overallAction: {
    fontSize: 14,
    marginTop: 4,
  },
  severityContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  severityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  severityTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    letterSpacing: 0.5,
  },
  severityValue: {
    fontSize: 12,
    fontFamily: 'monospace',
  },
  barBackground: {
    height: 10,
    borderRadius: 5,
    width: '100%',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 5,
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  barLabel: {
    fontSize: 10,
  },
  faultsContainer: {
    padding: 20,
  },
  noFaultsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  noFaultsIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  noFaultsIcon: {
    fontSize: 18,
  },
  noFaultsTextContainer: {
    flex: 1,
  },
  noFaultsTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  noFaultsDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  faultList: {},
  faultCountText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  faultCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  faultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  faultTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 8,
  },
  faultTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  confidenceBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  confidenceText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  faultDesc: {
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
  actionBox: {
    marginTop: 12,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  actionText: {
    fontSize: 12,
  },
  faultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  footerText: {
    fontSize: 10,
    color: '#94a3b8',
  },
  peaksContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  peaksTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94a3b8',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  peaksList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  peakBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 6,
  },
  peakText: {
    fontSize: 10,
    fontFamily: 'monospace',
  },
});
