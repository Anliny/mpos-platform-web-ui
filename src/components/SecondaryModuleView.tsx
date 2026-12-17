import { useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { HEADER_MODULES, SIDEBAR_MENUS, WORKSPACE_COPY } from '../data/workspaceData';
import type { Locale } from '../types/auth';
import type { HeaderModuleKey, SidebarMenuItem } from '../types/workspace';

interface SecondaryModuleViewProps {
  locale: Locale;
  activeModule: HeaderModuleKey;
  activeMenuKey: string;
  tenantLabel: string;
}

function findMenuLabel(
  items: SidebarMenuItem[],
  key: string,
  locale: Locale
): string {
  for (const item of items) {
    if (item.key === key) return item.label[locale];
    if (item.children) {
      const childFound = findMenuLabel(item.children, key, locale);
      if (childFound) return childFound;
    }
  }
  return '';
}

export function SecondaryModuleView({
  locale,
  activeModule,
  activeMenuKey,
  tenantLabel,
}: SecondaryModuleViewProps) {
  const t = WORKSPACE_COPY[locale];
  const [keyword, setKeyword] = useState('');
  const [appliedKeyword, setAppliedKeyword] = useState('');

  const moduleTitle =
    HEADER_MODULES.find((m) => m.key === activeModule)?.label[locale] ?? '';
  const menuTitle =
    findMenuLabel(SIDEBAR_MENUS[activeModule] ?? [], activeMenuKey, locale) ||
    moduleTitle;

  const sampleRecords = [
    {
      code: `${activeMenuKey.toUpperCase()}-001`,
      title: `${menuTitle} · ${locale === 'zh' ? '标准配置方案 A' : locale === 'th' ? 'การตั้งค่ามาตรฐาน A' : 'Standard Preset A'}`,
      updatedAt: '2026-11-30 18:20:00',
      status: t.statusListed,
    },
    {
      code: `${activeMenuKey.toUpperCase()}-002`,
      title: `${menuTitle} · ${locale === 'zh' ? '华东旗舰店模板' : locale === 'th' ? 'เทมเพลตสาขาหลัก' : 'Flagship Store Template'}`,
      updatedAt: '2026-11-29 14:05:12',
      status: t.statusListed,
    },
    {
      code: `${activeMenuKey.toUpperCase()}-003`,
      title: `${menuTitle} · ${locale === 'zh' ? '夜间营业时段策略' : locale === 'th' ? 'นโยบายกะกลางคืน' : 'Night Shift Policy'}`,
      updatedAt: '2026-11-28 09:42:30',
      status: t.statusListed,
    },
  ].filter((row) => {
    const q = appliedKeyword.trim().toLowerCase();
    if (!q) return true;
    return (
      row.code.toLowerCase().includes(q) || row.title.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex-1 min-h-0 flex flex-col gap-[10px]">
      <section className="bg-white rounded-[4px] border border-[#f0f0f0] px-5 py-3.5 shrink-0 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-[rgba(0,0,0,0.65)]">
          <span>{moduleTitle}</span>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[rgba(0,0,0,0.88)]">
            {menuTitle}
          </span>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAppliedKeyword(keyword);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder={t.valuePlaceholder}
            aria-label={t.valuePlaceholder}
            className="h-8 w-[200px] px-2.5 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.45)] focus:border-[#54b890] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setKeyword('');
              setAppliedKeyword('');
            }}
            className="h-8 px-3 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs inline-flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.reset}</span>
          </button>
          <button
            type="submit"
            className="h-8 px-3.5 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] active:bg-[#0b7857] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.search}</span>
          </button>
        </form>
      </section>

      <section className="flex-1 min-h-0 bg-white rounded-[4px] border border-[#f0f0f0] px-5 pt-5 pb-4 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 overflow-auto">
          <table className="w-full min-w-[680px] border-collapse text-center">
            <thead className="sticky top-0 bg-[#f7f9fa]">
              <tr className="h-[40px] border-b border-[#edf0f2] text-xs font-medium text-[rgba(0,0,0,0.88)]">
                <th className="px-3 font-medium w-[72px]">{t.colIndex}</th>
                <th className="px-3 font-medium">{t.colSku}</th>
                <th className="px-3 font-medium">{menuTitle}</th>
                <th className="px-3 font-medium">{t.colStatus}</th>
                <th className="px-3 font-medium">{t.colTenant}</th>
                <th className="px-3 font-medium">
                  {locale === 'zh'
                    ? '更新时间'
                    : locale === 'th'
                    ? 'อัปเดตล่าสุด'
                    : 'Updated At'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf0f2]">
              {sampleRecords.map((row, idx) => (
                <tr
                  key={row.code}
                  className="h-[46px] hover:bg-[#fafcfb] transition-colors text-xs text-[rgba(0,0,0,0.88)]"
                >
                  <td className="px-3 tabular-nums text-[rgba(0,0,0,0.65)]">
                    {idx + 1}
                  </td>
                  <td className="px-3 font-mono tabular-nums">{row.code}</td>
                  <td className="px-3">{row.title}</td>
                  <td className="px-3">
                    <span className="inline-block px-2 py-0.5 rounded-[2px] border border-[#d9d9d9] bg-white text-[11px] leading-tight">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 text-[rgba(0,0,0,0.65)]">
                    {tenantLabel}
                  </td>
                  <td className="px-3 font-mono tabular-nums text-[rgba(0,0,0,0.45)]">
                    {row.updatedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-3.5 shrink-0 flex items-center justify-end text-xs text-[rgba(0,0,0,0.65)] tabular-nums">
          {t.totalPrefix}
          {sampleRecords.length}
          {t.totalSuffix}
        </div>
      </section>
    </div>
  );
}
