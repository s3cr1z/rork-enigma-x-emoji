import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// We mock these so they don't load native implementations
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock('@nkzw/create-context-hook', () => {
  const React = require('react');
  return (useHook) => {
    const Context = React.createContext(null);
    const Provider = ({ children }) => {
      const value = useHook();
      return <Context.Provider value={value}>{children}</Context.Provider>;
    };
    const useContextHook = () => React.useContext(Context);
    return [Provider, useContextHook];
  };
});

import { AuthProvider, useAuth } from '../AuthProvider';

describe('AuthProvider logout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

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
