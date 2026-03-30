import React, { useMemo, createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import createContextHook from "@nkzw/create-context-hook";
import { Buffer } from "buffer";
import * as Crypto from "expo-crypto";
import { generateMnemonic } from "bip39";


interface AuthState {
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  recoveryPhrase: string[];
  password: string;
  generateRecoveryPhrase: () => void;
  setUserPassword: (password: string) => void;
  completeOnboarding: () => void;
  login: (password: string) => boolean;
  loginWithBiometrics: () => boolean;
  logout: () => void;
}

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
    setRecoveryPhrase(generateMnemonic(128, (size) => Buffer.from(Crypto.getRandomBytes(size))).split(' '));
  };

  const setUserPassword = (newPassword: string) => {
    setPassword(newPassword);
    SecureStore.setItemAsync("userPassword", newPassword);
  };

  const loginWithBiometrics = () => {
    if (!password) {
      return false;
    }
    setIsAuthenticated(true);
    return true;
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

  const value = useMemo(() => ({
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
  }), [isAuthenticated, hasCompletedOnboarding, recoveryPhrase, password]);

  return value;
});