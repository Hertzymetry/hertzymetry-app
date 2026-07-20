import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useWebSocket } from '../../context/WebSocketContext';
import { API_BASE_URL } from '../../config/api';
import Card from '../../components/shared/Card';
import { styles } from './ProfileScreen.styles';

import UserProfileCard from './components/UserProfileCard/UserProfileCard';
import NotificationPreferencesCard from './components/NotificationPreferencesCard/NotificationPreferencesCard';
import ActivityLogCard from './components/ActivityLogCard/ActivityLogCard';
import UserDirectoryCard from './components/UserDirectoryCard/UserDirectoryCard';
import InviteOperatorModal from './components/InviteOperatorModal/InviteOperatorModal';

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

  const handleAcceptInvite = async (inviteId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/invitations/${inviteId}/accept`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (res.ok) {
        addToast('Invitation Accepted', 'Your role has been updated. Please re-login to apply.', 'success');
        setInvitations(invitations.filter(i => i._id !== inviteId));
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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
      >
        <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>User Account & Permissions</Text>
        <Text style={[styles.pageSubtitle, { color: colors.textSecondary }]}>Manage credentials, roles, and authorization keys.</Text>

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

        <UserProfileCard 
          userObj={userObj} 
          initials={initials} 
          roleDisplay={roleDisplay} 
          logout={logout} 
        />

        <NotificationPreferencesCard />

        <ActivityLogCard />

        {userObj.role === 'admin' && (
          <UserDirectoryCard 
            users={users} 
            userObj={userObj} 
            roleLabelMap={roleLabelMap} 
            setShowInviteModal={setShowInviteModal} 
            handleDeleteUser={handleDeleteUser} 
          />
        )}
      </ScrollView>

      <InviteOperatorModal 
        showInviteModal={showInviteModal}
        setShowInviteModal={setShowInviteModal}
        inviteError={inviteError}
        newName={newName}
        setNewName={setNewName}
        newEmail={newEmail}
        setNewEmail={setNewEmail}
        newRole={newRole}
        setNewRole={setNewRole}
        handleInviteSubmit={handleInviteSubmit}
      />
    </View>
  );
}
