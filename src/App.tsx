import { useEffect, useState } from 'react';
import { SignInPage } from './components/SignInPage';
import { TerminalWorkspace } from './components/TerminalWorkspace';
import { COPY } from './data/mposConfig';
import type { AuthSession, Locale } from './types/auth';

const SESSION_KEY = 'mpos_auth_session_v2';
const ACCOUNT_KEY = 'mpos_remembered_account_v1';
const LOCALE_KEY = 'mpos_locale_v1';

function readStoredSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed && parsed.account) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function readRememberedAccount(): string {
  try {
    return window.localStorage.getItem(ACCOUNT_KEY) ?? '';
  } catch {
    return '';
  }
}

function readStoredLocale(): Locale {
  try {
    const raw = window.localStorage.getItem(LOCALE_KEY);
    if (raw === 'en' || raw === 'th' || raw === 'zh') {
      return raw;
    }
    return 'zh';
  } catch {
    return 'zh';
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => readStoredLocale());
  const [session, setSession] = useState<AuthSession | null>(() =>
    readStoredSession()
  );
  const [rememberedAccount, setRememberedAccount] = useState<string>(() =>
    readRememberedAccount()
  );

  useEffect(() => {
    const targetPath = session ? '/pos' : '/sign';
    if (window.location.pathname !== targetPath) {
      window.history.replaceState(null, '', targetPath);
    }
  }, [session]);

  useEffect(() => {
    document.documentElement.lang =
      locale === 'zh' ? 'zh-CN' : locale === 'th' ? 'th' : 'en';
    document.title = session
      ? locale === 'zh'
        ? 'MingPos · 商品中心'
        : locale === 'th'
        ? 'MingPos · ศูนย์สินค้า'
        : 'MingPos · Workspace'
      : COPY[locale].pageTitle;
    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, session]);

  const handleAuthenticated = (nextSession: AuthSession) => {
    setSession(nextSession);
    try {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      if (nextSession.rememberAccount) {
        window.localStorage.setItem(ACCOUNT_KEY, nextSession.account);
        setRememberedAccount(nextSession.account);
      } else {
        window.localStorage.removeItem(ACCOUNT_KEY);
        setRememberedAccount('');
      }
    } catch {
      // ignore storage errors
    }
  };

  const handleSignOut = () => {
    setSession(null);
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore storage errors
    }
  };

  if (session) {
    return (
      <TerminalWorkspace
        locale={locale}
        session={session}
        onLocaleChange={setLocale}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <SignInPage
      locale={locale}
      onLocaleChange={setLocale}
      initialAccount={rememberedAccount}
      onAuthenticated={handleAuthenticated}
    />
  );
}
