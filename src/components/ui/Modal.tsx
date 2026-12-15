import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import {
  Modal as RNModal,
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { colors, spacing, borderRadius, shadows, getColorScheme, spring, duration } from '../../theme';
import { fontFamilies } from '../../theme/typography';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  showCloseButton?: boolean;
  variant?: 'centered' | 'bottomSheet';
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  children,
  title,
  showCloseButton = true,
  variant = 'centered',
}) => {
  const scale = useSharedValue(0.94);
  const translateY = useSharedValue(48);
  const opacity = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);

  React.useEffect(() => {
    if (visible) {
      backdropOpacity.value = withTiming(1, { duration: duration.normal });
      opacity.value = withTiming(1, { duration: duration.normal });
      scale.value = withSpring(1, spring.gentle);
      translateY.value = withSpring(0, spring.gentle);
    } else {
      backdropOpacity.value = withTiming(0, { duration: duration.fast });
      opacity.value = withTiming(0, { duration: duration.fast });
      scale.value = withTiming(0.94, { duration: duration.fast });
      translateY.value = withTiming(48, { duration: duration.fast });
    }
  }, [visible]);

  const centeredAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!visible) return null;

  const isLight = getColorScheme() === 'light';

  if (variant === 'bottomSheet') {
    return (
      <RNModal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
        <View style={styles.bottomSheetOverlay}>
          <Animated.View style={[styles.backdropTint, backdropAnimatedStyle]} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close modal"
            style={StyleSheet.absoluteFill}
            onPress={onClose}
          />
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            pointerEvents="box-none"
          >
            <Animated.View style={[styles.bottomSheetContainer, sheetAnimatedStyle]}>
              <View style={styles.bottomSheetHandle} />
              {title ? (
                <View style={styles.headerRow}>
                  <Text style={styles.headerTitle} numberOfLines={1}>
                    {title}
                  </Text>
                  {showCloseButton && (
                    <Pressable
                      onPress={onClose}
                      accessibilityRole="button"
                      accessibilityLabel="Close"
                      style={({ pressed }) => [styles.closeBtn, pressed && styles.closeBtnPressed]}
                      hitSlop={10}
                    >
                      <Feather name="x" size={18} color={colors.text.secondary} />
                    </Pressable>
                  )}
                </View>
              ) : null}
              <ScrollView
                style={styles.bottomSheetContent}
                contentContainerStyle={styles.bottomSheetContentContainer}
                showsVerticalScrollIndicator={false}
                bounces={false}
                keyboardShouldPersistTaps="handled"
              >
                {children}
              </ScrollView>
            </Animated.View>
          </KeyboardAvoidingView>
        </View>
      </RNModal>
    );
  }

  return (
    <RNModal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <BlurView intensity={isLight ? 30 : 22} tint={isLight ? 'light' : 'dark'} style={styles.centeredOverlay}>
        <Animated.View style={[styles.centeredBackdropTint, backdropAnimatedStyle]} pointerEvents="none" />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close modal"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.centeredWrapper}
          pointerEvents="box-none"
        >
          <Animated.View style={[styles.centeredContainer, centeredAnimatedStyle]}>
            {title ? (
              <View style={[styles.headerRow, styles.centeredHeader]}>
                <Text style={styles.headerTitle} numberOfLines={1}>
                  {title}
                </Text>
                {showCloseButton && (
                  <Pressable
                    onPress={onClose}
                    accessibilityRole="button"
                    accessibilityLabel="Close"
                    style={({ pressed }) => [styles.closeBtn, pressed && styles.closeBtnPressed]}
                    hitSlop={10}
                  >
                    <Feather name="x" size={18} color={colors.text.secondary} />
                  </Pressable>
                )}
              </View>
            ) : null}
            <ScrollView
              showsVerticalScrollIndicator={false}
              bounces={false}
              keyboardShouldPersistTaps="handled"
            >
              {children}
            </ScrollView>
          </Animated.View>
        </KeyboardAvoidingView>
      </BlurView>
    </RNModal>
  );
};

const styles = createThemedStyles(() => ({
  centeredOverlay: {
    flex: 1,
  },
  centeredBackdropTint: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.bg.overlay,
  },
  backdropTint: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.bg.overlay,
  },
  centeredWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  centeredContainer: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
    padding: spacing.lg,
    maxHeight: SCREEN_HEIGHT * 0.84,
    ...shadows.floating,
  },
  centeredHeader: {
    paddingHorizontal: 0,
    paddingTop: 0,
  },
  bottomSheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: colors.bg.overlay,
  },
  keyboardView: {
    justifyContent: 'flex-end',
  },
  bottomSheetContainer: {
    backgroundColor: colors.bg.secondary,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
    borderBottomWidth: 0,
    maxHeight: SCREEN_HEIGHT * 0.88,
    ...shadows.floating,
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: colors.surface.borderStrong,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.sm + 2,
    marginBottom: spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface.divider,
    marginBottom: spacing.sm,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginRight: spacing.sm,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  bottomSheetContent: {
    flexGrow: 0,
  },
  bottomSheetContentContainer: {
    padding: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
} satisfies ThemedStyleSheet));

export default Modal;
