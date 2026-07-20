import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../../../../context/ThemeContext';
import Card from '../../../../components/shared/Card';
import { styles } from './UserDirectoryCard.styles';

export default function UserDirectoryCard({ users, userObj, roleLabelMap, setShowInviteModal, handleDeleteUser }) {
  const { colors } = useTheme();

  return (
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
  );
}
