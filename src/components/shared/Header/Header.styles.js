import { StyleSheet, Platform, StatusBar } from 'react-native';

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 8 : 10,
    borderBottomWidth: 1,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#0ea5e9', justifyContent: 'center', alignItems: 'center' },
  brandIconText: { fontSize: 16 },
  brandTitle: { fontSize: 14, fontWeight: '800', letterSpacing: -0.3 },
  brandSub: { fontSize: 8, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },

  controlRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  connectionBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 24, borderWidth: 1 },
  connectionDot: { width: 5, height: 5, borderRadius: 3 },
  connectionText: { fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  iconBtn: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  iconBtnText: { fontSize: 16 },
  avatarSmall: { width: 28, height: 28, borderRadius: 16, backgroundColor: '#8b5cf6', justifyContent: 'center', alignItems: 'center' },
  avatarSmallText: { color: '#fff', fontSize: 10, fontWeight: '800' },

  nodeBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 7, borderBottomWidth: 1 },
  nodeLabel: { fontSize: 10, fontWeight: '700' },
  nodeSelector: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, borderWidth: 1, flex: 1 },
  nodeSelectorText: { fontSize: 11, fontWeight: '700', flex: 1 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 28 },
  pickerBox: { borderRadius: 24, borderWidth: 1, padding: 16, maxHeight: 380, elevation: 8 },
  pickerTitle: { fontSize: 14, fontWeight: '800', marginBottom: 12 },
  pickerItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 12, borderRadius: 16, marginBottom: 2 },
  pickerItemLabel: { fontSize: 12, fontWeight: '700' },
  pickerItemSub: { fontSize: 9, marginTop: 1 },
});
