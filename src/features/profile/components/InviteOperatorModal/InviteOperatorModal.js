import React from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput } from 'react-native';
import { useTheme } from '../../../../context/ThemeContext';
import { styles } from './InviteOperatorModal.styles';

export default function InviteOperatorModal({
  showInviteModal,
  setShowInviteModal,
  inviteError,
  newName,
  setNewName,
  newEmail,
  setNewEmail,
  newRole,
  setNewRole,
  handleInviteSubmit
}) {
  const { colors } = useTheme();

  return (
    <Modal visible={showInviteModal} transparent animationType="fade" onRequestClose={() => setShowInviteModal(false)}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={[styles.modalHeader, { backgroundColor: colors.surfaceAlt, borderBottomColor: colors.borderLight }]}>
            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>➕ Invite Floor Operator</Text>
            <TouchableOpacity onPress={() => setShowInviteModal(false)}>
              <Text style={[styles.closeBtn, { color: colors.textTertiary }]}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalBody}>
            {inviteError ? (
              <View style={[styles.errorBox, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder }]}>
                <Text style={[styles.errorText, { color: colors.dangerText }]}>⚠️ {inviteError}</Text>
              </View>
            ) : null}

            <Text style={[styles.modalLabel, { color: colors.textSecondary }]}>Operator Full Name</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, color: colors.textPrimary }]}
              placeholder="e.g. Jane Doe"
              placeholderTextColor={colors.textTertiary}
              value={newName}
              onChangeText={setNewName}
            />

            <Text style={[styles.modalLabel, { color: colors.textSecondary }]}>Email Address</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, color: colors.textPrimary }]}
              placeholder="operator@company.com"
              placeholderTextColor={colors.textTertiary}
              value={newEmail}
              onChangeText={setNewEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <Text style={[styles.modalLabel, { color: colors.textSecondary }]}>Role</Text>
            <View style={styles.rolePickerRow}>
              {[
                { key: 'admin', label: 'Admin' },
                { key: 'operator', label: 'Operator' },
                { key: 'viewer', label: 'Viewer' }
              ].map((r) => (
                <TouchableOpacity
                  key={r.key}
                  onPress={() => setNewRole(r.key)}
                  style={[styles.roleOption, newRole === r.key ? { backgroundColor: colors.primary } : { backgroundColor: colors.surfaceAlt, borderColor: colors.border, borderWidth: 1 }]}
                >
                  <Text style={[styles.roleOptionText, { color: newRole === r.key ? '#fff' : colors.textSecondary }]}>{r.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={[styles.modalFooter, { backgroundColor: colors.surfaceAlt, borderTopColor: colors.borderLight }]}>
            <TouchableOpacity onPress={() => setShowInviteModal(false)} style={[styles.cancelBtn, { borderColor: colors.border }]}>
              <Text style={[styles.cancelBtnText, { color: colors.textPrimary }]}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleInviteSubmit} style={[styles.submitBtn, { backgroundColor: colors.primary }]}>
              <Text style={styles.submitBtnText}>Send Invitation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
