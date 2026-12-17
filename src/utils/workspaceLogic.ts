import type { Locale } from '../types/auth';
import type {
  MemberItem,
  MemberSearchFilter,
  ProductItem,
  QueryCondition,
  QueryLogicOperator,
} from '../types/workspace';

export function filterProducts(
  items: ReadonlyArray<ProductItem>,
  conditions: ReadonlyArray<QueryCondition>,
  operator: QueryLogicOperator,
  locale: Locale
): ProductItem[] {
  const activeConditions = conditions.filter(
    (c) => c.value.trim().length > 0
  );
  if (activeConditions.length === 0) {
    return [...items];
  }

  return items.filter((item) => {
    const matchesCondition = (cond: QueryCondition): boolean => {
      const needle = cond.value.trim().toLowerCase();
      switch (cond.field) {
        case 'sku':
          return item.sku.toLowerCase().includes(needle);
        case 'name':
          return (
            item.name[locale].toLowerCase().includes(needle) ||
            item.name.zh.toLowerCase().includes(needle) ||
            item.name.en.toLowerCase().includes(needle)
          );
        case 'category':
          return (
            item.category[locale].toLowerCase().includes(needle) ||
            item.category.zh.toLowerCase().includes(needle)
          );
        case 'status':
          return item.status === needle;
        default:
          return true;
      }
    };

    if (operator === 'and') {
      return activeConditions.every(matchesCondition);
    }
    return activeConditions.some(matchesCondition);
  });
}

export function paginateItems<T>(
  items: ReadonlyArray<T>,
  page: number,
  pageSize: number
): {
  rows: T[];
  total: number;
  totalPages: number;
  currentPage: number;
} {
  const safeSize = Math.max(1, pageSize);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safeSize;
  const rows = items.slice(start, start + safeSize);

  return {
    rows,
    total,
    totalPages,
    currentPage,
  };
}

export type PaginationToken = number | 'ellipsis-left' | 'ellipsis-right';

export function buildPaginationTokens(
  currentPage: number,
  totalPages: number
): PaginationToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-right', totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'ellipsis-left',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    'ellipsis-left',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis-right',
    totalPages,
  ];
}

export function parseJumpPage(input: string, totalPages: number): number | null {
  const trimmed = input.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const num = Number.parseInt(trimmed, 10);
  if (Number.isNaN(num) || num < 1) {
    return 1;
  }
  if (num > totalPages) {
    return totalPages;
  }
  return num;
}

export function filterMembers(
  items: ReadonlyArray<MemberItem>,
  filter: MemberSearchFilter
): MemberItem[] {
  const nameNeedle = filter.name.trim().toLowerCase();
  const phoneNeedle = filter.phone.trim().toLowerCase();

  if (!nameNeedle && !phoneNeedle) {
    return [...items];
  }

  return items.filter((item) => {
    const matchesName = nameNeedle
      ? item.name.toLowerCase().includes(nameNeedle) ||
        item.id.toLowerCase().includes(nameNeedle)
      : true;
    const matchesPhone = phoneNeedle
      ? item.phone.toLowerCase().includes(phoneNeedle)
      : true;
    return matchesName && matchesPhone;
  });
}
