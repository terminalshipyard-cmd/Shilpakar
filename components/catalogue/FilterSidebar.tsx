'use client';

import { useCallback, useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import {
  COLLECTION_FILTERS,
  LEAD_TIME_FILTERS,
  MATERIAL_FILTERS,
  PRICE_FILTERS,
  SIZE_FILTERS,
} from '@/data/products';
import { CATALOGUE_COPY } from '@/data/site';
import { countActiveFilters, type CatalogueFiltersState } from '@/lib/catalogueFilters';
import { useFocusTrap } from '@/lib/useFocusTrap';

interface FilterSidebarProps {
  filters: CatalogueFiltersState;
  onChange: (next: CatalogueFiltersState) => void;
  onClearAll: () => void;
}

function toggleArrayValue<T extends string>(arr: T[], value: T): T[] {
  return arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];
}

interface FilterGroupsProps {
  idPrefix: string;
  state: CatalogueFiltersState;
  onUpdate: (next: CatalogueFiltersState) => void;
}

function FilterGroups({ idPrefix, state, onUpdate }: FilterGroupsProps) {
  return (
    <div className="flex flex-col gap-5">
      {/* Category */}
      <fieldset className="flex flex-col gap-2.5">
        <legend className="font-label text-label-md uppercase tracking-wider text-on-surface mb-1">
          Category
        </legend>
        <div className="flex flex-col gap-2">
          {COLLECTION_FILTERS.map((option) => {
            const checked = state.category === option.value;
            return (
              <label
                key={option.value}
                className="flex items-center gap-2.5 cursor-pointer py-0.5"
              >
                <input
                  type="radio"
                  name={`${idPrefix}-category`}
                  value={option.value}
                  checked={checked}
                  onChange={() => onUpdate({ ...state, category: option.value })}
                  className="text-primary focus:ring-primary border-outline"
                />
                <span
                  className={
                    checked
                      ? 'font-body text-body-sm text-on-surface font-medium'
                      : 'font-body text-body-sm text-on-surface-muted'
                  }
                >
                  {option.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Material */}
      <fieldset className="flex flex-col gap-2.5 pt-4 border-t border-outline/30">
        <legend className="font-label text-label-md uppercase tracking-wider text-on-surface mb-1">
          Material
        </legend>
        <div className="flex flex-col gap-2">
          {MATERIAL_FILTERS.map((mat) => {
            const checked = state.materials.includes(mat);
            return (
              <label
                key={mat}
                className="flex items-center gap-2.5 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onUpdate({
                      ...state,
                      materials: toggleArrayValue(state.materials, mat),
                    })
                  }
                  className="rounded-xs text-primary focus:ring-primary border-outline"
                />
                <span
                  className={
                    checked
                      ? 'font-body text-body-sm text-on-surface font-medium'
                      : 'font-body text-body-sm text-on-surface-muted'
                  }
                >
                  {mat}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset className="flex flex-col gap-2.5 pt-4 border-t border-outline/30">
        <legend className="font-label text-label-md uppercase tracking-wider text-on-surface mb-1">
          Size
        </legend>
        <div className="flex flex-col gap-2">
          {SIZE_FILTERS.map((sz) => {
            const checked = state.sizes.includes(sz.value);
            return (
              <label
                key={sz.value}
                className="flex items-center gap-2.5 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onUpdate({
                      ...state,
                      sizes: toggleArrayValue(state.sizes, sz.value),
                    })
                  }
                  className="rounded-xs text-primary focus:ring-primary border-outline"
                />
                <span
                  className={
                    checked
                      ? 'font-body text-body-sm text-on-surface font-medium'
                      : 'font-body text-body-sm text-on-surface-muted'
                  }
                >
                  {sz.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Price */}
      <fieldset className="flex flex-col gap-2.5 pt-4 border-t border-outline/30">
        <legend className="font-label text-label-md uppercase tracking-wider text-on-surface mb-1">
          Price (USD)
        </legend>
        <div className="flex flex-col gap-2">
          {PRICE_FILTERS.map((pr) => {
            const checked = state.prices.includes(pr.value);
            return (
              <label
                key={pr.value}
                className="flex items-center gap-2.5 cursor-pointer py-0.5"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onUpdate({
                      ...state,
                      prices: toggleArrayValue(state.prices, pr.value),
                    })
                  }
                  className="rounded-xs text-primary focus:ring-primary border-outline"
                />
                <span
                  className={
                    checked
                      ? 'font-body text-body-sm text-on-surface font-medium tabular-nums'
                      : 'font-body text-body-sm text-on-surface-muted tabular-nums'
                  }
                >
                  {pr.label}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Lead Time */}
      <fieldset className="flex flex-col gap-2.5 pt-4 border-t border-outline/30">
        <legend className="font-label text-label-md uppercase tracking-wider text-on-surface mb-1">
          Lead time
        </legend>
        <div className="flex flex-col gap-2">
          {LEAD_TIME_FILTERS.map((lt) => {
            const checked = state.leadTimes.includes(lt);
            return (
              <label key={lt} className="flex items-center gap-2.5 cursor-pointer py-0.5">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onUpdate({
                      ...state,
                      leadTimes: toggleArrayValue(state.leadTimes, lt),
                    })
                  }
                  className="rounded-xs text-primary focus:ring-primary border-outline"
                />
                <span
                  className={
                    checked
                      ? 'font-body text-body-sm text-on-surface font-medium'
                      : 'font-body text-body-sm text-on-surface-muted'
                  }
                >
                  {lt}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export function FilterSidebar({ filters, onChange, onClearAll }: FilterSidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<CatalogueFiltersState>(filters);

  useEffect(() => {
    if (drawerOpen) {
      setDraftFilters(filters);
    }
  }, [drawerOpen, filters]);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const drawerRef = useFocusTrap(drawerOpen, closeDrawer);
  const activeCount = countActiveFilters(filters);

  const handleApplyDrawer = () => {
    onChange(draftFilters);
    setDrawerOpen(false);
  };

  const handleClearDrawer = () => {
    onClearAll();
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Mobile & Tablet Filter Drawer Trigger */}
      <div className="lg:hidden col-span-12 flex items-center justify-between gap-3 pb-2">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-controls="catalogue-filters-drawer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-outline bg-surface text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-md uppercase tracking-wider"
        >
          <SlidersHorizontal className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>{CATALOGUE_COPY.mobileFiltersButton}</span>
          {activeCount > 0 && (
            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-primary text-on-primary text-label-sm tabular-nums">
              {activeCount}
            </span>
          )}
        </button>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="font-label text-label-sm uppercase tracking-wider text-primary hover:text-primary-hover py-2 px-1"
          >
            {CATALOGUE_COPY.clearFiltersLabel}
          </button>
        )}
      </div>

      {/* Desktop Left Sidebar */}
      <aside
        className="hidden lg:flex lg:col-span-3 flex-col gap-5 pr-4 border-r border-outline/30"
        aria-label="Catalogue filters"
      >
        <div className="flex items-center justify-between pb-3 border-b border-outline/40">
          <span className="font-label text-label-lg uppercase tracking-widest text-on-surface">
            {CATALOGUE_COPY.filtersTitle}
          </span>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="font-label text-label-sm uppercase tracking-wider text-primary hover:text-primary-hover"
            >
              {CATALOGUE_COPY.clearFiltersLabel}
            </button>
          )}
        </div>

        <FilterGroups idPrefix="desktop" state={filters} onUpdate={onChange} />
      </aside>

      {/* Mobile & Tablet Focus-Trapped Filter Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-start lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[1px]"
            aria-hidden="true"
            onClick={closeDrawer}
          />
          <div
            ref={drawerRef}
            id="catalogue-filters-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Catalogue filters"
            tabIndex={-1}
            className="relative z-10 w-full max-w-sm bg-surface-container-low border-r border-outline/50 h-full flex flex-col justify-between shadow-xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-outline/40">
              <span className="font-label text-label-lg uppercase tracking-widest text-on-surface">
                {CATALOGUE_COPY.filtersTitle}
              </span>
              <button
                type="button"
                aria-label="Close filters drawer"
                onClick={closeDrawer}
                className="w-10 h-10 rounded-xs border border-outline/50 flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterGroups
                idPrefix="mobile"
                state={draftFilters}
                onUpdate={setDraftFilters}
              />
            </div>

            <div className="px-5 py-4 border-t border-outline/40 bg-surface-container flex items-center gap-3">
              <button
                type="button"
                onClick={handleClearDrawer}
                className="px-4 py-2.5 rounded-sm border border-outline text-on-surface hover:bg-surface-container-high transition-colors duration-state-change font-label text-label-md uppercase tracking-wider"
              >
                {CATALOGUE_COPY.clearFiltersLabel}
              </button>
              <button
                type="button"
                onClick={handleApplyDrawer}
                className="flex-1 px-4 py-2.5 rounded-sm text-on-primary font-label text-label-md uppercase tracking-widest transition-opacity duration-state-change hover:opacity-90"
                style={{ background: 'var(--gradient-cta)' }}
              >
                {CATALOGUE_COPY.applyFiltersLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
