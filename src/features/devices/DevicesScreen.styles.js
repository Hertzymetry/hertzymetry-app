import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  titleSection: { marginBottom: 4 },
  pageTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 3 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statCard: { width: '48%', flexGrow: 1 },
  statLabel: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', fontFamily: 'monospace' },
  statIconBox: { padding: 6, borderRadius: 16, borderWidth: 1 },
  statEmoji: { fontSize: 16 },

  searchBar: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 24, paddingHorizontal: 12, height: 40 },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 12, fontWeight: '600' },

  filterScroll: { marginBottom: 4 },
  filterRow: { flexDirection: 'row', gap: 6, paddingVertical: 2 },
  filterChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  filterChipText: { fontSize: 10, fontWeight: '800' },

  deviceHeader: { padding: 14, borderBottomWidth: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  typeBadge: { alignSelf: 'flex-start', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 24, borderWidth: 1, marginBottom: 6 },
  typeText: { fontSize: 8, fontWeight: '800', textTransform: 'uppercase', fontFamily: 'monospace', letterSpacing: 0.5 },
  deviceName: { fontSize: 13, fontWeight: '800' },
  deviceMeta: { fontSize: 9, fontWeight: '700', fontFamily: 'monospace', marginTop: 2 },

  deviceBody: { padding: 14 },
  deviceGrid: { gap: 8 },
  deviceField: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(150,150,150,0.05)', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12 },
  fieldLabel: { fontSize: 10, fontWeight: '600' },
  fieldValue: { fontSize: 11, fontWeight: '800', fontFamily: 'monospace' },

  deviceFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderTopWidth: 1 },
  firmwareText: { fontSize: 9, fontWeight: '700' },
  diagLink: { fontSize: 11, fontWeight: '800' },

  emptyText: { textAlign: 'center', paddingVertical: 20, fontSize: 13, fontWeight: '600' },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalBox: { borderRadius: 32, borderWidth: 1, overflow: 'hidden', elevation: 10 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  modalTitle: { fontSize: 13, fontWeight: '800' },
  modalSubtitle: { fontSize: 10, fontFamily: 'monospace', marginTop: 2 },
  closeBtn: { fontSize: 18, fontWeight: '600', padding: 4 },
  modalBody: { padding: 18, gap: 16 },
  modalStats: { padding: 16, borderRadius: 24, borderWidth: 1, gap: 12 },
  modalStatItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 0.5, paddingBottom: 8 },
  modalStatLabel: { fontSize: 11, fontWeight: '600' },
  modalStatValue: { fontSize: 12, fontWeight: '800', fontFamily: 'monospace' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  toggleTitle: { fontSize: 12, fontWeight: '800' },
  toggleDesc: { fontSize: 9, marginTop: 1 },
  modalFooter: { padding: 16, gap: 10, borderTopWidth: 1 },
  modalBtn: { paddingVertical: 12, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  modalBtnText: { fontSize: 12, fontWeight: '800' },
  modalBtnDanger: { paddingVertical: 12, borderRadius: 16, backgroundColor: '#f43f5e', alignItems: 'center' },
  modalBtnDangerText: { fontSize: 12, fontWeight: '800', color: '#fff' },
});
