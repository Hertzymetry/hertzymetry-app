import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import RNShare from 'react-native-share';
import { useTheme } from '../../context/ThemeContext';
import Card from '../../components/shared/Card';
import { styles } from './AnalyticsScreen.styles';
import { BarChart, LineChart } from 'react-native-gifted-charts';
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - 72;

const DATASETS = {
  '24h': [
    { time: '08:00', vibration: 1.15, anomalyScore: 12, anomaly: false },
    { time: '10:00', vibration: 1.20, anomalyScore: 15, anomaly: false },
    { time: '12:00', vibration: 1.85, anomalyScore: 45, anomaly: false },
    { time: '14:00', vibration: 2.95, anomalyScore: 88, anomaly: true },
    { time: '16:00', vibration: 2.10, anomalyScore: 68, anomaly: false },
    { time: '18:00', vibration: 1.45, anomalyScore: 22, anomaly: false },
    { time: '20:00', vibration: 1.25, anomalyScore: 18, anomaly: false },
  ],
  '7d': [
    { time: '06/13', vibration: 1.20, anomalyScore: 15, anomaly: false },
    { time: '06/14', vibration: 1.42, anomalyScore: 28, anomaly: false },
    { time: '06/15', vibration: 2.35, anomalyScore: 82, anomaly: true },
    { time: '06/16', vibration: 1.55, anomalyScore: 34, anomaly: false },
    { time: '06/17', vibration: 2.84, anomalyScore: 91, anomaly: true },
    { time: '06/18', vibration: 2.45, anomalyScore: 78, anomaly: false },
    { time: '06/19', vibration: 1.90, anomalyScore: 42, anomaly: false },
  ],
  '30d': [
    { time: 'Wk 1', vibration: 1.18, anomalyScore: 18, anomaly: false },
    { time: 'Wk 2', vibration: 1.35, anomalyScore: 24, anomaly: false },
    { time: 'Wk 3', vibration: 2.55, anomalyScore: 86, anomaly: true },
    { time: 'Wk 4', vibration: 1.82, anomalyScore: 45, anomaly: false },
  ],
};

