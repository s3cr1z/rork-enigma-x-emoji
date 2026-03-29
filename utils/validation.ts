export const validatePassword = (
  password: string,
  confirmPassword: string,
  onError: (title: string, message: string) => void,
  onSuccess: (password: string) => void
) => {
  if (!password || password.trim() === '') {
    onError("Error", "Password cannot be empty");
    return;
  }
  if (password.length < 8) {
    onError("Error", "Password must be at least 8 characters long");
    return;
  }
  if (password !== confirmPassword) {
    onError("Error", "Passwords do not match");
    return;
  }
  onSuccess(password);
};
