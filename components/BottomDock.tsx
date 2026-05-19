import {
  StyleSheet,
  View,
  Pressable,
} from 'react-native';

import {
  BookOpen,
  Search,
  Headphones,
  Settings,
} from 'lucide-react-native';

import * as Haptics from 'expo-haptics';

import { BlurView } from 'expo-blur';

type Props = {
  active?: string;
};

export default function BottomDock({
  active = 'book',
}: Props) {
  const tabs = [
    {
      key: 'book',
      icon: BookOpen,
    },

    {
      key: 'search',
      icon: Search,
    },

    {
      key: 'audio',
      icon: Headphones,
    },

    {
      key: 'settings',
      icon: Settings,
    },
  ];

  return (
    <BlurView
      intensity={40}
      tint="dark"
      style={styles.container}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;

        const activeTab =
          active === tab.key;

        return (
          <Pressable
            key={tab.key}
            onPress={() => {
              Haptics.selectionAsync();
            }}
            style={[
              styles.tab,
              activeTab &&
                styles.activeTab,
            ]}
          >
            <Icon
              size={22}
              color={
                activeTab
                  ? '#FFFFFF'
                  : 'rgba(255,255,255,0.45)'
              }
            />
          </Pressable>
        );
      })}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',

    left: 24,
    right: 24,
    bottom: 34,

    height: 74,

    borderRadius: 999,

    overflow: 'hidden',

    flexDirection: 'row',

    justifyContent: 'space-around',
    alignItems: 'center',

    backgroundColor:
      'rgba(255,255,255,0.04)',

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.08)',
  },

  tab: {
    width: 52,
    height: 52,

    borderRadius: 999,

    justifyContent: 'center',
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor:
      'rgba(255,255,255,0.08)',
  },
});