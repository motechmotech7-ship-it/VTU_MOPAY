export function validateEmail(value) {
  if (!value.trim()) return "Email is required";
  if (!/^\S+@\S+\.\S+$/.test(value)) return "Enter a valid email address";
  return "";
}

export function validatePhone(value) {
  if (!value.trim()) return "Phone number is required";
  if (!/^[0-9+\s-]{10,15}$/.test(value)) return "Enter a valid phone number";
  return "";
}

export function validateFullName(value) {
  if (!value.trim()) return "Full name is required";
  if (value.trim().length < 3) return "Enter your full name";
  return "";
}

export function validatePassword(value) {
  if (!value) return "Password is required";
  if (value.length < 8) return "Password must be at least 8 characters";
  return "";
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return "Confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return "";
}
