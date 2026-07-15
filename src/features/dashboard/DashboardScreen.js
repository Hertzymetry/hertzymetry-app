import React from 'react';
import { ScrollView } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useWebSocket } from '../../context/WebSocketContext';
import HealthBanner from './components/HealthBanner';
import HeroCards from './components/HeroCards';
import WaveformChart from './components/WaveformChart';
import FaultDiagnosisCard from './components/FaultDiagnosisCard';
import AnomalyLog from './components/AnomalyLog';
import { styles } from './DashboardScreen.styles';
import { useDevices } from '../../context/DeviceContext';

export default function DashboardScreen() {
  const { colors, isDark } = useTheme();
  const { latestData, dataStream, anomalyLogs, isAnomalous, lastDataTime, spectrums, diagnoses } = useWebSocket();
  const { activeDevice } = useDevices();

  const activeDiagnosis = activeDevice ? diagnoses?.[activeDevice] : null;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <HealthBanner isAnomalous={isAnomalous} deviceId={activeDevice} colors={colors} />
      <HeroCards latestData={latestData} dataStream={dataStream} colors={colors} />
      
      <FaultDiagnosisCard diagnosis={activeDiagnosis} colors={colors} isDark={isDark} />

      <WaveformChart 
        dataStream={dataStream} 
        colors={colors} 
        isDark={isDark} 
        lastDataTime={lastDataTime} 
        spectrum={activeDevice ? spectrums[activeDevice] : []}
      />
      <AnomalyLog logs={anomalyLogs} colors={colors} />
    </ScrollView>
  );
}
