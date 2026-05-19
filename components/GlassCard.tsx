import { BlurView } from 'expo-blur';
import {
  StyleSheet,
  ViewStyle,
} from 'react-native';

import { colors } from '../theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export default function GlassCard({
  children,
  style,
}: Props) {
  return (
    <BlurView
      intensity={40}
      tint="dark"
      style={[styles.card, style]}
    >
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',

    borderRadius: 28,

    padding: 20,

    backgroundColor: colors.surface,

    borderWidth: 1,
    borderColor: colors.border,
  },
});