import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../../../context/ThemeContext';
import Card from '../../../../components/shared/Card';
import { styles } from './UserProfileCard.styles';

export default function UserProfileCard({ userObj, initials, roleDisplay, logout }) {
  const { colors } = useTheme();

  return (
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
  );
}
