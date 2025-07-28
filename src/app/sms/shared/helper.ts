/**
 * Validates if the given string is a valid email address.
 * @param emailId The emailId string to validate.
 * @returns true if valid email, false otherwise.
 */
export function isValidEmail(emailId: string | null | undefined): boolean {
  if (!emailId || typeof emailId !== 'string') return false;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(emailId.trim());
}

/**
 * Checks if a string is not empty or just whitespace.
 * @param value The string to check.
 * @returns true if not empty, false otherwise.
 */
export function isNotEmpty(value: string | null | undefined): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}
