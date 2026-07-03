import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 40,
    borderWidth: 1,
  },
  badgeSmall: { paddingHorizontal: 6, paddingVertical: 2, gap: 3 },
  dot: { width: 5, height: 5, borderRadius: 3 },
  dotSmall: { width: 4, height: 4, borderRadius: 2 },
  text: { fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  textSmall: { fontSize: 8 },
});
