import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import {
  useEffect,
} from 'react';

type Props = {
  size: number;
  color: string;

  top?: number;
  bottom?: number;

  left?: number;
  right?: number;
};

export default function FloatingGlow({
  size,
  color,
  top,
  bottom,
  left,
  right,
}: Props) {
  const offset = useSharedValue(0);

  useEffect(() => {
    offset.value = withRepeat(
      withTiming(20, {
        duration: 4000,
      }),
      -1,
      true
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: offset.value,
      },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',

          width: size,
          height: size,

          borderRadius: 999,

          backgroundColor: color,

          top,
          bottom,
          left,
          right,
        },

        style,
      ]}
    />
  );
}