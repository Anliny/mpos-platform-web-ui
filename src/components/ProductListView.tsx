import { useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { WORKSPACE_COPY } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type {
  ProductItem,
  QueryCondition,
  QueryFieldKey,
  QueryLogicOperator,
} from '../types/workspace';
import {
  buildPaginationTokens,
  filterProducts,
  paginateItems,
  parseJumpPage,
} from '../utils/workspaceLogic';
import { ProductThumbnail } from './ProductThumbnail';

interface ProductListViewProps {
  locale: Locale;
  products: ProductItem[];
  tenantLabel: string;
  onToggleProductStatus: (productId: number) => void;
}

export function ProductListView({
  locale,
  products,
  tenantLabel,
  onToggleProductStatus,
}: ProductListViewProps) {
  const t = WORKSPACE_COPY[locale];

  const [draftOperator, setDraftOperator] =
    useState<QueryLogicOperator>('and');
  const [draftConditions, setDraftConditions] = useState<QueryCondition[]>([]);

  const [appliedOperator, setAppliedOperator] =
    useState<QueryLogicOperator>('and');
  const [appliedConditions, setAppliedConditions] = useState<QueryCondition[]>(
    []
  );

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [jumpInput, setJumpInput] = useState('');

  const [detailProductId, setDetailProductId] = useState<number | null>(null);
  const [openActionRowId, setOpenActionRowId] = useState<number | null>(null);

  const filtered = filterProducts(
    products,
    appliedConditions,
    appliedOperator,
    locale
  );
  const { rows, total, totalPages, currentPage } = paginateItems(
    filtered,
    page,
    pageSize
  );
  const pageTokens = buildPaginationTokens(currentPage, totalPages);

  const detailProduct =
    detailProductId !== null
      ? products.find((p) => p.productId === detailProductId) ?? null
      : null;

  const handleAddCondition = () => {
    const nextId = `cond-${Date.now()}-${draftConditions.length}`;
    setDraftConditions((prev) => [
      ...prev,
      { id: nextId, field: 'name', value: '' },
    ]);
  };

  const handleUpdateCondition = (
    id: string,
    patch: Partial<Pick<QueryCondition, 'field' | 'value'>>
  ) => {
    setDraftConditions((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextField = patch.field ?? item.field;
        const resetValue =
          patch.field && patch.field !== item.field
            ? patch.field === 'status'
              ? 'listed'
              : ''
            : patch.value ?? item.value;
        return { ...item, field: nextField, value: resetValue };
      })
    );
  };

  const handleRemoveCondition = (id: string) => {
    const nextDraft = draftConditions.filter((item) => item.id !== id);
    setDraftConditions(nextDraft);
    setAppliedConditions(nextDraft);
    setPage(1);
  };

  const handleSearch = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setAppliedOperator(draftOperator);
    setAppliedConditions(draftConditions);
    setPage(1);
  };

  const handleReset = () => {
    setDraftOperator('and');
    setDraftConditions([]);
    setAppliedOperator('and');
    setAppliedConditions([]);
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

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-[10px]">
      {/* Card 1: Flat White Search / Query Card (4px radius, no shadow) */}
      <section
        aria-label={t.search}
        className="bg-white rounded-[4px] border border-[#f0f0f0] px-5 py-3.5 shrink-0"
      >
        <form onSubmit={handleSearch} className="space-y-3">
          {draftConditions.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-1">
              {draftConditions.map((cond) => (
                <div
                  key={cond.id}
                  className="flex items-center gap-2 text-xs"
                >
                  <select
                    aria-label={t.fieldLabel}
                    value={cond.field}
                    onChange={(e) =>
                      handleUpdateCondition(cond.id, {
                        field: e.target.value as QueryFieldKey,
                      })
                    }
                    className="h-8 w-[112px] px-2 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  >
                    <option value="name">{t.fields.name}</option>
                    <option value="sku">{t.fields.sku}</option>
                    <option value="category">{t.fields.category}</option>
                    <option value="status">{t.fields.status}</option>
                  </select>

                  {cond.field === 'status' ? (
                    <select
                      aria-label={t.selectStatus}
                      value={cond.value}
                      onChange={(e) =>
                        handleUpdateCondition(cond.id, {
                          value: e.target.value,
                        })
                      }
                      className="h-8 w-[160px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                    >
                      <option value="listed">{t.statusListed}</option>
                      <option value="unlisted">{t.statusUnlisted}</option>
                    </select>
                  ) : (
                    <input
                      type="text"
                      value={cond.value}
                      onChange={(e) =>
                        handleUpdateCondition(cond.id, {
                          value: e.target.value,
                        })
                      }
                      placeholder={t.valuePlaceholder}
                      className="h-8 w-[200px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.45)] focus:border-[#54b890] focus:outline-none"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveCondition(cond.id)}
                    aria-label={t.removeCondition}
                    className="h-7 w-7 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[#ff4d4f] hover:bg-[#fff1f0] transition-colors"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2">
            <select
              aria-label={t.logicAnd}
              value={draftOperator}
              onChange={(e) =>
                setDraftOperator(e.target.value as QueryLogicOperator)
              }
              className="h-8 min-w-[96px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
            >
              <option value="and">{t.logicAnd}</option>
              <option value="or">{t.logicOr}</option>
            </select>

            <button
              type="button"
              onClick={handleAddCondition}
              className="h-8 px-3 rounded-[4px] border border-[#169d71] bg-white hover:bg-[#e9f6f0] text-[#169d71] text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.addCondition}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="h-8 px-3 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-[rgba(0,0,0,0.88)] text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.reset}</span>
            </button>

            <button
              type="submit"
              className="h-8 px-3.5 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] active:bg-[#0b7857] text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-none transition-colors"
            >
              <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.search}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Card 2: Full-Height Flat List Table Card (4px radius, sticky header, internal scroll) */}
      <section
        aria-label={t.colProductName}
        className="flex-1 min-h-0 bg-white rounded-[4px] border border-[#f0f0f0] px-3 sm:px-5 pt-4 sm:pt-5 pb-3.5 sm:pb-4 flex flex-col overflow-hidden"
      >
        <div className="flex-1 min-h-0 overflow-auto">
          {rows.length === 0 ? (
            <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4">
              <p className="text-sm font-medium text-[rgba(0,0,0,0.88)]">
                {t.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-[rgba(0,0,0,0.45)]">
                {t.emptyDesc}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-4 h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
              >
                {t.reset}
              </button>
            </div>
          ) : (
            <table className="w-full min-w-[920px] border-collapse text-center">
              <thead className="sticky top-0 z-10 bg-[#f7f9fa]">
                <tr className="h-[40px] border-b border-[#edf0f2] text-xs font-medium text-[rgba(0,0,0,0.88)]">
                  <th className="px-3 font-medium whitespace-nowrap w-[68px]">
                    {t.colIndex}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[124px]">
                    {t.colSku}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[88px]">
                    {t.colProductId}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[140px]">
                    {t.colProductName}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[120px]">
                    {t.colCategory}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[84px]">
                    {t.colType}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[88px]">
                    {t.colStatus}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[84px]">
                    {t.colIcon}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[110px]">
                    {t.colTenant}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[132px]">
                    {t.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0f2]">
                {rows.map((item) => {
                  const isRowMenuOpen = openActionRowId === item.productId;
                  return (
                    <tr
                      key={item.productId}
                      className="h-[46px] hover:bg-[#fafcfb] transition-colors text-xs text-[rgba(0,0,0,0.88)]"
                    >
                      <td className="px-3 tabular-nums text-[rgba(0,0,0,0.65)]">
                        {item.index}
                      </td>
                      <td className="px-3 font-mono tabular-nums text-[rgba(0,0,0,0.88)]">
                        {item.sku}
                      </td>
                      <td className="px-3 tabular-nums text-[rgba(0,0,0,0.65)]">
                        {item.productId}
                      </td>
                      <td className="px-3 font-normal text-[rgba(0,0,0,0.88)]">
                        {item.name[locale]}
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.65)]">
                        {item.category[locale]}
                      </td>
                      <td className="px-3">
                        <span className="inline-block px-2 py-0.5 rounded-[2px] border border-[#d9d9d9] bg-[#fafafa] text-[11px] leading-tight text-[rgba(0,0,0,0.65)] whitespace-nowrap">
                          {item.type === 'combo' ? t.typeCombo : t.typeSingle}
                        </span>
                      </td>
                      <td className="px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-[2px] border text-[11px] leading-tight whitespace-nowrap ${
                            item.status === 'listed'
                              ? 'border-[#d9d9d9] bg-white text-[rgba(0,0,0,0.88)]'
                              : 'border-[#d9d9d9] bg-[#fafafa] text-[rgba(0,0,0,0.45)]'
                          }`}
                        >
                          {item.status === 'listed'
                            ? t.statusListed
                            : t.statusUnlisted}
                        </span>
                      </td>
                      <td className="px-3">
                        <div className="flex items-center justify-center">
                          <ProductThumbnail
                            kind={item.visualKind}
                            alt={item.name[locale]}
                          />
                        </div>
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.65)] whitespace-nowrap">
                        {tenantLabel || item.tenant}
                      </td>
                      <td className="px-3 relative">
                        <div className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenActionRowId(null);
                              setDetailProductId(item.productId);
                            }}
                            aria-label={`${t.detailBtn} ${item.name[locale]}`}
                            className="h-7 px-2.5 rounded-l-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] hover:z-10 text-xs text-[rgba(0,0,0,0.88)] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                          >
                            <FileText
                              className="w-3 h-3 text-[rgba(0,0,0,0.45)]"
                              aria-hidden="true"
                            />
                            <span>{t.detailBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenActionRowId((prev) =>
                                prev === item.productId ? null : item.productId
                              )
                            }
                            aria-label={`${t.moreBtn} ${item.name[locale]}`}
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
                            className="absolute right-4 top-[calc(100%-6px)] w-32 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] py-1 z-30 text-left"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                onToggleProductStatus(item.productId);
                                setOpenActionRowId(null);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {item.status === 'listed'
                                ? t.toggleStatusUnlist
                                : t.toggleStatusList}
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenActionRowId(null);
                                setDetailProductId(item.productId);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {t.detailBtn}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Bottom-Right Pagination Bar (Pinned inside Table Card) */}
        <div className="pt-3.5 shrink-0 flex flex-wrap items-center justify-end gap-2 text-xs text-[rgba(0,0,0,0.65)]">
          <div className="inline-flex items-center gap-1">
            <span className="tabular-nums mr-1 whitespace-nowrap">
              {t.totalPrefix}
              {total}
              {t.totalSuffix}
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
              <option value={10}>10 {t.perPageSuffix}</option>
              <option value={20}>20 {t.perPageSuffix}</option>
              <option value={50}>50 {t.perPageSuffix}</option>
            </select>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleJumpSubmit();
              }}
              className="inline-flex items-center gap-1.5"
            >
              <span>{t.jumpPrefix}</span>
              <input
                type="text"
                inputMode="numeric"
                aria-label={t.jumpPrefix}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                onBlur={handleJumpSubmit}
                className="h-7 w-11 px-1.5 rounded-[4px] border border-[#d9d9d9] bg-white text-center text-xs text-[rgba(0,0,0,0.88)] tabular-nums focus:border-[#54b890] focus:outline-none"
              />
              {t.jumpSuffix && <span>{t.jumpSuffix}</span>}
            </form>
          </div>
        </div>
      </section>

      {/* Product Detail Drawer */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
        >
          <div
            className="fixed inset-0 bg-black/25"
            onClick={() => setDetailProductId(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md h-full bg-white border-l border-[#f0f0f0] flex flex-col">
            <div className="h-12 px-5 border-b border-[#f0f0f0] flex items-center justify-between shrink-0">
              <h2
                id="product-detail-title"
                className="text-sm font-semibold text-[rgba(0,0,0,0.88)]"
              >
                {t.detailTitle}
              </h2>
              <button
                type="button"
                onClick={() => setDetailProductId(null)}
                aria-label={t.close}
                className="h-8 w-8 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-[#f0f0f0]">
                <ProductThumbnail
                  kind={detailProduct.visualKind}
                  alt={detailProduct.name[locale]}
                />
                <div>
                  <div className="text-sm font-semibold text-[rgba(0,0,0,0.88)]">
                    {detailProduct.name[locale]}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-[rgba(0,0,0,0.45)] tabular-nums">
                    {detailProduct.sku} · ID {detailProduct.productId}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-y-4 gap-x-4 text-xs">
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.colCategory}</dt>
                  <dd className="mt-1 text-[rgba(0,0,0,0.88)] font-medium">
                    {detailProduct.category[locale]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.colType}</dt>
                  <dd className="mt-1 text-[rgba(0,0,0,0.88)] font-medium">
                    {detailProduct.type === 'combo'
                      ? t.typeCombo
                      : t.typeSingle}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.priceLabel}</dt>
                  <dd className="mt-1 font-mono text-[rgba(0,0,0,0.88)] font-medium tabular-nums">
                    ¥ {detailProduct.price.toFixed(2)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.unitLabel}</dt>
                  <dd className="mt-1 text-[rgba(0,0,0,0.88)] font-medium">
                    {detailProduct.unit[locale]}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.colStatus}</dt>
                  <dd className="mt-1 text-[rgba(0,0,0,0.88)] font-medium">
                    {detailProduct.status === 'listed'
                      ? t.statusListed
                      : t.statusUnlisted}
                  </dd>
                </div>
                <div>
                  <dt className="text-[rgba(0,0,0,0.45)]">{t.colTenant}</dt>
                  <dd className="mt-1 text-[rgba(0,0,0,0.88)] font-medium">
                    {tenantLabel || detailProduct.tenant}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="px-5 py-3 border-t border-[#f0f0f0] flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleProductStatus(detailProduct.productId)}
                className="h-8 px-3.5 rounded-[4px] border border-[#169d71] text-[#169d71] hover:bg-[#e9f6f0] text-xs font-medium transition-colors"
              >
                {detailProduct.status === 'listed'
                  ? t.toggleStatusUnlist
                  : t.toggleStatusList}
              </button>
              <button
                type="button"
                onClick={() => setDetailProductId(null)}
                className="h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
