import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { C } from '../constants/colors';
import { CommandScreen } from '../screens/main/CommandScreen';
import { HomeScreen } from '../screens/main/HomeScreen';
import { MessageScreen } from '../screens/main/MessageScreen';
import { PlansScreen } from '../screens/main/PlansScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { SettingsScreen } from '../screens/main/SettingsScreen';
import { TestScreen } from '../screens/main/TestScreen';
import { TrackScreen } from '../screens/main/TrackScreen';
import type { MainTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<MainTabParamList>();

interface TabIconProps {
  color: string;
}

function createTabIcon(label: string) {
  return function TabIcon({ color }: TabIconProps): React.JSX.Element {
    return <Text style={[styles.tabIcon, { color }]}>{label}</Text>;
  };
}

const HomeIcon = createTabIcon('H');
const TrackIcon = createTabIcon('T');
const CommandIcon = createTabIcon('C');
const MessageIcon = createTabIcon('M');
const ProfileIcon = createTabIcon('P');
const TestIcon = createTabIcon('Q');
const PlansIcon = createTabIcon('₹');
const SettingsIcon = createTabIcon('S');

export function MainTabNavigator(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: C.accent,
        tabBarInactiveTintColor: C.muted2,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
      }}>
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: HomeIcon }} />
      <Tab.Screen name="Track" component={TrackScreen} options={{ tabBarIcon: TrackIcon }} />
      <Tab.Screen name="Command" component={CommandScreen} options={{ tabBarIcon: CommandIcon }} />
      <Tab.Screen name="Message" component={MessageScreen} options={{ tabBarIcon: MessageIcon }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ProfileIcon }} />
      <Tab.Screen name="Test" component={TestScreen} options={{ tabBarIcon: TestIcon }} />
      <Tab.Screen name="Plans" component={PlansScreen} options={{ tabBarIcon: PlansIcon }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarIcon: SettingsIcon }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: C.surface,
    borderTopColor: C.border,
    height: 64,
  },
  tabIcon: {
    fontSize: 14,
    fontWeight: '800',
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
  },
});
