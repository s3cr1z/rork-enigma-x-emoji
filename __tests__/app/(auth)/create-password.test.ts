import { describe, it, expect, beforeEach, jest } from 'bun:test';
import { validatePassword } from '../../../utils/validation';

describe('validatePassword', () => {
  let mockOnError;
  let mockOnSuccess;

  beforeEach(() => {
    mockOnError = jest.fn();
    mockOnSuccess = jest.fn();
  });

  it('calls onError if password is empty', () => {
    validatePassword('', '', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Password cannot be empty'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onError if password is only whitespace', () => {
    validatePassword('   ', '   ', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Password cannot be empty'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onError if password is less than 8 characters', () => {
    validatePassword('1234567', '1234567', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Password must be at least 8 characters long'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onError if passwords do not match', () => {
    validatePassword('12345678', '123456789', mockOnError, mockOnSuccess);

    expect(mockOnError).toHaveBeenCalledWith(
      'Error',
      'Passwords do not match'
    );
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  it('calls onSuccess when passwords are valid and match', () => {
    validatePassword('12345678', '12345678', mockOnError, mockOnSuccess);

    expect(mockOnError).not.toHaveBeenCalled();
    expect(mockOnSuccess).toHaveBeenCalledWith('12345678');
  });
});
