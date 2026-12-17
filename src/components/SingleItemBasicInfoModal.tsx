import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ChevronDown,
  CircleX,
  Maximize2,
  Minimize2,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  SINGLE_ITEM_CATEGORIES,
  SINGLE_ITEM_COPY,
  SINGLE_ITEM_FLAVORS,
  SINGLE_ITEM_TAGS,
  SINGLE_ITEM_VALIDITY_OPTIONS,
} from '../data/singleItemData';
import type { Locale } from '../types/auth';
import type { SingleItemRecord } from '../types/workspace';

export interface SingleItemBasicInfoPatch {
  name: SingleItemRecord['name'];
  category: SingleItemRecord['category'];
  tags: string[];
  isSingleSpec: boolean;
  isMainProduct: boolean;
  customFlavor?: string;
  validityType?: 'permanent' | 'scheduled' | 'limited';
  effectiveDate?: string;
  iconUrl?: string;
  description?: string;
}

interface SingleItemBasicInfoModalProps {
  locale: Locale;
  item: SingleItemRecord;
  onClose: () => void;
  onSave: (id: number, patch: SingleItemBasicInfoPatch) => void;
}

export function SingleItemBasicInfoModal({
  locale,
  item,
  onClose,
  onSave,
}: SingleItemBasicInfoModalProps) {
  const t = SINGLE_ITEM_COPY[locale];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialCatIdx = SINGLE_ITEM_CATEGORIES.findIndex(
    (c) => c.zh === item.category.zh
  );

  const [isMaximized, setIsMaximized] = useState(false);
  const [name, setName] = useState(item.name[locale]);
  const [customFlavor, setCustomFlavor] = useState(item.customFlavor ?? '');
  const [categoryIndex, setCategoryIndex] = useState<number | null>(
    initialCatIdx >= 0 ? initialCatIdx : 0
  );
  const [selectedTags, setSelectedTags] = useState<string[]>(item.tags);
  const [validityType, setValidityType] = useState<
    'permanent' | 'scheduled' | 'limited'
  >(item.validityType ?? 'permanent');
  const [effectiveDate, setEffectiveDate] = useState(
    item.effectiveDate ?? item.createdAt.slice(0, 10)
  );
  const [isSingleSpec, setIsSingleSpec] = useState(item.isSingleSpec);
  const [isMainProduct, setIsMainProduct] = useState(item.isMainProduct);
  const [iconUrl, setIconUrl] = useState<string | undefined>(item.iconUrl);
  const [description, setDescription] = useState(item.description ?? '');

  const [flavorDropdownOpen, setFlavorDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [tagDropdownOpen, setTagDropdownOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const selectedCategory =
    categoryIndex !== null ? SINGLE_ITEM_CATEGORIES[categoryIndex] ?? null : null;

  const filteredFlavors = SINGLE_ITEM_FLAVORS.filter((f) => {
    const q = customFlavor.trim().toLowerCase();
    if (!q) return true;
    return f[locale].toLowerCase().includes(q) || f.zh.toLowerCase().includes(q);
  });

  const handleToggleTag = (tagKey: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagKey) ? prev.filter((k) => k !== tagKey) : [...prev, tagKey]
    );
  };

  const handleIconChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIconUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setValidationError(t.nameRequiredTip);
      return;
    }
    if (!selectedCategory) {
      setValidationError(t.categoryRequiredTip);
      return;
    }
    setValidationError(null);
    onSave(item.id, {
      name: {
        ...item.name,
        [locale]: trimmedName,
      },
      category: selectedCategory,
      tags: selectedTags,
      isSingleSpec,
      isMainProduct,
      customFlavor: customFlavor.trim(),
      validityType,
      effectiveDate,
      iconUrl,
      description: description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="single-item-basic-info-title"
    >
      <div
        className="fixed inset-0 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 bg-white rounded-[4px] shadow-[0_12px_36px_rgba(0,0,0,0.18)] flex flex-col overflow-hidden transition-all duration-200 ${
          isMaximized
            ? 'w-[calc(100vw-32px)] h-[calc(100vh-32px)] max-w-none max-h-none'
            : 'w-full max-w-[920px] max-h-[90vh]'
        }`}
      >
        {/* Clean AntD Modal Header with Title + Fullscreen + Close */}
        <div className="px-6 pt-5 pb-3.5 flex items-center justify-between shrink-0">
          <h2
            id="single-item-basic-info-title"
            className="text-[15px] font-semibold text-[rgba(0,0,0,0.88)]"
          >
            {t.basicInfoModalTitle}
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsMaximized((prev) => !prev)}
              aria-label={t.maximizeBtn}
              className="h-7 w-7 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
            >
              {isMaximized ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeBtn}
              className="h-7 w-7 rounded-[4px] flex items-center justify-center text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.88)] hover:bg-[#f3f5f7] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex-1 min-h-0 flex flex-col overflow-hidden"
        >
          <div className="flex-1 overflow-y-auto px-6 py-2 space-y-4 text-xs">
            {validationError && (
              <div className="rounded-[4px] border border-[#ffccc7] bg-[#fff2f0] px-3 py-1.5 text-xs text-[#cf1322]">
                {validationError}
              </div>
            )}

            {/* 2-Column Main Fields matching screenshot */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-4">
              {/* Row 1 Left: * 单品名称 */}
              <div>
                <label
                  htmlFor="basic-info-name"
                  className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]"
                >
                  <span className="text-[#ff4d4f] mr-1" aria-hidden="true">
                    *
                  </span>
                  {t.colName}
                </label>
                <div className="relative">
                  <input
                    id="basic-info-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder={t.keywordPlaceholder}
                    className="w-full h-8 pl-3 pr-8 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none transition-colors"
                  />
                  {name && (
                    <button
                      type="button"
                      onClick={() => setName('')}
                      aria-label={t.clearNameLabel}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.28)] hover:text-[rgba(0,0,0,0.55)] transition-colors"
                    >
                      <CircleX className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Row 1 Right: 定制口味 */}
              <div className="relative">
                <label
                  htmlFor="basic-info-flavor"
                  className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]"
                >
                  {t.customFlavorLabel}
                </label>
                <div className="relative">
                  <input
                    id="basic-info-flavor"
                    type="text"
                    value={customFlavor}
                    onFocus={() => {
                      setFlavorDropdownOpen(true);
                      setCategoryDropdownOpen(false);
                      setTagDropdownOpen(false);
                    }}
                    onChange={(e) => {
                      setCustomFlavor(e.target.value);
                      setFlavorDropdownOpen(true);
                    }}
                    placeholder={t.customFlavorPlaceholder}
                    className="w-full h-8 pl-3 pr-8 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.3)] focus:border-[#54b890] focus:outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setFlavorDropdownOpen((prev) => !prev);
                      setCategoryDropdownOpen(false);
                      setTagDropdownOpen(false);
                    }}
                    aria-label={`${t.search}${t.customFlavorLabel}`}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[rgba(0,0,0,0.35)] hover:text-[#169d71]"
                  >
                    <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {flavorDropdownOpen && (
                  <div className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 rounded-[4px] border border-[#f0f0f0] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.10)] py-1 max-h-40 overflow-y-auto">
                    {filteredFlavors.map((flavor) => (
                      <button
                        key={flavor.zh}
                        type="button"
                        onClick={() => {
                          setCustomFlavor(flavor[locale]);
                          setFlavorDropdownOpen(false);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs text-[rgba(0,0,0,0.85)] hover:bg-[#e9f6f0] hover:text-[#169d71] transition-colors"
                      >
                        {flavor[locale]}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Row 2 Left: * 产品分类 (Tag Chip + Search Picker) */}
              <div className="relative">
                <label className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]">
                  <span className="text-[#ff4d4f] mr-1" aria-hidden="true">
                    *
                  </span>
                  {t.categoryLabel}
                </label>
                <div
                  onClick={() => {
                    setCategoryDropdownOpen((prev) => !prev);
                    setFlavorDropdownOpen(false);
                    setTagDropdownOpen(false);
                  }}
                  className="w-full min-h-8 px-2 py-1 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#54b890] flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-1 min-w-0">
                    {selectedCategory ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[3px] bg-[#f5f5f5] border border-[#e8e8e8] text-[11px] text-[rgba(0,0,0,0.85)]">
                        <span>{selectedCategory[locale]}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCategoryIndex(null);
                            setCategoryDropdownOpen(true);
                          }}
                          aria-label={t.removeCategoryLabel}
                          className="text-[rgba(0,0,0,0.45)] hover:text-[rgba(0,0,0,0.85)]"
                        >
                          <X className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </span>
                    ) : (
                      <span className="text-xs text-[rgba(0,0,0,0.3)] pl-1">
                        {t.categoryPlaceholder}
                      </span>
                    )}
                  </div>
                  <Search
                    className="w-3.5 h-3.5 text-[rgba(0,0,0,0.35)] shrink-0"
                    aria-hidden="true"
                  />
                </div>

                {categoryDropdownOpen && (
                  <div className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 rounded-[4px] border border-[#f0f0f0] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.10)] py-1">
                    {SINGLE_ITEM_CATEGORIES.map((cat, idx) => {
                      const active = categoryIndex === idx;
                      return (
                        <button
                          key={cat.zh}
                          type="button"
                          onClick={() => {
                            setCategoryIndex(idx);
                            setCategoryDropdownOpen(false);
                            if (validationError) setValidationError(null);
                          }}
                          className={`w-full px-3 py-1.5 text-left text-xs transition-colors flex items-center justify-between ${
                            active
                              ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                              : 'text-[rgba(0,0,0,0.85)] hover:bg-[#f5f7f8]'
                          }`}
                        >
                          <span>{cat[locale]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Row 2 Right: 标签 (Multi-select dropdown) */}
              <div className="relative">
                <label className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]">
                  {t.tagLabel}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setTagDropdownOpen((prev) => !prev);
                    setCategoryDropdownOpen(false);
                    setFlavorDropdownOpen(false);
                  }}
                  aria-expanded={tagDropdownOpen}
                  className="w-full min-h-8 px-2.5 py-1 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#54b890] flex items-center justify-between gap-2 text-left transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-1 min-w-0">
                    {selectedTags.length === 0 ? (
                      <span className="text-xs text-[rgba(0,0,0,0.3)]">
                        {t.tagPlaceholder}
                      </span>
                    ) : (
                      selectedTags.map((tagKey) => {
                        const tagObj = SINGLE_ITEM_TAGS.find((x) => x.key === tagKey);
                        return (
                          <span
                            key={tagKey}
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[3px] bg-[#f5f5f5] border border-[#e8e8e8] text-[11px] text-[rgba(0,0,0,0.82)]"
                          >
                            <span>{tagObj ? tagObj.label[locale] : tagKey}</span>
                          </span>
                        );
                      })
                    )}
                  </div>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-[rgba(0,0,0,0.35)] shrink-0"
                    aria-hidden="true"
                  />
                </button>

                {tagDropdownOpen && (
                  <div className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 rounded-[4px] border border-[#f0f0f0] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.10)] py-1">
                    {SINGLE_ITEM_TAGS.map((tag) => {
                      const checked = selectedTags.includes(tag.key);
                      return (
                        <button
                          key={tag.key}
                          type="button"
                          onClick={() => handleToggleTag(tag.key)}
                          className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between transition-colors ${
                            checked
                              ? 'bg-[#e9f6f0] text-[#169d71] font-medium'
                              : 'text-[rgba(0,0,0,0.85)] hover:bg-[#f5f7f8]'
                          }`}
                        >
                          <span>{tag.label[locale]}</span>
                          {checked && <span>✓</span>}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Row 3 Left: 有效期 */}
              <div>
                <label
                  htmlFor="basic-info-validity"
                  className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]"
                >
                  {t.validityLabel}
                </label>
                <div className="relative">
                  <select
                    id="basic-info-validity"
                    value={validityType}
                    onChange={(e) =>
                      setValidityType(
                        e.target.value as 'permanent' | 'scheduled' | 'limited'
                      )
                    }
                    className="w-full h-8 pl-3 pr-8 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] appearance-none focus:border-[#54b890] focus:outline-none transition-colors"
                  >
                    {SINGLE_ITEM_VALIDITY_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label[locale]}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-[rgba(0,0,0,0.35)] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Row 3 Right: 生效日期 */}
              <div>
                <label
                  htmlFor="basic-info-effective-date"
                  className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]"
                >
                  {t.effectiveDateLabel}
                </label>
                <input
                  id="basic-info-effective-date"
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full h-8 px-3 rounded-[4px] border border-[#d9d9d9] bg-white font-mono text-xs text-[rgba(0,0,0,0.88)] focus:border-[#54b890] focus:outline-none transition-colors"
                />
              </div>

              {/* Row 4 Left: * 商品规格 */}
              <div>
                <div className="mb-2 text-xs text-[rgba(0,0,0,0.85)]">
                  <span className="text-[#ff4d4f] mr-1" aria-hidden="true">
                    *
                  </span>
                  {t.specSectionLabel}
                </div>
                <div className="flex items-center gap-6 h-7">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[rgba(0,0,0,0.85)]">
                    <input
                      type="radio"
                      name="basic-info-spec"
                      checked={isSingleSpec}
                      onChange={() => setIsSingleSpec(true)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                        isSingleSpec
                          ? 'border-[#169d71]'
                          : 'border-[#d9d9d9] bg-white'
                      }`}
                    >
                      {isSingleSpec && (
                        <span className="w-2 h-2 rounded-full bg-[#169d71]" />
                      )}
                    </span>
                    <span>{t.singleSpecRadio}</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[rgba(0,0,0,0.85)]">
                    <input
                      type="radio"
                      name="basic-info-spec"
                      checked={!isSingleSpec}
                      onChange={() => setIsSingleSpec(false)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                        !isSingleSpec
                          ? 'border-[#169d71]'
                          : 'border-[#d9d9d9] bg-white'
                      }`}
                    >
                      {!isSingleSpec && (
                        <span className="w-2 h-2 rounded-full bg-[#169d71]" />
                      )}
                    </span>
                    <span>{t.multiSpecRadio}</span>
                  </label>
                </div>
              </div>

              {/* Row 4 Right: * 产品分组 */}
              <div>
                <div className="mb-2 text-xs text-[rgba(0,0,0,0.85)]">
                  <span className="text-[#ff4d4f] mr-1" aria-hidden="true">
                    *
                  </span>
                  {t.productGroupLabel}
                </div>
                <div className="flex items-center gap-6 h-7">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[rgba(0,0,0,0.85)]">
                    <input
                      type="radio"
                      name="basic-info-group"
                      checked={isMainProduct}
                      onChange={() => setIsMainProduct(true)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                        isMainProduct
                          ? 'border-[#169d71]'
                          : 'border-[#d9d9d9] bg-white'
                      }`}
                    >
                      {isMainProduct && (
                        <span className="w-2 h-2 rounded-full bg-[#169d71]" />
                      )}
                    </span>
                    <span>{t.mainGroupRadio}</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs text-[rgba(0,0,0,0.85)]">
                    <input
                      type="radio"
                      name="basic-info-group"
                      checked={!isMainProduct}
                      onChange={() => setIsMainProduct(false)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                        !isMainProduct
                          ? 'border-[#169d71]'
                          : 'border-[#d9d9d9] bg-white'
                      }`}
                    >
                      {!isMainProduct && (
                        <span className="w-2 h-2 rounded-full bg-[#169d71]" />
                      )}
                    </span>
                    <span>{t.sideGroupRadio}</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Row 5: 图标 (Dashed square upload box) */}
            <div>
              <div className="mb-1.5 text-xs text-[rgba(0,0,0,0.85)]">
                {t.iconLabel}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleIconChange}
                className="sr-only"
              />
              {iconUrl ? (
                <div className="relative w-[100px] h-[100px] rounded-[4px] border border-[#d9d9d9] overflow-hidden group bg-[#fafafa]">
                  <img
                    src={iconUrl}
                    alt={name || t.iconLabel}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-2 py-1 rounded-[3px] bg-white/90 text-[11px] text-[rgba(0,0,0,0.88)]"
                    >
                      {t.uploadText}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIconUrl(undefined)}
                      aria-label={t.removeCategoryLabel}
                      className="p-1 rounded-[3px] bg-white/90 text-[#cf1322]"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-[100px] h-[100px] rounded-[4px] border border-dashed border-[#d9d9d9] hover:border-[#169d71] bg-[#fafafa] flex flex-col items-center justify-center gap-1.5 text-[rgba(0,0,0,0.62)] hover:text-[#169d71] transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs">{t.uploadText}</span>
                </button>
              )}
            </div>

            {/* Row 6: 描述 */}
            <div>
              <label
                htmlFor="basic-info-desc"
                className="block mb-1.5 text-xs text-[rgba(0,0,0,0.85)]"
              >
                {t.descFieldLabel}
              </label>
              <textarea
                id="basic-info-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.descFieldPlaceholder}
                className="w-full px-3 py-2 rounded-[4px] border border-[#d9d9d9] bg-white text-xs text-[rgba(0,0,0,0.88)] placeholder:text-[rgba(0,0,0,0.3)] focus:border-[#54b890] focus:outline-none resize-y transition-colors"
              />
            </div>
          </div>

          {/* Modal Footer: 取消 + 确定 */}
          <div className="px-6 pt-3 pb-5 flex items-center justify-end gap-2.5 shrink-0 bg-white">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-4 rounded-[4px] border border-[#d9d9d9] bg-white hover:border-[#169d71] hover:text-[#169d71] text-xs text-[rgba(0,0,0,0.85)] transition-colors"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              className="h-8 px-4 rounded-[4px] bg-[#169d71] hover:bg-[#33ab7f] text-white text-xs font-medium transition-colors"
            >
              {t.confirmBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
