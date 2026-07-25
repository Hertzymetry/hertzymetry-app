import React, { useMemo, useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import RNFS from 'react-native-fs';
import RNShare from 'react-native-share';
import { LineChart, BarChart } from 'react-native-gifted-charts';
import Card from '../../../components/shared/Card';
import { styles, CHART_WIDTH } from '../DashboardScreen.styles';

export default function WaveformChart({ dataStream, colors, isDark, lastDataTime, spectrum, activeDevice }) {
  const [tareEnabled, setTareEnabled] = useState(false);
  const [autoScale, setAutoScale] = useState(true);
  const [isStale, setIsStale] = useState(false);

  const lastDataTimeRef = useRef(lastDataTime);

  useEffect(() => {
    lastDataTimeRef.current = lastDataTime;
    if (isStale) setIsStale(false);
  }, [lastDataTime]);

  const baseline = activeDevice?.baselineProfile || { meanRmsVelocity: 0, stdDevRmsVelocity: 2.5 };
  const warningLimit = baseline.meanRmsVelocity + (3 * baseline.stdDevRmsVelocity);
  const criticalLimit = baseline.meanRmsVelocity + (4.5 * baseline.stdDevRmsVelocity);

  useEffect(() => {
    const interval = setInterval(() => {
      if (lastDataTimeRef.current && Date.now() - lastDataTimeRef.current > 6000) {
        setIsStale(true);
      } else {
        setIsStale(false);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const chartData = useMemo(() => {
    if (!dataStream.length) return { x: [], y: [], z: [] };
    return {
      x: dataStream.map((p, i) => ({ value: p.x, label: i % 10 === 0 ? p.time?.slice(-5) : '' })),
      y: dataStream.map((p, i) => ({ value: p.y, label: '' })),
      z: dataStream.map((p, i) => ({ value: tareEnabled ? p.z - 9.8 : p.z, label: '' })),
    };
  }, [dataStream, tareEnabled]);

  const spectrumData = useMemo(() => {
    if (!spectrum || !spectrum.z || !spectrum.z.length) return { x: [], y: [], z: [] };
    return {
      x: (spectrum.x || []).map((mag, i) => ({ value: mag, label: i % 4 === 0 ? (i * 16).toFixed(0) + 'Hz' : '' })),
      y: (spectrum.y || []).map((mag, i) => ({ value: mag, label: '' })),
      z: (spectrum.z || []).map((mag, i) => ({ value: mag, label: '' })),
    };
  }, [spectrum]);

  const handleExportCSV = async () => {
    const headers = 'Time,X-Axis (g),Y-Axis (g),Z-Axis (g)\n';
    const rows = dataStream.map(d => `"${d.time}",${d.x},${d.y},${d.z}`).join('\n');
    const csvContent = headers + rows;
    
    const filePath = `${RNFS.CachesDirectoryPath}/hertzymetry_waveform_${Date.now()}.csv`;

    try {
      await RNFS.writeFile(filePath, csvContent, 'utf8');
      await RNShare.open({
        url: `file://${filePath}`,
        type: 'text/csv',
        title: 'Export Waveform Data',
      });
    } catch (e) {
      if (e.message !== 'User did not share') {
        Alert.alert('Export Error', e.message);
      }
    }
  };

  return (
    <View style={{ gap: 16, marginBottom: 24 }}>
    <Card style={styles.chartCard} noPadding>
      <View style={[styles.chartHeader, { borderBottomColor: colors.borderLight }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.chartTitle, { color: colors.textPrimary }]}>Real-Time Waveform</Text>
          <Text style={[styles.chartSubtitle, { color: colors.textTertiary }]}>Live telemetry — 50 point window</Text>
        </View>
        <TouchableOpacity onPress={handleExportCSV} style={[styles.exportBtn, { borderColor: colors.border }]}>
          <Text style={[styles.exportBtnText, { color: colors.textPrimary }]}>📥 Export CSV</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.chartControls, { borderBottomColor: colors.borderLight }]}>
        <TouchableOpacity 
          onPress={() => setTareEnabled(!tareEnabled)} 
          style={[styles.controlBtn, tareEnabled ? { backgroundColor: colors.primary } : { backgroundColor: colors.surfaceAlt }]}
        >
          <Text style={[styles.controlBtnText, { color: tareEnabled ? '#fff' : colors.textPrimary }]}>
            {tareEnabled ? '⚖️ Tared (Z-9.8)' : '⚖️ Tare Gravity'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => setAutoScale(!autoScale)} 
          style={[styles.controlBtn, !autoScale ? { backgroundColor: colors.primary } : { backgroundColor: colors.surfaceAlt }]}
        >
          <Text style={[styles.controlBtnText, { color: !autoScale ? '#fff' : colors.textPrimary }]}>
            {autoScale ? '⤢ Auto-Scale' : '⤢ Fixed ±5g'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.legendRow, { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight }]}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
          <Text style={[styles.legendText, { color: colors.textTertiary }]}>X-Axis</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#10b981' }]} />
          <Text style={[styles.legendText, { color: colors.textTertiary }]}>Y-Axis</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#0ea5e9' }]} />
          <Text style={[styles.legendText, { color: colors.textTertiary }]}>Z-Axis</Text>
        </View>
      </View>

      <View style={styles.chartArea}>
        {dataStream.length > 1 ? (
          <View style={isStale ? { opacity: 0.3 } : {}}>
            <LineChart
              data={chartData.x}
              data2={chartData.y}
              data3={chartData.z}
              width={CHART_WIDTH}
              height={220}
              color1="#ef4444"
              color2="#10b981"
              color3="#0ea5e9"
              thickness={2.5}
              thickness2={2.5}
              thickness3={2.5}
              areaChart
              startFillColor="#ef4444"
              startFillColor2="#10b981"
              startFillColor3="#0ea5e9"
              startOpacity={0.2}
              endOpacity={0.0}
              hideDataPoints
              hideDataPoints2
              hideDataPoints3
              curved
              xAxisColor={colors.chartGrid}
              yAxisColor={colors.chartGrid}
              yAxisTextStyle={{ color: colors.chartTick, fontSize: 9, fontFamily: 'monospace' }}
              xAxisLabelTextStyle={{ color: colors.chartTick, fontSize: 8, fontFamily: 'monospace' }}
              backgroundColor={colors.surface}
              rulesColor={colors.chartGrid}
              noOfSections={5}
              maxValue={autoScale ? undefined : 5}
              mostNegativeValue={autoScale ? undefined : -5}
              spacing={Math.max(CHART_WIDTH / (dataStream.length || 1), 6)}
              initialSpacing={8}
              endSpacing={8}
              adjustToWidth
              isAnimated={false}
              animateOnDataChange={false}
              referenceLinesConfig={{
                strokeDashArray: [4, 4]
              }}
              referenceLines={[
                { value: warningLimit, color: '#f59e0b', thickness: 1 },
                { value: -warningLimit, color: '#f59e0b', thickness: 1 },
                { value: criticalLimit, color: '#ef4444', thickness: 1 },
                { value: -criticalLimit, color: '#ef4444', thickness: 1 }
              ]}
            />
          </View>
        ) : (
          <View style={styles.chartEmpty}>
            <Text style={[styles.chartEmptyText, { color: colors.textTertiary }]}>
              Waiting for telemetry data...
            </Text>
          </View>
        )}

        {isStale && (
          <View style={styles.staleOverlay}>
            <View style={styles.staleBox}>
              <Text style={{ fontSize: 24 }}>📡</Text>
              <View>
                <Text style={[styles.staleTitle, { color: '#60a5fa' }]}>WAITING FOR TELEMETRY</Text>
                <Text style={styles.staleDesc}>Connecting to edge device and ML service...</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </Card>

    <Card style={styles.chartCard} noPadding>
      <View style={[styles.chartHeader, { borderBottomColor: colors.borderLight }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.chartTitle, { color: colors.textPrimary }]}>Frequency Spectrum (FFT)</Text>
          <Text style={[styles.chartSubtitle, { color: colors.textTertiary }]}>Real-time X/Y/Z spectral analysis (0 - 512Hz)</Text>
        </View>
      </View>
      <View style={styles.chartArea}>
        {spectrumData.z && spectrumData.z.length > 0 ? (
          <View style={isStale ? { opacity: 0.3 } : {}}>
            <LineChart
              data={spectrumData.x}
              data2={spectrumData.y}
              data3={spectrumData.z}
              width={CHART_WIDTH}
              height={180}
              color1="#ef4444"
              color2="#10b981"
              color3="#0ea5e9"
              thickness={2}
              thickness2={2}
              thickness3={2}
              hideDataPoints
              hideDataPoints2
              hideDataPoints3
              curved
              xAxisColor={colors.chartGrid}
              yAxisColor={colors.chartGrid}
              yAxisTextStyle={{ color: colors.chartTick, fontSize: 9, fontFamily: 'monospace' }}
              xAxisLabelTextStyle={{ color: colors.chartTick, fontSize: 8, fontFamily: 'monospace' }}
              backgroundColor={colors.surface}
              rulesColor={colors.chartGrid}
              noOfSections={4}
              spacing={Math.max(CHART_WIDTH / 32, 6)}
              adjustToWidth
              isAnimated={false}
              animateOnDataChange={false}
            />
          </View>
        ) : (
          <View style={styles.chartEmpty}>
            <Text style={[styles.chartEmptyText, { color: colors.textTertiary }]}>
              Waiting for edge-computed FFT spectrum data...
            </Text>
          </View>
        )}
      </View>
    </Card>
    </View>
  );
}
