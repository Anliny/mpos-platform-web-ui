import { COPY, DEMO_ACCOUNT } from '../data/mposConfig';
import type { Locale, ValidationResult } from '../types/auth';

export function validateLoginForm(
  account: string,
  password: string,
  locale: Locale
): ValidationResult {
  const t = COPY[locale].errors;
  const fieldErrors: ValidationResult['fieldErrors'] = {};
  const trimmed = account.trim();

  if (!trimmed) {
    fieldErrors.account = t.accountRequired;
  } else if (trimmed.length < 2) {
    fieldErrors.account = t.accountTooShort;
  }

  if (!password) {
    fieldErrors.password = t.passwordRequired;
  } else if (password.length < 6) {
    fieldErrors.password = t.passwordTooShort;
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
  };
}

export function authenticateAccount(
  account: string,
  password: string
): { account: string; displayName: string } | null {
  const normalized = account.trim().toLowerCase();
  if (
    (normalized === DEMO_ACCOUNT.account ||
      normalized === 'manager@mpos.cn') &&
    password === DEMO_ACCOUNT.password
  ) {
    return {
      account: account.trim(),
      displayName: account.trim(),
    };
  }
  return null;
}
