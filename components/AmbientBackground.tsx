import {
  StyleSheet,
  View,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import FloatingGlow from './FloatingGlow';

export default function AmbientBackground() {
  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={[
          '#050505',
          '#0B0B0F',
          '#111827',
        ]}
        style={StyleSheet.absoluteFill}
      />

      <FloatingGlow
        size={320}
        color="rgba(139,92,246,0.18)"
        top={-120}
        left={-100}
      />

      <FloatingGlow
        size={300}
        color="rgba(99,102,241,0.14)"
        bottom={-100}
        right={-80}
      />
    </View>
  );
}