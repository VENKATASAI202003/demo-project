// Check if value is empty after trim
export function isRequired(value: string): boolean {
  return value.trim().length > 0;
}

// Basic email validation
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Basic password rule: at least 6 chars
export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

// CGPA should be between 0 and 10
export function isValidCgpa(cgpa: number): boolean {
  return cgpa >= 0 && cgpa <= 10;
}