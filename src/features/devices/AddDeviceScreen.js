import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { useDevices } from '../../context/DeviceContext';
import Card from '../../components/shared/Card';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddDeviceScreen({ navigation }) {
  const { colors } = useTheme();
  const { claimDevice } = useDevices();
  const [serialNumber, setSerialNumber] = useState('');
  const [label, setLabel] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClaim = async () => {
    if (!serialNumber.trim()) {
      Alert.alert('Error', 'Serial Number is required');
      return;
    }
    try {
      setLoading(true);
      await claimDevice(serialNumber.trim(), label.trim(), location.trim());
      Alert.alert('Success', 'Device claimed successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (e) {
      Alert.alert('Claim Failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 16 },
    title: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 8 },
    subtitle: { fontSize: 14, color: colors.textSecondary, marginBottom: 24 },
    inputGroup: { marginBottom: 16 },
    label: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
    input: {
      backgroundColor: colors.surfaceAlt,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      padding: 12,
      color: colors.textPrimary,
      fontSize: 16
    },
    button: {
      backgroundColor: colors.primary,
      padding: 16,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 24
    },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
  });

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 16 }}>
        <Text style={{ color: colors.primaryText, fontSize: 16 }}>← Back to Devices</Text>
      </TouchableOpacity>
      
      <Text style={styles.title}>Add New Device</Text>
      <Text style={styles.subtitle}>Enter the Serial Number (MAC) printed on your hardware box.</Text>
      
      <Card>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Serial Number / MAC (e.g. HZ-0CDC7E5D0874)</Text>
          <TextInput
            style={styles.input}
            placeholder="HZ-..."
            placeholderTextColor={colors.textTertiary}
            value={serialNumber}
            onChangeText={setSerialNumber}
            autoCapitalize="characters"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Friendly Name (e.g. Motor A)</Text>
          <TextInput
            style={styles.input}
            placeholder="Main Assembly Conveyor"
            placeholderTextColor={colors.textTertiary}
            value={label}
            onChangeText={setLabel}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Floor 2 - Line B"
            placeholderTextColor={colors.textTertiary}
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleClaim} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Claim Device</Text>
          )}
        </TouchableOpacity>
      </Card>
    </SafeAreaView>
  );
}
