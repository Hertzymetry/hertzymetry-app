import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
  const insets = useSafeAreaInsets();

  const activeDiagnosis = activeDevice ? diagnoses?.[activeDevice] : null;

  if (!activeDevice) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
        <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', justifyContent: 'center', alignItems: 'center', marginBottom: 20 }}>
          <Text style={{ fontSize: 32 }}>📡</Text>
        </View>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 10 }}>No Machine Selected</Text>
        <Text style={{ fontSize: 14, color: colors.textSecondary, textAlign: 'center', lineHeight: 22 }}>
          Please select an active IoT telemetry node from the header dropdown to view real-time diagnostics.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingLeft: Math.max(insets.left, 16), paddingRight: Math.max(insets.right, 16) }]}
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
        activeDevice={activeDevice}
      />
      <AnomalyLog logs={anomalyLogs} colors={colors} />
    </ScrollView>
  );
}
