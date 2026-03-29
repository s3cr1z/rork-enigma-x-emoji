import React from 'react';
import { render, act, fireEvent } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { AuthProvider, useAuth } from '../AuthProvider';
import { Text, Button, View } from 'react-native';

// Mock the dependencies
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(null),
  removeItem: jest.fn().mockResolvedValue(null),
  clear: jest.fn().mockResolvedValue(null),
}));

jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn().mockResolvedValue(null),
  setItemAsync: jest.fn().mockResolvedValue(null),
  deleteItemAsync: jest.fn().mockResolvedValue(null),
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
});
