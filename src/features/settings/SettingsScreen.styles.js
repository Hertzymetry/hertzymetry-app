import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  pageTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 3, marginBottom: 4 },

  sectionTitle: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.3, marginBottom: 12 },

  fieldGroup: { marginBottom: 14, gap: 6 },
  fieldLabel: { fontSize: 11, fontWeight: '700' },
  input: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 9, fontSize: 13, fontWeight: '700', fontFamily: 'monospace' },

  barSection: { marginTop: 8, gap: 4 },
  barBg: { height: 6, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
  barGradient: { flex: 1, borderRadius: 3 },
  barLabels: { flexDirection: 'row', justifyContent: 'space-between' },
  barLabel: { fontSize: 8, fontWeight: '800', fontFamily: 'monospace' },

  divider: { borderBottomWidth: 1, marginVertical: 16 },

  actionRow: { gap: 10 },
  adminNote: { fontSize: 10, fontWeight: '600' },
  actionRight: { flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'flex-end' },
  savedText: { fontSize: 11, fontWeight: '700' },
  saveBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  saveBtnText: { color: '#fff', fontSize: 11, fontWeight: '800' },
});
