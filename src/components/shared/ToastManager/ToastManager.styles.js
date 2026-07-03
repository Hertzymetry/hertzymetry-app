import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 90, left: 16, right: 16, zIndex: 9999, gap: 8 },
  toast: {
    flexDirection: 'row', alignItems: 'flex-start', padding: 14, borderRadius: 24, borderWidth: 1, gap: 10,
    elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8,
  },
  toastIcon: { fontSize: 18, marginTop: 1 },
  toastContent: { flex: 1 },
  toastTitle: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  toastDesc: { fontSize: 11, marginTop: 3, lineHeight: 16 },
  closeBtn: { fontSize: 14, fontWeight: '600', padding: 2 },
});
