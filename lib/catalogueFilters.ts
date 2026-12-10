import type {
  CraftCollection,
  LeadTimeBucket,
  MaterialFilterCategory,
  SizeCategory,
} from '@/data/products';
import type { ResolvedProduct } from '@/lib/assets';

export type PriceBucket = 'under-2000' | '2000-4000' | 'over-4000';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'lead-asc';

export interface CatalogueFiltersState {
  q: string;
  category: 'all' | CraftCollection;
  materials: MaterialFilterCategory[];
  sizes: SizeCategory[];
  prices: PriceBucket[];
  leadTimes: LeadTimeBucket[];
  sort: SortOption;
  limit: number;
}

export const DEFAULT_PAGE_SIZE = 6;

export const DEFAULT_FILTERS: CatalogueFiltersState = {
  q: '',
  category: 'all',
  materials: [],
  sizes: [],
  prices: [],
  leadTimes: [],
  sort: 'featured',
  limit: DEFAULT_PAGE_SIZE,
};

const VALID_COLLECTIONS = new Set<string>([
  'all',
  'Stonework',
  'Woodcarving',
  'Copperwork',
]);
const VALID_MATERIALS = new Set<string>([
  'Lost-wax cast bronze',
  'Heavy-gauge copper',
  'Seasoned sal & walnut',
  'Carved stone',
]);
const VALID_SIZES = new Set<string>(['tabletop', 'gallery', 'architectural']);
const VALID_PRICES = new Set<string>(['under-2000', '2000-4000', 'over-4000']);
const VALID_LEADS = new Set<string>(['2–3 weeks', '4–6 weeks', '8–10 weeks']);
const VALID_SORTS = new Set<string>(['featured', 'price-asc', 'price-desc', 'lead-asc']);

function splitList<T extends string>(raw: string | null, allowed: Set<string>): T[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter((s): s is T => allowed.has(s));
}

export function parseFiltersFromSearchParams(
  params: Pick<URLSearchParams, 'get'>,
): CatalogueFiltersState {
  const q = params.get('q')?.trim() ?? '';
  const rawCategory = params.get('category') ?? 'all';
  const category = VALID_COLLECTIONS.has(rawCategory)
    ? (rawCategory as 'all' | CraftCollection)
    : 'all';
  const rawSort = params.get('sort') ?? 'featured';
  const sort = VALID_SORTS.has(rawSort) ? (rawSort as SortOption) : 'featured';
  const rawLimit = Number(params.get('limit'));
  const limit =
    Number.isFinite(rawLimit) && rawLimit >= DEFAULT_PAGE_SIZE
      ? Math.floor(rawLimit)
      : DEFAULT_PAGE_SIZE;

  return {
    q,
    category,
    materials: splitList<MaterialFilterCategory>(params.get('material'), VALID_MATERIALS),
    sizes: splitList<SizeCategory>(params.get('size'), VALID_SIZES),
    prices: splitList<PriceBucket>(params.get('price'), VALID_PRICES),
    leadTimes: splitList<LeadTimeBucket>(params.get('lead'), VALID_LEADS),
    sort,
    limit,
  };
}

export function buildSearchParamsFromFilters(state: CatalogueFiltersState): string {
  const params = new URLSearchParams();
  if (state.q.trim()) params.set('q', state.q.trim());
  if (state.category !== 'all') params.set('category', state.category);
  if (state.materials.length > 0) params.set('material', state.materials.join(','));
  if (state.sizes.length > 0) params.set('size', state.sizes.join(','));
  if (state.prices.length > 0) params.set('price', state.prices.join(','));
  if (state.leadTimes.length > 0) params.set('lead', state.leadTimes.join(','));
  if (state.sort !== 'featured') params.set('sort', state.sort);
  if (state.limit > DEFAULT_PAGE_SIZE) params.set('limit', String(state.limit));
  return params.toString();
}

function matchesPriceBucket(price: number, bucket: PriceBucket): boolean {
  if (bucket === 'under-2000') return price < 2000;
  if (bucket === '2000-4000') return price >= 2000 && price <= 4000;
  return price > 4000;
}

export function filterAndSortProducts(
  products: ResolvedProduct[],
  filters: CatalogueFiltersState,
): ResolvedProduct[] {
  const query = filters.q.toLowerCase().trim();

  const filtered = products.filter((product) => {
    if (filters.category !== 'all' && product.collection !== filters.category) {
      return false;
    }

    if (
      filters.materials.length > 0 &&
      !filters.materials.includes(product.materialFilter)
    ) {
      return false;
    }

    if (filters.sizes.length > 0 && !filters.sizes.includes(product.sizeCategory)) {
      return false;
    }

    if (
      filters.prices.length > 0 &&
      !filters.prices.some((bucket) => matchesPriceBucket(product.price, bucket))
    ) {
      return false;
    }

    if (filters.leadTimes.length > 0 && !filters.leadTimes.includes(product.leadTime)) {
      return false;
    }

    if (query) {
      const haystack = [
        product.name,
        product.collection,
        product.material,
        product.materialFilter,
        product.dimensions,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });

  if (filters.sort === 'featured') return filtered;

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'price-asc') return a.price - b.price;
    if (filters.sort === 'price-desc') return b.price - a.price;
    if (filters.sort === 'lead-asc') return a.leadTimeWeeks - b.leadTimeWeeks;
    return 0;
  });
}

export function countActiveFilters(filters: CatalogueFiltersState): number {
  let count = 0;
  if (filters.q.trim()) count += 1;
  if (filters.category !== 'all') count += 1;
  count += filters.materials.length;
  count += filters.sizes.length;
  count += filters.prices.length;
  count += filters.leadTimes.length;
  return count;
}
