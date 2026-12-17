import { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { HEADER_MODULES, SIDEBAR_MENUS } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type { HeaderModuleKey, SidebarMenuItem } from '../types/workspace';

interface WorkspaceSidebarProps {
  locale: Locale;
  activeModule: HeaderModuleKey;
  activeMenuKey: string;
  mobileOpen: boolean;
  onSelectModule: (moduleKey: HeaderModuleKey) => void;
  onSelectMenuKey: (menuKey: string) => void;
  onCloseMobile: () => void;
}

export function WorkspaceSidebar({
  locale,
  activeModule,
  activeMenuKey,
  mobileOpen,
  onSelectModule,
  onSelectMenuKey,
  onCloseMobile,
}: WorkspaceSidebarProps) {
  const menuItems = SIDEBAR_MENUS[activeModule] ?? [];
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      Object.values(SIDEBAR_MENUS).forEach((items) => {
        items.forEach((item) => {
          if (item.defaultExpanded) {
            initial[item.key] = true;
          }
        });
      });
      return initial;
    }
  );

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderMenuList = (items: SidebarMenuItem[]) => (
    <ul className="space-y-0.5">
      {items.map((item) => {
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const isExpanded = Boolean(expandedKeys[item.key]);
        const isSelected = activeMenuKey === item.key;
        const hasSelectedChild = Boolean(
          item.children?.some((child) => child.key === activeMenuKey)
        );

        return (
          <li key={item.key}>
            <button
              type="button"
              onClick={() => {
                if (hasChildren) {
                  toggleExpand(item.key);
                } else {
                  onSelectMenuKey(item.key);
                  onCloseMobile();
                }
              }}
              aria-expanded={hasChildren ? isExpanded : undefined}
              className={`w-full h-9 px-3 rounded-[4px] flex items-center justify-between gap-2 text-[13px] transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890] ${
                isSelected
                  ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                  : hasSelectedChild
                  ? 'text-[#169d71] font-normal hover:bg-[#f5f7f8]'
                  : 'text-[rgba(0,0,0,0.88)] hover:bg-[#f5f7f8] hover:text-[#169d71]'
              }`}
            >
              <span className="truncate">{item.label[locale]}</span>
              {hasChildren &&
                (isExpanded ? (
                  <ChevronUp
                    className={`w-3.5 h-3.5 shrink-0 ${
                      hasSelectedChild
                        ? 'text-[#169d71]'
                        : 'text-[rgba(0,0,0,0.45)]'
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 ${
                      hasSelectedChild
                        ? 'text-[#169d71]'
                        : 'text-[rgba(0,0,0,0.45)]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
            </button>

            {hasChildren && isExpanded && item.children && (
              <ul className="mt-0.5 space-y-0.5 pl-4">
                {item.children.map((child) => {
                  const childSelected = activeMenuKey === child.key;
                  return (
                    <li key={child.key}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectMenuKey(child.key);
                          onCloseMobile();
                        }}
                        className={`w-full h-8 px-3 rounded-[4px] flex items-center text-[12px] transition-colors text-left ${
                          childSelected
                            ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                            : 'text-[rgba(0,0,0,0.65)] hover:bg-[#f5f7f8] hover:text-[#169d71]'
                        }`}
                      >
                        <span className="truncate">{child.label[locale]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* Desktop Fixed Left Sidebar (#ffffff siderBg, #e9f6f0 active item, 4px radius) */}
      <aside
        aria-label="Sidebar Navigation"
        className="hidden lg:flex flex-col w-[196px] shrink-0 bg-white border-r border-[#f0f0f0] py-2 px-2 overflow-y-auto"
      >
        <nav className="flex-1">{renderMenuList(menuItems)}</nav>
      </aside>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/30"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[82vw] h-full bg-white border-r border-[#f0f0f0] flex flex-col">
            <div className="h-12 px-3 border-b border-[#f0f0f0] flex items-center justify-between">
              <span className="text-xs font-semibold text-[rgba(0,0,0,0.88)]">
                {HEADER_MODULES.find((m) => m.key === activeModule)?.label[
                  locale
                ] ?? 'MPOS'}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close menu"
                className="h-8 w-8 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.65)] hover:bg-[#f3f5f7]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Top Module Selector */}
            <div className="p-2 border-b border-[#f0f0f0] grid grid-cols-2 gap-1">
              {HEADER_MODULES.map((mod) => {
                const isActive = mod.key === activeModule;
                return (
                  <button
                    key={mod.key}
                    type="button"
                    onClick={() => onSelectModule(mod.key)}
                    className={`h-8 px-2 rounded-[4px] text-xs truncate text-left transition-colors ${
                      isActive
                        ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                        : 'text-[rgba(0,0,0,0.65)] hover:bg-[#f5f7f8]'
                    }`}
                  >
                    {mod.label[locale]}
                  </button>
                );
              })}
            </div>

            <nav className="flex-1 overflow-y-auto p-2">
              {renderMenuList(menuItems)}
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
