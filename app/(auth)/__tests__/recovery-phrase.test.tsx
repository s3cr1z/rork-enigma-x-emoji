import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RecoveryPhraseScreen from '../recovery-phrase';
import { useAuth } from '@/providers/AuthProvider';

// Mock dependencies
jest.mock('expo-router', () => ({
  router: {
    back: jest.fn(),
    push: jest.fn(),
  },
}));

jest.mock('@/providers/AuthProvider', () => ({
  useAuth: jest.fn(),
}));

jest.mock('expo-clipboard', () => ({
  setStringAsync: jest.fn(),
}));

jest.mock('react-native/Libraries/Alert/Alert', () => ({
  alert: jest.fn(),
}));

describe('RecoveryPhraseScreen', () => {
  const mockGenerateRecoveryPhrase = jest.fn();
  const mockRecoveryPhrase = [
    'apple', 'banana', 'cherry', 'date',
    'elderberry', 'fig', 'grape', 'honeydew',
    'kiwi', 'lemon', 'mango', 'nectarine'
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({
      generateRecoveryPhrase: mockGenerateRecoveryPhrase,
      recoveryPhrase: mockRecoveryPhrase,
    });
  });

  it('initially hides the recovery phrase and disables the continue button', () => {
    const { getByText, queryByText } = render(<RecoveryPhraseScreen />);

    // Check initial state
    expect(mockGenerateRecoveryPhrase).toHaveBeenCalled();
    expect(getByText('Reveal')).toBeTruthy();
    expect(queryByText('apple')).toBeNull(); // First word shouldn't be visible

    // Check continue button is disabled
    const continueButton = getByText("I've written it down");
    expect(continueButton.parent?.parent?.props.accessibilityState?.disabled).toBe(true);
  });

  it('reveals the recovery phrase and enables continue button when Reveal is pressed', () => {
    const { getByText } = render(<RecoveryPhraseScreen />);

    // Press Reveal
    fireEvent.press(getByText('Reveal'));

    // Check that phrase is now visible
    expect(getByText('apple')).toBeTruthy();
    expect(getByText('banana')).toBeTruthy();
    expect(getByText('nectarine')).toBeTruthy();

    // Check action buttons changed
    expect(getByText('Copy')).toBeTruthy();
    expect(getByText('Hide')).toBeTruthy();

    // Check continue button is enabled
    const continueButton = getByText("I've written it down");
    expect(continueButton.parent?.parent?.props.accessibilityState?.disabled).not.toBe(true);
  });

  it('hides the recovery phrase when Hide is pressed', () => {
    const { getByText, queryByText } = render(<RecoveryPhraseScreen />);

    // Press Reveal
    fireEvent.press(getByText('Reveal'));
    expect(getByText('apple')).toBeTruthy();

    // Press Hide
    fireEvent.press(getByText('Hide'));

    // Check that phrase is hidden again
    expect(queryByText('apple')).toBeNull();
    expect(getByText('Reveal')).toBeTruthy();

    // Check continue button is disabled again
    const continueButton = getByText("I've written it down");
    expect(continueButton.parent?.parent?.props.accessibilityState?.disabled).toBe(true);
  });
});
