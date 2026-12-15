import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

// More stack contains all secondary modules
export type MoreStackParamList = {
  MoreMenu: undefined;
  Goals: undefined;
  Skills: undefined;
  Projects: undefined;
  Calendar: undefined;
  Finances: undefined;
  Health: undefined;
  Reading: undefined;
  Training: undefined;
  Journal: undefined;
  Analytics: undefined;
  Profile: undefined;
};

// Bottom tab navigator
export type BottomTabParamList = {
  Dashboard: undefined;
  Tasks: undefined;
  Habits: undefined;
  More: NavigatorScreenParams<MoreStackParamList>;
};

// Root stack wraps everything
export type RootStackParamList = {
  Main: NavigatorScreenParams<BottomTabParamList>;
};

// Screen prop types
export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type BottomTabScreenProps_<T extends keyof BottomTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

export type MoreStackScreenProps<T extends keyof MoreStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<MoreStackParamList, T>,
    BottomTabScreenProps_<keyof BottomTabParamList>
  >;

// Menu item type for the More screen
export interface MenuItem {
  name: keyof MoreStackParamList;
  label: string;
  icon: string;
  iconFamily: 'Feather' | 'MaterialCommunityIcons' | 'Ionicons';
  color: string;
  description: string;
}
