import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 32 },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  pageTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 3 },
  refreshBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  refreshBtnText: { fontSize: 10, fontWeight: '800' },

  filterRow: { flexDirection: 'row', gap: 6, paddingVertical: 2 },
  filterChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  filterChipText: { fontSize: 10, fontWeight: '800' },

  alertContainer: { padding: 14, gap: 10 },
  alertHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  alertHeaderLeft: { gap: 2 },
  alertTime: { fontSize: 10, fontFamily: 'monospace', fontWeight: '600' },
  alertDevice: { fontSize: 14, fontWeight: '800' },
  severityBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 16, borderWidth: 1 },
  severityText: { fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  
  alertBody: { gap: 4 },
  alertStatus: { fontSize: 11, fontWeight: '800' },
  alertMessage: { fontSize: 12, lineHeight: 18 },
  
  alertFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 4, borderTopWidth: 0.5, borderTopColor: 'rgba(150,150,150,0.2)', paddingTop: 10 },
  resolutionContainer: { flex: 1, paddingRight: 10 },
  resolutionRow: { gap: 2 },
  resolutionText: { fontSize: 10, fontWeight: '800' },
  resolutionMeta: { fontSize: 9, fontFamily: 'monospace' },
  awaitingText: { fontSize: 11, fontWeight: '800' },

  actionCol: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  actionBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12 },
  actionBtnText: { fontSize: 10, fontWeight: '800' },
  deleteBtn: { padding: 4, marginLeft: 4 },

  emptyText: { textAlign: 'center', paddingVertical: 20, fontSize: 13, fontWeight: '600' },
});
