import type { Locale } from './auth';

export type HeaderModuleKey =
  | 'product-center'
  | 'store-center'
  | 'device-mgmt'
  | 'marketing-center'
  | 'order-center'
  | 'brand-mgmt'
  | 'boh'
  | 'report-center';

export type LocalizedText = Record<Locale, string>;

export interface SidebarMenuItem {
  key: string;
  label: LocalizedText;
  defaultExpanded?: boolean;
  children?: SidebarMenuItem[];
}

export interface TenantOption {
  id: string;
  name: LocalizedText;
  shortCode: string;
}

export type ProductStatus = 'listed' | 'unlisted';

export type ProductType = 'single' | 'combo';

export type ProductVisualKind =
  | 'lemon-water'
  | 'lemon-tea'
  | 'milk-tea'
  | 'yuanyang'
  | 'cola'
  | 'spicy-noodle'
  | 'beef-noodle'
  | 'char-siu'
  | 'roast-duck'
  | 'roast-goose'
  | 'tea-generic'
  | 'noodle-generic'
  | 'rice-generic'
  | 'snack-generic';

export interface ProductItem {
  index: number;
  sku: string;
  productId: number;
  name: LocalizedText;
  category: LocalizedText;
  type: ProductType;
  status: ProductStatus;
  visualKind: ProductVisualKind;
  tenant: string;
  price: number;
  unit: LocalizedText;
}

export type MemberStatus = 'active' | 'disabled';

export interface MemberItem {
  index: number;
  id: string;
  name: string;
  phone: string;
  email: string;
  validity: LocalizedText;
  effectiveDate: string;
  groupName: LocalizedText;
  status: MemberStatus;
  tenant: string;
}

export interface MemberSearchFilter {
  name: string;
  phone: string;
}

export type QueryLogicOperator = 'and' | 'or';

export type QueryFieldKey = 'name' | 'sku' | 'category' | 'status';

export interface QueryCondition {
  id: string;
  field: QueryFieldKey;
  value: string;
}

export type YesNoFilter = 'all' | 'yes' | 'no';

export type ShelfFilter = 'all' | 'on' | 'off';

export interface SingleItemRecord {
  id: number;
  sku: string;
  name: LocalizedText;
  category: LocalizedText;
  tags: string[];
  isSingleSpec: boolean;
  isMainProduct: boolean;
  isPublished: boolean;
  version: number;
  isOnShelf: boolean;
  tenant: string;
  creator: string;
  createdAt: string;
  updatedAt: string;
  price: number;
  unit: LocalizedText;
  customFlavor?: string;
  validityType?: 'permanent' | 'scheduled' | 'limited';
  effectiveDate?: string;
  iconUrl?: string;
  description?: string;
}

export interface SingleItemFilter {
  keyword: string;
  isSingleSpec: YesNoFilter;
  category: string;
  tag: string;
  isMainProduct: YesNoFilter;
  isPublished: YesNoFilter;
  isOnShelf: ShelfFilter;
}

