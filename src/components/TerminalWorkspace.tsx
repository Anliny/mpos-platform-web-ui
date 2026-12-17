import { useState } from 'react';
import { createInitialSingleItems } from '../data/singleItemData';
import {
  createInitialMembers,
  createInitialProducts,
  SIDEBAR_MENUS,
  TENANT_OPTIONS,
} from '../data/workspaceData';
import type { AuthSession, Locale } from '../types/auth';
import type {
  HeaderModuleKey,
  MemberItem,
  ProductItem,
  SingleItemRecord,
} from '../types/workspace';
import { MemberListView } from './MemberListView';
import { ProductListView } from './ProductListView';
import { SecondaryModuleView } from './SecondaryModuleView';
import { SingleItemView } from './SingleItemView';
import { WorkspaceHeader } from './WorkspaceHeader';
import { WorkspaceSidebar } from './WorkspaceSidebar';

interface TerminalWorkspaceProps {
  locale: Locale;
  session: AuthSession;
  onLocaleChange: (locale: Locale) => void;
  onSignOut: () => void;
}

export function TerminalWorkspace({
  locale,
  session,
  onLocaleChange,
  onSignOut,
}: TerminalWorkspaceProps) {
  const [activeModule, setActiveModule] =
    useState<HeaderModuleKey>('product-center');
  const [activeMenuKey, setActiveMenuKey] = useState<string>('single-item');
  const [selectedTenantId, setSelectedTenantId] = useState<string>('lv-cn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState<ProductItem[]>(() =>
    createInitialProducts()
  );
  const [singleItems, setSingleItems] = useState<SingleItemRecord[]>(() =>
    createInitialSingleItems()
  );
  const [members, setMembers] = useState<MemberItem[]>(() =>
    createInitialMembers()
  );

  const selectedTenant =
    TENANT_OPTIONS.find((item) => item.id === selectedTenantId) ??
    TENANT_OPTIONS[0];

  const handleSelectModule = (moduleKey: HeaderModuleKey) => {
    setActiveModule(moduleKey);
    if (moduleKey === 'product-center') {
      setActiveMenuKey('single-item');
      return;
    }
    const firstItem = SIDEBAR_MENUS[moduleKey]?.[0];
    if (firstItem?.children && firstItem.children.length > 0) {
      setActiveMenuKey(firstItem.children[0].key);
    } else {
      setActiveMenuKey(firstItem ? firstItem.key : moduleKey);
    }
  };

  const handleToggleProductStatus = (productId: number) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              status: item.status === 'listed' ? 'unlisted' : 'listed',
            }
          : item
      )
    );
  };

  const handleToggleSingleItemShelf = (id: number) => {
    setSingleItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isOnShelf: !item.isOnShelf } : item
      )
    );
  };

  const handleUpdateSingleItem = (
    id: number,
    patch: Partial<
      Pick<
        SingleItemRecord,
        | 'name'
        | 'category'
        | 'isSingleSpec'
        | 'isMainProduct'
        | 'isPublished'
        | 'isOnShelf'
        | 'version'
        | 'price'
        | 'unit'
        | 'customFlavor'
        | 'validityType'
        | 'effectiveDate'
        | 'iconUrl'
        | 'description'
        | 'tags'
      >
    >
  ) => {
    setSingleItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...patch, updatedAt: '2026-12-16 20:50:00' }
          : item
      )
    );
  };

  const handleCreateSingleItem = (newItem: SingleItemRecord) => {
    setSingleItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateMember = (
    id: string,
    patch: Partial<Pick<MemberItem, 'name' | 'phone' | 'email' | 'status'>>
  ) => {
    setMembers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const isSingleItemActive =
    activeModule === 'product-center' && activeMenuKey === 'single-item';
  const isProductListActive =
    activeModule === 'product-center' && activeMenuKey === 'product-list';
  const isMemberListActive =
    activeModule === 'marketing-center' && activeMenuKey === 'member-list';

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#f3f5f7] text-[rgba(0,0,0,0.88)]">
      {/* Top Header (#ffffff headerBg, tenant selector, module tabs, locale & account) */}
      <WorkspaceHeader
        locale={locale}
        session={session}
        activeModule={activeModule}
        selectedTenantId={selectedTenantId}
        onSelectModule={handleSelectModule}
        onSelectTenant={setSelectedTenantId}
        onLocaleChange={onLocaleChange}
        onSignOut={onSignOut}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Body Layout: Left Sidebar + Right Main Container (#f3f5f7, 10px padding) */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        <WorkspaceSidebar
          locale={locale}
          activeModule={activeModule}
          activeMenuKey={activeMenuKey}
          mobileOpen={mobileMenuOpen}
          onSelectModule={handleSelectModule}
          onSelectMenuKey={setActiveMenuKey}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0 min-h-0 flex flex-col p-[10px] overflow-hidden bg-[#f3f5f7]">
          {isSingleItemActive ? (
            <SingleItemView
              locale={locale}
              items={singleItems}
              tenantLabel={selectedTenant.shortCode}
              creatorName={session.displayName}
              onToggleShelf={handleToggleSingleItemShelf}
              onUpdateItem={handleUpdateSingleItem}
              onCreateItem={handleCreateSingleItem}
            />
          ) : isProductListActive ? (
            <ProductListView
              locale={locale}
              products={products}
              tenantLabel={selectedTenant.shortCode}
              onToggleProductStatus={handleToggleProductStatus}
            />
          ) : isMemberListActive ? (
            <MemberListView
              locale={locale}
              members={members}
              tenantLabel={selectedTenant.shortCode}
              onUpdateMember={handleUpdateMember}
            />
          ) : (
            <SecondaryModuleView
              locale={locale}
              activeModule={activeModule}
              activeMenuKey={activeMenuKey}
              tenantLabel={selectedTenant.shortCode}
            />
          )}
        </main>
      </div>
    </div>
  );
}
