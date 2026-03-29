import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import createContextHook from "@nkzw/create-context-hook";

interface AuthState {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  recoveryPhrase: string[];
  password: string;
  generateRecoveryPhrase: () => void;
  setUserPassword: (password: string) => void;
  completeOnboarding: () => void;
  login: (password: string) => boolean;
  loginWithBiometrics: () => void;
  logout: () => void;
}

const RECOVERY_WORDS = [
  "inside", "slim", "sausage", "fossil", "obscure", "cancel",
  "romance", "lunar", "pass", "indoor", "ethics", "kidney"
];

export const [AuthProvider, useAuth] = createContextHook<AuthState>(() => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [recoveryPhrase, setRecoveryPhrase] = useState<string[]>([]);
  const [password, setPassword] = useState("");

  useEffect(() => {
    loadAuthState();
  }, []);

  const loadAuthState = async () => {
    try {
      const onboarding = await AsyncStorage.getItem("hasCompletedOnboarding");
      let storedPassword = await SecureStore.getItemAsync("userPassword");

      // Migration: If password is in AsyncStorage but not SecureStore, move it
      if (!storedPassword) {
        const legacyPassword = await AsyncStorage.getItem("userPassword");
        if (legacyPassword) {
          await SecureStore.setItemAsync("userPassword", legacyPassword);
          await AsyncStorage.removeItem("userPassword");
          storedPassword = legacyPassword;
        }
      }
      
      if (onboarding === "true") {
        setHasCompletedOnboarding(true);
      }
      if (storedPassword) {
        setPassword(storedPassword);
      }
    } catch (error) {
      console.error("Error loading auth state:", error);
    }
  };

  const generateRecoveryPhrase = () => {
    setRecoveryPhrase(RECOVERY_WORDS);
  };

  const setUserPassword = (newPassword: string) => {
    setPassword(newPassword);
    SecureStore.setItemAsync("userPassword", newPassword);
  };

  const loginWithBiometrics = async (): Promise<boolean> => {
    try {
      // Check if password is set (user has completed onboarding)
      if (!password) {
        return false;
      }

      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!hasHardware || !isEnrolled) {
        return false;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Unlock with Face ID",
        fallbackLabel: "Use Password",
        disableDeviceFallback: false,
      });

      if (result.success) {
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Biometric authentication error:", error);
      return false;
    }
  };

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
    setIsAuthenticated(true);
    AsyncStorage.setItem("hasCompletedOnboarding", "true");
  };

  const login = (inputPassword: string) => {
    if (inputPassword === password) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = async () => {
    setIsAuthenticated(false);
    setHasCompletedOnboarding(false);
    setRecoveryPhrase([]);
    setPassword("");
    await AsyncStorage.clear();
    await SecureStore.deleteItemAsync("userPassword");
  };

  return {
    isAuthenticated,
    hasCompletedOnboarding,
    recoveryPhrase,
    password,
    generateRecoveryPhrase,
    setUserPassword,
    completeOnboarding,
    login,
    loginWithBiometrics,
    logout,
  };
});