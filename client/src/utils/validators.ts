import { VALIDATION } from '../constants';

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number (Kazakhstan format)
 */
export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length === 11 && (cleaned.startsWith('7') || cleaned.startsWith('8'));
}

/**
 * Validate password strength
 */
export function isValidPassword(password: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (password.length < VALIDATION.MIN_PASSWORD_LENGTH) {
    errors.push(`Минимум ${VALIDATION.MIN_PASSWORD_LENGTH} символов`);
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Минимум одна заглавная буква');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Минимум одна строчная буква');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Минимум одна цифра');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate file type
 */
export function isValidImageType(file: File): boolean {
  return VALIDATION.ALLOWED_IMAGE_TYPES.includes(file.type);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File): boolean {
  return file.size <= VALIDATION.MAX_FILE_SIZE;
}

/**
 * Validate required field
 */
export function isRequired(value: string | undefined | null): boolean {
  return value !== undefined && value !== null && value.trim().length > 0;
}

/**
 * Validate min length
 */
export function minLength(value: string, min: number): boolean {
  return value.length >= min;
}

/**
 * Validate max length
 */
export function maxLength(value: string, max: number): boolean {
  return value.length <= max;
}

/**
 * Validate number range
 */
export function isInRange(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

/**
 * Validate URL format
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Form validation helper
 */
export interface ValidationRule {
  validator: (value: unknown) => boolean;
  message: string;
}

export function validateField(value: unknown, rules: ValidationRule[]): string | null {
  for (const rule of rules) {
    if (!rule.validator(value)) {
      return rule.message;
    }
  }
  return null;
}
