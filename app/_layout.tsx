import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StoreProvider } from '@/store/store';
import { colors } from '@/theme/colors';

export default function RootLayout() {
  return (
    <StoreProvider>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="session/[id]" />
        </Stack>
      </SafeAreaProvider>
    </StoreProvider>
  );
}
