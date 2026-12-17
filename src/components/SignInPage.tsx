import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  Languages,
  Lock,
  User,
} from 'lucide-react';
import { COPY, DEMO_ACCOUNT } from '../data/mposConfig';
import type { AuthSession, Locale } from '../types/auth';
import {
  authenticateAccount,
  validateLoginForm,
} from '../utils/authValidation';
import { IsometricPosScene } from './IsometricPosScene';
import { MposLogo } from './MposLogo';

interface SignInPageProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  initialAccount?: string;
  onAuthenticated: (session: AuthSession) => void;
}

const LOCALE_OPTIONS: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'th', label: 'ไทย' },
];

export function SignInPage({
  locale,
  onLocaleChange,
  initialAccount = '',
  onAuthenticated,
}: SignInPageProps) {
  const t = COPY[locale];

  const [account, setAccount] = useState(
    initialAccount || DEMO_ACCOUNT.account
  );
  const [password, setPassword] = useState(DEMO_ACCOUNT.password);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberAccount, setRememberAccount] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<{
    account?: string;
    password?: string;
  }>({});
  const [formError, setFormError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearErrors = () => {
    setFieldErrors({});
    setFormError(undefined);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    clearErrors();

    const validation = validateLoginForm(account, password, locale);
    if (!validation.valid) {
      setFieldErrors(validation.fieldErrors);
      return;
    }

    const matched = authenticateAccount(account, password);
    if (!matched) {
      setFormError(t.errors.invalidCredentials);
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      onAuthenticated({
        account: matched.account,
        displayName:
          locale === 'zh'
            ? DEMO_ACCOUNT.displayNameZh
            : locale === 'th'
            ? DEMO_ACCOUNT.displayNameTh
            : DEMO_ACCOUNT.displayNameEn,
        signedInAt: new Date().toISOString(),
        rememberAccount,
      });
    }, 150);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[linear-gradient(135deg,#0b7857_0%,#169d71_46%,#1fc18d_100%)] text-white p-6 sm:p-8 lg:px-12 lg:py-8">
      {/* Subtle Isometric Diamond Grid Background (derived from Mpos theme tints) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="iso-grid"
            width="64"
            height="37"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0 L64 18.5 L32 37 L0 18.5 Z"
              fill="none"
              stroke="#e9f6f0"
              strokeWidth="0.65"
              strokeOpacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#iso-grid)" />
      </svg>

      {/* Ambient Center-Left Light & Right Soft Theme Halo (shows behind white frosted card) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-24 top-1/2 -translate-y-1/2 h-[620px] w-[760px] rounded-full bg-[#7ac4a4]/35 blur-3xl z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-8 top-1/3 h-[420px] w-[420px] rounded-full bg-[#e9f6f0]/20 blur-3xl z-0"
      />

      {/* Top Bar: Top-Left Brand Lockup + Top-Right Trilingual Switcher */}
      <header className="relative z-20 flex items-center justify-between gap-4 sm:gap-6">
        <div className="flex items-center gap-3">
          <MposLogo inverted size="md" />
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white tracking-wide">
              {t.brandPlatformTitle}
            </span>
            <span className="text-[11px] text-[#e9f6f0]/90 tracking-wide">
              {t.brandSubtitle}
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label={
            locale === 'zh'
              ? '切换语言'
              : locale === 'th'
              ? 'เลือกภาษา'
              : 'Language switcher'
          }
          className="inline-flex items-center gap-0.5 rounded-[4px] bg-white/15 backdrop-blur-md border border-white/30 p-0.5 shrink-0"
        >
          <Languages
            className="w-3.5 h-3.5 text-white/85 ml-2 mr-1 shrink-0"
            aria-hidden="true"
          />
          {LOCALE_OPTIONS.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onLocaleChange(item.code)}
              aria-pressed={locale === item.code}
              className={`px-2.5 py-1 rounded-[3px] text-xs font-medium transition-colors whitespace-nowrap ${
                locale === item.code
                  ? 'bg-white text-[#0b7857]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content: Left Isometric 3D POS Scene + Right White Frosted Glass Card */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-8 xl:gap-12 max-w-[1320px] w-full mx-auto py-4">
        {/* Left Isometric Illustration */}
        <div className="hidden lg:flex flex-1 items-center justify-center">
          <IsometricPosScene />
        </div>

        {/* Right Floating White Frosted Glass Login Card */}
        <div className="w-full max-w-[380px] lg:mr-6 xl:mr-10 relative">
          <div className="rounded-[4px] bg-white/85 backdrop-blur-xl border border-white/80 px-8 py-10 shadow-[0_24px_48px_rgba(3,82,61,0.22)] text-black/88">
            <h1 className="font-display text-2xl font-semibold tracking-wide text-[#03523d] text-center mb-9">
              {t.signInHeading}
            </h1>

            {formError && (
              <div
                role="alert"
                className="mb-5 rounded-[4px] border border-[#ff4d4f]/40 bg-[#ff4d4f]/10 px-3 py-2 flex items-start gap-2 text-xs font-medium text-[#cf1322]"
              >
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Underline Account Input */}
              <div>
                <label htmlFor="mpos-account" className="sr-only">
                  {t.accountLabel}
                </label>
                <div className="relative">
                  <User
                    className="w-4 h-4 text-[#0b7857]/70 pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="mpos-account"
                    type="text"
                    autoComplete="username"
                    value={account}
                    onChange={(e) => {
                      setAccount(e.target.value);
                      if (fieldErrors.account || formError) clearErrors();
                    }}
                    placeholder={t.accountPlaceholder}
                    aria-invalid={Boolean(fieldErrors.account)}
                    className={`w-full h-10 pl-7 pr-2 bg-transparent border-0 border-b text-sm text-black/88 placeholder:text-black/45 focus:outline-none transition-colors ${
                      fieldErrors.account
                        ? 'border-[#ff4d4f] focus:border-[#ff4d4f]'
                        : 'border-black/15 hover:border-[#33ab7f] focus:border-[#169d71]'
                    }`}
                  />
                </div>
                {fieldErrors.account && (
                  <p role="alert" className="mt-1.5 text-xs text-[#ff4d4f]">
                    {fieldErrors.account}
                  </p>
                )}
              </div>

              {/* Underline Password Input */}
              <div>
                <label htmlFor="mpos-password" className="sr-only">
                  {t.passwordLabel}
                </label>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-[#0b7857]/70 pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="mpos-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password || formError) clearErrors();
                    }}
                    placeholder={t.passwordPlaceholder}
                    aria-invalid={Boolean(fieldErrors.password)}
                    className={`w-full h-10 pl-7 pr-9 bg-transparent border-0 border-b text-sm text-black/88 placeholder:text-black/45 focus:outline-none transition-colors ${
                      fieldErrors.password
                        ? 'border-[#ff4d4f] focus:border-[#ff4d4f]'
                        : 'border-black/15 hover:border-[#33ab7f] focus:border-[#169d71]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? t.hidePassword : t.showPassword}
                    className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-[4px] flex items-center justify-center text-black/45 hover:text-[#169d71] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890]"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p role="alert" className="mt-1.5 text-xs text-[#ff4d4f]">
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Remember Password */}
              <div className="flex items-center pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <span className="relative inline-flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={rememberAccount}
                      onChange={(e) => setRememberAccount(e.target.checked)}
                      className="peer h-3.5 w-3.5 appearance-none rounded-[2px] border border-black/30 bg-white/60 checked:bg-[#169d71] checked:border-[#169d71] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890]"
                    />
                    <Check
                      className="w-2.5 h-2.5 text-white pointer-events-none absolute opacity-0 peer-checked:opacity-100 transition-opacity"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-xs text-black/65">
                    {t.rememberAccount}
                  </span>
                </label>
              </div>

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 mt-2 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] active:bg-[#0b7857] disabled:opacity-60 text-white text-sm font-medium tracking-wide transition-colors shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890] whitespace-nowrap"
              >
                {isSubmitting ? t.loggingIn : t.loginButton}
              </button>
            </form>
          </div>

          {/* Subtle Card Ground Drop Shadow */}
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-3 w-4/5 rounded-full bg-[#03523d]/25 blur-md"
          />
        </div>
      </main>

      {/* Bottom Center Copyright & ICP Filing */}
      <footer className="relative z-10 text-center text-xs text-white/90 pt-2">
        <span>{t.copyright}</span>{' '}
        <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
        >
          {t.icpNumber}
        </a>
      </footer>
    </div>
  );
}
