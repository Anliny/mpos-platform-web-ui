export type Locale = 'zh' | 'en' | 'th';

export interface LoginCredentials {
  account: string;
  password: string;
}

export interface AuthSession {
  account: string;
  displayName: string;
  signedInAt: string;
  rememberAccount: boolean;
}

export interface ValidationResult {
  valid: boolean;
  fieldErrors: {
    account?: string;
    password?: string;
  };
}
