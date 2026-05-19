import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useEffect,
  useState,
} from 'react';

import { FlashList } from '@shopify/flash-list';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  BlurView,
} from 'expo-blur';

import {
  Menu,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react-native';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import AmbientBackground from '../components/AmbientBackground';

import {
  BOOKS,
  getBookChapters,
} from '../data/books';

import {
  getVerses,
} from '../database/queries';

import {
  useBibleStore,
} from '../stores/useBibleStore';

import {
  colors,
  typography,
} from '../theme';

type Verse = {
  id: number;

  book: string;

  chapter: number;

  verse: number;

  text: string;
};

export default function ReaderScreen() {
  const insets =
    useSafeAreaInsets();

  const ready =
    useBibleStore(
      (state) => state.ready
    );

  const currentBook =
    useBibleStore(
      (state) => state.currentBook
    );

  const currentChapter =
    useBibleStore(
      (state) => state.currentChapter
    );

  const setBook =
    useBibleStore(
      (state) => state.setBook
    );

  const setChapter =
    useBibleStore(
      (state) => state.setChapter
    );

  const [verses, setVerses] =
    useState<Verse[]>([]);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  const drawerX =
    useSharedValue(-320);

  const overlayOpacity =
    useSharedValue(0);
  
  const totalChapters =
    getBookChapters(
      currentBook
    );

  useEffect(() => {
    if (!ready) return;

    try {
      const data = getVerses(
        currentBook,
        currentChapter
      ) as Verse[];

      setVerses(data);
    } catch (error) {
      console.log(
        'VERSE LOAD ERROR',
        error
      );
    }
  }, [
    ready,
    currentBook,
    currentChapter,
  ]);

  useEffect(() => {
    drawerX.value = withTiming(
      drawerOpen ? 0 : -320,
      {
        duration: 180,
      }
    );

    overlayOpacity.value =
      withTiming(
        drawerOpen ? 1 : 0,
        {
          duration: 220,
        }
      );
  }, [drawerOpen]);

  const drawerStyle =
    useAnimatedStyle(() => ({
      transform: [
        {
          translateX:
            drawerX.value,
        },
      ],
    }));

  const overlayStyle =
    useAnimatedStyle(() => ({
      opacity:
        overlayOpacity.value,
    }));

  const headerTop =
    insets.top + 12;

  const headerHeight = 82;

  const navBottom =
    insets.bottom + 16;

  const navHeight = 72;

  if (!ready) {
    return (
      <View style={styles.loader}>
        <AmbientBackground />

        <ActivityIndicator
          size="large"
          color={colors.primary}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AmbientBackground />

      <Animated.View
        pointerEvents={
          drawerOpen
            ? 'auto'
            : 'none'
        }
        style={[
          styles.overlay,
          overlayStyle,
        ]}
      >
        <Pressable
          style={{ flex: 1 }}
          onPress={() =>
            setDrawerOpen(false)
          }
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.drawer,
          drawerStyle,
        ]}
      >
        <BlurView
          intensity={100}
          tint="dark"
          style={[
            styles.drawerBlur,
            {
              paddingTop:
                insets.top + 20,
            },
          ]}
        >
          <View style={styles.drawerHeader}>
            <Text style={styles.drawerTitle}>
              Books
            </Text>

            <Pressable
              onPress={() =>
                setDrawerOpen(false)
              }
              style={
                styles.closeButton
              }
            >
              <X
                size={20}
                color="white"
              />
            </Pressable>
          </View>

          <FlashList
            data={BOOKS}
            showsVerticalScrollIndicator={
              false
            }
            contentContainerStyle={{
              paddingBottom:
                insets.bottom + 40,
            }}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  setBook(item);

                  setChapter(1);

                  setDrawerOpen(false);
                }}
                style={[
                  styles.bookButton,
                  currentBook ===
                    item &&
                    styles.activeBookButton,
                ]}
              >
                <Text
                  style={[
                    styles.bookText,
                    currentBook ===
                      item &&
                      styles.activeBookText,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            )}
          />
        </BlurView>
      </Animated.View>

      <FlashList
        data={verses}
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop:
            headerTop +
            headerHeight +
            48,

          paddingBottom:
            navBottom +
            navHeight +
            64,

          paddingHorizontal: 24,
        }}
        renderItem={({ item }) => (
          <View
            style={
              styles.verseContainer
            }
          >
            <Text
              style={
                styles.verseInline
              }
            >
              {item.verse}
            </Text>

            <Text
              style={
                styles.verseText
              }
            >
              {item.text}
            </Text>
          </View>
        )}
      />

      <View
        pointerEvents="none"
        style={[
          styles.topSolidMask,
          {
            height:
              headerTop +
              headerHeight +
              8,
          },
        ]}
      />

      <LinearGradient
        pointerEvents="none"
        colors={[
          colors.background,
          'rgba(5,5,5,0.98)',
          'rgba(5,5,5,0.92)',
          'rgba(5,5,5,0)',
        ]}
        style={[
          styles.topFade,
          {
            top:
              headerTop +
              headerHeight -
              4,
          },
        ]}
      />

      <View
        pointerEvents="none"
        style={[
          styles.bottomSolidMask,
          {
            height:
              navBottom +
              navHeight +
              10,
          },
        ]}
      />

      <LinearGradient
        pointerEvents="none"
        colors={[
          'rgba(5,5,5,0)',
          'rgba(5,5,5,0.92)',
          'rgba(5,5,5,0.98)',
          colors.background,
        ]}
        style={[
          styles.bottomFade,
          {
            bottom:
              navBottom +
              navHeight -
              4,
          },
        ]}
      />

      <BlurView
        intensity={40}
        tint="dark"
        style={[
          styles.header,
          {
            top: headerTop,
          },
        ]}
      >
        <Pressable
          onPress={() =>
            setDrawerOpen(true)
          }
          style={styles.menuButton}
        >
          <Menu
            size={22}
            color="white"
          />
        </Pressable>

        <View>
          <Text style={styles.title}>
            {currentBook}
          </Text>

          <Text
            style={styles.subtitle}
          >
            Chapter{' '}
            {currentChapter}
          </Text>
        </View>

        <View
          style={{ width: 42 }}
        />
      </BlurView>

      <BlurView
        intensity={40}
        tint="dark"
        style={[
          styles.chapterNav,
          {
            bottom: navBottom,
          },
        ]}
      >
         <Pressable
            style={[
              styles.navButton,
              currentChapter === 1 &&
                styles.disabledNavButton,
            ]}
            disabled={
              currentChapter === 1
            }
            onPress={() => {
              setChapter(
                currentChapter - 1
              );
            }}
          >
          <ChevronLeft
            size={18}
            color="white"
          />

          <Text
            style={styles.navText}
          >
            Previous
          </Text>
        </Pressable>

        <View
          style={styles.navDivider}
        />

        <Pressable
          style={[
            styles.navButton,
            currentChapter ===
              totalChapters &&
              styles.disabledNavButton,
          ]}
          disabled={
            currentChapter ===
            totalChapters
          }
          onPress={() => {
            if (
              currentChapter <
              totalChapters
            ) {
              setChapter(
                currentChapter + 1
              );
            }
          }}
        >
          <Text
            style={styles.navText}
          >
            Next
          </Text>

          <ChevronRight
            size={18}
            color="white"
          />
        </Pressable>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor:
      colors.background,
  },

  loader: {
    flex: 1,

    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,

    backgroundColor:
      'rgba(0,0,0,0.58)',

    zIndex: 500,
  },

  header: {
    position: 'absolute',

    left: 24,
    right: 24,

    zIndex: 120,

    height: 82,

    borderRadius: 30,

    paddingHorizontal: 18,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent:
      'space-between',

    overflow: 'hidden',

    backgroundColor:
      'rgba(8,8,8,0.82)',

    borderWidth: 1,

    borderColor:
      colors.border,
  },

  menuButton: {
    width: 42,
    height: 42,

    borderRadius: 16,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor:
      colors.surface,
  },

  title: {
    color: colors.text,

    fontSize: 22,

    fontWeight: '700',

    textAlign: 'center',
  },

  subtitle: {
    color:
      'rgba(255,255,255,0.6)',

    marginTop: 4,

    fontSize: 14,

    textAlign: 'center',
  },

  verseContainer: {
    marginBottom: 18,

    flexDirection: 'row',

    alignItems: 'flex-start',
  },

  verseInline: {
    color: colors.primary,

    fontSize: 12,

    marginRight: 12,

    marginTop: 8,

    fontWeight: '700',
  },

  verseText: {
    flex: 1,

    color:
      'rgba(255,255,255,0.96)',

    fontSize:
      typography.body + 1,

    lineHeight: 34,
  },

  chapterNav: {
    position: 'absolute',

    left: 24,
    right: 24,

    zIndex: 120,

    height: 72,

    borderRadius: 30,

    overflow: 'hidden',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent:
      'space-between',

    paddingHorizontal: 26,

    backgroundColor:
      'rgba(8,8,8,0.88)',

    borderWidth: 1,

    borderColor:
      colors.border,
  },

  navButton: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 8,

    flex: 1,

    justifyContent: 'center',
  },

  navDivider: {
    width: 1,

    height: 24,

    backgroundColor:
      colors.border,
  },

  navText: {
    color: colors.text,

    fontSize: 15,

    fontWeight: '700',

    letterSpacing: 0.3,
  },

  drawer: {
    position: 'absolute',

    top: 0,
    bottom: 0,
    left: 0,

    width: 310,

    zIndex: 999,
  },

  drawerBlur: {
    flex: 1,

    paddingHorizontal: 22,

    backgroundColor:
      'rgba(5,5,5,0.97)',

    borderRightWidth: 1,

    borderRightColor:
      colors.border,
  },

  drawerHeader: {
    flexDirection: 'row',

    justifyContent:
      'space-between',

    alignItems: 'center',

    marginBottom: 28,
  },

  drawerTitle: {
    color: colors.text,

    fontSize: 30,

    fontWeight: '700',
  },

  closeButton: {
    width: 38,
    height: 38,

    borderRadius: 14,

    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor:
      colors.surface,
  },

  disabledNavButton: {
    opacity: 0.35,
  },

  bookButton: {
    marginBottom: 10,

    paddingVertical: 16,

    paddingHorizontal: 18,

    borderRadius: 18,

    backgroundColor:
      colors.surface,

    borderWidth: 1,

    borderColor:
      'rgba(255,255,255,0.04)',
  },

  activeBookButton: {
    backgroundColor:
      'rgba(139,92,246,0.18)',

    borderColor:
      'rgba(139,92,246,0.28)',
  },

  bookText: {
    color:
      'rgba(255,255,255,0.92)',

    fontSize: 16,

    fontWeight: '600',
  },

  activeBookText: {
    color: colors.text,
  },

  topSolidMask: {
    position: 'absolute',

    top: 0,
    left: 0,
    right: 0,

    backgroundColor:
      colors.background,

    zIndex: 90,
  },

  bottomSolidMask: {
    position: 'absolute',

    left: 0,
    right: 0,
    bottom: 0,

    backgroundColor:
      colors.background,

    zIndex: 90,
  },

  topFade: {
    position: 'absolute',

    left: 0,
    right: 0,

    height:40,

    zIndex: 10,
  },

  bottomFade: {
    position: 'absolute',

    left: 0,
    right: 0,

    height: 40,

    zIndex: 10,
  },
});