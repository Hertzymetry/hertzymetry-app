import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 32 },

  headerRow: { flexDirection: 'row', alignItems: 'flex-start' },
  pageTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 3 },

  controlRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  timePicker: { flexDirection: 'row', borderRadius: 16, borderWidth: 1, padding: 3, flex: 1 },
  timeBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, flex: 1, alignItems: 'center' },
  timeBtnText: { fontSize: 10, fontWeight: '800' },
  exportBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1 },
  exportBtnText: { fontSize: 10, fontWeight: '800' },

  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  kpiCard: { width: '48%', flexGrow: 1 },
  kpiHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  kpiLabel: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, flex: 1 },
  kpiIcon: { padding: 4, borderRadius: 12, borderWidth: 1 },
  kpiEmoji: { fontSize: 14 },
  kpiValue: { fontSize: 18, fontWeight: '800', fontFamily: 'monospace' },
  kpiDesc: { fontSize: 10, marginTop: 3 },

  chartHeader: { padding: 14, borderBottomWidth: 1 },
  chartTitle: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.3 },
  chartSubtitle: { fontSize: 9, marginTop: 3 },
  legendRow: { flexDirection: 'row', gap: 14, paddingHorizontal: 14, paddingVertical: 6, borderBottomWidth: 1 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  legendDot: { width: 7, height: 7, borderRadius: 8 },
  legendText: { fontSize: 9, fontWeight: '700' },
  chartArea: { padding: 12, paddingRight: 4 },
});
