import React from 'react';
import { ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useWebSocket } from '../../context/WebSocketContext';
import HealthBanner from './components/HealthBanner';
import HeroCards from './components/HeroCards';
import WaveformChart from './components/WaveformChart';
import AnomalyLog from './components/AnomalyLog';
import { styles } from './DashboardScreen.styles';

export default function DashboardScreen() {
  const { colors, isDark } = useTheme();
  const { latestData, dataStream, anomalyLogs, isAnomalous, activeNode, lastDataTime } = useWebSocket();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <HealthBanner isAnomalous={isAnomalous} deviceId={activeNode} colors={colors} />
      <HeroCards latestData={latestData} dataStream={dataStream} colors={colors} />
      <WaveformChart dataStream={dataStream} colors={colors} isDark={isDark} lastDataTime={lastDataTime} />
      <AnomalyLog logs={anomalyLogs} colors={colors} />
    </ScrollView>
  );
}