export default function AnalyticsScreen() {
  const { colors, isDark } = useTheme();
  const [timeRange, setTimeRange] = useState('7d');

  const chartData = DATASETS[timeRange];

  const lineData = useMemo(() => {
    return chartData.map((d) => ({
      value: d.vibration,
      label: d.time,
      dataPointColor: d.anomaly ? '#ef4444' : '#0ea5e9',
      dataPointRadius: d.anomaly ? 6 : 4,
    }));
  }, [chartData]);

  const barData = useMemo(() => {
    return chartData.map((d) => ({
      value: d.anomalyScore,
      label: d.time,
      frontColor: isDark ? 'rgba(91,33,182,0.5)' : 'rgba(192,132,252,0.4)',
    }));
  }, [chartData, isDark]);

  const handleExportCSV = async () => {
    const headers = 'Timestamp,Vibration RMS (mm/s),AI Anomaly Score (%),Status\n';
    const rows = chartData.map((d) =>
      `"${d.time}",${d.vibration},${d.anomalyScore},"${d.anomaly ? 'Anomalous' : 'Healthy'}"`
    ).join('\n');
    const csvContent = headers + rows;

    const filePath = `${RNFS.CachesDirectoryPath}/hertzymetry_analytics_${timeRange}.csv`;

    try {
      await RNFS.writeFile(filePath, csvContent, 'utf8');
      await RNShare.open({
        url: `file://${filePath}`,
        type: 'text/csv',
        title: `Export Analytics (${timeRange})`,
      });
    } catch (e) {
      if (e.message !== 'User did not share') {
        Alert.alert('Export Error', e.message);
      }
    }
  };

  const kpis = [
    { title: 'Peak Vibration RMS', val: '2.84 mm/s', desc: 'Recorded on 06/17', emoji: '📈', color: colors.primaryText, bg: colors.primaryLight, border: colors.primaryBorder },
    { title: 'Total Running Hours', val: '1,420 hrs', desc: '98.2% Availability', emoji: '🕐', color: colors.infoText, bg: colors.infoLight, border: colors.infoBorder },
    { title: 'MTBF (Avg)', val: '380 hrs', desc: 'Mean Time Between Failures', emoji: '🛡️', color: colors.successText, bg: colors.successLight, border: colors.successBorder },
    { title: 'AI Anomaly Events', val: '2', desc: 'Detected in selected range', emoji: '🚨', color: colors.dangerText, bg: colors.dangerLight, border: colors.dangerBorder },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* WIP Banner */}
      <View style={{ backgroundColor: 'rgba(14,165,233,0.1)', borderColor: 'rgba(14,165,233,0.3)', borderWidth: 1, padding: 12, borderRadius: 8, marginBottom: 16 }}>
        <Text style={{ fontSize: 13, fontWeight: 'bold', color: isDark ? '#38bdf8' : '#0284c7', marginBottom: 4 }}>
          [WORK IN PROGRESS] Simulated Analytics
        </Text>
        <Text style={{ fontSize: 11, color: isDark ? '#bae6fd' : '#0369a1' }}>
          This module visualizes mock telemetry. Live timeseries aggregation is pending.
        </Text>
      </View>

      {/* Header */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>Machine Analytics & Insights</Text>
          <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Aggregated historical telemetry and RUL forecasting.</Text>
        </View>
      </View>

      {/* Time Range + Export */}
      <View style={styles.controlRow}>
        <View style={[styles.timePicker, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {[{ id: '24h', label: '24h' }, { id: '7d', label: '7 Days' }, { id: '30d', label: '30 Days' }].map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => setTimeRange(p.id)}
              style={[styles.timeBtn, timeRange === p.id && { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.timeBtnText, { color: timeRange === p.id ? '#fff' : colors.textSecondary }]}>{p.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity onPress={handleExportCSV} style={[styles.exportBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.exportBtnText, { color: colors.textPrimary }]}>📥 Export CSV</Text>
        </TouchableOpacity>
      </View>

      {/* KPI Cards */}
      <View style={styles.kpiGrid}>
        {kpis.map((kpi, idx) => (
          <Card key={idx} style={styles.kpiCard}>
            <View style={styles.kpiHeader}>
              <Text style={[styles.kpiLabel, { color: colors.textTertiary }]}>[WIP] {kpi.title}</Text>
              <View style={[styles.kpiIcon, { backgroundColor: kpi.bg, borderColor: kpi.border }]}>
                <Text style={styles.kpiEmoji}>{kpi.emoji}</Text>
              </View>
            </View>
            <Text style={[styles.kpiValue, { color: colors.textPrimary }]}>{kpi.val}</Text>
            <Text style={[styles.kpiDesc, { color: colors.textTertiary }]}>{kpi.desc}</Text>
          </Card>
        ))}
      </View>

      {/* Chart */}
      <Card noPadding>
        <View style={[styles.chartHeader, { borderBottomColor: colors.borderLight }]}>
          <Text style={[styles.chartTitle, { color: colors.textPrimary }]}>[WIP] AI Anomaly Overlay & Vibration Trends</Text>
          <Text style={[styles.chartSubtitle, { color: colors.textTertiary }]}>Vibration amplitude vs Isolation Forest anomaly score</Text>
        </View>

        {/* Legend */}
        <View style={[styles.legendRow, { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight }]}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#0ea5e9' }]} />
            <Text style={[styles.legendText, { color: colors.textTertiary }]}>Vibration</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#a78bfa' }]} />
            <Text style={[styles.legendText, { color: colors.textTertiary }]}>Anomaly Score</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
            <Text style={[styles.legendText, { color: colors.textTertiary }]}>Flagged</Text>
          </View>
        </View>

        <View style={styles.chartArea}>
          <BarChart
            data={barData}
            width={CHART_WIDTH}
            height={220}
            barWidth={24}
            spacing={Math.max((CHART_WIDTH - barData.length * 24) / barData.length, 12)}
            noOfSections={5}
            maxValue={100}
            xAxisColor={colors.chartGrid}
            yAxisColor={colors.chartGrid}
            yAxisTextStyle={{ color: colors.chartTick, fontSize: 9, fontFamily: 'monospace' }}
            xAxisLabelTextStyle={{ color: colors.chartTick, fontSize: 8 }}
            backgroundColor={colors.surface}
            rulesColor={colors.chartGrid}
            roundedTop
            isAnimated
            showReferenceLine1
            referenceLine1Position={80}
            referenceLine1Config={{
              color: '#ef4444',
              dashWidth: 4,
              dashGap: 4,
              thickness: 1,
            }}
            yAxisSuffix="%"
            initialSpacing={10}
            endSpacing={10}
            lineData={lineData}
            lineConfig={{
              color: '#0ea5e9',
              thickness: 2.5,
              curved: true,
              dataPointsColor: '#0ea5e9',
              dataPointsRadius: 4,
              isSecondary: true,
            }}
            secondaryYAxis={{
              maxValue: 4,
              noOfSections: 4,
              yAxisColor: colors.chartGrid,
              yAxisTextStyle: { color: colors.chartTick, fontSize: 9, fontFamily: 'monospace' },
            }}
          />
        </View>
      </Card>
    </ScrollView>
  );
}

