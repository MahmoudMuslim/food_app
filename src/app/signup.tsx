import { Link, useRouter } from 'expo-router';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useTranslation } from 'react-i18next';

import { GlassBackdrop } from '@/components/glass/GlassBackdrop';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassInput } from '@/components/glass/GlassInput';
import { GlassSurface } from '@/components/glass/GlassSurface';
import { SettingsToggles } from '@/components/SettingsToggles';
import { useSettingsStore } from '@/store/useSettingsStore';
import { isRTL } from '@/i18n';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchGitHubUser, GitHubUser } from '@/services/api';

export default function SignUpScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { signUp, loading, error } = useAuthStore();
  const { language, theme } = useSettingsStore();

  const rtl = isRTL(language);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const [gitHubUser, setGitHubUser] = useState<GitHubUser | null>(null);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const opacity = useMemo(() => new Animated.Value(0), []);
  const translateY = useMemo(() => new Animated.Value(40), []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [opacity, translateY]);

  const handleSignUp = async () => {
    if (!name || !email || !password || !confirm) {
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return;
    }
    if (password !== confirm) {
      return;
    }
    await signUp(name, email, password);
    if (!error) {
      router.replace('/login');
    }
  };

  const handleFetchGitHubUser = async () => {
    setApiLoading(true);
    setApiError(null);
    try {
      const user = await fetchGitHubUser(1);
      setGitHubUser(user);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Failed to fetch GitHub user');
    } finally {
      setApiLoading(false);
    }
  };

  const cardFill = theme === 'dark' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.45)';
  const cardBorder = theme === 'dark' ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.65)';
  const titleColor = theme === 'dark' ? '#fff' : '#111';
  const subtitleColor = theme === 'dark' ? '#ccc' : '#444';
  const linkColor = theme === 'dark' ? '#fff' : '#111';
  const userCardBg = theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme === 'dark' ? '#0b2523' : '#115e59' }]} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Animated.View style={[styles.screenInner, { opacity, transform: [{ translateY }] }]}>
        <GlassBackdrop backdrop={<GradientBackdrop theme={theme} />} style={styles.screenInner} theme={theme}>
          <GlassSurface preset="prominent" style={[styles.card, { backgroundColor: cardFill, borderColor: cardBorder }]} theme={theme}>
            <View style={styles.wrapper}>
              <SettingsToggles />
              <View style={styles.header}>
                <Text style={[styles.title, { color: titleColor, textAlign: rtl ? 'right' : 'left' }]}>
                  {t('signUp')}
                </Text>
                <Text style={[styles.subtitle, { color: subtitleColor, textAlign: rtl ? 'right' : 'left' }]}>
                  {t('appName')}
                </Text>
              </View>

              <GlassInput value={name} onChangeText={setName} placeholder={t('fullNamePlaceholder')} autoCapitalize="words" theme={theme} />
              <GlassInput value={email} onChangeText={setEmail} placeholder={t('emailPlaceholder')} keyboardType="email-address" theme={theme} />
              <GlassInput value={password} onChangeText={setPassword} placeholder={t('passwordPlaceholder')} secureTextEntry theme={theme} />
              <GlassInput value={confirm} onChangeText={setConfirm} placeholder={t('confirmPasswordPlaceholder')} secureTextEntry theme={theme} />

              {error && (
                <Text style={[styles.error, { textAlign: rtl ? 'right' : 'left' }]}>{error}</Text>
              )}

              <GlassButton loading={loading} onPress={handleSignUp} style={styles.button} theme={theme}>
                {loading ? t('creating') : t('createAccount')}
              </GlassButton>

              <GlassButton
                loading={apiLoading}
                onPress={handleFetchGitHubUser}
                style={styles.button}
                theme={theme}
              >
                {apiLoading ? 'Fetching…' : 'Test API (GitHub User #1)'}
              </GlassButton>

              {apiError && (
                <Text style={[styles.error, { textAlign: rtl ? 'right' : 'left' }]}>{apiError}</Text>
              )}

              {gitHubUser && (
                <View style={[styles.userCard, { backgroundColor: userCardBg }]}>
                  <Image
                    source={{ uri: gitHubUser.avatar_url }}
                    style={styles.avatar}
                  />
                  <View>
                    <Text style={[styles.userName, { color: titleColor }]}>{gitHubUser.login}</Text>
                    <Text style={[styles.userMeta, { color: subtitleColor }]}>
                      id: {gitHubUser.id} · {gitHubUser.type}
                    </Text>
                  </View>
                </View>
              )}

              <View style={styles.divider} />
              <View style={styles.linkRow}>
                <Text style={[styles.linkText, { color: subtitleColor }]}>{t('alreadyHaveAccount')}</Text>
                <Link href="/login" style={[styles.link, { color: linkColor }]}>
                  {t('logIn')}
                </Link>
              </View>
            </View>
          </GlassSurface>
        </GlassBackdrop>
      </Animated.View>
    </SafeAreaView>
  );
}

function GradientBackdrop({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <LinearGradient
      colors={theme === 'dark' ? ['#0b2523', '#0d3b33', '#0f766e'] : ['#0f766e', '#115e59', '#0d3b33']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  screenInner: { flex: 1 },
  card: {
    marginHorizontal: 20,
    marginVertical: 16,
    padding: 24,
    borderRadius: 20,
  },
  wrapper: { gap: 12 },
  header: { gap: 6, marginBottom: 4 },
  title: { fontSize: 26, fontWeight: '800' },
  subtitle: { fontSize: 15 },
  button: { marginTop: 4 },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginVertical: 10,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  linkText: { color: '#333', fontSize: 14 },
  link: { color: '#111', fontWeight: '700', fontSize: 14 },
  error: { color: '#b3261e', fontSize: 13, marginBottom: 6 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 10,
    padding: 12,
    borderRadius: 12,
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  userName: { fontSize: 16, fontWeight: '700' },
  userMeta: { fontSize: 13, opacity: 0.8 },
  gradient: { ...StyleSheet.absoluteFill },
});
