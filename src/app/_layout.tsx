import { Stack } from 'expo-router';

// Initialize i18n (EN/AR) as a side effect of loading the root layout.
import '@/i18n';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen options={{ headerShown: false, animation: 'none' }} />
    </Stack>
  );
}
