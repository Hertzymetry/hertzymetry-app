import { StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export const CHART_WIDTH = SCREEN_WIDTH - 64;

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 32 },

  // Banner
  bannerDanger: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 24, borderWidth: 1, backgroundColor: 'rgba(239,68,68,0.08)' },
  bannerIconBox: { width: 44, height: 44, borderRadius: 24, backgroundColor: 'rgba(239,68,68,0.1)', justifyContent: 'center', alignItems: 'center' },
  bannerIcon: { fontSize: 22 },
  bannerTitle: { fontSize: 13, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  bannerDesc: { fontSize: 12, marginTop: 3, lineHeight: 18 },
  bannerSafe: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 24, borderWidth: 1 },
  bannerSafeIcon: { fontSize: 16 },
  bannerSafeText: { fontSize: 13, fontWeight: '600', flex: 1 },

  // Hero Cards
  heroRow: { flexDirection: 'row', gap: 6 },
  heroCard: { flex: 1, padding: 12, borderRadius: 24 },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  heroLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  heroDot: { width: 6, height: 6, borderRadius: 8 },
  heroLabel: { fontSize: 9, fontWeight: '800', textTransform: 'uppercase' },
  heroValueRow: { flexDirection: 'row', alignItems: 'baseline', gap: 2, marginBottom: 2 },
  heroValue: { fontSize: 18, fontWeight: '800', fontFamily: 'monospace', letterSpacing: -0.5 },
  heroUnit: { fontSize: 10, fontWeight: '700' },
  heroPeak: { fontSize: 9, fontWeight: '600', marginBottom: 6 },
  heroBarBg: { height: 4, borderRadius: 2, overflow: 'hidden' },
  heroBarFill: { height: '100%', borderRadius: 2 },

  // Chart
  chartCard: { marginBottom: 0 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1 },
  chartControls: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  controlBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, flex: 1, alignItems: 'center' },
  controlBtnText: { fontSize: 10, fontWeight: '700' },
  exportBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, borderWidth: 1 },
  exportBtnText: { fontSize: 9, fontWeight: '800' },
  chartTitle: { fontSize: 13, fontWeight: '800' },
  chartSubtitle: { fontSize: 10, fontWeight: '600', marginTop: 2 },
  legendRow: { flexDirection: 'row', gap: 16, paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 8 },
  legendText: { fontSize: 9, fontWeight: '700' },
  chartArea: { padding: 12, minHeight: 250, position: 'relative' },
  chartEmpty: { height: 220, justifyContent: 'center', alignItems: 'center' },
  chartEmptyText: { fontSize: 13, fontWeight: '600' },

  // Stale overlay
  staleOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', alignItems: 'center', zIndex: 10 },
  staleBox: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: 'rgba(15,23,42,0.85)', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(100,116,139,0.4)' },
  staleTitle: { fontSize: 14, fontWeight: '800', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: 0.5 },
  staleDesc: { fontSize: 10, color: '#94a3b8', marginTop: 2 },

  // Log
  logCard: {},
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  eventBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 24, borderWidth: 1 },
  eventBadgeText: { fontSize: 10, fontWeight: '800' },
  tableRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5 },
  logLeft: { gap: 6 },
  logTime: { fontSize: 11, fontFamily: 'monospace' },
  deviceBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, borderWidth: 1 },
  deviceBadgeText: { fontSize: 10, fontWeight: '700', fontFamily: 'monospace' },
  criticalBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 24, borderWidth: 1 },
  criticalBadgeText: { fontSize: 9, fontWeight: '800', textTransform: 'uppercase' },
  emptyLog: { padding: 32, alignItems: 'center', gap: 8 },
  emptyLogText: { fontSize: 13, fontWeight: '600' },
});
