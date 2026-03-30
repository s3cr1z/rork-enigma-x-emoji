// @ts-nocheck
import React from "react";
import CreatePasswordScreen from "./create-password";
import { Alert } from "react-native";
import { fireEvent, render } from "@testing-library/react-native";

jest.mock('expo-router', () => ({
  router: {
    back: jest.fn(),
    push: jest.fn(),
  },
}));

jest.mock('@/providers/AuthProvider', () => ({
  useAuth: () => ({
    setUserPassword: jest.fn(),
  }),
}));

// Mock expo-status-bar
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

// Mock lucide-react-native
jest.mock('lucide-react-native', () => ({
  ChevronLeft: () => null,
}));

// Mock expo-linear-gradient
jest.mock('expo-linear-gradient', () => ({
  LinearGradient: ({ children }) => <>{children}</>,
}));

describe("CreatePasswordScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("shows an error when passwords do not match", () => {
    const alertSpy = jest.spyOn(Alert, "alert");

    const { getByPlaceholderText, getByText } = render(<CreatePasswordScreen />);

    // Get the inputs
    const passwordInput = getByPlaceholderText("Password");
    const confirmPasswordInput = getByPlaceholderText("Confirm Password");
    const createButton = getByText("Create Account");

    // Type a password that is long enough
    fireEvent.changeText(passwordInput, "validpassword123");

    // Type a mismatched confirm password
    fireEvent.changeText(confirmPasswordInput, "validpassword456");

    // Submit
    fireEvent.press(createButton);

    // Verify Alert was called with the mismatch error
    expect(alertSpy).toHaveBeenCalledWith("Error", "Passwords do not match");
  });
});
