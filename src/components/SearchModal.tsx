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
            className="fixed inset-0 bg-[#2C1B1A]/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 mx-auto w-full border-b border-[#E8E0D6] bg-[#FAF7F2] px-4 py-8 sm:px-6 lg:px-8"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6E5250]">
                  Search ANIYIZHAI Collection
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close search"
                  className="p-1.5 text-[#442C2B] hover:text-[#2C1B1A]"
                >
                  <X size={20} weight="light" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center">
                <MagnifyingGlass
                  size={20}
                  weight="light"
                  className="pointer-events-none absolute left-4 text-[#6E5250]"
                />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Chanderi salwar, Banarasi dupatta, Chettinad saree, Ajrakh..."
                  aria-label="Search products"
                  className="w-full border border-[#D6CBBF] bg-[#F4EFE6] py-3.5 pl-12 pr-28 text-sm text-[#2C1B1A] placeholder:text-[#6E5250]/80 focus:border-[#442C2B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 bg-[#442C2B] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
                >
                  Search
                </button>
              </form>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E5250] mb-3">
                  {query.trim() ? 'Matching Pieces' : 'Suggested Highlights'}
                </p>
                {matches.length === 0 ? (
                  <p className="py-4 text-sm text-[#6E5250]">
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
                        className="flex items-center gap-3 border border-[#E8E0D6] bg-[#F4EFE6]/60 p-2.5 transition-colors hover:border-[#442C2B]"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-16 w-12 shrink-0 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-heading text-sm text-[#2C1B1A]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#6E5250]">{product.fabric}</p>
                          <p className="mt-0.5 text-xs font-semibold text-[#2C1B1A]">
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#442C2B] hover:text-[#2C1B1A]"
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
