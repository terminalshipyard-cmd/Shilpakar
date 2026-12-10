'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, SearchX } from 'lucide-react';
import { CATALOGUE_COPY } from '@/data/site';
import type { ResolvedProduct } from '@/lib/assets';
import {
  buildSearchParamsFromFilters,
  DEFAULT_FILTERS,
  DEFAULT_PAGE_SIZE,
  filterAndSortProducts,
  parseFiltersFromSearchParams,
  type CatalogueFiltersState,
  type SortOption,
} from '@/lib/catalogueFilters';
import { FilterSidebar } from './FilterSidebar';
import { ProductCard } from './ProductCard';

interface CatalogueClientProps {
  products: ResolvedProduct[];
}

export function CatalogueClient({ products }: CatalogueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = useMemo(
    () => parseFiltersFromSearchParams(searchParams),
    [searchParams],
  );

  const [searchDraft, setSearchDraft] = useState(filters.q);

  useEffect(() => {
    setSearchDraft(filters.q);
  }, [filters.q]);

  const commitFilters = useCallback(
    (next: CatalogueFiltersState) => {
      const qs = buildSearchParamsFromFilters(next);
      const target = qs ? `${pathname}?${qs}` : pathname;
      router.replace(target, { scroll: false });
    },
    [pathname, router],
  );

  const handleSearchChange = (value: string) => {
    setSearchDraft(value);
    commitFilters({ ...filters, q: value, limit: DEFAULT_PAGE_SIZE });
  };

  const handleFilterChange = (next: CatalogueFiltersState) => {
    commitFilters({ ...next, limit: DEFAULT_PAGE_SIZE });
  };

  const handleClearAll = () => {
    setSearchDraft('');
    commitFilters(DEFAULT_FILTERS);
  };

  const handleSortChange = (sort: SortOption) => {
    commitFilters({ ...filters, sort });
  };

  const handleLoadMore = () => {
    commitFilters({
      ...filters,
      limit: filters.limit + DEFAULT_PAGE_SIZE,
    });
  };

  const matchingProducts = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters],
  );

  const visibleProducts = useMemo(
    () => matchingProducts.slice(0, filters.limit),
    [matchingProducts, filters.limit],
  );

  const hasMore = visibleProducts.length < matchingProducts.length;

  return (
    <main
      id="main-content"
      className="relative z-10 flex-1 bg-surface-container-low/80 px-4 sm:px-8 py-6 sm:py-8 flex flex-col gap-6"
    >
      {/* Sample Preview Notice */}
      <div className="rounded-xs border border-outline/40 bg-surface-container px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-body text-body-sm text-on-surface-muted">
          {CATALOGUE_COPY.sampleBanner}
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
        <FilterSidebar
          filters={filters}
          onChange={handleFilterChange}
          onClearAll={handleClearAll}
        />

        {/* Right: Search, Sort & Product Grid */}
        <section
          className="col-span-12 lg:col-span-9 flex flex-col gap-6"
          aria-label="Catalogue pieces"
        >
          {/* Search Bar & Sort Dropdown */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline/40">
            <div className="relative flex-1 max-w-md">
              <label htmlFor="catalogue-search" className="sr-only">
                {CATALOGUE_COPY.searchPlaceholder}
              </label>
              <Search
                className="w-4 h-4 text-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchDraft}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={CATALOGUE_COPY.searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 rounded-sm border border-outline/50 bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <span
                aria-live="polite"
                className="font-body text-body-sm text-on-surface-muted tabular-nums"
              >
                Showing {visibleProducts.length} of {matchingProducts.length}{' '}
                {matchingProducts.length === 1 ? 'piece' : 'pieces'}
              </span>

              <select
                id="catalogue-sort"
                aria-label="Sort pieces"
                value={filters.sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="rounded-sm border border-outline/50 bg-surface py-2 pl-3 pr-8 font-label text-label-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {CATALOGUE_COPY.sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {visibleProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} priority={idx < 3} />
              ))}
            </div>
          ) : (
            <div className="py-16 px-6 rounded-sm border border-outline/40 bg-surface text-center flex flex-col items-center gap-3">
              <SearchX className="w-8 h-8 text-on-surface-muted" aria-hidden="true" />
              <h2 className="font-title text-title-lg text-on-surface">
                {CATALOGUE_COPY.emptyTitle}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-md">
                {CATALOGUE_COPY.emptyBody}
              </p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-2 px-5 py-2.5 rounded-sm border border-outline font-label text-label-md uppercase tracking-wider text-on-surface hover:bg-surface-container transition-colors duration-state-change"
              >
                {CATALOGUE_COPY.clearFiltersLabel}
              </button>
            </div>
          )}

          {/* Pagination / Load More */}
          {matchingProducts.length > 0 && (
            <div className="pt-2 flex flex-col items-center gap-2">
              {hasMore ? (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="px-6 py-2.5 rounded-sm border border-outline text-on-surface hover:bg-surface-container transition-colors duration-state-change font-label text-label-lg uppercase tracking-widest"
                >
                  {CATALOGUE_COPY.loadMoreLabel}
                </button>
              ) : (
                <span className="font-body text-body-sm text-on-surface-muted">
                  {CATALOGUE_COPY.allShownLabel} ({matchingProducts.length})
                </span>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
