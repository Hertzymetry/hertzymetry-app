import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { useWebSocket } from '../../../context/WebSocketContext';
import { useTheme } from '../../../context/ThemeContext';
import { styles } from './ToastManager.styles';

export default function ToastManager() {
  const { toasts, removeToast } = useWebSocket();
  const { colors } = useTheme();

  return (
    <View style={styles.container} pointerEvents="box-none">
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} removeToast={removeToast} colors={colors} />
      ))}
    </View>
  );
}

function ToastCard({ toast, removeToast, colors }) {
  const slideAnim = useRef(new Animated.Value(100)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, tension: 80, friction: 10 }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 100, duration: 200, useNativeDriver: true }),
        Animated.timing(opacityAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(() => removeToast(toast.id));
    }, 4500);

    return () => clearTimeout(timer);
  }, [toast.id]);

  const typeColors = {
    alert: { bg: colors.dangerLight, border: colors.dangerBorder, title: colors.dangerText, icon: '🚨' },
    success: { bg: colors.successLight, border: colors.successBorder, title: colors.successText, icon: '✅' },
    info: { bg: colors.primaryLight, border: colors.primaryBorder, title: colors.primaryText, icon: 'ℹ️' },
  };
  const tc = typeColors[toast.type] || typeColors.info;

  return (
    <Animated.View
      style={[
        styles.toast,
        { backgroundColor: tc.bg, borderColor: tc.border, transform: [{ translateY: slideAnim }], opacity: opacityAnim },
      ]}
    >
      <Text style={styles.toastIcon}>{tc.icon}</Text>
      <View style={styles.toastContent}>
        <Text style={[styles.toastTitle, { color: tc.title }]}>{toast.title}</Text>
        <Text style={[styles.toastDesc, { color: colors.textSecondary }]}>{toast.desc}</Text>
      </View>
      <TouchableOpacity onPress={() => removeToast(toast.id)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Text style={[styles.closeBtn, { color: colors.textTertiary }]}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

