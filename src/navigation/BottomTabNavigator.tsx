import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React, { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Platform } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, borderRadius, shadows } from '../theme';
import type { BottomTabParamList } from './types';
import { useTranslation } from '../i18n';

import DashboardScreen from '../screens/DashboardScreen';
import TasksScreen from '../screens/TasksScreen';
import HabitsScreen from '../screens/HabitsScreen';
import MainStackNavigator from './MainStackNavigator';

const Tab = createBottomTabNavigator<BottomTabParamList>();

function TabBarIcon({ name, color, focused }: { name: string; color: string; focused: boolean }) {
  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(focused ? 1.08 : 1, { damping: 16, stiffness: 260 }) }],
  }), [focused]);

  return (
    <View style={styles.iconWrapper}>
      {focused ? <View style={[styles.activePill, { backgroundColor: colors.accent.soft }]} /> : null}
      <Animated.View style={animatedIconStyle}>
        <Feather name={name as any} size={20} color={color} />
      </Animated.View>
    </View>
  );
}

export default function BottomTabNavigator() {
  const { t } = useTranslation();

  const hapticTabListener = {
    tabPress: () => {
      Haptics.selectionAsync().catch(() => {});
    },
  };

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg.secondary,
          borderTopColor: colors.surface.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 86 : 66,
          paddingBottom: Platform.OS === 'ios' ? 26 : 10,
          paddingTop: 8,
          ...shadows.soft,
        },
        tabBarActiveTintColor: colors.accent.primary,
        tabBarInactiveTintColor: colors.text.muted,
        tabBarLabelStyle: {
          fontFamily: 'Inter_600SemiBold',
          fontSize: 11,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        listeners={hapticTabListener}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} focused={focused} />
          ),
          tabBarLabel: t('Dashboard'),
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        listeners={hapticTabListener}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="check-square" color={color} focused={focused} />
          ),
          tabBarLabel: t('Tasks'),
        }}
      />
      <Tab.Screen
        name="Habits"
        component={HabitsScreen}
        listeners={hapticTabListener}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="repeat" color={color} focused={focused} />
          ),
          tabBarLabel: t('Habits'),
        }}
      />
      <Tab.Screen
        name="More"
        component={MainStackNavigator}
        listeners={hapticTabListener}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="grid" color={color} focused={focused} />
          ),
          tabBarLabel: t('More'),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = createThemedStyles(() => ({
  iconWrapper: {
    width: 44,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activePill: {
    position: 'absolute',
    width: 44,
    height: 28,
    borderRadius: borderRadius.full,
  },
} satisfies ThemedStyleSheet));
