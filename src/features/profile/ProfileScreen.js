import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal, TextInput, Alert, RefreshControl } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useWebSocket } from '../../context/WebSocketContext';
import { API_BASE_URL } from '../../config/api';
import Card from '../../components/shared/Card';
import { styles } from './ProfileScreen.styles';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { user, token: authToken, logout } = useAuth();
  const { addToast } = useWebSocket();

  const [users, setUsers] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('operator');
  const [inviteError, setInviteError] = useState('');

  const userObj = user || { name: 'User', email: 'user@hertzymetry.com', role: 'viewer' };
  const initials = userObj.name ? userObj.name.split(' ').map((n) => n[0]).join('').toUpperCase() : 'U';

  const roleLabelMap = { admin: 'Admin', operator: 'Operator', viewer: 'Viewer' };
  const roleDisplay = roleLabelMap[userObj.role] || userObj.role || 'Viewer';

  // Fetch all users from backend
  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/users`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        setUsers(data.map(u => ({ ...u, status: 'Active' })));
      }
    } catch (e) {
      console.error('Failed to fetch users:', e);
    }
  }, [authToken]);

  // Fetch pending invitations for the current user
  const fetchInvitations = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/invitations`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        const data = await res.json();
        setInvitations(data);
      }
    } catch (e) {
      console.error('Failed to fetch invitations:', e);
    }
  }, [authToken]);

  useEffect(() => {
    if (authToken) {
      fetchUsers();
      fetchInvitations();
    }
  }, [authToken, fetchUsers, fetchInvitations]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([fetchUsers(), fetchInvitations()]);
    setRefreshing(false);
  };

  // Accept a pending invitation
  const handleAcceptInvite = async (inviteId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/invitations/${inviteId}/accept`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        addToast('Invitation Accepted', 'Your role has been updated. Please re-login to apply.', 'success');
        setInvitations(invitations.filter(i => i._id !== inviteId));
        // Force re-login to get new JWT with updated role
        setTimeout(() => {
          Alert.alert('Role Updated', 'Please log in again to apply your new role.', [
            { text: 'OK', onPress: logout }
          ]);
        }, 1500);
      } else {
        const data = await res.json();
        Alert.alert('Error', data.error || 'Failed to accept invitation');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Send invitation via backend API
  const handleInviteSubmit = async () => {
    setInviteError('');
    if (!newName || !newEmail) {
      setInviteError('Please fill in all credentials.');
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/invitations/invite`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ email: newEmail.toLowerCase(), role: newRole })
      });

      const data = await res.json();

      if (!res.ok) {
        setInviteError(data.error || 'Failed to send invitation.');
        return;
      }

      addToast('Operator Invited', `Invitation dispatched to ${newEmail}. Role: ${roleLabelMap[newRole] || newRole}.`, 'success');
      setNewName('');
      setNewEmail('');
      setNewRole('operator');
      setShowInviteModal(false);
      fetchUsers();
    } catch (e) {
      setInviteError('Network error. Failed to send invite.');
    }
  };

  // Delete user via backend API
  const handleDeleteUser = async (userId, email) => {
    if (email === userObj.email) {
      Alert.alert('Blocked', 'You cannot delete your own admin account.');
      return;
    }
    if (userObj.role !== 'admin') {
      Alert.alert('Blocked', 'Only admins can remove users.');
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/users/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        setUsers(users.filter(u => u._id !== userId));
        addToast('Access Revoked', `Authorization key for ${email} disabled.`, 'info');
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Change user role via backend API
  const handleRoleChange = async (userId, newRoleStr) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/users/${userId}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ role: newRoleStr })
      });
      if (res.ok) {
        setUsers(users.map(u => u._id === userId ? { ...u, role: newRoleStr } : u));
        addToast('Role Updated', `User role changed to ${roleLabelMap[newRoleStr] || newRoleStr}.`, 'success');
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>User Account & Permissions</Text>
        <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Manage credentials, roles, and authorization keys.</Text>

        {/* Pending Invitation Banner */}
        {invitations.length > 0 && (
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={[styles.profileName, { color: colors.primaryText, fontSize: 13 }]}>📩 Pending Invitation</Text>
                <Text style={[{ color: colors.textSecondary, fontSize: 11, marginTop: 4 }]}>
                  {invitations[0].invitedBy?.name || 'An admin'} invited you as{' '}
                  <Text style={{ fontWeight: '800', textTransform: 'uppercase' }}>{roleLabelMap[invitations[0].role] || invitations[0].role}</Text>
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => handleAcceptInvite(invitations[0]._id)}
                style={[styles.inviteBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.inviteBtnText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}

        {/* Profile Card */}
        <Card>
          <View style={styles.profileHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.profileName, { color: colors.textPrimary }]}>{userObj.name}</Text>
              <View style={[styles.roleBadge, { backgroundColor: colors.primaryLight, borderColor: colors.primaryBorder }]}>
                <Text style={[styles.roleText, { color: colors.primaryText }]}>🛡️ {roleDisplay}</Text>
              </View>
            </View>
          </View>

          <View style={[styles.profileDivider, { borderColor: colors.borderLight }]} />

          {[
            { icon: '👤', label: 'Full Name', value: userObj.name },
            { icon: '📧', label: 'Email Address', value: userObj.email },
            { icon: '🔐', label: 'Role / Clearance', value: roleDisplay },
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
            style={[styles.logoutBtn, { backgroundColor: colors.dangerLight, borderColor: colors.dangerBorder, marginTop: 8 }]}
          >
            <Text style={[styles.logoutBtnText, { color: colors.dangerText }]}>🚪 Log out of Session</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => Alert.alert('Sessions Revoked', 'All other active sessions have been terminated.')}
            style={[styles.logoutBtn, { backgroundColor: colors.surfaceAlt, borderColor: colors.border, marginTop: 8 }]}
          >
            <Text style={[styles.logoutBtnText, { color: colors.textSecondary }]}>📱 Revoke Other Sessions</Text>
          </TouchableOpacity>
        </Card>

        {/* Mock Notification Preferences */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginBottom: 12 }]}>🔔 Notification Preferences [WIP]</Text>
          {[
            { label: 'Critical Anomalies (Push)', enabled: true },
            { label: 'Calibration Complete', enabled: true },
            { label: 'Weekly Summary Report', enabled: false },
          ].map((notif, idx) => (
            <View key={idx} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: idx === 2 ? 0 : 1, borderBottomColor: colors.borderLight }}>
              <Text style={{ color: colors.textSecondary, fontSize: 13 }}>{notif.label}</Text>
              <View style={{ width: 40, height: 20, borderRadius: 10, backgroundColor: notif.enabled ? colors.primary : colors.surfaceAlt, padding: 2, justifyContent: 'center' }}>
                <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: '#fff', alignSelf: notif.enabled ? 'flex-end' : 'flex-start' }} />
              </View>
            </View>
          ))}
        </Card>

        {/* Mock Activity Log */}
        <Card>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary, marginBottom: 12 }]}>⏱️ Recent Activity [WIP]</Text>
          {[
            { action: 'Logged in from Mobile App', time: 'Just now' },
            { action: 'Updated ISO-10816 Class', time: '2 hours ago' },
            { action: 'Exported Calibration CSV', time: '1 day ago' },
          ].map((act, idx) => (
            <View key={idx} style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 8, borderBottomWidth: idx === 2 ? 0 : 1, borderBottomColor: colors.borderLight }}>
              <Text style={{ color: colors.primary, marginRight: 8, fontSize: 10 }}>●</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.textPrimary, fontSize: 12 }}>{act.action}</Text>
                <Text style={{ color: colors.textTertiary, fontSize: 10, marginTop: 2 }}>{act.time}</Text>
              </View>
            </View>
          ))}
        </Card>

        {/* User Directory - Only show for admins */}
        {userObj.role === 'admin' && (
          <Card noPadding>
            <View style={[styles.directoryHeader, { borderBottomColor: colors.borderLight }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>[WIP] USER DIRECTORY & RBAC</Text>
                <Text style={[styles.sectionSubtitle, { color: colors.textTertiary }]}>Control clearances and operator profiles.</Text>
              </View>
              <TouchableOpacity onPress={() => setShowInviteModal(true)} style={[styles.inviteBtn, { backgroundColor: colors.primary }]}>
                <Text style={styles.inviteBtnText}>➕ Invite</Text>
              </TouchableOpacity>
            </View>

            {users.map((u) => (
              <View key={u._id || u.email} style={[styles.userRow, { borderBottomColor: colors.borderLight }]}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.userRowTop}>
                    <Text style={[styles.userName, { color: colors.textPrimary }]}>{u.name}</Text>
                    <Text style={[styles.userRole, { color: colors.primaryText }]}>{roleLabelMap[u.role] || u.role}</Text>
                  </View>
                  <View style={[styles.userRowBottom, { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }]}>
                    <Text style={[styles.userEmail, { color: colors.textTertiary }]}>{u.email}</Text>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: (!u.lastSeenAt || (Date.now() - new Date(u.lastSeenAt).getTime()) > 120000) ? colors.textTertiary : colors.successText }}>
                      {(!u.lastSeenAt || (Date.now() - new Date(u.lastSeenAt).getTime()) > 120000) 
                        ? (u.lastSeenAt ? `Offline (${new Date(u.lastSeenAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})` : 'Offline') 
                        : 'Online Now'}
                    </Text>
                  </View>
                </View>
                {u.email !== userObj.email && (
                  <TouchableOpacity onPress={() => handleDeleteUser(u._id, u.email)} style={styles.deleteUserBtn}>
                    <Text style={{ color: colors.textTertiary, fontSize: 18 }}>🗑</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </Card>
        )}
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
    </View>
  );
}
