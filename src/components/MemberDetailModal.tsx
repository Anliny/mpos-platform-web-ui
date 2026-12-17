import { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Crown,
  Gift,
  LayoutGrid,
  Plus,
  QrCode,
  RefreshCw,
  RotateCw,
  X,
} from 'lucide-react';
import {
  buildMemberDetailProfile,
  filterMemberCoupons,
  formatPhoneDisplay,
  getLocalizedCouponStatus,
  getMemberDetailTabOrder,
  MEMBER_DETAIL_COPY,
  type CouponFilterKey,
  type MemberDetailTabKey,
} from '../data/memberDetailData';
import { MEMBER_COPY } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type { MemberItem } from '../types/workspace';

interface MemberDetailModalProps {
  member: MemberItem;
  locale: Locale;
  tenantLabel: string;
  onClose: () => void;
}

function EmvChipSvg() {
  return (
    <svg
      width="34"
      height="25"
      viewBox="0 0 34 25"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id="emvGold" x1="0" y1="0" x2="34" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8e396" />
          <stop offset="50%" stopColor="#d9a841" />
          <stop offset="100%" stopColor="#9c7018" />
        </linearGradient>
      </defs>
      <rect x="0.5" y="0.5" width="33" height="24" rx="4" fill="url(#emvGold)" stroke="#f6dfa0" strokeOpacity="0.6" />
      <path d="M11 0.5V24.5M23 0.5V24.5M0.5 8.5H11M23 8.5H33.5M0.5 16.5H11M23 16.5H33.5M11 12.5H23" stroke="#6f4d08" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}

export function MemberDetailModal({
  member,
  locale,
  tenantLabel,
  onClose,
}: MemberDetailModalProps) {
  const copy = MEMBER_DETAIL_COPY[locale];
  const listCopy = MEMBER_COPY[locale];
  const profile = useMemo(() => buildMemberDetailProfile(member), [member]);

  const [activeTab, setActiveTab] = useState<MemberDetailTabKey>('basic');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [benefitPurchased, setBenefitPurchased] = useState<boolean>(
    profile.benefitCard.purchased
  );
  const [selectedEnterpriseId, setSelectedEnterpriseId] = useState<string>(
    profile.enterpriseCards[0]?.id ?? ''
  );
  const [couponFilter, setCouponFilter] = useState<CouponFilterKey>('all');
  const [personalNotice, setPersonalNotice] = useState<string | null>(null);
  const [enterpriseNotice, setEnterpriseNotice] = useState<string | null>(null);
  const [tierIndex, setTierIndex] = useState<number>(0);

  useEffect(() => {
    setActiveTab('basic');
    setCopiedField(null);
    setBenefitPurchased(profile.benefitCard.purchased);
    setSelectedEnterpriseId(profile.enterpriseCards[0]?.id ?? '');
    setCouponFilter('all');
    setPersonalNotice(null);
    setEnterpriseNotice(null);
    setTierIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [member.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopy = (fieldKey: string, value: string) => {
    try {
      void navigator.clipboard?.writeText(value);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; visual confirmation still updates.
    }
    setCopiedField(fieldKey);
    window.setTimeout(() => {
      setCopiedField((current) => (current === fieldKey ? null : current));
    }, 1500);
  };

  const displayName = member.name || copy.unnamedMember;
  const avatarChar = displayName.trim().charAt(0).toUpperCase() || 'M';
  const phoneShort = formatPhoneDisplay(member.phone);
  const isMemberActive = member.status === 'active';
  const statusText = isMemberActive ? listCopy.statusActive : listCopy.statusDisabled;
  const resolvedTenant = tenantLabel || member.tenant;
  const tabs = getMemberDetailTabOrder();

  const tierNames = [
    profile.personalCard.tierName[locale],
    locale === 'zh' ? '琥珀金' : locale === 'th' ? 'แอมเบอร์โกลด์' : 'Amber Gold',
    locale === 'zh' ? '铂金卡' : locale === 'th' ? 'แพลทินัม' : 'Platinum',
  ];
  const currentTierName = tierNames[tierIndex % tierNames.length];

  const selectedEnterpriseCard =
    profile.enterpriseCards.find((card) => card.id === selectedEnterpriseId) ??
    profile.enterpriseCards[0];

  const filteredCoupons = filterMemberCoupons(profile.coupons, couponFilter);

  const couponFilters: Array<{ key: CouponFilterKey; label: string }> = [
    { key: 'all', label: copy.coupons.filters.all },
    { key: 'normal', label: copy.coupons.filters.normal },
    { key: 'used', label: copy.coupons.filters.used },
    { key: 'in-use', label: copy.coupons.filters['in-use'] },
    { key: 'expired', label: copy.coupons.filters.expired },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-detail-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1040px] max-h-[90vh] bg-white rounded-[6px] shadow-[0_20px_60px_rgba(15,23,42,0.22)] border border-[#edf0f2] flex flex-col overflow-hidden">
        {/* Top Title Bar */}
        <div className="h-12 px-5 sm:px-6 border-b border-[#f0f2f5] flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#169d71]" aria-hidden="true" />
            <h2
              id="member-detail-modal-title"
              className="text-[15px] font-semibold text-[rgba(0,0,0,0.88)]"
            >
              {copy.modalTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="h-8 w-8 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-6 pt-5 pb-6">
          {/* Member Identity Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-full bg-[#e9f6f0] text-[#169d71] font-semibold text-sm flex items-center justify-center shrink-0"
            >
              {avatarChar}
            </div>

            <span className="text-[18px] font-semibold text-[rgba(0,0,0,0.9)] tracking-tight">
              {displayName}
            </span>

            <button
              type="button"
              onClick={() => handleCopy('member-id', member.id)}
              aria-label={`${copy.copy} ${member.id}`}
              className="h-6 px-2 rounded-[4px] bg-[#f5f6f8] border border-[#e6e8ec] hover:border-[#169d71] text-xs font-mono text-[rgba(0,0,0,0.72)] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{member.id}</span>
              <Copy className="w-3 h-3 text-[#169d71]" aria-hidden="true" />
              {copiedField === 'member-id' && (
                <span className="text-[11px] font-sans text-[#169d71]">{copy.copied}</span>
              )}
            </button>

            <span
              className={`h-6 px-2.5 rounded-[4px] border text-xs inline-flex items-center gap-1.5 whitespace-nowrap ${
                isMemberActive
                  ? 'bg-[#eefaf4] border-[#b7e8cf] text-[#169d71]'
                  : 'bg-[#fafafa] border-[#d9d9d9] text-[rgba(0,0,0,0.45)]'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isMemberActive ? 'bg-[#169d71]' : 'bg-[rgba(0,0,0,0.35)]'
                }`}
                aria-hidden="true"
              />
              {statusText}
            </span>

            <span className="hidden sm:inline text-[#e5e7eb]" aria-hidden="true">
              |
            </span>

            <div className="inline-flex items-center gap-2 text-xs text-[rgba(0,0,0,0.65)]">
              <span>
                {copy.phonePrefix}:{' '}
                <span className="font-mono text-[rgba(0,0,0,0.88)]">{phoneShort}</span>
              </span>
              <button
                type="button"
                onClick={() => handleCopy('phone', phoneShort)}
                className="text-[#169d71] hover:text-[#0b7857] inline-flex items-center gap-1 font-medium transition-colors"
              >
                <span>{copiedField === 'phone' ? copy.copied : copy.copy}</span>
                <Copy className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Top 3 KPI Summary Boxes */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-[6px] border border-[#eaedf1] bg-white px-4 py-3.5">
              <div className="text-xs text-[rgba(0,0,0,0.48)]">{copy.kpiBalance}</div>
              <div className="mt-1.5 text-[22px] font-semibold font-mono tabular-nums text-[rgba(0,0,0,0.88)] leading-tight">
                {profile.balance}
              </div>
            </div>

            <div className="rounded-[6px] border border-[#eaedf1] bg-white px-4 py-3.5">
              <div className="text-xs text-[rgba(0,0,0,0.48)]">{copy.kpiPoints}</div>
              <div className="mt-1.5 text-[22px] font-semibold font-mono tabular-nums text-[rgba(0,0,0,0.88)] leading-tight">
                {profile.points}
              </div>
            </div>

            <div className="rounded-[6px] border border-[#eaedf1] bg-white px-4 py-3.5">
              <div className="text-xs text-[rgba(0,0,0,0.48)]">{copy.kpiCoupons}</div>
              <div className="mt-1.5 text-[22px] font-semibold font-mono tabular-nums text-[rgba(0,0,0,0.88)] leading-tight">
                {profile.couponCount}
              </div>
            </div>
          </div>

          {/* 5 Underline Tabs */}
          <div
            role="tablist"
            aria-label={copy.modalTitle}
            className="mt-5 border-b border-[#edf0f2] flex items-center gap-6 overflow-x-auto"
          >
            {tabs.map((tabKey) => {
              const isSelected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tabKey)}
                  className={`relative pb-3 text-[13px] whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'text-[#169d71] font-medium'
                      : 'text-[rgba(0,0,0,0.68)] hover:text-[#169d71]'
                  }`}
                >
                  {copy.tabs[tabKey]}
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#169d71] rounded-t"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="mt-4">
            {/* TAB 1: BASIC INFO */}
            {activeTab === 'basic' && (
              <div className="space-y-4">
                {/* 个人核心档案 */}
                <section className="rounded-[6px] border border-[#eaedf1] overflow-hidden bg-white">
                  <div className="px-4 py-2.5 bg-[#fafbfc] border-b border-[#eaedf1] flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                      {copy.basic.coreProfile}
                    </h3>
                    <span className="text-xs text-[rgba(0,0,0,0.45)]">
                      {copy.basic.regSource}：{profile.source[locale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-6 text-xs">
                    {/* Row 1 */}
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.name}
                    </div>
                    <div className="px-3.5 py-2.5 border-b lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.88)]">
                      {displayName}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.gender}
                    </div>
                    <div className="px-3.5 py-2.5 border-b lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.88)]">
                      {profile.gender[locale]}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.memberId}
                    </div>
                    <div className="px-3.5 py-2.5 border-b border-[#f0f2f5] font-mono text-[rgba(0,0,0,0.88)]">
                      {member.id}
                    </div>

                    {/* Row 2 */}
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.birthday}
                    </div>
                    <div className="px-3.5 py-2.5 border-b lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.65)]">
                      {profile.birthday}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.phone}
                    </div>
                    <div className="px-3.5 py-2.5 border-b lg:border-r border-[#f0f2f5] font-mono text-[rgba(0,0,0,0.88)]">
                      {member.phone}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-b border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.memberTag}
                    </div>
                    <div className="px-3.5 py-2.5 border-b border-[#f0f2f5]">
                      <span className="inline-block px-2 py-0.5 rounded-[4px] bg-[#edf5ff] border border-[#c6e0ff] text-[#1d6fe8] text-[11px] leading-tight">
                        {profile.tag[locale]}
                      </span>
                    </div>

                    {/* Row 3 */}
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.email}
                    </div>
                    <div className="px-3.5 py-2.5 lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.88)] truncate">
                      {member.email || '--'}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.description}
                    </div>
                    <div className="px-3.5 py-2.5 lg:col-span-3 text-[rgba(0,0,0,0.65)]">
                      {profile.description}
                    </div>
                  </div>
                </section>

                {/* 会员信息 */}
                <section className="rounded-[6px] border border-[#eaedf1] overflow-hidden bg-white">
                  <div className="px-4 py-2.5 bg-[#fafbfc] border-b border-[#eaedf1]">
                    <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                      {copy.basic.memberInfo}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-6 text-xs">
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.groupName}
                    </div>
                    <div className="px-3.5 py-2.5 lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.88)]">
                      {member.groupName[locale]}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.status}
                    </div>
                    <div className="px-3.5 py-2.5 lg:border-r border-[#f0f2f5] text-[rgba(0,0,0,0.88)]">
                      {statusText}
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#fafbfc] border-r border-[#f0f2f5] text-[rgba(0,0,0,0.58)]">
                      {copy.basic.validity}
                    </div>
                    <div className="px-3.5 py-2.5 text-[rgba(0,0,0,0.88)]">
                      {member.validity[locale]}
                    </div>
                  </div>
                </section>

                {/* Bottom 2-column Metadata Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <section className="rounded-[6px] border border-[#eaedf1] p-4 bg-white">
                    <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                      {copy.basic.tenantLink}
                    </h3>
                    <dl className="mt-3 space-y-2.5 text-xs">
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.tenant}：</dt>
                        <dd className="text-[rgba(0,0,0,0.88)]">{resolvedTenant}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">
                          {copy.basic.mainAccountStatus}：
                        </dt>
                        <dd className="text-[rgba(0,0,0,0.88)]">
                          {profile.mainAccountStatus[locale]}
                        </dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.unionId}：</dt>
                        <dd className="font-mono text-[rgba(0,0,0,0.88)]">{profile.unionId}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="rounded-[6px] border border-[#eaedf1] p-4 bg-white">
                    <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                      {copy.basic.opLog}
                    </h3>
                    <dl className="mt-3 space-y-2.5 text-xs">
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.creator}：</dt>
                        <dd className="font-mono text-[rgba(0,0,0,0.88)]">{profile.creator}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.createdAt}：</dt>
                        <dd className="font-mono text-[rgba(0,0,0,0.88)]">{profile.createdAt}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.updater}：</dt>
                        <dd className="font-mono text-[rgba(0,0,0,0.88)]">{profile.updater}</dd>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <dt className="text-[rgba(0,0,0,0.48)]">{copy.basic.updatedAt}：</dt>
                        <dd className="font-mono text-[rgba(0,0,0,0.88)]">{profile.updatedAt}</dd>
                      </div>
                    </dl>
                  </section>
                </div>
              </div>
            )}

            {/* TAB 2: BENEFIT CARD */}
            {activeTab === 'benefit' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Parameter Table */}
                <section className="lg:col-span-7 rounded-[6px] border border-[#eaedf1] bg-white overflow-hidden">
                  <div className="px-4 py-3 bg-[#fafbfc] border-b border-[#eaedf1] flex items-center gap-2">
                    <Gift className="w-4 h-4 text-[#169d71]" aria-hidden="true" />
                    <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                      {copy.benefit.sectionTitle}
                    </h3>
                  </div>

                  <div className="divide-y divide-[#f0f2f5] text-xs">
                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.cardName}
                      </div>
                      <div className="col-span-7 px-4 py-3 text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.name[locale]}
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.cardId}
                      </div>
                      <div className="col-span-7 px-4 py-3 font-mono text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.id}
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.packageName}
                      </div>
                      <div className="col-span-7 px-4 py-3 text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.packageName[locale]}
                      </div>
                    </div>

                    <div className="grid grid-cols-12 items-center">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.purchasedLabel}
                      </div>
                      <div className="col-span-7 px-4 py-3 flex items-center justify-between gap-2">
                        <span
                          className={
                            benefitPurchased
                              ? 'text-[#169d71] font-medium'
                              : 'text-[rgba(0,0,0,0.88)]'
                          }
                        >
                          {benefitPurchased
                            ? copy.benefit.purchasedYes
                            : copy.benefit.purchasedNo}
                        </span>
                        <button
                          type="button"
                          onClick={() => setBenefitPurchased((prev) => !prev)}
                          className="text-[#169d71] hover:text-[#0b7857] font-medium whitespace-nowrap transition-colors"
                        >
                          {benefitPurchased
                            ? copy.benefit.activatedTip
                            : copy.benefit.activateForCustomer}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.effectiveDate}
                      </div>
                      <div className="col-span-7 px-4 py-3 font-mono text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.effectiveDate}
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.expireDate}
                      </div>
                      <div className="col-span-7 px-4 py-3 font-mono text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.expireDate}
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.validity}
                      </div>
                      <div className="col-span-7 px-4 py-3 text-[rgba(0,0,0,0.88)]">
                        {profile.benefitCard.validityDays[locale]}
                      </div>
                    </div>

                    <div className="grid grid-cols-12">
                      <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                        {copy.benefit.price}
                      </div>
                      <div className="col-span-7 px-4 py-3 font-mono font-semibold text-[#d9363e]">
                        {profile.benefitCard.price}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Right Dark Obsidian-Emerald Benefit Card Mockup */}
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[14px] p-5 text-white shadow-[0_18px_40px_rgba(10,18,22,0.28)] bg-[radial-gradient(circle_at_92%_18%,rgba(195,155,70,0.16),transparent_48%),radial-gradient(circle_at_24%_85%,rgba(22,157,113,0.18),transparent_55%),linear-gradient(135deg,#0f161b_0%,#132524_52%,#0a1014_100%)]">
                    {/* Decorative subtle arcs */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full border border-amber-200/10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 -top-4 w-32 h-32 rounded-full border border-amber-200/10"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#33ab7f]" aria-hidden="true" />
                          <span>{copy.benefit.cardBadge}</span>
                        </div>
                        <h4 className="mt-1.5 text-[18px] font-semibold tracking-tight text-white">
                          {profile.benefitCard.name[locale]}
                        </h4>
                      </div>

                      <div className="w-8 h-8 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-xs text-white/70">
                        --
                      </div>
                    </div>

                    <div className="relative z-10 mt-3">
                      <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-[4px] border border-white/15 bg-white/10 text-[11px] text-white/75">
                        --
                      </span>
                    </div>

                    <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="text-[11px] text-white/60">{copy.benefit.price}</div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          {profile.benefitCard.price}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-white/60">{copy.benefit.expireDate}</div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          {profile.benefitCard.expireDate}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10 flex items-end justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <EmvChipSvg />
                        <div>
                          <div className="text-[10px] text-white/55">{copy.benefit.cardId}</div>
                          <button
                            type="button"
                            onClick={() => handleCopy('benefit-id', profile.benefitCard.id)}
                            className="mt-0.5 font-mono text-xs font-medium tracking-wider text-white hover:text-[#54b890] inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>{profile.benefitCard.id}</span>
                            <Copy className="w-3 h-3 opacity-80" aria-hidden="true" />
                          </button>
                          {copiedField === 'benefit-id' && (
                            <span className="ml-1.5 text-[10px] text-[#54b890]">
                              {copy.copied}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[10px] text-white/55">
                          {copy.benefit.purchasedLabel}
                        </div>
                        <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              benefitPurchased ? 'bg-[#33ab7f]' : 'bg-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className={benefitPurchased ? 'text-[#54b890]' : 'text-white/80'}>
                            {benefitPurchased
                              ? copy.benefit.purchasedYes
                              : copy.benefit.purchasedNo}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: PERSONAL MEMBER CARD */}
            {activeTab === 'personal' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Column */}
                <div className="lg:col-span-7 space-y-4">
                  <section className="rounded-[6px] border border-[#eaedf1] bg-white overflow-hidden">
                    <div className="px-4 py-3 bg-[#fafbfc] border-b border-[#eaedf1] flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#169d71]" aria-hidden="true" />
                      <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                        {copy.personal.sectionTitle}
                      </h3>
                    </div>

                    <div className="divide-y divide-[#f0f2f5] text-xs">
                      <div className="grid grid-cols-12">
                        <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                          {copy.personal.cardName}
                        </div>
                        <div className="col-span-7 px-4 py-3 font-medium text-[rgba(0,0,0,0.88)]">
                          {profile.personalCard.name[locale]}
                        </div>
                      </div>

                      <div className="grid grid-cols-12 items-center">
                        <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                          {copy.personal.storedBalance}
                        </div>
                        <div className="col-span-7 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-[rgba(0,0,0,0.88)]">
                            {profile.personalCard.storedBalance}
                          </span>
                          <div className="inline-flex items-center gap-2 text-[#169d71]">
                            <button
                              type="button"
                              onClick={() =>
                                setPersonalNotice(
                                  `${copy.personal.viewUsageLogs}: ${copy.recordsSample}`
                                )
                              }
                              className="hover:underline"
                            >
                              {copy.personal.viewUsageLogs}
                            </button>
                            <span className="text-[#d9d9d9]" aria-hidden="true">
                              |
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setPersonalNotice(
                                  `${copy.personal.viewBalanceLogs}: ¥${profile.personalCard.storedBalance}`
                                )
                              }
                              className="hover:underline"
                            >
                              {copy.personal.viewBalanceLogs}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-12 items-center">
                        <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                          {copy.personal.points}
                        </div>
                        <div className="col-span-7 px-4 py-3 flex items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-[rgba(0,0,0,0.88)]">
                            {profile.personalCard.points}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setPersonalNotice(
                                `${copy.personal.viewPointsLogs}: ${profile.personalCard.points}`
                              )
                            }
                            className="text-[#169d71] hover:underline"
                          >
                            {copy.personal.viewPointsLogs}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-12">
                        <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                          {copy.personal.totalSpend}
                        </div>
                        <div className="col-span-7 px-4 py-3 font-mono text-[rgba(0,0,0,0.88)]">
                          {profile.personalCard.totalSpend}
                        </div>
                      </div>

                      <div className="grid grid-cols-12 items-center">
                        <div className="col-span-5 px-4 py-3 bg-[#fafbfc] text-[rgba(0,0,0,0.58)]">
                          {copy.personal.tierProgress}
                        </div>
                        <div className="col-span-7 px-4 py-3">
                          <div className="flex items-center justify-between text-xs text-[rgba(0,0,0,0.75)]">
                            <span>{currentTierName}</span>
                            <span className="text-[rgba(0,0,0,0.45)]">--</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#edf0f3] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#b84c35] to-[#169d71] transition-all duration-300"
                              style={{ width: tierIndex === 0 ? '36%' : tierIndex === 1 ? '68%' : '92%' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {personalNotice && (
                    <div className="rounded-[6px] border border-[#b7e8cf] bg-[#eefaf4] px-3.5 py-2 text-xs text-[#0b7857] flex items-center justify-between gap-2">
                      <span>
                        {copy.recordsTipPrefix}
                        {personalNotice}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPersonalNotice(null)}
                        aria-label={copy.close}
                        className="text-[#169d71] hover:text-[#0b7857]"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* 专属特权与成长权益清单 */}
                  <section className="rounded-[6px] border border-[#eaedf1] bg-white overflow-hidden">
                    <div className="px-4 py-3 bg-[#fafbfc] border-b border-[#eaedf1] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#169d71]" aria-hidden="true" />
                        <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                          {copy.personal.privilegesTitle}
                        </h3>
                      </div>
                      <span className="text-xs text-[rgba(0,0,0,0.45)]">
                        {currentTierName} · {copy.personal.privilegesCountPrefix} 0{' '}
                        {copy.personal.privilegesCountSuffix}
                      </span>
                    </div>

                    <div className="py-10 text-center text-xs text-[rgba(0,0,0,0.42)]">
                      {copy.personal.noPrivilegesDesc}
                    </div>
                  </section>
                </div>

                {/* Right Column: Rose-Bronze Card Preview + Action Bar */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative overflow-hidden rounded-[14px] p-5 text-white shadow-[0_18px_40px_rgba(68,26,20,0.28)] bg-[radial-gradient(circle_at_90%_20%,rgba(232,148,118,0.42),transparent_50%),linear-gradient(135deg,#2a1815_0%,#6b2a22_48%,#a9503b_100%)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full border border-rose-200/15"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-2 w-28 h-28 rounded-full border border-rose-200/15"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] text-white/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#54b890]" aria-hidden="true" />
                          <span>{copy.personal.cardSubtitle}</span>
                        </div>
                        <h4 className="mt-1.5 text-[18px] font-semibold tracking-tight text-white">
                          {profile.personalCard.name[locale]}
                        </h4>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 text-xs font-medium text-white">
                        {currentTierName}
                      </span>
                    </div>

                    <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2.5 py-1 rounded-[4px] bg-black/25 border border-white/10">
                        {copy.personal.payDiscount}{' '}
                        <strong className="text-[#ffd27d]">
                          {profile.personalCard.discountText[locale]}
                        </strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-[4px] bg-black/25 border border-white/10">
                        {copy.personal.pointsRate}{' '}
                        <strong className="text-[#54b890]">
                          {profile.personalCard.pointsRate}
                        </strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-[4px] bg-black/25 border border-white/10 text-white/75">
                        {copy.personal.noExclusiveBadge}
                      </span>
                    </div>

                    <div className="relative z-10 mt-5 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="text-[11px] text-white/70">
                          {copy.personal.availableBalance}
                        </div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          {profile.personalCard.storedBalance}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-white/70">
                          {copy.personal.tierProgress}
                        </div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          --
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 mt-5 pt-3.5 border-t border-white/15 flex items-end justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <EmvChipSvg />
                        <div>
                          <div className="text-[10px] text-white/65">
                            {copy.personal.cardNoLabel}
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy('personal-card', profile.personalCard.cardNo)}
                            className="mt-0.5 font-mono text-xs font-medium tracking-wider text-white hover:text-[#ffd27d] inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>{profile.personalCard.cardNo}</span>
                            <Copy className="w-3 h-3 opacity-85" aria-hidden="true" />
                          </button>
                          {copiedField === 'personal-card' && (
                            <span className="ml-1.5 text-[10px] text-[#ffd27d]">
                              {copy.copied}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[10px] text-white/65">
                          {copy.personal.memberStatus}
                        </div>
                        <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#7ce0b3]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#33ab7f]" aria-hidden="true" />
                          <span>{statusText}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action Bar */}
                  <div className="rounded-[6px] border border-[#eaedf1] bg-[#f8fafb] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[rgba(0,0,0,0.48)]">
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.personal.cardCodeLink}: --</span>
                    </span>

                    <div className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setPersonalNotice(copy.personal.refreshedTip)}
                        className="inline-flex items-center gap-1 text-[#169d71] hover:text-[#0b7857] font-medium transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" aria-hidden="true" />
                        <span>{copy.personal.refreshCard}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTierIndex((prev) => prev + 1)}
                        className="text-[#169d71] hover:text-[#0b7857] font-medium transition-colors"
                      >
                        {copy.personal.changeTier}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: ENTERPRISE MEMBER CARD */}
            {activeTab === 'enterprise' && selectedEnterpriseCard && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left Bound Cards List */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)]">
                        {copy.enterprise.listTitle}
                      </h3>
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#edf5ff] text-[#1d6fe8] text-xs font-medium">
                        {copy.enterprise.boundCountPrefix}{' '}
                        {profile.enterpriseCards.length}{' '}
                        {copy.enterprise.boundCountSuffix}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setEnterpriseNotice(
                          `${copy.enterprise.bindBtn}: ${selectedEnterpriseCard.cardName[locale]}`
                        )
                      }
                      className="h-7 px-3 rounded-[4px] border border-[#169d71] bg-white hover:bg-[#e9f6f0] text-[#169d71] text-xs font-medium inline-flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.enterprise.bindBtn}</span>
                    </button>
                  </div>

                  {enterpriseNotice && (
                    <div className="rounded-[6px] border border-[#b7e8cf] bg-[#eefaf4] px-3.5 py-2 text-xs text-[#0b7857] flex items-center justify-between gap-2">
                      <span>{enterpriseNotice}</span>
                      <button
                        type="button"
                        onClick={() => setEnterpriseNotice(null)}
                        aria-label={copy.close}
                        className="text-[#169d71] hover:text-[#0b7857]"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <div className="space-y-3">
                    {profile.enterpriseCards.map((card) => {
                      const isPreviewing = card.id === selectedEnterpriseCard.id;
                      const isActive = card.status === 'active';
                      return (
                        <article
                          key={card.id}
                          className={`rounded-[8px] border bg-white p-4 transition-colors ${
                            isPreviewing
                              ? 'border-[#33ab7f] shadow-[0_2px_10px_rgba(22,157,113,0.08)]'
                              : 'border-[#eaedf1] hover:border-[#b7e8cf]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedEnterpriseId(card.id)}
                              className="flex items-start gap-3 text-left group"
                            >
                              <div className="w-8 h-8 rounded-[6px] bg-[#edf5ff] text-[#1d6fe8] flex items-center justify-center shrink-0">
                                <Building2 className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[13px] font-semibold text-[rgba(0,0,0,0.88)] group-hover:text-[#169d71] transition-colors">
                                    {card.companyName[locale]} · {card.cardName[locale]}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-[4px] bg-[#f5f6f8] border border-[#e6e8ec] font-mono text-[11px] text-[rgba(0,0,0,0.65)]">
                                    {card.id}
                                  </span>
                                  {isPreviewing && (
                                    <span className="px-2 py-0.5 rounded-[4px] bg-[#e9f6f0] text-[#169d71] text-[11px] font-medium">
                                      {copy.enterprise.currentPreview}
                                    </span>
                                  )}
                                </div>
                                <div className="mt-0.5 text-xs text-[rgba(0,0,0,0.48)]">
                                  {copy.enterprise.employeeId}: {card.employeeId}
                                </div>
                              </div>
                            </button>

                            <span
                              className={`h-6 px-2.5 rounded-[4px] border text-xs inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                                isActive
                                  ? 'bg-[#eefaf4] border-[#b7e8cf] text-[#169d71]'
                                  : 'bg-[#f8f9fa] border-[#e5e7eb] text-[rgba(0,0,0,0.52)]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isActive ? 'bg-[#169d71]' : 'bg-slate-400'
                                }`}
                                aria-hidden="true"
                              />
                              {isActive
                                ? copy.enterprise.statusActive
                                : copy.enterprise.statusInactive}
                            </span>
                          </div>

                          {/* 2x3 Metric Grid */}
                          <div className="mt-3.5 pt-3 border-t border-[#f2f4f7] grid grid-cols-3 gap-x-4 gap-y-2.5 text-xs">
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.balance}
                              </div>
                              <div className="mt-0.5 font-mono text-[rgba(0,0,0,0.88)]">
                                {card.balance}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.points}
                              </div>
                              <div className="mt-0.5 font-mono text-[rgba(0,0,0,0.88)]">
                                {card.points}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.totalSpend}
                              </div>
                              <div className="mt-0.5 font-mono text-[rgba(0,0,0,0.88)]">
                                {card.totalSpend}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.discount}
                              </div>
                              <div className="mt-0.5 font-semibold text-[#d9363e]">
                                {card.discountText[locale]}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.monthlyQuota}
                              </div>
                              <div className="mt-0.5 font-mono text-[rgba(0,0,0,0.88)]">
                                {card.monthlyQuota}
                              </div>
                            </div>
                            <div>
                              <div className="text-[11px] text-[rgba(0,0,0,0.48)]">
                                {copy.enterprise.expireDate}
                              </div>
                              <div className="mt-0.5 font-mono text-[rgba(0,0,0,0.88)]">
                                {card.expireDate}
                              </div>
                            </div>
                          </div>

                          {/* Agreement Privileges Box */}
                          <div className="mt-3.5 pt-3 border-t border-[#f2f4f7]">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[rgba(0,0,0,0.78)]">
                                {copy.enterprise.privilegesTitle}
                              </span>
                              <span className="text-[11px] text-[rgba(0,0,0,0.45)]">
                                {copy.personal.privilegesCountPrefix} 1{' '}
                                {copy.personal.privilegesCountSuffix}
                              </span>
                            </div>

                            <div className="mt-2 inline-block rounded-[6px] border border-[#dceaff] bg-[#f5f9ff] px-3 py-2 text-xs">
                              <div className="font-medium text-[#1d6fe8]">
                                {card.privilegeTitle[locale]}
                              </div>
                              <div className="mt-1 font-mono text-[11px] text-[rgba(0,0,0,0.48)]">
                                {card.privilegePeriod}
                              </div>
                              <div className="mt-1 text-[11px] font-medium text-[#1d6fe8]">
                                {card.privilegeType[locale]}
                              </div>
                            </div>
                          </div>

                          {/* Bottom Links */}
                          <div className="mt-3 pt-2.5 border-t border-[#f2f4f7] flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="text-[11px] text-[rgba(0,0,0,0.45)]">
                              {copy.enterprise.boundAt}: {card.boundAt}
                            </span>

                            <div className="inline-flex items-center gap-2 text-[#169d71]">
                              <button
                                type="button"
                                onClick={() =>
                                  setEnterpriseNotice(
                                    `${card.cardName[locale]} · ${copy.personal.viewUsageLogs}: ${copy.recordsSample}`
                                  )
                                }
                                className="hover:underline"
                              >
                                {copy.personal.viewUsageLogs}
                              </button>
                              <span className="text-[#d9d9d9]" aria-hidden="true">
                                |
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setEnterpriseNotice(
                                    `${card.cardName[locale]} · ${copy.personal.viewBalanceLogs}: ¥${card.balance}`
                                  )
                                }
                                className="hover:underline"
                              >
                                {copy.personal.viewBalanceLogs}
                              </button>
                              <span className="text-[#d9d9d9]" aria-hidden="true">
                                |
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setEnterpriseNotice(
                                    `${card.cardName[locale]} · ${copy.personal.viewPointsLogs}: ${card.points}`
                                  )
                                }
                                className="hover:underline"
                              >
                                {copy.personal.viewPointsLogs}
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>

                {/* Right Obsidian Enterprise Card Preview */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative overflow-hidden rounded-[14px] p-5 text-white shadow-[0_18px_40px_rgba(15,18,28,0.34)] bg-[radial-gradient(circle_at_90%_15%,rgba(232,188,82,0.22),transparent_48%),linear-gradient(135deg,#11141c_0%,#1c2130_55%,#0e1118_100%)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 w-44 h-44 rounded-full border border-amber-200/15"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -top-2 w-28 h-28 rounded-full border border-amber-200/15"
                    />

                    <div className="relative z-10 flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] text-white/75">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#33ab7f]" aria-hidden="true" />
                          <span>
                            {copy.enterprise.cardSubtitlePrefix} ·{' '}
                            {selectedEnterpriseCard.companyName[locale]}
                          </span>
                        </div>
                        <h4 className="mt-1.5 text-[18px] font-semibold tracking-tight text-white">
                          {selectedEnterpriseCard.cardName[locale]}
                        </h4>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-white/15 border border-amber-200/30 text-xs font-medium text-[#f5d06e] inline-flex items-center gap-1 shrink-0">
                        <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{selectedEnterpriseCard.tierLabel[locale]}</span>
                      </span>
                    </div>

                    <div className="relative z-10 mt-3.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2.5 py-1 rounded-[4px] bg-white/10 border border-white/10">
                        {copy.personal.payDiscount}{' '}
                        <strong className="text-[#ffd27d]">
                          {selectedEnterpriseCard.discountText[locale]}
                        </strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-[4px] bg-white/10 border border-white/10">
                        {copy.personal.pointsRate}{' '}
                        <strong className="text-[#54b890]">
                          {selectedEnterpriseCard.pointsRate}
                        </strong>
                      </span>
                      <span className="px-2.5 py-1 rounded-[4px] bg-white/10 border border-white/10 text-white/90 inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ffd27d]" aria-hidden="true" />
                        {selectedEnterpriseCard.privilegeTitle[locale]}
                      </span>
                    </div>

                    <div className="relative z-10 mt-5 grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <div className="text-[11px] text-white/60">
                          {copy.enterprise.monthlyQuota}
                        </div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          {selectedEnterpriseCard.monthlyQuota}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-white/60">
                          {copy.enterprise.expireDate}
                        </div>
                        <div className="mt-1 font-mono font-semibold text-sm text-white">
                          {selectedEnterpriseCard.expireDate}
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 mt-5 pt-3.5 border-t border-white/10 flex items-end justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <EmvChipSvg />
                        <div>
                          <div className="text-[10px] text-white/55">
                            {copy.personal.cardNoLabel}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy('enterprise-card', selectedEnterpriseCard.id)
                            }
                            className="mt-0.5 font-mono text-xs font-medium tracking-wider text-white hover:text-[#ffd27d] inline-flex items-center gap-1.5 transition-colors"
                          >
                            <span>{selectedEnterpriseCard.id}</span>
                            <Copy className="w-3 h-3 opacity-80" aria-hidden="true" />
                          </button>
                          {copiedField === 'enterprise-card' && (
                            <span className="ml-1.5 text-[10px] text-[#ffd27d]">
                              {copy.copied}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[10px] text-white/55">
                          {copy.personal.memberStatus}
                        </div>
                        <div className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              selectedEnterpriseCard.status === 'active'
                                ? 'bg-[#33ab7f]'
                                : 'bg-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              selectedEnterpriseCard.status === 'active'
                                ? 'text-[#7ce0b3]'
                                : 'text-white/75'
                            }
                          >
                            {selectedEnterpriseCard.status === 'active'
                              ? copy.enterprise.statusActive
                              : copy.enterprise.statusInactive}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Action Bar */}
                  <div className="rounded-[6px] border border-[#eaedf1] bg-[#f8fafb] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[rgba(0,0,0,0.48)]">
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.personal.cardCodeLink}: --</span>
                    </span>

                    <div className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setEnterpriseNotice(copy.personal.refreshedTip)}
                        className="inline-flex items-center gap-1 text-[#169d71] hover:text-[#0b7857] font-medium transition-colors"
                      >
                        <RefreshCw className="w-3 h-3" aria-hidden="true" />
                        <span>{copy.personal.refreshCard}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEnterpriseNotice(
                            `${selectedEnterpriseCard.cardName[locale]} · ${selectedEnterpriseCard.tierLabel[locale]}`
                          )
                        }
                        className="text-[#169d71] hover:text-[#0b7857] font-medium transition-colors"
                      >
                        {copy.personal.changeTier}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: COUPONS */}
            {activeTab === 'coupons' && (
              <div className="space-y-4">
                {/* Filter Strip */}
                <div className="inline-flex flex-wrap items-center rounded-[4px] border border-[#eaedf1] bg-[#f7f8fa] p-0.5 gap-0.5">
                  {couponFilters.map((item) => {
                    const isActive = couponFilter === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setCouponFilter(item.key)}
                        aria-pressed={isActive}
                        className={`h-7 px-3 rounded-[3px] text-xs inline-flex items-center gap-1.5 transition-colors ${
                          isActive
                            ? 'bg-white text-[rgba(0,0,0,0.88)] font-medium shadow-xs'
                            : 'text-[rgba(0,0,0,0.62)] hover:text-[#169d71]'
                        }`}
                      >
                        {item.key === 'all' && (
                          <LayoutGrid className="w-3 h-3" aria-hidden="true" />
                        )}
                        {item.key === 'normal' && (
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        )}
                        {item.key === 'used' && (
                          <span className="text-[11px]" aria-hidden="true">
                            ✓
                          </span>
                        )}
                        {item.key === 'in-use' && (
                          <RotateCw className="w-3 h-3" aria-hidden="true" />
                        )}
                        {item.key === 'expired' && (
                          <Clock className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Coupon Cards 3-Column Grid */}
                {filteredCoupons.length === 0 ? (
                  <div className="rounded-[8px] border border-dashed border-[#d9d9d9] py-14 text-center text-xs text-[rgba(0,0,0,0.45)]">
                    {copy.coupons.empty}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCoupons.map((coupon) => {
                      const isNormal = coupon.status === 'normal';
                      const isInUse = coupon.status === 'in-use';
                      const headerBg = isNormal
                        ? 'bg-[radial-gradient(circle_at_90%_15%,rgba(255,255,255,0.20),transparent_48%),linear-gradient(135deg,#f01868_0%,#c20742_100%)]'
                        : isInUse
                          ? 'bg-[radial-gradient(circle_at_90%_15%,rgba(255,255,255,0.18),transparent_48%),linear-gradient(135deg,#e11d48_0%,#9f1239_100%)]'
                          : 'bg-[linear-gradient(135deg,#786870_0%,#574950_100%)]';

                      return (
                        <article
                          key={coupon.holdId}
                          className="group rounded-[10px] border border-[#f0e3e7] bg-white overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-[#f39db8] hover:shadow-[0_10px_24px_rgba(225,29,72,0.11)] transition-all duration-200 flex flex-col"
                        >
                          {/* Ticket Header Stub */}
                          <div className={`relative overflow-hidden p-4 text-white ${headerBg}`}>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-8 -top-8 w-28 h-28 rounded-full border border-white/15"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-2 -bottom-6 w-20 h-20 rounded-full bg-white/5"
                            />

                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span className="px-2.5 py-0.5 rounded-[4px] bg-white/18 border border-white/25 backdrop-blur-xs text-[11px] font-medium tracking-wide">
                                {coupon.typeTag[locale]}
                              </span>
                              <span className="text-[19px] font-bold tracking-tight leading-none drop-shadow-xs">
                                {coupon.badgeText[locale]}
                              </span>
                            </div>

                            <h4 className="relative z-10 mt-3 text-[14px] font-semibold leading-snug text-white">
                              {coupon.title[locale]}
                            </h4>
                            <p className="relative z-10 mt-1 text-[11px] text-white/85">
                              {coupon.subtitle[locale]}
                            </p>
                            <p className="relative z-10 mt-3 inline-flex items-center px-2.5 py-1 rounded-[4px] bg-black/15 border border-white/15 text-[11px] text-white/95 font-mono tabular-nums">
                              {copy.coupons.thresholdLabel}
                              {coupon.threshold}
                            </p>
                          </div>

                          {/* Perforated Ticket Body */}
                          <div className="relative px-4 pt-4 pb-3.5 flex-1 bg-white">
                            {/* Ticket Side Notches & Dashed Seam */}
                            <span
                              aria-hidden="true"
                              className="absolute -left-2 -top-2 w-4 h-4 rounded-full bg-white border border-[#f0e3e7] shadow-inner"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute -right-2 -top-2 w-4 h-4 rounded-full bg-white border border-[#f0e3e7] shadow-inner"
                            />

                            {/* Highlighted Summary Strip */}
                            <div className="mb-2.5 rounded-[6px] bg-[#fff7f9] border border-[#fbe3ea] px-3 py-2 flex items-center justify-between gap-2 text-xs">
                              <div>
                                <div className="text-[10px] text-[rgba(0,0,0,0.45)]">
                                  {copy.coupons.holdId}
                                </div>
                                <div className="mt-0.5 font-mono font-semibold text-[#c9144d]">
                                  #{coupon.holdId}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-[10px] text-[rgba(0,0,0,0.45)]">
                                  {copy.coupons.benefitContent}
                                </div>
                                <div className="mt-0.5 font-medium text-[rgba(0,0,0,0.88)]">
                                  {coupon.benefitContent[locale]}
                                </div>
                              </div>
                            </div>

                            <div className="divide-y divide-dashed divide-[#f0f2f5] text-[11px]">
                              <div className="py-1.5 flex items-center justify-between gap-2">
                                <span className="text-[rgba(0,0,0,0.48)]">
                                  {copy.coupons.couponType}
                                </span>
                                <span className="font-medium text-[rgba(0,0,0,0.85)]">
                                  {coupon.couponType[locale]}
                                </span>
                              </div>
                              <div className="py-1.5 flex items-center justify-between gap-2">
                                <span className="text-[rgba(0,0,0,0.48)]">
                                  {copy.coupons.claimedAt}
                                </span>
                                <span className="font-mono tabular-nums text-[rgba(0,0,0,0.85)]">
                                  {coupon.claimedAt}
                                </span>
                              </div>
                              <div className="py-1.5 flex items-center justify-between gap-2">
                                <span className="text-[rgba(0,0,0,0.48)]">
                                  {copy.coupons.effectiveDate}
                                </span>
                                <span className="font-mono tabular-nums text-[rgba(0,0,0,0.85)]">
                                  {coupon.effectiveDate}
                                </span>
                              </div>
                              <div className="py-1.5 flex items-center justify-between gap-2">
                                <span className="text-[rgba(0,0,0,0.48)]">
                                  {copy.coupons.expireDate}
                                </span>
                                <span className="font-mono tabular-nums text-[rgba(0,0,0,0.85)]">
                                  {coupon.expireDate}
                                </span>
                              </div>
                              <div className="pt-1.5 flex items-center justify-between gap-2">
                                <span className="text-[rgba(0,0,0,0.48)]">
                                  {copy.coupons.orderId}
                                </span>
                                <span className="font-mono tabular-nums text-[rgba(0,0,0,0.65)]">
                                  {coupon.orderId}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Coupon Card Status Footer */}
                          <div className="px-4 py-2.5 bg-[#fdfafb] border-t border-dashed border-[#efe2e6] flex items-center justify-between text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 font-medium ${
                                isNormal
                                  ? 'text-[#169d71]'
                                  : isInUse
                                    ? 'text-[#c9144d]'
                                    : 'text-[rgba(0,0,0,0.48)]'
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isNormal
                                    ? 'bg-[#169d71]'
                                    : isInUse
                                      ? 'bg-[#c9144d]'
                                      : 'bg-slate-400'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{getLocalizedCouponStatus(coupon.status, locale)}</span>
                            </span>
                            <span className="font-mono text-[10px] text-[rgba(0,0,0,0.38)]">
                              {coupon.effectiveDate} ~ {coupon.expireDate}
                            </span>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-14 px-5 sm:px-6 border-t border-[#f0f2f5] bg-white flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-5 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] active:bg-[#0b7857] text-white text-xs font-medium transition-colors"
          >
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
}
