export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const passwordChecks = (password) => ({
  minLength: password.length >= 8,
  lowercase: /[a-z]/.test(password),
  uppercase: /[A-Z]/.test(password),
  digit: /\d/.test(password),
  special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
});

export const isPasswordValid = (password) => {
  const checks = passwordChecks(password);

  return Object.values(checks).every(Boolean);
};