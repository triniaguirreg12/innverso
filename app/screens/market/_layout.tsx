import { Stack } from 'expo-router';

export default function MarketStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="equities" options={{ headerShown: false }} />
      <Stack.Screen name="real-estate" options={{ headerShown: false }} />
      <Stack.Screen name="crypto" options={{ headerShown: false }} />
      <Stack.Screen name="p2p" options={{ headerShown: false }} />
    </Stack>
  );
}
