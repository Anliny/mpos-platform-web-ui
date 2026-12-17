import { useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Search,
  X,
} from 'lucide-react';
import { MEMBER_COPY, WORKSPACE_COPY } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type { MemberItem, MemberSearchFilter, MemberStatus } from '../types/workspace';
import { MemberDetailModal } from './MemberDetailModal';
import {
  buildPaginationTokens,
  filterMembers,
  paginateItems,
  parseJumpPage,
} from '../utils/workspaceLogic';

interface MemberListViewProps {
  locale: Locale;
  members: MemberItem[];
  tenantLabel: string;
  onUpdateMember: (
    id: string,
    patch: Partial<Pick<MemberItem, 'name' | 'phone' | 'email' | 'status'>>
  ) => void;
}

export function MemberListView({
  locale,
  members,
  tenantLabel,
  onUpdateMember,
}: MemberListViewProps) {
  const t = MEMBER_COPY[locale];
  const common = WORKSPACE_COPY[locale];

  const [draftFilter, setDraftFilter] = useState<MemberSearchFilter>({
    name: '',
    phone: '',
  });
  const [appliedFilter, setAppliedFilter] = useState<MemberSearchFilter>({
    name: '',
    phone: '',
  });

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [jumpInput, setJumpInput] = useState('');

  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const [drawerState, setDrawerState] = useState<{
    mode: 'view' | 'edit';
    memberId: string;
  } | null>(null);

  const [editDraft, setEditDraft] = useState<{
    name: string;
    phone: string;
    email: string;
    status: MemberStatus;
  }>({ name: '', phone: '', email: '', status: 'active' });

  const filtered = filterMembers(members, appliedFilter);
  const { rows, total, totalPages, currentPage } = paginateItems(
    filtered,
    page,
    pageSize
  );
  const pageTokens = buildPaginationTokens(currentPage, totalPages);

  const activeMember = drawerState
    ? members.find((m) => m.id === drawerState.memberId) ?? null
    : null;

  const hasActiveFilter =
    Boolean(appliedFilter.name.trim()) ||
    Boolean(appliedFilter.phone.trim()) ||
    Boolean(draftFilter.name.trim()) ||
    Boolean(draftFilter.phone.trim());

  const handleSearch = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setAppliedFilter({ ...draftFilter });
    setPage(1);
  };

  const handleReset = () => {
    setDraftFilter({ name: '', phone: '' });
    setAppliedFilter({ name: '', phone: '' });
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

  const openEditDrawer = (member: MemberItem) => {
    setOpenActionId(null);
    setEditDraft({
      name: member.name,
      phone: member.phone,
      email: member.email,
      status: member.status,
    });
    setDrawerState({ mode: 'edit', memberId: member.id });
  };

  const openViewDrawer = (member: MemberItem) => {
    setOpenActionId(null);
    setDrawerState({ mode: 'view', memberId: member.id });
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeMember) return;
    onUpdateMember(activeMember.id, {
      name: editDraft.name.trim(),
      phone: editDraft.phone.trim(),
      email: editDraft.email.trim(),
      status: editDraft.status,
    });
    setDrawerState(null);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-[10px]">
      {/* Top Search Card matching screenshot: left inline inputs + far-right outline green search button */}
      <section
        aria-label={t.search}
        className="bg-white rounded-[4px] border border-[#f0f0f0] px-5 py-3.5 shrink-0"
      >
        <form
          onSubmit={handleSearch}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.88)]">
              <span className="whitespace-nowrap">{t.nameLabel}：</span>
              <input
                type="text"
                value={draftFilter.name}
                onChange={(e) =>
                  setDraftFilter((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder={t.namePlaceholder}
                className="h-8 w-[200px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.45)] focus:border-[#54b890] focus:outline-none"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.88)]">
              <span className="whitespace-nowrap">{t.phoneLabel}：</span>
              <input
                type="text"
                value={draftFilter.phone}
                onChange={(e) =>
                  setDraftFilter((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder={t.phonePlaceholder}
                className="h-8 w-[200px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.45)] focus:border-[#54b890] focus:outline-none"
              />
            </label>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleReset}
                className="h-8 px-3 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs text-[rgba(0,0,0,0.65)] transition-colors whitespace-nowrap"
              >
                {t.reset}
              </button>
            )}
            <button
              type="submit"
              className="h-8 px-3.5 rounded-[4px] border border-[#169d71] bg-white hover:bg-[#e9f6f0] active:border-[#0b7857] text-[#169d71] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
            >
              <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.search}</span>
            </button>
          </div>
        </form>
      </section>

      {/* Main Member Table Card (Full remaining height, sticky header, internal scroll, bottom-right pagination) */}
      <section
        aria-label={t.colName}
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
            <table className="w-full min-w-[1040px] border-collapse text-center">
              <thead className="sticky top-0 z-10 bg-[#f7f9fa]">
                <tr className="h-[40px] border-b border-[#edf0f2] text-xs font-medium text-[rgba(0,0,0,0.88)]">
                  <th className="px-3 font-medium whitespace-nowrap w-[64px]">
                    {t.colIndex}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[128px]">
                    {t.colId}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[108px]">
                    {t.colName}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[142px]">
                    {t.colPhone}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[168px]">
                    {t.colEmail}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[96px]">
                    {t.colValidity}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[108px]">
                    {t.colEffectiveDate}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap min-w-[110px]">
                    {t.colGroup}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[84px]">
                    {t.colStatus}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[96px]">
                    {t.colTenant}
                  </th>
                  <th className="px-3 font-medium whitespace-nowrap w-[132px]">
                    {t.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf0f2]">
                {rows.map((member) => {
                  const isRowMenuOpen = openActionId === member.id;
                  return (
                    <tr
                      key={member.id}
                      className="h-[46px] hover:bg-[#fafcfb] transition-colors text-xs text-[rgba(0,0,0,0.88)]"
                    >
                      <td className="px-3 tabular-nums text-[rgba(0,0,0,0.65)]">
                        {member.index}
                      </td>
                      <td className="px-3 font-mono tabular-nums">
                        <button
                          type="button"
                          onClick={() => openViewDrawer(member)}
                          className="text-[#169d71] hover:text-[#33ab7f] hover:underline underline-offset-2 transition-colors"
                        >
                          {member.id}
                        </button>
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.88)]">
                        {member.name}
                      </td>
                      <td className="px-3 font-mono tabular-nums text-[rgba(0,0,0,0.88)] whitespace-nowrap">
                        {member.phone}
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.88)]">
                        {member.email}
                      </td>
                      <td className="px-3">
                        <span className="inline-block px-2 py-0.5 rounded-[2px] border border-[#d9d9d9] bg-white text-[11px] leading-tight text-[rgba(0,0,0,0.65)] whitespace-nowrap">
                          {member.validity[locale]}
                        </span>
                      </td>
                      <td className="px-3 font-mono tabular-nums text-[rgba(0,0,0,0.88)] whitespace-nowrap">
                        {member.effectiveDate}
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.88)] whitespace-nowrap">
                        {member.groupName[locale]}
                      </td>
                      <td className="px-3">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-[2px] border text-[11px] leading-tight whitespace-nowrap ${
                            member.status === 'active'
                              ? 'border-[#d9d9d9] bg-white text-[rgba(0,0,0,0.88)]'
                              : 'border-[#d9d9d9] bg-[#fafafa] text-[rgba(0,0,0,0.45)]'
                          }`}
                        >
                          {member.status === 'active'
                            ? t.statusActive
                            : t.statusDisabled}
                        </span>
                      </td>
                      <td className="px-3 text-[rgba(0,0,0,0.65)] whitespace-nowrap">
                        {tenantLabel || member.tenant}
                      </td>
                      <td className="px-3 relative">
                        <div className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => openEditDrawer(member)}
                            aria-label={`${t.editBtn} ${member.id}`}
                            className="h-7 px-3 rounded-l-[3px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] hover:z-10 text-xs text-[rgba(0,0,0,0.88)] whitespace-nowrap transition-colors"
                          >
                            {t.editBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenActionId((prev) =>
                                prev === member.id ? null : member.id
                              )
                            }
                            aria-label={`${t.moreBtn} ${member.id}`}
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
                            className="absolute right-4 top-[calc(100%-6px)] w-28 bg-white border border-[#f0f0f0] rounded-[4px] shadow-[0_6px_16px_rgba(0,0,0,0.08)] py-1 z-30 text-left"
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => openViewDrawer(member)}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {t.viewDetails}
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                onUpdateMember(member.id, {
                                  status:
                                    member.status === 'active'
                                      ? 'disabled'
                                      : 'active',
                                });
                                setOpenActionId(null);
                              }}
                              className="w-full px-3 py-1.5 text-xs text-[rgba(0,0,0,0.88)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                            >
                              {member.status === 'active'
                                ? t.toggleDisable
                                : t.toggleEnable}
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

        {/* Bottom-Right Pagination Bar (matching共14条 < 1 2 > 10 条/页 跳至 [] 页) */}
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

      {/* Member Detail Modal (5 tabs matching reference screenshots) */}
      {drawerState?.mode === 'view' && activeMember && (
        <MemberDetailModal
          member={activeMember}
          locale={locale}
          tenantLabel={tenantLabel}
          onClose={() => setDrawerState(null)}
        />
      )}

      {/* Member Edit Drawer */}
      {drawerState?.mode === 'edit' && activeMember && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-drawer-title"
        >
          <div
            className="fixed inset-0 bg-black/25"
            onClick={() => setDrawerState(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-md h-full bg-white border-l border-[#f0f0f0] flex flex-col">
            <div className="h-12 px-5 border-b border-[#f0f0f0] flex items-center justify-between shrink-0">
              <h2
                id="member-drawer-title"
                className="text-sm font-semibold text-[rgba(0,0,0,0.88)]"
              >
                {t.editDrawerTitle}
              </h2>
              <button
                type="button"
                onClick={() => setDrawerState(null)}
                aria-label={t.closeBtn}
                className="h-8 w-8 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleSaveEdit}
              className="flex-1 flex flex-col justify-between overflow-y-auto"
            >
              <div className="p-5 space-y-4 text-xs">
                <div>
                  <div className="text-[rgba(0,0,0,0.45)]">{t.colId}</div>
                  <div className="mt-1 font-mono font-medium text-[#169d71]">
                    {activeMember.id}
                  </div>
                </div>

                <label className="block">
                  <span className="text-[rgba(0,0,0,0.65)]">
                    {t.nameLabel}
                  </span>
                  <input
                    type="text"
                    value={editDraft.name}
                    onChange={(e) =>
                      setEditDraft((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[rgba(0,0,0,0.65)]">
                    {t.phoneLabel}
                  </span>
                  <input
                    type="text"
                    value={editDraft.phone}
                    onChange={(e) =>
                      setEditDraft((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[rgba(0,0,0,0.65)]">
                    {t.emailLabel}
                  </span>
                  <input
                    type="email"
                    value={editDraft.email}
                    onChange={(e) =>
                      setEditDraft((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-[rgba(0,0,0,0.65)]">
                    {t.statusLabel}
                  </span>
                  <select
                    value={editDraft.status}
                    onChange={(e) =>
                      setEditDraft((prev) => ({
                        ...prev,
                        status: e.target.value as MemberStatus,
                      }))
                    }
                    className="mt-1.5 w-full h-8 px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none"
                  >
                    <option value="active">{t.statusActive}</option>
                    <option value="disabled">{t.statusDisabled}</option>
                  </select>
                </label>
              </div>

              <div className="px-5 py-3 border-t border-[#f0f0f0] flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setDrawerState(null)}
                  className="h-8 px-3.5 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs transition-colors"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
