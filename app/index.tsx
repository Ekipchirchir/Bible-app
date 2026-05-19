import { router } from 'expo-router';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BookOpen,
  MoonStar,
  Sparkles,
} from 'lucide-react-native';

import AmbientBackground from '../components/AmbientBackground';
import GlassButton from '../components/GlassButton';
import GlassCard from '../components/GlassCard';

import {
  colors,
  typography,
} from '../theme';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <AmbientBackground />

      <GlassCard style={styles.heroCard}>
        <View style={styles.iconWrapper}>
          <BookOpen
            size={30}
            color="#FFFFFF"
          />
        </View>

        <Text style={styles.title}>
          HolyBook
        </Text>

        <Text style={styles.subtitle}>
          Scripture anywhere.
          {'\n'}
          Beautifully offline.
        </Text>

        <View style={styles.featureRow}>
          <View style={styles.featureItem}>
            <MoonStar
              size={18}
              color="#A78BFA"
            />

            <Text style={styles.featureText}>
              AMOLED Dark
            </Text>
          </View>

          <View style={styles.featureItem}>
            <Sparkles
              size={18}
              color="#60A5FA"
            />

            <Text style={styles.featureText}>
              Glass UI
            </Text>
          </View>
        </View>

        <View style={{ height: 28 }} />

        <GlassButton
          title="Open Bible"
          onPress={() =>
            router.push('/reader')
          }
        />
      </GlassCard>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          KJV Offline Edition
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: 'center',

    padding: 24,

    backgroundColor:
      colors.background,
  },

  heroCard: {
    width: '100%',

    paddingVertical: 36,
    paddingHorizontal: 28,

    borderRadius: 34,
  },

  iconWrapper: {
    width: 68,
    height: 68,

    borderRadius: 999,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor:
      'rgba(255,255,255,0.08)',

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.08)',

    marginBottom: 28,
  },

  title: {
    color: colors.text,

    fontSize: 48,

    fontWeight: '800',

    letterSpacing: -1,
  },

  subtitle: {
    marginTop: 18,

    color: colors.textMuted,

    fontSize: typography.body + 1,

    lineHeight: 30,

    letterSpacing: 0.3,
  },

  featureRow: {
    flexDirection: 'row',

    marginTop: 32,

    gap: 14,
  },

  featureItem: {
    flexDirection: 'row',

    alignItems: 'center',

    paddingHorizontal: 14,
    paddingVertical: 10,

    borderRadius: 999,

    backgroundColor:
      'rgba(255,255,255,0.05)',

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.06)',
  },

  featureText: {
    marginLeft: 8,

    color: 'rgba(255,255,255,0.75)',

    fontSize: 13,

    fontWeight: '600',
  },

  footer: {
    position: 'absolute',

    bottom: 54,

    alignSelf: 'center',
  },

  footerText: {
    color: 'rgba(255,255,255,0.35)',

    fontSize: 13,

    letterSpacing: 0.5,
  },
});