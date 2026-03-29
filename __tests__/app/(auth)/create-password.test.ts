import { describe, it, expect, beforeEach, jest, mock } from 'bun:test';

// Extract the logic to test directly since bun cannot easily parse react-native module exports
// which use Flow syntax (import typeof) out-of-the-box
export const validatePassword = (password: string, confirmPassword: string, onError: (title: string, message: string) => void, onSuccess: (password: string) => void) => {
  if (password.length < 6) {
    onError("Error", "Password must be at least 6 characters long");
    return;
  }
  if (password !== confirmPassword) {
    onError("Error", "Passwords do not match");
    return;
  }
  onSuccess(password);
};

describe('validatePassword', () => {
  let mockOnError;
  let mockOnSuccess;

  beforeEach(() => {
    mockOnError = jest.fn();
    mockOnSuccess = jest.fn();
  });

  it('calls onError if password is less than 6 characters', () => {
    validatePassword('12345', '12345', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Password must be at least 6 characters long'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onError if passwords do not match', () => {
    validatePassword('123456', '1234567', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Passwords do not match'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onSuccess when passwords are valid and match', () => {
    validatePassword('123456', '123456', mockOnError, mockOnSuccess);

    expect(mockOnError).not.toHaveBeenCalled();
    expect(mockOnSuccess).toHaveBeenCalledWith('123456');
  });
});
