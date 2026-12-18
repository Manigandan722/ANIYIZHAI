import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Heart,
  List,
  MagnifyingGlass,
  Package,
  ShoppingBag,
  X,
} from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Salwar Materials', to: '/collections/salwar-materials' },
  { label: 'Dupattas', to: '/collections/dupattas' },
  { label: 'Sarees', to: '/collections/sarees' },
  { label: 'Fabrics', to: '/collections/fabrics' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Best Sellers', to: '/best-sellers' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 h-[72px] w-full border-b border-[#E8E0D6] bg-[#F4EFE6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 text-[#442C2B] transition-transform active:scale-95"
            >
              <List size={22} weight="light" />
            </button>
          </div>

          {/* Brand Wordmark */}
          <Link
            to="/"
            className="shrink-0 font-display text-2xl font-medium tracking-[0.22em] text-[#2C1B1A] transition-opacity hover:opacity-80"
          >
            ANIYIZHAI
          </Link>

          {/* Desktop Single-Line Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap text-[12px] xl:text-[13px] tracking-[0.06em] transition-colors py-1 border-b ${
                    isActive
                      ? 'border-[#442C2B] text-[#2C1B1A] font-semibold'
                      : 'border-transparent text-[#442C2B]/85 hover:text-[#2C1B1A] hover:border-[#D3B991]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search collection"
              className="p-1.5 text-[#442C2B] transition-colors hover:text-[#2C1B1A] active:scale-95"
            >
              <MagnifyingGlass size={20} weight="light" />
            </button>

            <Link
              to="/track-order"
              aria-label="Track order"
              title="Track Order"
              className="hidden sm:inline-flex p-1.5 text-[#442C2B] transition-colors hover:text-[#2C1B1A] active:scale-95"
            >
              <Package size={20} weight="light" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative p-1.5 text-[#442C2B] transition-colors hover:text-[#2C1B1A] active:scale-95"
            >
              <Heart size={20} weight="light" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center bg-[#442C2B] px-1 text-[10px] font-semibold text-[#F4EFE6]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative p-1.5 text-[#442C2B] transition-colors hover:text-[#2C1B1A] active:scale-95"
            >
              <ShoppingBag size={20} weight="light" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center bg-[#442C2B] px-1 text-[10px] font-semibold text-[#F4EFE6]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#2C1B1A]/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 flex w-[82%] max-w-xs flex-col bg-[#F4EFE6] border-r border-[#E8E0D6] shadow-xl"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-[#E8E0D6] px-6">
                <span className="font-display text-xl font-medium tracking-[0.22em] text-[#2C1B1A]">
                  ANIYIZHAI
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-[#442C2B]"
                >
                  <X size={20} weight="light" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="space-y-1">
                  {NAV_LINKS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `block py-3 text-sm tracking-[0.06em] border-b border-[#E8E0D6]/70 ${
                            isActive
                              ? 'font-semibold text-[#2C1B1A]'
                              : 'text-[#442C2B]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                  <li>
                    <NavLink
                      to="/track-order"
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-sm tracking-[0.06em] text-[#442C2B] border-b border-[#E8E0D6]/70"
                    >
                      Track Order
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/faqs"
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-sm tracking-[0.06em] text-[#442C2B]"
                    >
                      FAQs
                    </NavLink>
                  </li>
                </ul>
              </nav>
              <div className="border-t border-[#E8E0D6] bg-[#E8E0D6]/50 px-6 py-5 text-xs text-[#6E5250]">
                <p className="font-semibold text-[#2C1B1A]">Pollachi Studio</p>
                <p className="mt-1">WhatsApp: +91 97860 44040</p>
                <p className="mt-0.5">info@aniyizhai.com</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
