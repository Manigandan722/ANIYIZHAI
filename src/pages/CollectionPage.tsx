import { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Funnel, SlidersHorizontal, X } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS, getCategoryMeta } from '../data/products';
import type { CategorySlug } from '../types/store';

type SortOption =
  | 'recommended'
  | 'new-arrivals'
  | 'price-asc'
  | 'price-desc'
  | 'best-sellers';

interface CollectionPageProps {
  mode?: 'all' | 'category' | 'new-arrivals' | 'best-sellers' | 'search';
}

const ITEMS_PER_PAGE = 8;

export function CollectionPage({ mode = 'all' }: CollectionPageProps) {
  const { category } = useParams<{ category: string }>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() ?? '';
  return (
    <CollectionContent
      key={`${mode}-${category ?? 'all'}-${query}`}
      mode={mode}
      category={category}
      query={query}
    />
  );
}

function CollectionContent({
  mode,
  category,
  query,
}: {
  mode: NonNullable<CollectionPageProps['mode']>;
  category?: string;
  query: string;
}) {
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>([]);
  const [selectedColours, setSelectedColours] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedPatterns, setSelectedPatterns] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState<SortOption>(() =>
    mode === 'new-arrivals'
      ? 'new-arrivals'
      : mode === 'best-sellers'
        ? 'best-sellers'
        : 'recommended'
  );
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryMeta = mode === 'category' ? getCategoryMeta(category) : undefined;

  const baseProducts = useMemo(() => {
    if (mode === 'category' && category) {
      return PRODUCTS.filter((p) => p.category === category);
    }
    if (mode === 'new-arrivals') {
      return PRODUCTS.filter((p) => p.isNewArrival);
    }
    if (mode === 'best-sellers') {
      return PRODUCTS.filter((p) => p.isBestSeller);
    }
    if (mode === 'search' && query) {
      const q = query.toLowerCase();
      return PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.colour.toLowerCase().includes(q) ||
          p.pattern.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return PRODUCTS;
  }, [mode, category, query]);

  const filterOptions = useMemo(() => {
    const colours = Array.from(new Set(baseProducts.map((p) => p.colour))).sort();
    const fabrics = Array.from(new Set(baseProducts.map((p) => p.fabric))).sort();
    const patterns = Array.from(new Set(baseProducts.map((p) => p.pattern))).sort();
    return { colours, fabrics, patterns };
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const list = baseProducts.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (selectedColours.length > 0 && !selectedColours.includes(p.colour)) {
        return false;
      }
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(p.fabric)) {
        return false;
      }
      if (selectedPatterns.length > 0 && !selectedPatterns.includes(p.pattern)) {
        return false;
      }
      if (inStockOnly && !p.inStock) return false;
      if (p.sellingPrice > maxPrice) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.sellingPrice - b.sellingPrice;
      if (sortBy === 'price-desc') return b.sellingPrice - a.sellingPrice;
      if (sortBy === 'new-arrivals') {
        return Number(b.isNewArrival) - Number(a.isNewArrival);
      }
      if (sortBy === 'best-sellers') {
        return Number(b.isBestSeller) - Number(a.isBestSeller);
      }
      return 0;
    });
  }, [
    baseProducts,
    selectedCategories,
    selectedColours,
    selectedFabrics,
    selectedPatterns,
    inStockOnly,
    maxPrice,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeFilterCount =
    selectedCategories.length +
    selectedColours.length +
    selectedFabrics.length +
    selectedPatterns.length +
    (inStockOnly ? 1 : 0) +
    (maxPrice < 2000 ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedColours([]);
    setSelectedFabrics([]);
    setSelectedPatterns([]);
    setInStockOnly(false);
    setMaxPrice(2000);
    setPage(1);
  };

  const toggleValue = <T extends string>(
    value: T,
    list: T[],
    setter: (next: T[]) => void
  ) => {
    setPage(1);
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const heading = (() => {
    if (categoryMeta) return categoryMeta.name;
    if (mode === 'new-arrivals') return 'New Arrivals';
    if (mode === 'best-sellers') return 'Best Sellers';
    if (mode === 'search') return query ? `Search Results for "${query}"` : 'Search Collection';
    return 'All Collections';
  })();

  const description = (() => {
    if (categoryMeta) return categoryMeta.description;
    if (mode === 'new-arrivals') {
      return 'Recently woven and hand-finished arrivals curated for the current season.';
    }
    if (mode === 'best-sellers') {
      return 'Our most requested sarees, salwar materials, dupattas, and fabrics across India.';
    }
    if (mode === 'search') {
      return 'Browse matching handloom weaves, fabrics, and accessories.';
    }
    return 'Explore our complete catalogue of salwar materials, designer dupattas, sarees, and dress fabrics priced ₹500 to ₹2,000.';
  })();

  const FilterPanel = (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[#EAD2C1] pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3A35]">
          <Funnel size={15} weight="light" />
          Filters
        </span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-[#765D54] underline underline-offset-2 hover:text-[#4B3A35]"
          >
            Clear ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Price */}
      <div>
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35]">
          <span>Max Price</span>
          <span>Up to ₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min={600}
          max={2000}
          step={100}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setPage(1);
          }}
          aria-label="Maximum price filter"
          className="mt-3 w-full accent-[#76263A]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#765D54]">
          <span>₹600</span>
          <span>₹2,000</span>
        </div>
      </div>

      {/* Category (when viewing All / New / Best / Search) */}
      {mode !== 'category' && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35] mb-3">
            Category
          </h3>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => (
              <label key={cat.slug} className="flex items-center gap-2.5 text-sm text-[#76263A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleValue(cat.slug, selectedCategories, setSelectedCategories)}
                  className="h-4 w-4 accent-[#76263A]"
                />
                <span>{cat.shortName}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Colour */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35] mb-3">
          Colour
        </h3>
        <div className="space-y-2">
          {filterOptions.colours.map((colour) => (
            <label key={colour} className="flex items-center gap-2.5 text-sm text-[#76263A] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedColours.includes(colour)}
                onChange={() => toggleValue(colour, selectedColours, setSelectedColours)}
                className="h-4 w-4 accent-[#76263A]"
              />
              <span>{colour}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35] mb-3">
          Fabric
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {filterOptions.fabrics.map((fabric) => (
            <label key={fabric} className="flex items-center gap-2.5 text-sm text-[#76263A] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedFabrics.includes(fabric)}
                onChange={() => toggleValue(fabric, selectedFabrics, setSelectedFabrics)}
                className="h-4 w-4 accent-[#76263A]"
              />
              <span>{fabric}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pattern */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4B3A35] mb-3">
          Pattern
        </h3>
        <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
          {filterOptions.patterns.map((pattern) => (
            <label key={pattern} className="flex items-center gap-2.5 text-sm text-[#76263A] cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPatterns.includes(pattern)}
                onChange={() => toggleValue(pattern, selectedPatterns, setSelectedPatterns)}
                className="h-4 w-4 accent-[#76263A]"
              />
              <span>{pattern}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-[#EAD2C1] pt-4">
        <label className="flex items-center gap-2.5 text-sm text-[#4B3A35] cursor-pointer font-medium">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setPage(1);
            }}
            className="h-4 w-4 accent-[#76263A]"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: heading },
        ]}
      />

      {/* Category / Listing Header */}
      <div className="mt-6 border-b border-[#EAD2C1] pb-8">
        <h1 className="font-display text-4xl font-medium text-[#4B3A35] sm:text-5xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-[65ch] text-base text-[#765D54] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Toolbar: Product Count + Mobile Filter Button + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-4 py-6">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#DFC3B1] bg-[#F9EFE7] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#76263A] lg:hidden"
          >
            <SlidersHorizontal size={15} weight="light" />
            <span>Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}</span>
          </button>
          <p className="text-sm text-[#765D54]">
            Showing <span className="font-semibold text-[#4B3A35]">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label htmlFor="sort-select" className="text-xs uppercase tracking-[0.12em] text-[#765D54]">
            Sort
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-[#DFC3B1] bg-[#F9EFE7] px-3.5 py-2 text-xs font-semibold text-[#4B3A35] focus:border-[#76263A] focus:outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="new-arrivals">New Arrivals</option>
            <option value="best-sellers">Best Sellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">{FilterPanel}</aside>

        <div className="lg:col-span-9">
          {paginatedProducts.length === 0 ? (
            <div className="border border-[#EAD2C1] bg-[#F9EFE7] px-6 py-16 text-center">
              <h2 className="font-heading text-2xl text-[#4B3A35]">
                No pieces match your current filters
              </h2>
              <p className="mt-2 text-sm text-[#765D54]">
                Try adjusting your price range or clearing a few fabric and colour filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-[#76263A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2E0D2] hover:bg-[#4B3A35]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {paginatedProducts.map((product, idx) => (
                <div key={product.id} data-aos="fade-up" data-aos-delay={(idx % 3) * 80}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2 border-t border-[#EAD2C1] pt-8">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="border border-[#DFC3B1] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#76263A] disabled:opacity-40 hover:border-[#76263A]"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-9 w-9 text-xs font-semibold transition-colors ${
                    num === safePage
                      ? 'bg-[#76263A] text-[#F2E0D2]'
                      : 'border border-[#DFC3B1] text-[#76263A] hover:border-[#76263A]'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="border border-[#DFC3B1] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#76263A] disabled:opacity-40 hover:border-[#76263A]"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#4B3A35]/45"
          />
          <div className="fixed inset-y-0 left-0 z-10 flex w-[85%] max-w-sm flex-col bg-[#F2E0D2] p-6 overflow-y-auto shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading text-lg text-[#4B3A35]">Refine Collection</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1.5 text-[#76263A]"
              >
                <X size={20} weight="light" />
              </button>
            </div>
            <div className="flex-1">{FilterPanel}</div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full bg-[#76263A] py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2E0D2]"
            >
              Show {filteredProducts.length} Pieces
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
