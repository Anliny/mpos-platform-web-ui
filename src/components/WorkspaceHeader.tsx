import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Languages, LogOut, Menu } from 'lucide-react';
import { HEADER_MODULES, TENANT_OPTIONS, WORKSPACE_COPY } from '../data/workspaceData';
import type { AuthSession, Locale } from '../types/auth';
import type { HeaderModuleKey } from '../types/workspace';
import { MposLogo } from './MposLogo';

interface WorkspaceHeaderProps {
  locale: Locale;
  session: AuthSession;
  activeModule: HeaderModuleKey;
  selectedTenantId: string;
  onSelectModule: (moduleKey: HeaderModuleKey) => void;
  onSelectTenant: (tenantId: string) => void;
  onLocaleChange: (locale: Locale) => void;
  onSignOut: () => void;
  onOpenMobileMenu: () => void;
}

const LOCALE_OPTIONS: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'th', label: 'ไทย' },
];

export function WorkspaceHeader({
  locale,
  session,
  activeModule,
  selectedTenantId,
  onSelectModule,
  onSelectTenant,
  onLocaleChange,
  onSignOut,
  onOpenMobileMenu,
}: WorkspaceHeaderProps) {
  const t = WORKSPACE_COPY[locale];
  const [openDropdown, setOpenDropdown] = useState<
    'tenant' | 'locale' | 'user' | null
  >(null);
  const headerRef = useRef<HTMLElement>(null);

  const selectedTenant =
    TENANT_OPTIONS.find((item) => item.id === selectedTenantId) ??
    TENANT_OPTIONS[0];

  const currentLocaleLabel =
    LOCALE_OPTIONS.find((item) => item.code === locale)?.label ?? '中文';

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="h-12 bg-white border-b border-[#f0f0f0] px-2.5 sm:px-3 lg:px-4 flex items-center justify-between gap-2 sm:gap-4 shrink-0 relative z-30"
    >
      {/* Left Zone: Mobile Menu Trigger + MingPos Logo + Tenant Dropdown */}
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial lg:shrink-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label={t.menuToggle}
          className="lg:hidden h-8 w-8 rounded-[4px] border border-[#d9d9d9] bg-white flex items-center justify-center text-[rgba(0,0,0,0.65)] hover:border-[#169d71] hover:text-[#169d71] transition-colors shrink-0"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>

        <MposLogo size="sm" />

        {/* Tenant / Organization Selector */}
        <div className="relative min-w-0 flex-1 sm:flex-initial">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) => (prev === 'tenant' ? null : 'tenant'))
            }
            aria-expanded={openDropdown === 'tenant'}
            aria-haspopup="listbox"
            className="h-8 px-2 sm:px-2.5 rounded-[4px] border border-[#d9d9d9] hover:border-[#169d71] bg-white text-xs text-[rgba(0,0,0,0.88)] inline-flex items-center justify-between gap-1.5 w-full sm:w-auto sm:max-w-[235px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890]"
          >
            <span className="truncate">{selectedTenant.name[locale]}</span>
            <ChevronDown
              className="w-3.5 h-3.5 text-[rgba(0,0,0,0.45)] shrink-0"
              aria-hidden="true"
            />
          </button>

          {openDropdown === 'tenant' && (
            <div
              role="listbox"
              aria-label="Tenant Selector"
              className="absolute left-0 top-[calc(100%+4px)] w-64 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] py-1 z-50"
            >
              {TENANT_OPTIONS.map((tenant) => {
                const isSelected = tenant.id === selectedTenant.id;
                return (
                  <button
                    key={tenant.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectTenant(tenant.id);
                      setOpenDropdown(null);
                    }}
                    className={`w-full px-3 py-2 text-left text-xs transition-colors truncate ${
                      isSelected
                        ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                        : 'text-[rgba(0,0,0,0.88)] hover:bg-[#f5f7f8]'
                    }`}
                  >
                    {tenant.name[locale]}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Center Zone: Top-level Horizontal Module Navigation */}
      <nav
        aria-label="MPOS Modules"
        className="hidden lg:flex items-stretch justify-center flex-1 min-w-0 h-full overflow-x-auto"
      >
        <div className="flex items-stretch h-full gap-1 xl:gap-2">
          {HEADER_MODULES.map((mod) => {
            const isActive = mod.key === activeModule;
            return (
              <button
                key={mod.key}
                type="button"
                onClick={() => onSelectModule(mod.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative h-full px-2.5 xl:px-3 inline-flex items-center text-[13px] xl:text-[14px] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#54b890] ${
                  isActive
                    ? 'text-[#169d71] font-medium'
                    : 'text-[rgba(0,0,0,0.88)] hover:text-[#169d71]'
                }`}
              >
                <span>{mod.label[locale]}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[#169d71]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Right Zone: Language Switcher + User Profile Action */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {/* Language Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) => (prev === 'locale' ? null : 'locale'))
            }
            aria-expanded={openDropdown === 'locale'}
            aria-label={
              locale === 'zh'
                ? '切换语言'
                : locale === 'th'
                ? 'เลือกภาษา'
                : 'Language switcher'
            }
            className="h-8 px-2 rounded-[4px] hover:bg-[#f3f5f7] text-xs text-[rgba(0,0,0,0.88)] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890]"
          >
            <Languages
              className="w-3.5 h-3.5 text-[rgba(0,0,0,0.65)] shrink-0"
              aria-hidden="true"
            />
            <span>{currentLocaleLabel}</span>
          </button>

          {openDropdown === 'locale' && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+4px)] w-28 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] py-1 z-50"
            >
              {LOCALE_OPTIONS.map((item) => {
                const isSelected = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => {
                      onLocaleChange(item.code);
                      setOpenDropdown(null);
                    }}
                    className={`w-full px-3 py-1.5 text-left text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                        : 'text-[rgba(0,0,0,0.88)] hover:bg-[#f5f7f8]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* User Account Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown((prev) => (prev === 'user' ? null : 'user'))
            }
            aria-expanded={openDropdown === 'user'}
            className="h-7 px-3 rounded-[4px] border border-[#d9d9d9] hover:border-[#169d71] bg-white text-xs text-[rgba(0,0,0,0.88)] inline-flex items-center gap-1 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890]"
          >
            <span>{session.displayName}</span>
          </button>

          {openDropdown === 'user' && (
            <div
              role="menu"
              className="absolute right-0 top-[calc(100%+4px)] w-44 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] py-1 z-50"
            >
              <div className="px-3 py-2 border-b border-[#f0f0f0] text-xs">
                <div className="text-[rgba(0,0,0,0.45)]">
                  {t.currentAccount}
                </div>
                <div className="font-mono font-medium text-[rgba(0,0,0,0.88)] mt-0.5 truncate">
                  {session.account}
                </div>
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenDropdown(null);
                  onSignOut();
                }}
                className="w-full px-3 py-2 text-left text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#f5f7f8] hover:text-[#ff4d4f] inline-flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.signOut}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
