import React from "react";
import { renderHook, act } from "@testing-library/react-native";
import { AuthProvider, useAuth } from "./AuthProvider";

jest.mock("@react-native-async-storage/async-storage", () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));

jest.mock("expo-secure-store", () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

describe("AuthProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AuthProvider>{children}</AuthProvider>
  );

  describe("generateRecoveryPhrase", () => {
    it("should set the recovery phrase to the predefined list of words", () => {
      const { result } = renderHook(() => useAuth(), { wrapper });

      expect(result.current.recoveryPhrase).toEqual([]);

      act(() => {
        result.current.generateRecoveryPhrase();
      });

      expect(result.current.recoveryPhrase).toEqual([
        "inside", "slim", "sausage", "fossil", "obscure", "cancel",
        "romance", "lunar", "pass", "indoor", "ethics", "kidney"
      ]);
      expect(result.current.recoveryPhrase).toHaveLength(12);
    });
  });
});
