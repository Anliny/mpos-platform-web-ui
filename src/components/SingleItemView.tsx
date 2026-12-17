import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  LayoutGrid,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  Table2,
  X,
} from 'lucide-react';
import {
  SingleItemBasicInfoModal,
  type SingleItemBasicInfoPatch,
} from './SingleItemBasicInfoModal';
import {
  createEmptySingleItemFilter,
  filterSingleItems,
  SINGLE_ITEM_CATEGORIES,
  SINGLE_ITEM_COPY,
  SINGLE_ITEM_TAGS,
} from '../data/singleItemData';
import { WORKSPACE_COPY } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type {
  ShelfFilter,
  SingleItemFilter,
  SingleItemRecord,
  YesNoFilter,
} from '../types/workspace';
import {
  buildPaginationTokens,
  paginateItems,
  parseJumpPage,
} from '../utils/workspaceLogic';

interface SingleItemViewProps {
  locale: Locale;
  items: SingleItemRecord[];
  tenantLabel: string;
  creatorName: string;
  onToggleShelf: (id: number) => void;
  onUpdateItem: (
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
  ) => void;
  onCreateItem: (item: SingleItemRecord) => void;
}

export function SingleItemView({
  locale,
  items,
  tenantLabel,
  creatorName,
  onToggleShelf,
  onUpdateItem,
  onCreateItem,
}: SingleItemViewProps) {
  const t = SINGLE_ITEM_COPY[locale];
  const common = WORKSPACE_COPY[locale];

  const [draftFilter, setDraftFilter] = useState<SingleItemFilter>(() =>
    createEmptySingleItemFilter()
  );
  const [appliedFilter, setAppliedFilter] = useState<SingleItemFilter>(() =>
    createEmptySingleItemFilter()
  );
  const [filtersExpanded, setFiltersExpanded] = useState(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [jumpInput, setJumpInput] = useState('');

  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [editingItemId, setEditingItemId] = useState<number | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  const [createForm, setCreateForm] = useState<{
    name: string;
    sku: string;
    categoryIndex: number;
    price: string;
    tag: string;
    isSingleSpec: boolean;
    isMainProduct: boolean;
    isPublished: boolean;
    isOnShelf: boolean;
    description: string;
  }>({
    name: '',
    sku: `PN0000${1012 + items.length}`,
    categoryIndex: 0,
    price: '28',
    tag: 'new',
    isSingleSpec: true,
    isMainProduct: true,
    isPublished: true,
    isOnShelf: true,
    description: '',
  });

  const filtered = filterSingleItems(items, appliedFilter, locale);
  const { rows, total, totalPages, currentPage } = paginateItems(
    filtered,
    page,
    pageSize
  );
  const pageTokens = buildPaginationTokens(currentPage, totalPages);

  const editingItem =
    editingItemId !== null
      ? items.find((item) => item.id === editingItemId) ?? null
      : null;

  const hasActiveFilter =
    Boolean(appliedFilter.keyword.trim()) ||
    appliedFilter.isSingleSpec !== 'all' ||
    Boolean(appliedFilter.category.trim()) ||
    Boolean(appliedFilter.tag) ||
    appliedFilter.isMainProduct !== 'all' ||
    appliedFilter.isPublished !== 'all' ||
    appliedFilter.isOnShelf !== 'all';

  const resolvedTenantDisplay =
    tenantLabel === 'LV[中国]' ? t.defaultTenant : tenantLabel || t.defaultTenant;

  const showToast = (msg: string) => {
    setNoticeText(msg);
    window.setTimeout(() => {
      setNoticeText((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleSearch = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setAppliedFilter({ ...draftFilter });
    setPage(1);
  };

  const handleReset = () => {
    const empty = createEmptySingleItemFilter();
    setDraftFilter(empty);
    setAppliedFilter(empty);
    setPage(1);
    setJumpInput('');
  };

  const handleJumpSubmit = () => {
    const target = parseJumpPage(jumpInput, totalPages);
    if (target !== null) {
      setPage(target);
      setJumpInput('');
    }
  };

  const openBasicInfoModal = (item: SingleItemRecord) => {
    setOpenMenuId(null);
    setEditingItemId(item.id);
  };

  const handleOpenCreate = () => {
    const maxId = items.reduce((max, item) => Math.max(max, item.id), 1333);
    setCreateForm({
      name: '',
      sku: `PN${String(maxId + 1).padStart(8, '0')}`,
      categoryIndex: 0,
      price: '28',
      tag: 'new',
      isSingleSpec: true,
      isMainProduct: true,
      isPublished: true,
      isOnShelf: true,
      description: '',
    });
    setCreateOpen(true);
  };

  const handleSubmitCreate = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = createForm.name.trim();
    if (!trimmedName) return;
    const maxId = items.reduce((max, item) => Math.max(max, item.id), 1333);
    const now = '2026-12-16 20:50:00';
    const category =
      SINGLE_ITEM_CATEGORIES[createForm.categoryIndex] ?? SINGLE_ITEM_CATEGORIES[0];
    const parsedPrice = Number.parseFloat(createForm.price);

    onCreateItem({
      id: maxId + 1,
      sku: createForm.sku.trim() || `PN${String(maxId + 1).padStart(8, '0')}`,
      name: { zh: trimmedName, en: trimmedName, th: trimmedName },
      category,
      tags: createForm.tag ? [createForm.tag] : ['new'],
      isSingleSpec: createForm.isSingleSpec,
      isMainProduct: createForm.isMainProduct,
      isPublished: createForm.isPublished,
      version: 1,
      isOnShelf: createForm.isOnShelf,
      tenant: resolvedTenantDisplay,
      creator: creatorName || '卓代丰',
      createdAt: now,
      updatedAt: now,
      price: Number.isNaN(parsedPrice) ? 28 : parsedPrice,
      unit: { zh: '份', en: 'Portion', th: 'ที่' },
      description: createForm.description.trim() || trimmedName,
    });

    setCreateOpen(false);
    setPage(1);
    showToast(`${t.toastCreated} · ${trimmedName}`);
  };

  const renderBooleanBadge = (value: boolean, emphasized = false) => {
    if (emphasized) {
      return (
        <span
          className={`inline-flex items-center justify-center min-w-[26px] px-2 py-0.5 rounded-[3px] border text-[11px] leading-tight whitespace-nowrap ${
            value
              ? 'border-[#b7e8cf] bg-[#eefaf4] text-[#169d71] font-medium'
              : 'border-[#e5e7eb] bg-[#fafafa] text-[rgba(0,0,0,0.48)]'
          }`}
        >
          {value ? t.yesOption : t.noOption}
        </span>
      );
    }
    return (
      <span
        className={`inline-flex items-center justify-center min-w-[24px] px-1.5 py-0.5 rounded-[3px] border text-[11px] leading-tight whitespace-nowrap ${
          value
            ? 'border-[#d9d9d9] bg-white text-[rgba(0,0,0,0.85)]'
            : 'border-[#e5e7eb] bg-[#f7f8fa] text-[rgba(0,0,0,0.45)]'
        }`}
      >
        {value ? t.yesOption : t.noOption}
      </span>
    );
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-[10px]">
      {/* Top Filter Card matching Single Item Management screenshot + Expandable Advanced Filters */}
      <section
        aria-label={t.search}
        className="bg-white rounded-[4px] border border-[#f0f0f0] px-4 sm:px-5 py-3.5 shrink-0"
      >
        <form onSubmit={handleSearch} className="space-y-3">
          <div className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-x-3 gap-y-2.5">
            {/* Primary 4 Inline Filters */}
            <div className="flex flex-wrap xl:flex-nowrap items-center gap-x-3.5 gap-y-2.5 flex-1 min-w-0">
              <label className="inline-flex items-center gap-1.5 text-xs text-[rgba(0,0,0,0.88)] shrink-0">
                <span className="whitespace-nowrap">{t.keywordLabel}:</span>
                <input
                  type="text"
                  value={draftFilter.keyword}
                  onChange={(e) =>
                    setDraftFilter((prev) => ({
                      ...prev,
                      keyword: e.target.value,
                    }))
                  }
                  placeholder={t.keywordPlaceholder}
                  className="h-8 w-[156px] 2xl:w-[190px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.4)] focus:border-[#54b890] focus:outline-none"
                />
              </label>

              <label className="inline-flex items-center gap-1.5 text-xs text-[rgba(0,0,0,0.88)] shrink-0">
                <span className="whitespace-nowrap">{t.singleSpecLabel}:</span>
                <select
                  aria-label={t.singleSpecLabel}
                  value={draftFilter.isSingleSpec}
                  onChange={(e) =>
                    setDraftFilter((prev) => ({
                      ...prev,
                      isSingleSpec: e.target.value as YesNoFilter,
                    }))
                  }
                  className={`h-8 w-[112px] 2xl:w-[144px] px-2 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none ${
                    draftFilter.isSingleSpec === 'all'
                      ? 'text-[rgba(0,0,0,0.45)]'
                      : 'text-[rgba(0,0,0,0.88)]'
                  }`}
                >
                  <option value="all">{t.singleSpecPlaceholder}</option>
                  <option value="yes">{t.yesOption}</option>
                  <option value="no">{t.noOption}</option>
                </select>
              </label>

              <label className="inline-flex items-center gap-1.5 text-xs text-[rgba(0,0,0,0.88)] shrink-0">
                <span className="whitespace-nowrap">{t.categoryLabel}:</span>
                <div className="relative">
                  <input
                    type="text"
                    list="single-item-category-options"
                    value={draftFilter.category}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder={t.categoryPlaceholder}
                    className="h-8 w-[124px] 2xl:w-[156px] pl-2.5 pr-7 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.4)] focus:border-[#54b890] focus:outline-none"
                  />
                  <Search
                    className="w-3.5 h-3.5 text-[rgba(0,0,0,0.38)] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <datalist id="single-item-category-options">
                    {SINGLE_ITEM_CATEGORIES.map((cat) => (
                      <option key={cat.zh} value={cat[locale]} />
                    ))}
                  </datalist>
                </div>
              </label>

              <label className="inline-flex items-center gap-1.5 text-xs text-[rgba(0,0,0,0.88)] shrink-0">
                <span className="whitespace-nowrap">{t.tagLabel}:</span>
                <select
                  aria-label={t.tagLabel}
                  value={draftFilter.tag}
                  onChange={(e) =>
                    setDraftFilter((prev) => ({
                      ...prev,
                      tag: e.target.value,
                    }))
                  }
                  className={`h-8 w-[108px] 2xl:w-[144px] px-2 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none ${
                    draftFilter.tag === ''
                      ? 'text-[rgba(0,0,0,0.45)]'
                      : 'text-[rgba(0,0,0,0.88)]'
                  }`}
                >
                  <option value="">{t.tagPlaceholder}</option>
                  {SINGLE_ITEM_TAGS.map((tag) => (
                    <option key={tag.key} value={tag.key}>
                      {tag.label[locale]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Right Actions: 展开/收起 + 搜索 + 新增 */}
            <div className="flex items-center gap-2 ml-auto shrink-0">
              <button
                type="button"
                onClick={() => setFiltersExpanded((prev) => !prev)}
                aria-expanded={filtersExpanded}
                className="h-8 px-2.5 rounded-[4px] text-xs font-medium text-[#169d71] hover:bg-[#e9f6f0] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                {filtersExpanded ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{filtersExpanded ? t.collapse : t.expand}</span>
              </button>

              <button
                type="submit"
                className="h-8 px-3.5 rounded-[4px] border border-[#169d71] bg-white hover:bg-[#e9f6f0] active:border-[#0b7857] text-[#169d71] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.search}</span>
              </button>

              <button
                type="button"
                onClick={handleOpenCreate}
                className="h-8 px-3.5 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] active:bg-[#0b7857] text-white text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap transition-colors"
              >
                <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.addNew}</span>
              </button>
            </div>
          </div>

          {/* Expanded Secondary Filter Row */}
          {filtersExpanded && (
            <div className="pt-3 border-t border-[#f3f5f7] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <label className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.88)]">
                  <span className="whitespace-nowrap">{t.mainProductLabel}:</span>
                  <select
                    aria-label={t.mainProductLabel}
                    value={draftFilter.isMainProduct}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({
                        ...prev,
                        isMainProduct: e.target.value as YesNoFilter,
                      }))
                    }
                    className="h-8 w-[140px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  >
                    <option value="all">{t.allOption}</option>
                    <option value="yes">{t.yesOption}</option>
                    <option value="no">{t.noOption}</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.88)]">
                  <span className="whitespace-nowrap">{t.publishedLabel}:</span>
                  <select
                    aria-label={t.publishedLabel}
                    value={draftFilter.isPublished}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({
                        ...prev,
                        isPublished: e.target.value as YesNoFilter,
                      }))
                    }
                    className="h-8 w-[140px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  >
                    <option value="all">{t.allOption}</option>
                    <option value="yes">{t.yesOption}</option>
                    <option value="no">{t.noOption}</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.88)]">
                  <span className="whitespace-nowrap">{t.shelfLabel}:</span>
                  <select
                    aria-label={t.shelfLabel}
                    value={draftFilter.isOnShelf}
                    onChange={(e) =>
                      setDraftFilter((prev) => ({
                        ...prev,
                        isOnShelf: e.target.value as ShelfFilter,
                      }))
                    }
                    className="h-8 w-[140px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  >
                    <option value="all">{t.allOption}</option>
                    <option value="on">{t.onShelf}</option>
                    <option value="off">{t.offShelf}</option>
                  </select>
                </label>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="h-8 px-3 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs text-[rgba(0,0,0,0.75)] inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.reset}</span>
              </button>
            </div>
          )}
        </form>
      </section>

      {/* Main Single-Item Table Card */}
      <section
        aria-label={t.colName}
        className="flex-1 min-h-0 bg-white rounded-[4px] border border-[#f0f0f0] px-3 sm:px-5 pt-4 sm:pt-5 pb-3.5 sm:pb-4 flex flex-col overflow-hidden relative"
      >
        {noticeText && (
          <div className="mb-3 rounded-[4px] border border-[#b7e8cf] bg-[#eefaf4] px-3.5 py-2 text-xs text-[#0b7857] flex items-center justify-between gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#169d71]" aria-hidden="true" />
              <span>{noticeText}</span>
            </span>
            <button
              type="button"
              onClick={() => setNoticeText(null)}
              aria-label={t.closeBtn}
              className="text-[#169d71] hover:text-[#0b7857]"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Toolbar Header with Table / Card View Switcher */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[rgba(0,0,0,0.65)]">
            <span className="font-medium text-[rgba(0,0,0,0.88)]">{t.listTitle}</span>
            <span className="text-[#d9d9d9]" aria-hidden="true">
              |
            </span>
            <span className="tabular-nums">
              {common.totalPrefix}
              {total}
              {common.totalSuffix}
            </span>
          </div>

          <div
            role="group"
            aria-label={t.viewModeLabel}
            className="inline-flex items-center rounded-[4px] border border-[#e5e7eb] bg-[#f7f8fa] p-0.5 gap-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`h-7 px-2.5 rounded-[3px] text-xs inline-flex items-center gap-1.5 transition-colors ${
                viewMode === 'table'
                  ? 'bg-white text-[#169d71] font-medium shadow-xs'
                  : 'text-[rgba(0,0,0,0.62)] hover:text-[#169d71]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.viewTable}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('card')}
              aria-pressed={viewMode === 'card'}
              className={`h-7 px-2.5 rounded-[3px] text-xs inline-flex items-center gap-1.5 transition-colors ${
                viewMode === 'card'
                  ? 'bg-white text-[#169d71] font-medium shadow-xs'
                  : 'text-[rgba(0,0,0,0.62)] hover:text-[#169d71]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.viewCard}</span>
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-auto">
          {rows.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4">
              <p className="text-sm font-medium text-[rgba(0,0,0,0.88)]">
                {t.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-[rgba(0,0,0,0.45)]">
                {t.emptyDesc}
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
                >
                  {t.reset}
                </button>
              )}
            </div>
          ) : viewMode === 'table' ? (
            <table className="w-full min-w-[1120px] border-collapse text-center">
              <thead className="sticky top-0 z-10 bg-[#f7f9fa]">
                <tr className="h-[40px] border-b border-[#edf0f2] text-xs font-medium text-[rgba(0,0,0,0.88)]">
                  <th className="px-1.5 font-medium whitespace-nowrap w-[52px]">
                    {t.colId}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[92px]">
                    {t.colSku}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap min-w-[110px]">
                    {t.colName}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[72px]">
                    {t.colSingleSpec}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[80px]">
                    {t.colMainProduct}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[72px]">
                    {t.colPublished}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[52px]">
                    {t.colVersion}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[58px]">
                    {t.colShelf}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap min-w-[164px]">
                    {t.colTenant}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[72px]">
                    {t.colCreator}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[112px]">
                    {t.colCreatedAt}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[112px]">
                    {t.colUpdatedAt}
                  </th>
                  <th className="px-1.5 font-medium whitespace-nowrap w-[108px] sticky right-0 bg-[#f7f9fa] shadow-[-6px_0_12px_-6px_rgba(0,0,0,0.06)]">
                    {t.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0f2]">
                {rows.map((item) => {
                  const isRowMenuOpen = openMenuId === item.id;
                  return (
                    <tr
                      key={item.id}
                      className="group h-[46px] hover:bg-[#fafcfb] transition-colors text-xs text-[rgba(0,0,0,0.88)]"
                    >
                      <td className="px-1.5 tabular-nums font-mono text-[rgba(0,0,0,0.85)]">
                        {item.id}
                      </td>
                      <td className="px-1.5 font-mono tabular-nums text-[11px] text-[rgba(0,0,0,0.85)]">
                        {item.sku}
                      </td>
                      <td className="px-1.5 max-w-[126px]">
                        <div
                          title={item.name[locale]}
                          className="truncate text-[rgba(0,0,0,0.88)] font-medium"
                        >
                          {item.name[locale]}
                        </div>
                      </td>
                      <td className="px-1.5">
                        {renderBooleanBadge(item.isSingleSpec)}
                      </td>
                      <td className="px-1.5">
                        {renderBooleanBadge(item.isMainProduct)}
                      </td>
                      <td className="px-1.5">
                        {renderBooleanBadge(item.isPublished, true)}
                      </td>
                      <td className="px-1.5 font-mono tabular-nums text-[rgba(0,0,0,0.75)]">
                        <span className="inline-block px-1.5 py-0.5 rounded-[3px] bg-[#f5f7f8] text-[11px] font-medium">
                          {item.version}
                        </span>
                      </td>
                      <td className="px-1.5">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.isOnShelf}
                          aria-label={`${t.colShelf} ${item.name[locale]}`}
                          onClick={() => onToggleShelf(item.id)}
                          className={`relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890] ${
                            item.isOnShelf ? 'bg-[#169d71]' : 'bg-[#bfbfbf]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none inline-block h-[16px] w-[16px] rounded-full bg-white shadow-xs transition-transform duration-200 ${
                              item.isOnShelf ? 'translate-x-[16px]' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </td>
                      <td
                        title={resolvedTenantDisplay}
                        className="px-1.5 max-w-[176px] text-[11px] text-[rgba(0,0,0,0.68)]"
                      >
                        <div className="truncate">{resolvedTenantDisplay}</div>
                      </td>
                      <td className="px-1.5 text-[11px] text-[rgba(0,0,0,0.75)] whitespace-nowrap">
                        {item.creator}
                      </td>
                      <td
                        title={item.createdAt}
                        className="px-1.5 font-mono tabular-nums text-[11px] text-[rgba(0,0,0,0.6)] whitespace-nowrap"
                      >
                        {item.createdAt.slice(0, 16)}
                      </td>
                      <td
                        title={item.updatedAt}
                        className="px-1.5 font-mono tabular-nums text-[11px] text-[rgba(0,0,0,0.6)] whitespace-nowrap"
                      >
                        {item.updatedAt.slice(0, 16)}
                      </td>
                      <td className="px-1.5 relative sticky right-0 bg-white group-hover:bg-[#fafcfb] shadow-[-6px_0_12px_-6px_rgba(0,0,0,0.06)]">
                        <div className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => openBasicInfoModal(item)}
                            aria-label={`${t.basicInfoBtn} ${item.id}`}
                            className="h-7 px-2 rounded-l-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] hover:z-10 text-[11px] text-[rgba(0,0,0,0.88)] whitespace-nowrap transition-colors"
                          >
                            {t.basicInfoBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            aria-label={`${t.moreBtn} ${item.id}`}
                            aria-expanded={isRowMenuOpen}
                            className="h-7 px-1.5 -ml-px rounded-r-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] hover:z-10 text-[rgba(0,0,0,0.65)] inline-flex items-center justify-center transition-colors"
                          >
                            <MoreHorizontal
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {isRowMenuOpen && (
                          <div
                            role="menu"
                            className="absolute right-3 top-[calc(100%-4px)] w-32 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.10)] py-1 z-30 text-left"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                onUpdateItem(item.id, {
                                  version: item.version + 1,
                                  isPublished: true,
                                });
                                setOpenMenuId(null);
                                showToast(`${t.toastPublished} · v${item.version + 1}`);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {t.publishVersion}
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                onToggleShelf(item.id);
                                setOpenMenuId(null);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {item.isOnShelf ? t.setOffShelf : t.setOnShelf}
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                const maxId = items.reduce(
                                  (max, row) => Math.max(max, row.id),
                                  1333
                                );
                                onCreateItem({
                                  ...item,
                                  id: maxId + 1,
                                  sku: `PN${String(maxId + 1).padStart(8, '0')}`,
                                  name: {
                                    zh: `${item.name.zh} - 副本`,
                                    en: `${item.name.en} Copy`,
                                    th: `${item.name.th} (สำเนา)`,
                                  },
                                  isPublished: false,
                                  version: 1,
                                  createdAt: '2026-12-16 20:50:00',
                                  updatedAt: '2026-12-16 20:50:00',
                                });
                                setOpenMenuId(null);
                                setPage(1);
                                showToast(`${t.toastDuplicated} · ${item.name[locale]}`);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {t.duplicateItem}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 pb-2">
              {rows.map((item) => {
                const isCardMenuOpen = openMenuId === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-[8px] border border-[#eaedf1] bg-white hover:border-[#8fd4b8] hover:shadow-[0_6px_18px_rgba(22,157,113,0.08)] transition-all p-4 flex flex-col justify-between gap-3 relative"
                  >
                    {/* Card Header: ID + SKU + Shelf Toggle Switch */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0 font-mono text-[11px] text-[rgba(0,0,0,0.85)]">
                          <span className="tabular-nums shrink-0">
                            {t.colId} {item.id}
                          </span>
                          <span className="text-[#d9d9d9]" aria-hidden="true">
                            |
                          </span>
                          <span className="tabular-nums truncate">{item.sku}</span>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.isOnShelf}
                          aria-label={`${t.colShelf} ${item.name[locale]}`}
                          onClick={() => onToggleShelf(item.id)}
                          className={`relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#54b890] ${
                            item.isOnShelf ? 'bg-[#169d71]' : 'bg-[#bfbfbf]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none inline-block h-[16px] w-[16px] rounded-full bg-white shadow-xs transition-transform duration-200 ${
                              item.isOnShelf ? 'translate-x-[16px]' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Item Title + Version */}
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <h3
                          title={item.name[locale]}
                          className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)] leading-snug line-clamp-1"
                        >
                          {item.name[locale]}
                        </h3>
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[3px] bg-[#f5f7f8] border border-[#eaedf1] text-[11px] text-[rgba(0,0,0,0.72)] whitespace-nowrap shrink-0 tabular-nums">
                          <span>{t.colVersion}</span>
                          <span className="font-mono font-medium">{item.version}</span>
                        </span>
                      </div>

                      {/* 3-Column Boolean Attributes (exact match to list columns) */}
                      <div className="mt-3 pt-2.5 border-t border-dashed border-[#edf0f2] grid grid-cols-3 gap-2 text-center text-[11px]">
                        <div>
                          <div className="text-[10px] text-[rgba(0,0,0,0.45)] mb-1">
                            {t.colSingleSpec}
                          </div>
                          {renderBooleanBadge(item.isSingleSpec)}
                        </div>
                        <div>
                          <div className="text-[10px] text-[rgba(0,0,0,0.45)] mb-1">
                            {t.colMainProduct}
                          </div>
                          {renderBooleanBadge(item.isMainProduct)}
                        </div>
                        <div>
                          <div className="text-[10px] text-[rgba(0,0,0,0.45)] mb-1">
                            {t.colPublished}
                          </div>
                          {renderBooleanBadge(item.isPublished, true)}
                        </div>
                      </div>

                      {/* Aligned List Metadata: Tenant, Creator, CreatedAt, UpdatedAt */}
                      <dl className="mt-3 pt-2.5 border-t border-[#f2f4f7] space-y-1 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[rgba(0,0,0,0.45)] shrink-0">
                            {t.colTenant}
                          </dt>
                          <dd
                            title={resolvedTenantDisplay}
                            className="text-[rgba(0,0,0,0.75)] truncate text-right"
                          >
                            {resolvedTenantDisplay}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[rgba(0,0,0,0.45)] shrink-0">
                            {t.colCreator}
                          </dt>
                          <dd className="text-[rgba(0,0,0,0.78)] truncate text-right">
                            {item.creator}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[rgba(0,0,0,0.45)] shrink-0">
                            {t.colCreatedAt}
                          </dt>
                          <dd className="font-mono tabular-nums text-[rgba(0,0,0,0.62)] text-right">
                            {item.createdAt.slice(0, 16)}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <dt className="text-[rgba(0,0,0,0.45)] shrink-0">
                            {t.colUpdatedAt}
                          </dt>
                          <dd className="font-mono tabular-nums text-[rgba(0,0,0,0.62)] text-right">
                            {item.updatedAt.slice(0, 16)}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Footer: Action Split Buttons */}
                    <div className="pt-2.5 border-t border-[#f0f2f5] flex items-center justify-end gap-2">
                      <div className="inline-flex items-center shrink-0">
                        <button
                          type="button"
                          onClick={() => openBasicInfoModal(item)}
                          aria-label={`${t.basicInfoBtn} ${item.id}`}
                          className="h-7 px-2.5 rounded-l-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-[11px] text-[rgba(0,0,0,0.88)] whitespace-nowrap transition-colors"
                        >
                          {t.basicInfoBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId((prev) => (prev === item.id ? null : item.id))
                          }
                          aria-label={`${t.moreBtn} ${item.id}`}
                          aria-expanded={isCardMenuOpen}
                          className="h-7 px-1.5 -ml-px rounded-r-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-[rgba(0,0,0,0.65)] inline-flex items-center justify-center transition-colors"
                        >
                          <MoreHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {isCardMenuOpen && (
                      <div
                        role="menu"
                        className="absolute right-4 bottom-12 w-32 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.12)] py-1 z-30 text-left"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onUpdateItem(item.id, {
                              version: item.version + 1,
                              isPublished: true,
                            });
                            setOpenMenuId(null);
                            showToast(`${t.toastPublished} · v${item.version + 1}`);
                          }}
                          className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                        >
                          {t.publishVersion}
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            onToggleShelf(item.id);
                            setOpenMenuId(null);
                          }}
                          className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                        >
                          {item.isOnShelf ? t.setOffShelf : t.setOnShelf}
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            const maxId = items.reduce(
                              (max, row) => Math.max(max, row.id),
                              1333
                            );
                            onCreateItem({
                              ...item,
                              id: maxId + 1,
                              sku: `PN${String(maxId + 1).padStart(8, '0')}`,
                              name: {
                                zh: `${item.name.zh} - 副本`,
                                en: `${item.name.en} Copy`,
                                th: `${item.name.th} (สำเนา)`,
                              },
                              isPublished: false,
                              version: 1,
                              createdAt: '2026-12-16 20:50:00',
                              updatedAt: '2026-12-16 20:50:00',
                            });
                            setOpenMenuId(null);
                            setPage(1);
                            showToast(`${t.toastDuplicated} · ${item.name[locale]}`);
                          }}
                          className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                        >
                          {t.duplicateItem}
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom-Right Pagination Bar (共32条 < 1 2 3 4 > 10 条/页 跳至 页) */}
        <div className="pt-3.5 shrink-0 flex flex-wrap items-center justify-end gap-2 text-xs text-[rgba(0,0,0,0.65)]">
          <div className="inline-flex items-center gap-1">
            <span className="tabular-nums mr-1 whitespace-nowrap">
              {common.totalPrefix}
              {total}
              {common.totalSuffix}
            </span>

            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              aria-label="Previous page"
              className="w-7 h-7 rounded-[4px] inline-flex items-center justify-center text-[rgba(0,0,0,0.65)] hover:bg-[#f3f5f7] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            {pageTokens.map((token) =>
              typeof token === 'number' ? (
                <button
                  key={token}
                  type="button"
                  onClick={() => setPage(token)}
                  aria-current={token === currentPage ? 'page' : undefined}
                  className={`min-w-[26px] sm:min-w-[28px] h-7 px-1 sm:px-1.5 rounded-[4px] border text-xs tabular-nums transition-colors ${
                    token === currentPage
                      ? 'border-[#169d71] text-[#169d71] font-medium bg-white'
                      : 'border-transparent text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7]'
                  }`}
                >
                  {token}
                </button>
              ) : (
                <span
                  key={token}
                  aria-hidden="true"
                  className="px-0.5 text-[rgba(0,0,0,0.45)]"
                >
                  •••
                </span>
              )
            )}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
              className="w-7 h-7 rounded-[4px] inline-flex items-center justify-center text-[rgba(0,0,0,0.65)] hover:bg-[#f3f5f7] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="inline-flex items-center gap-2">
            <select
              aria-label="Page size"
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(1);
              }}
              className="h-7 px-2 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
            >
              <option value={10}>10 {common.perPageSuffix}</option>
              <option value={20}>20 {common.perPageSuffix}</option>
              <option value={50}>50 {common.perPageSuffix}</option>
            </select>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJumpSubmit();
              }}
              className="inline-flex items-center gap-1.5"
            >
              <span>{common.jumpPrefix}</span>
              <input
                type="text"
                inputMode="numeric"
                aria-label={common.jumpPrefix}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onBlur={handleJumpSubmit}
                className="h-7 w-11 px-1.5 rounded-[4px] border border-[#d9d9d9] bg-white text-center text-xs text-[rgba(0,0,0,0.88)] tabular-nums focus:border-[#54b890] focus:outline-none"
              />
              {common.jumpSuffix && <span>{common.jumpSuffix}</span>}
            </form>
          </div>
        </div>
      </section>

      {/* Basic Info / Edit Modal */}
      {editingItem && (
        <SingleItemBasicInfoModal
          key={editingItem.id}
          locale={locale}
          item={editingItem}
          onClose={() => setEditingItemId(null)}
          onSave={(id, patch: SingleItemBasicInfoPatch) => {
            onUpdateItem(id, patch);
            setEditingItemId(null);
            showToast(`${t.toastSaved} · ${editingItem.sku}`);
          }}
        />
      )}

      {/* Add New Single Item Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="single-item-create-title"
        >
          <div
            className="fixed inset-0 bg-black/35"
            onClick={() => setCreateOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-[560px] max-h-[88vh] bg-white rounded-[6px] border border-[#edf0f2] shadow-2xl flex flex-col overflow-hidden">
            <div className="h-12 px-5 border-b border-[#f0f2f5] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#169d71]" aria-hidden="true" />
                <h2
                  id="single-item-create-title"
                  className="text-sm font-semibold text-[rgba(0,0,0,0.88)]"
                >
                  {t.createModalTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label={t.closeBtn}
                className="h-8 w-8 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleSubmitCreate}
              className="flex-1 min-h-0 flex flex-col overflow-hidden"
            >
              <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-[rgba(0,0,0,0.68)]">{t.colName}</span>
                    <input
                      type="text"
                      required
                      value={createForm.name}
                      onChange={(e) =>
                        setCreateForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder={t.keywordPlaceholder}
                      className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[rgba(0,0,0,0.68)]">{t.colSku}</span>
                    <input
                      type="text"
                      required
                      value={createForm.sku}
                      onChange={(e) =>
                        setCreateForm((prev) => ({ ...prev, sku: e.target.value }))
                      }
                      className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white font-mono text-xs focus:border-[#54b890] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[rgba(0,0,0,0.68)]">{t.categoryLabel}</span>
                    <select
                      value={createForm.categoryIndex}
                      onChange={(e) =>
                        setCreateForm((prev) => ({
                          ...prev,
                          categoryIndex: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none"
                    >
                      {SINGLE_ITEM_CATEGORIES.map((cat, idx) => (
                        <option key={cat.zh} value={idx}>
                          {cat[locale]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[rgba(0,0,0,0.68)]">{t.priceLabel}</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={createForm.price}
                      onChange={(e) =>
                        setCreateForm((prev) => ({ ...prev, price: e.target.value }))
                      }
                      className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white font-mono text-xs focus:border-[#54b890] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[rgba(0,0,0,0.68)]">{t.tagLabel}</span>
                    <select
                      value={createForm.tag}
                      onChange={(e) =>
                        setCreateForm((prev) => ({ ...prev, tag: e.target.value }))
                      }
                      className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none"
                    >
                      {SINGLE_ITEM_TAGS.map((tag) => (
                        <option key={tag.key} value={tag.key}>
                          {tag.label[locale]}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createForm.isSingleSpec}
                      onChange={(e) =>
                        setCreateForm((prev) => ({
                          ...prev,
                          isSingleSpec: e.target.checked,
                        }))
                      }
                      className="accent-[#169d71]"
                    />
                    <span>{t.colSingleSpec}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createForm.isMainProduct}
                      onChange={(e) =>
                        setCreateForm((prev) => ({
                          ...prev,
                          isMainProduct: e.target.checked,
                        }))
                      }
                      className="accent-[#169d71]"
                    />
                    <span>{t.colMainProduct}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createForm.isPublished}
                      onChange={(e) =>
                        setCreateForm((prev) => ({
                          ...prev,
                          isPublished: e.target.checked,
                        }))
                      }
                      className="accent-[#169d71]"
                    />
                    <span>{t.colPublished}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={createForm.isOnShelf}
                      onChange={(e) =>
                        setCreateForm((prev) => ({
                          ...prev,
                          isOnShelf: e.target.checked,
                        }))
                      }
                      className="accent-[#169d71]"
                    />
                    <span>{t.colShelf}</span>
                  </label>
                </div>

                <label className="block">
                  <span className="text-[rgba(0,0,0,0.68)]">{t.descLabel}</span>
                  <textarea
                    rows={2}
                    value={createForm.description}
                    onChange={(e) =>
                      setCreateForm((prev) => ({
                        ...prev,
                        description: e.target.value,
                      }))
                    }
                    placeholder={t.descPlaceholder}
                    className="mt-1.5 w-full p-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs focus:border-[#54b890] focus:outline-none"
                  />
                </label>
              </div>

              <div className="px-5 py-3 border-t border-[#f0f2f5] flex items-center justify-end gap-2 shrink-0 bg-white">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="h-8 px-3.5 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs transition-colors"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
                >
                  {t.createSubmitBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
