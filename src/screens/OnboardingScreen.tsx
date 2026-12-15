import React, { useState, useRef } from 'react';
import {
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors } from '../theme';
import { fontFamilies } from '../theme/typography';
import { styles } from '../components/onboarding/onboardingStyles';
import {
  signInWithEmail,
  signUpWithEmail,
  sendPasswordReset,
  signInWithGoogle,
  signInWithGitHub,
  type FirebaseSession,
} from '../auth/firebaseAuth';
import { useTranslation } from '../i18n';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const ONBOARDING_DATA = [
  {
    id: 'goals',
    icon: '🎯',
    title: 'Définissez vos objectifs',
    subtitle: 'Transformez vos ambitions en actions concrètes',
    gradient: ['#2563EB', '#60A5FA'] as const,
  },
  {
    id: 'progress',
    icon: '📈',
    title: 'Suivez votre progression',
    subtitle: 'Visualisez vos habitudes et célébrez vos victoires',
    gradient: ['#38BDF8', '#2563EB'] as const,
  },
  {
    id: 'grow',
    icon: '🏆',
    title: 'Progressez chaque jour',
    subtitle: 'Gagnez de l\'XP, débloquez des badges, devenez meilleur',
    gradient: ['#1D4ED8', '#38BDF8'] as const,
  },
];

type AuthMode = 'signup' | 'login';

// Animated Dot Indicator
function DotIndicator({ index, total }: { index: number; total: number }) {
  return (
    <View style={styles.dotsContainer}>
      {ONBOARDING_DATA.map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === index && styles.dotActive,
          ]}
        />
      ))}
    </View>
  );
}

