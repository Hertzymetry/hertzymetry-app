import React from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import { styles } from '../DevicesScreen.styles';

export default function DevicesFilter({ statusFilter, setStatusFilter, colors }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
      <View style={styles.filterRow}>
        {['ALL', 'ACTIVE', 'STANDBY', 'WARNING', 'OFFLINE'].map((status) => (
          <TouchableOpacity
            key={status}
            onPress={() => setStatusFilter(status)}
            style={[
              styles.filterChip,
              statusFilter === status
                ? { backgroundColor: colors.primary }
                : { backgroundColor: colors.surfaceAlt },
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                { color: statusFilter === status ? '#fff' : colors.textSecondary },
              ]}
            >
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}
