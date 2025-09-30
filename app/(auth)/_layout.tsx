import { Stack } from "expo-router";

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="referral" />
      <Stack.Screen name="recovery-phrase" />
      <Stack.Screen name="confirm-phrase" />
      <Stack.Screen name="create-password" />
      <Stack.Screen name="keyboard-setup" />
      <Stack.Screen name="keyboard-info" />
      <Stack.Screen name="login" />
      <Stack.Screen name="success" />
    </Stack>
  );
}