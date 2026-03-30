import React from 'react';
import { renderHook, act, render, fireEvent } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../AuthProvider';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text, Button, View } from 'react-native';

// Mock dependencies
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn().mockResolvedValue(null),
  setItemAsync: jest.fn().mockResolvedValue(null),
  deleteItemAsync: jest.fn().mockResolvedValue(null),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(null),
  removeItem: jest.fn().mockResolvedValue(null),
  clear: jest.fn().mockResolvedValue(null),
}));

const RNTestComponent = () => {
  const { password, setUserPassword } = useAuth();

  return (
    <View>
      <Text testID="password-value">{password}</Text>
      <Button
        testID="set-password-btn"
        title="Set Password"
        onPress={() => setUserPassword('newPass')}
      />
    </View>
  );
};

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

  describe('setUserPassword', () => {
    it('updates password state and saves to SecureStore and AsyncStorage', async () => {
      const { getByTestId } = render(
        <AuthProvider>
          <RNTestComponent />
        </AuthProvider>
      );

      // Verify initial state is empty
      expect(getByTestId('password-value').props.children).toBe('');

      // Act: Press the button to set password
      await act(async () => {
        fireEvent.press(getByTestId('set-password-btn'));
      });

      // Assert: The React state is updated
      expect(getByTestId('password-value').props.children).toBe('newPass');

      // Assert: password is persisted in both storage backends
      expect(SecureStore.setItemAsync).toHaveBeenCalledWith('userPassword', 'newPass');
      expect(AsyncStorage.setItem).toHaveBeenCalledWith('userPassword', 'newPass');
    });
  });

  describe('logout', () => {
    it('resets all state and clears storage on logout', async () => {
      // Setup initial state through renderHook
      const { result } = renderHook(() => useAuth(), {
        wrapper: ({ children }) => <AuthProvider>{children}</AuthProvider>,
      });

      // Manually set state
      await act(async () => {
        result.current.setUserPassword('test-password');
        result.current.completeOnboarding();
        result.current.generateRecoveryPhrase();
        result.current.login('test-password');
      });

      // Wait for the states to reflect
      expect(result.current.password).toBe('test-password');
      expect(result.current.hasCompletedOnboarding).toBe(true);
      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.recoveryPhrase).toHaveLength(12);

      // Call logout
      await act(async () => {
        await result.current.logout();
      });

      // Assertions for state reset
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.hasCompletedOnboarding).toBe(false);
      expect(result.current.recoveryPhrase).toEqual([]);
      expect(result.current.password).toBe('');

      // Assertions for AsyncStorage
      expect(AsyncStorage.clear).toHaveBeenCalledTimes(1);
    });
  });
});
