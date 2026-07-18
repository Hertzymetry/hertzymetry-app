import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

// Screens
import { LoginScreen, SignupScreen } from '../features/auth';
import { DashboardScreen } from '../features/dashboard';
import { DevicesScreen, AddDeviceScreen, CalibrationScreen } from '../features/devices';
import { AnalyticsScreen } from '../features/analytics';
import { AlertsScreen } from '../features/alerts';
import { ProfileScreen } from '../features/profile';
import { SettingsScreen } from '../features/settings';

// Components
import Header from '../components/shared/Header';

const AuthStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Signup" component={SignupScreen} />
    </AuthStack.Navigator>
  );
}

const TAB_ICONS = {
  Dashboard: { active: '📊', inactive: '📊' },
  Devices: { active: '📡', inactive: '📡' },
  Analytics: { active: '📈', inactive: '📈' },
  Alerts: { active: '🚨', inactive: '🔔' },
  Profile: { active: '👤', inactive: '👤' },
  Settings: { active: '⚙️', inactive: '⚙️' },
};

function MainTabsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <Header />
      <MainTabs />
    </View>
  );
}

function MainTabs() {
  const { colors, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.tabBarBorder,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
          elevation: 8,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarLabelStyle: {
          fontSize: 9,
          fontWeight: '800',
          letterSpacing: 0.2,
        },
        tabBarIcon: ({ focused }) => {
          const icons = TAB_ICONS[route.name];
          const emoji = focused ? icons.active : icons.inactive;
          return (
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 16,
                backgroundColor: focused
                  ? isDark
                    ? 'rgba(14,165,233,0.15)'
                    : 'rgba(14,165,233,0.08)'
                  : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16 }}>{emoji}</Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Devices" component={DevicesScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Alerts" component={AlertsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

const MainStack = createNativeStackNavigator();

function MainStackScreen() {
  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
      <MainStack.Screen name="MainTabs" component={MainTabsScreen} />
      <MainStack.Screen name="AddDevice" component={AddDeviceScreen} />
      <MainStack.Screen name="Calibration" component={CalibrationScreen} />
    </MainStack.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated, loading } = useAuth();
  const { colors } = useTheme();

  if (loading) {
    return <View style={{ flex: 1, backgroundColor: colors.background }} />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStackScreen /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
