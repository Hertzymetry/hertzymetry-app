import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  pageTitle: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  pageSubtitle: { fontSize: 12, marginTop: 3, marginBottom: 4 },

  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 8 },
  avatar: { width: 56, height: 56, borderRadius: 32, backgroundColor: '#8b5cf6', justifyContent: 'center', alignItems: 'center', elevation: 4, shadowColor: '#8b5cf6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  profileName: { fontSize: 16, fontWeight: '800' },
  roleBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 24, borderWidth: 1, marginTop: 4 },
  roleText: { fontSize: 10, fontWeight: '800' },

  profileDivider: { borderBottomWidth: 1, marginVertical: 12 },

  profileField: { marginBottom: 10, gap: 4 },
  profileFieldLabel: { fontSize: 10, fontWeight: '700' },
  profileFieldBox: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1 },
  profileFieldValue: { fontSize: 12, fontWeight: '700' },

  profileBtn: { paddingVertical: 10, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginBottom: 8 },
  profileBtnText: { fontSize: 11, fontWeight: '800' },
  logoutBtn: { paddingVertical: 10, borderRadius: 16, borderWidth: 1, alignItems: 'center' },
  logoutBtnText: { fontSize: 11, fontWeight: '800' },

  directoryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 14, borderBottomWidth: 1 },
  sectionTitle: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.3 },
  sectionSubtitle: { fontSize: 9, marginTop: 2 },
  inviteBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  inviteBtnText: { color: '#fff', fontSize: 10, fontWeight: '800' },

  userRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 0.5, gap: 12 },
  userRowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userRowBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  userName: { fontSize: 13, fontWeight: '800' },
  userEmail: { fontSize: 10, fontFamily: 'monospace' },
  userRole: { fontSize: 10, fontWeight: '800', fontFamily: 'monospace' },
  userStatusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, borderWidth: 1 },
  userStatusText: { fontSize: 8, fontWeight: '800', textTransform: 'uppercase' },
  deleteUserBtn: { padding: 4, paddingLeft: 8 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalBox: { borderRadius: 32, borderWidth: 1, overflow: 'hidden', elevation: 10 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottomWidth: 1 },
  modalTitle: { fontSize: 13, fontWeight: '800' },
  closeBtn: { fontSize: 18, padding: 4 },
  modalBody: { padding: 16, gap: 8 },
  errorBox: { padding: 10, borderRadius: 16, borderWidth: 1, marginBottom: 4 },
  errorText: { fontSize: 11, fontWeight: '700' },
  modalLabel: { fontSize: 10, fontWeight: '700', marginTop: 4 },
  modalInput: { borderWidth: 1, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, fontSize: 12, fontWeight: '600' },
  rolePickerRow: { flexDirection: 'row', gap: 6 },
  roleOption: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, flex: 1, alignItems: 'center' },
  roleOptionText: { fontSize: 11, fontWeight: '800' },
  modalFooter: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, padding: 14, borderTopWidth: 1 },
  cancelBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16, borderWidth: 1 },
  cancelBtnText: { fontSize: 11, fontWeight: '800' },
  submitBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 },
  submitBtnText: { color: '#fff', fontSize: 11, fontWeight: '800' },
});
