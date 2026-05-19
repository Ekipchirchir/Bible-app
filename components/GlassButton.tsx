import {
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

import * as Haptics from 'expo-haptics';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { colors } from '../theme';

type Props = {
  title: string;
  onPress?: () => void;
};

export default function GlassButton({
  title,
  onPress,
}: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: scale.value,
      },
    ],
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.96);

        Haptics.impactAsync(
          Haptics.ImpactFeedbackStyle.Light
        );
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
      }}
    >
      <Animated.View
        style={[styles.button, animatedStyle]}
      >
        <Text style={styles.text}>
          {title}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 58,

    borderRadius: 22,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: 'rgba(255,255,255,0.08)',

    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },

  text: {
    color: colors.text,

    fontSize: 16,

    fontWeight: '600',
  },
});