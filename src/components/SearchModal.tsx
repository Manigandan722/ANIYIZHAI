import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MagnifyingGlass, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const closeModal = () => {
    setQuery('');
    setIsSearchOpen(false);
  };

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colour.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeModal();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/collections');
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-[#422B26]/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 mx-auto w-full border-b border-[#F3D9CB] bg-[#FBECE3] px-4 py-8 sm:px-6 lg:px-8"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#765D54]">
                  Search ANIYIZHAI Collection
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close search"
                  className="p-1.5 text-[#7A1F32] hover:text-[#422B26]"
                >
                  <X size={20} weight="light" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center">
                <MagnifyingGlass
                  size={20}
                  weight="light"
                  className="pointer-events-none absolute left-4 text-[#765D54]"
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Chanderi salwar, Banarasi dupatta, Chettinad saree, Ajrakh..."
                  aria-label="Search products"
                  className="w-full border border-[#DFBFAE] bg-[#F7E2D5] py-3.5 pl-12 pr-28 text-sm text-[#422B26] placeholder:text-[#765D54]/80 focus:border-[#7A1F32] focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 bg-[#7A1F32] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7E2D5] hover:bg-[#422B26]"
                >
                  Search
                </button>
              </form>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#765D54] mb-3">
                  {query.trim() ? 'Matching Pieces' : 'Suggested Highlights'}
                </p>
                {matches.length === 0 ? (
                  <p className="py-4 text-sm text-[#765D54]">
                    No textiles matched "{query}". Try searching by fabric like Chanderi,
                    Chettinad, Organza, or Ajrakh.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeModal}
                        className="flex items-center gap-3 border border-[#F3D9CB] bg-[#F7E2D5]/60 p-2.5 transition-colors hover:border-[#7A1F32]"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="vintage-photo h-16 w-12 shrink-0 object-cover object-top"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-heading text-sm text-[#422B26]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#765D54]">{product.fabric}</p>
                          <p className="mt-0.5 text-xs font-semibold text-[#422B26]">
                            {formatINR(product.sellingPrice)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {query.trim() && matches.length > 0 && (
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1F32] hover:text-[#422B26]"
                    >
                      <span>View all results</span>
                      <ArrowRight size={14} weight="light" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