export default function OnboardingScreen({
  onAuthenticated,
  onTestMode,
}: {
  onAuthenticated: (session: FirebaseSession) => void;
  onTestMode: () => void;
}) {
  const { t } = useTranslation();
  const scrollViewRef = useRef<any>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const [mode, setMode] = useState<AuthMode>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);

  const goToNextSlide = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (currentSlide < ONBOARDING_DATA.length - 1) {
      const nextIndex = currentSlide + 1;
      setCurrentSlide(nextIndex);
      scrollViewRef.current?.scrollTo({ x: nextIndex * SCREEN_WIDTH, animated: true });
    } else {
      setShowAuth(true);
    }
  };

  const goToPrevSlide = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    if (currentSlide > 0) {
      const prevIndex = currentSlide - 1;
      setCurrentSlide(prevIndex);
      scrollViewRef.current?.scrollTo({ x: prevIndex * SCREEN_WIDTH, animated: true });
    }
  };

  const handleSocialAuth = async (provider: 'google' | 'github') => {
    setError('');
    setLoadingProvider(provider);
    try {
      const session = provider === 'google'
        ? await signInWithGoogle()
        : await signInWithGitHub();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      onAuthenticated(session);
    } catch (err) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setError(err instanceof Error ? err.message : `Erreur de connexion ${provider}`);
    } finally {
      setLoadingProvider(null);
    }
  };

  const submit = async () => {
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError(t('Entrez une adresse email valide.'));
      return;
    }
    if (password.length < 6) {
      setError(t('Le mot de passe doit contenir au moins 6 caractères.'));
      return;
    }
    if (mode === 'signup' && password !== confirmPassword) {
      setError(t('Les mots de passe ne correspondent pas.'));
      return;
    }

    setBusy(true);
    try {
      const session = mode === 'signup'
        ? await signUpWithEmail(email, password, name || undefined)
        : await signInWithEmail(email, password);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      onAuthenticated(session);
    } catch (err) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
    } finally {
      setBusy(false);
    }
  };

  const resetPassword = async () => {
    setError('');
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError(t('Entrez d\'abord votre adresse email.'));
      return;
    }
    setBusy(true);
    try {
      await sendPasswordReset(email);
      Alert.alert(t('Email envoyé'), t('Vérifiez votre boîte mail pour réinitialiser votre mot de passe.'));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d\'envoyer l\'email.');
    } finally {
      setBusy(false);
    }
  };

  // Onboarding Slides
  if (!showAuth) {
    const currentData = ONBOARDING_DATA[currentSlide];

    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Background Gradient */}
        <LinearGradient
          colors={[`${colors.accent.primary}08`, colors.bg.primary, colors.bg.primary]}
          style={styles.backgroundGradient}
        />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoWrap}>
            <LinearGradient
              colors={colors.gradient.primary as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoIcon}
            >
              <Text style={styles.logoEmoji}>⚡</Text>
            </LinearGradient>
            <Text style={styles.logoName}>GoalX</Text>
          </View>
          <Pressable
            style={styles.skipBtn}
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              setShowAuth(true);
            }}
          >
            <Text style={styles.skipBtnText}>{t('Passer')}</Text>
          </Pressable>
        </View>

        {/* Slides ScrollView */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.slidesContainer}
          onMomentumScrollEnd={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
            setCurrentSlide(index);
          }}
        >
          {ONBOARDING_DATA.map((item, index) => (
            <View key={item.id} style={styles.slide}>
              <Animated.View
                style={styles.illustrationWrap}
                entering={FadeIn.delay(200).springify()}
              >
                <LinearGradient
                  colors={item.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.illustrationGradient}
                >
                  <Text style={styles.illustrationIcon}>{item.icon}</Text>
                </LinearGradient>
              </Animated.View>

              <Animated.View
                style={styles.slideContent}
                entering={FadeInUp.delay(300).springify()}
              >
                <Text style={styles.slideTitle}>{t(item.title)}</Text>
                <Text style={styles.slideSubtitle}>{t(item.subtitle)}</Text>
              </Animated.View>
            </View>
          ))}
        </ScrollView>

        {/* Bottom Section */}
        <View style={styles.bottomSection}>
          <DotIndicator index={currentSlide} total={ONBOARDING_DATA.length} />

          <View style={styles.navButtons}>
            {currentSlide > 0 && (
              <Pressable style={styles.backBtn} onPress={goToPrevSlide}>
                <Feather name="arrow-left" size={20} color={colors.text.primary} />
              </Pressable>
            )}

            <Pressable style={styles.nextBtn} onPress={goToNextSlide}>
              <LinearGradient
                colors={colors.gradient.primary as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.nextBtnGradient}
              >
                <Text style={styles.nextBtnText}>
                  {currentSlide === ONBOARDING_DATA.length - 1 ? t('Commencer') : t('Suivant')}
                </Text>
                <Feather name="arrow-right" size={18} color="#fff" />
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Auth Screen
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient
        colors={[`${colors.accent.primary}08`, colors.bg.primary]}
        style={styles.backgroundGradient}
      />

      <KeyboardAvoidingView
        style={styles.authKeyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.authScrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button & Logo */}
          <View style={styles.authHeader}>
            <Pressable
              style={styles.backToSlidesBtn}
              onPress={() => setShowAuth(false)}
            >
              <Feather name="arrow-left" size={20} color={colors.text.secondary} />
            </Pressable>

            <View style={styles.authLogoWrap}>
              <LinearGradient
                colors={colors.gradient.primary as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.authLogoIcon}
              >
                <Text style={styles.authLogoEmoji}>⚡</Text>
              </LinearGradient>
              <Text style={styles.authLogoText}>GoalX</Text>
            </View>

            <View style={styles.secureBadge}>
              <Feather name="shield" size={12} color={colors.accent.success} />
              <Text style={styles.secureText}>{t('Sécurisé')}</Text>
            </View>
          </View>

          {/* Welcome Text */}
          <Animated.View entering={FadeInDown.duration(400)} style={styles.authWelcome}>
            <Text style={styles.authTitle}>
              {mode === 'signup' ? t('Créer un compte') : t('Bon retour')}
            </Text>
            <Text style={styles.authSubtitle}>
              {mode === 'signup'
                ? t('Rejoignez GoalX et atteignez vos objectifs')
                : t('Connectez-vous pour continuer votre progression')}
            </Text>
          </Animated.View>

          {/* Mode Toggle */}
          <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.modeToggle}>
            <Pressable
              style={[styles.modeBtn, mode === 'signup' && styles.modeBtnActive]}
              onPress={() => { setMode('signup'); setError(''); }}
            >
              <Text style={[styles.modeBtnText, mode === 'signup' && styles.modeBtnTextActive]}>
                {t('Inscription')}
              </Text>
            </Pressable>
            <Pressable
              style={[styles.modeBtn, mode === 'login' && styles.modeBtnActive]}
              onPress={() => { setMode('login'); setError(''); }}
            >
              <Text style={[styles.modeBtnText, mode === 'login' && styles.modeBtnTextActive]}>
                {t('Connexion')}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Social Buttons */}
          <Animated.View entering={FadeInDown.duration(400).delay(150)} style={styles.socialButtons}>
            <Pressable
              style={[styles.socialBtn, loadingProvider === 'google' && styles.socialBtnLoading]}
              onPress={() => handleSocialAuth('google')}
              disabled={loadingProvider !== null}
            >
              {loadingProvider === 'google' ? (
                <Text style={styles.socialBtnLoadingText}>...</Text>
              ) : (
                <Text style={styles.googleIcon}>G</Text>
              )}
              <Text style={styles.socialBtnText}>
                {loadingProvider === 'google' ? t('Connexion...') : t('Continuer avec Google')}
              </Text>
            </Pressable>

            <Pressable
              style={[styles.socialBtn, styles.githubBtn, loadingProvider === 'github' && styles.socialBtnLoading]}
              onPress={() => handleSocialAuth('github')}
              disabled={loadingProvider !== null}
            >
              {loadingProvider === 'github' ? (
                <Text style={styles.socialBtnLoadingText}>...</Text>
              ) : (
                <Feather name="github" size={20} color={colors.text.primary} />
              )}
              <Text style={styles.socialBtnText}>
                {loadingProvider === 'github' ? t('Connexion...') : t('Continuer avec GitHub')}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>{t('ou')}</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Email Form */}
          <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.form}>
            {mode === 'signup' && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('Nom (optionnel)')}</Text>
                <View style={styles.inputWrap}>
                  <Feather name="user" size={18} color={colors.text.muted} />
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder={t('Votre nom')}
                    placeholderTextColor={colors.text.muted}
                    style={styles.input}
                  />
                </View>
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t('Email')}</Text>
              <View style={styles.inputWrap}>
                <Feather name="mail" size={18} color={colors.text.muted} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="nom@exemple.com"
                  placeholderTextColor={colors.text.muted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>{t('Mot de passe')}</Text>
              <View style={styles.inputWrap}>
                <Feather name="lock" size={18} color={colors.text.muted} />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder={t('Au moins 6 caractères')}
                  placeholderTextColor={colors.text.muted}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  style={styles.input}
                />
                <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
                  <Feather
                    name={showPassword ? 'eye-off' : 'eye'}
                    size={18}
                    color={colors.text.muted}
                  />
                </Pressable>
              </View>
            </View>

            {mode === 'signup' && (
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>{t('Confirmer le mot de passe')}</Text>
                <View style={styles.inputWrap}>
                  <Feather name="check-circle" size={18} color={colors.text.muted} />
                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder={t('Répétez le mot de passe')}
                    placeholderTextColor={colors.text.muted}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>
              </View>
            )}

            {mode === 'login' && (
              <Pressable style={styles.forgotBtn} onPress={resetPassword}>
                <Text style={styles.forgotBtnText}>{t('Mot de passe oublié ?')}</Text>
              </Pressable>
            )}

            {error && (
              <Animated.View entering={FadeIn.duration(200)} style={styles.errorBox}>
                <Feather name="alert-circle" size={16} color={colors.accent.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </Animated.View>
            )}

            <Pressable style={styles.submitBtn} onPress={submit} disabled={busy}>
              <LinearGradient
                colors={colors.gradient.primary as [string, string]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.submitBtnGradient}
              >
                {busy ? (
                  <Text style={styles.submitBtnText}>{t('Veuillez patienter...')}</Text>
                ) : (
                  <>
                    <Text style={styles.submitBtnText}>
                      {mode === 'signup' ? t('Créer mon compte') : t('Se connecter')}
                    </Text>
                    <Feather name="arrow-right" size={18} color="#fff" />
                  </>
                )}
              </LinearGradient>
            </Pressable>
          </Animated.View>

          {/* Test Mode */}
          {__DEV__ && (
            <Pressable style={styles.testModeBtn} onPress={onTestMode}>
              <Feather name="play-circle" size={16} color={colors.accent.secondary} />
              <Text style={styles.testModeText}>{t('Mode test (sans auth)')}</Text>
            </Pressable>
          )}

          {/* Legal */}
          <Text style={styles.legalText}>
            {t('En continuant, vous acceptez nos conditions d\'utilisation et notre politique de confidentialité.')}
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
