import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useWebSocket } from '../../context/WebSocketContext';
import Card from '../../components/shared/Card';
import { styles } from './ProfileScreen.styles';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, logout } = useAuth();
  const { addToast } = useWebSocket();

  const [users, setUsers] = useState([]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Operator');
  const [inviteError, setInviteError] = useState('');

  const userObj = user || { name: 'User', email: 'user@hertzymetry.com' };
  const initials = userObj.name ? userObj.name.split(' ').map((n) => n[0]).join('').toUpperCase() : 'U';

  useEffect(() => {
    (async () => {
      const cached = await AsyncStorage.getItem('rbac_users');
      if (cached) {
        setUsers(JSON.parse(cached));
      } else {
        const defaults = [
          { email: 'saiyyadzaki@hertzymetry.com', name: 'Saiyyad Zaki', role: 'Admin', status: 'Active' },
          { email: 'janedoe@hertzymetry.com', name: 'Jane Doe', role: 'Operator', status: 'Active' },
          { email: 'mikemiller@hertzymetry.com', name: 'Mike Miller', role: 'Viewer', status: 'Active' },
          { email: 'davedavis@hertzymetry.com', name: 'Dave Davis', role: 'Viewer', status: 'Pending' },
        ];
        setUsers(defaults);
        await AsyncStorage.setItem('rbac_users', JSON.stringify(defaults));
      }
    })();
  }, []);

  const handleInviteSubmit = () => {
    setInviteError('');
    if (!newName || !newEmail) {
      setInviteError('Please fill in all credentials.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === newEmail.toLowerCase())) {
      setInviteError('Operator with this email already exists.');
      return;
    }
    const newUser = { email: newEmail.toLowerCase(), name: newName, role: newRole, status: 'Pending' };
    const updated = [...users, newUser];
    setUsers(updated);
    AsyncStorage.setItem('rbac_users', JSON.stringify(updated));
    addToast('Operator Invited', `Invitation dispatched to ${newEmail}. Role: ${newRole}.`, 'success');
    setNewName('');
    setNewEmail('');
    setNewRole('Operator');
    setShowInviteModal(false);
  };

  const handleDeleteUser = (email) => {
    if (email === userObj.email) {
      Alert.alert('Blocked', 'You cannot delete your own admin account.');
      return;
    }
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    AsyncStorage.setItem('rbac_users', JSON.stringify(updated));
    addToast('Access Revoked', `Authorization key for ${email} disabled.`, 'info');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>User Account & Permissions</Text>
        <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Manage credentials, roles, and authorization keys.</Text>

        {/* Profile Card */}
        <Card>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.profileName, { color: colors.textPrimary }]}>{userObj.name}</Text>
              <View style={[styles.roleBadge, { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder }]}>
                <Text style={[styles.roleText, { color: colors.primaryText }]}>🛡️ System Administrator</Text>
              </View>
            </View>
          </View>

          <View style={[styles.profileDivider, { borderColor: colors.borderLight }]} />

          {[
            { icon: '👤', label: 'Full Name', value: userObj.name },
            { icon: '📧', label: 'Email Address', value: userObj.email },
            { icon: '🔐', label: 'Security Clearance', value: 'Admin (Level 4)' },
            { icon: '📅', label: 'Account Created', value: '2026-06-19' },
          ].map((item, idx) => (
            <View key={idx} style={styles.profileField}>
              <Text style={[styles.profileFieldLabel, { color: colors.textTertiary }]}>{item.icon} {item.label}</Text>
              <View style={[styles.profileFieldBox, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
                <Text style={[styles.profileFieldValue, { color: colors.textPrimary }]}>{item.value}</Text>
              </View>
            </View>
          ))}

          <View style={[styles.profileDivider, { borderColor: colors.borderLight }]} />

          <TouchableOpacity
            onPress={() => Alert.alert('Password Reset', 'Credentials reset request registered.')}
            style={[styles.profileBtn, { borderColor: colors.border }]}
          >
            <Text style={[styles.profileBtnText, { color: colors.textPrimary }]}>🔒 Reset Password</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={logout}
            style={[styles.logoutBtn, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder }]}
          >
            <Text style={[styles.logoutBtnText, { color: colors.dangerText }]}>🚪 Log out of Session</Text>
          </TouchableOpacity>
        </Card>

        {/* User Directory */}
        <Card noPadding>
          <View style={[styles.directoryHeader, { borderBottomColor: colors.borderLight }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>USER DIRECTORY & RBAC</Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textTertiary }]}>Control clearances and operator profiles.</Text>
            </View>
            <TouchableOpacity onPress={() => setShowInviteModal(true)} style={[styles.inviteBtn, { backgroundColor: colors.primary }]}>
              <Text style={styles.inviteBtnText}>➕ Invite</Text>
            </TouchableOpacity>
          </View>

          {users.map((u) => (
            <View key={u.email} style={[styles.userRow, { borderBottomColor: colors.borderLight }]}>
              <View style={{ flex: 1, gap: 4 }}>
                <View style={styles.userRowTop}>
                  <Text style={[styles.userName, { color: colors.textPrimary }]}>{u.name}</Text>
                  <Text style={[styles.userRole, { color: colors.primaryText }]}>{u.role}</Text>
                </View>
                <View style={styles.userRowBottom}>
                  <Text style={[styles.userEmail, { color: colors.textTertiary }]}>{u.email}</Text>
                  <View style={[
                    styles.userStatusBadge,
                    u.status === 'Active'
                      ? { backgroundColor: colors.successLight, borderColor: colors.successBorder }
                      : { backgroundColor: colors.warningLight, borderColor: colors.warningBorder },
                  ]}>
                    <Text style={[styles.userStatusText, { color: u.status === 'Active' ? colors.successText : colors.warningText }]}>
                      {u.status}
                    </Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity onPress={() => handleDeleteUser(u.email)} style={styles.deleteUserBtn}>
                <Text style={{ color: colors.textTertiary, fontSize: 18 }}>🗑</Text>
              </TouchableOpacity>
            </View>
          ))}
        </Card>
      </ScrollView>

      {/* Invite Modal */}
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
                {['Admin', 'Operator', 'Viewer'].map((r) => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setNewRole(r)}
                    style={[styles.roleOption, newRole === r ? { backgroundColor: colors.primary } : { backgroundColor: colors.surfaceAlt, borderColor: colors.border, borderWidth: 1 }]}
                  >
                    <Text style={[styles.roleOptionText, { color: newRole === r ? '#fff' : colors.textSecondary }]}>{r}</Text>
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
    </View>
  );
}

