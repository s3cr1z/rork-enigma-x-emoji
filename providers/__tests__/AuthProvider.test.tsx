import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthProvider';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock dependencies
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));

describe('AuthProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AuthProvider>{children}</AuthProvider>
  );

  describe('login', () => {
    it('should return true and set isAuthenticated to true when passwords match', async () => {
      const mockPassword = 'correct_password';

      // Setup mock to return password from SecureStore
      (SecureStore.getItemAsync as jest.Mock).mockResolvedValue(mockPassword);
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      // Wait for state to be loaded
      await act(async () => {
        // give useEffect time to run
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      // Verify the password is set from store
      expect(result.current.password).toBe(mockPassword);
      expect(result.current.isAuthenticated).toBe(false);

      // Perform login
      let loginResult;
      act(() => {
        loginResult = result.current.login(mockPassword);
      });

      expect(loginResult).toBe(true);
      expect(result.current.isAuthenticated).toBe(true);
    });

    it('should return false and keep isAuthenticated as false when passwords do not match', async () => {
      const mockPassword = 'correct_password';

      // Setup mock to return password from SecureStore
      (SecureStore.getItemAsync as jest.Mock).mockResolvedValue(mockPassword);
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      // Wait for state to be loaded
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      // Verify initial state
      expect(result.current.password).toBe(mockPassword);
      expect(result.current.isAuthenticated).toBe(false);

      // Perform login with wrong password
      let loginResult;
      act(() => {
        loginResult = result.current.login('wrong_password');
      });

      expect(loginResult).toBe(false);
      expect(result.current.isAuthenticated).toBe(false);
    });

    it('should handle login when no password is set (empty string)', async () => {
      // Setup mock to return null (no password)
      (SecureStore.getItemAsync as jest.Mock).mockResolvedValue(null);
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const { result } = renderHook(() => useAuth(), { wrapper });

      // Wait for state to be loaded
      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 0));
      });

      // Verify initial state
      expect(result.current.password).toBe('');
      expect(result.current.isAuthenticated).toBe(false);

      // Perform login with empty string
      let loginResult;
      act(() => {
        loginResult = result.current.login('');
      });

      expect(loginResult).toBe(true);
      expect(result.current.isAuthenticated).toBe(true);
    });
  });
});
