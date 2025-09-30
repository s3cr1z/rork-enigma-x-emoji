import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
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
      const storedPassword = await AsyncStorage.getItem("userPassword");
      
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
    AsyncStorage.setItem("userPassword", newPassword);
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
    logout,
  };
});