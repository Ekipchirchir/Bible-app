import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import {
  useEffect,
} from 'react';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import {
  initializeDatabase,
} from '../database/schema';

import {
  seedBible,
} from '../database/seed';

import {
  useBibleStore,
} from '../stores/useBibleStore';

export default function Layout() {
  const setReady =
    useBibleStore(
      (state) => state.setReady
    );

  useEffect(() => {
    const setup = async () => {
      try {
        initializeDatabase();

        const success =
          await seedBible();

        setReady(success);
      } catch (error) {
        console.log(
          'INIT ERROR',
          error
        );
      }
    };

    setup();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerShown: false,

          animation: 'fade',

          contentStyle: {
            backgroundColor: '#050505',
          },
        }}
      />
    </SafeAreaProvider>
  );
}