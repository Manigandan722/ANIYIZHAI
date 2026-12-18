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

const TICKER_ITEMS = [
  'ELEGANCE WOVEN IN TRADITION',
  'HANDLOOM SALWAR MATERIALS, DUPATTAS, SAREES & FABRICS',
  'DIRECT WHATSAPP ORDERING +91 97860 44040',
  'COMPLIMENTARY PAN-INDIA SHIPPING ON ORDERS ₹1,499+',
  'CURATED IN POLLACHI, TAMIL NADU',
];

export function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top Vintage Wine Announcement Ticker */}
      <div className="h-[34px] w-full overflow-hidden bg-[#7A1F32] text-[#FBECE3] flex items-center">
        <div className="animate-marquee text-[9.5px] font-normal uppercase tracking-[0.21em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
            <span key={idx} className="px-10 whitespace-nowrap">
              {text}
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 h-[76px] w-full border-b border-[#D9B8A8] bg-[#F7E2D5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-2 text-[#7A1F32] transition-transform active:scale-95"
            >
              <List size={22} weight="light" />
            </button>
          </div>

          {/* Brand Wordmark */}
          <Link
            to="/"
            className="shrink-0 flex flex-col items-center lg:items-start leading-none transition-opacity hover:opacity-80"
          >
            <span className="font-display text-2xl font-medium tracking-[0.24em] text-[#7A1F32]">
              ANIYIZHAI
            </span>
            <span className="mt-1 text-[8px] uppercase tracking-[0.26em] text-[#765D54] hidden sm:block">
              Pollachi Handloom Atelier
            </span>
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
                  `whitespace-nowrap text-[11px] xl:text-[12px] uppercase tracking-[0.11em] transition-colors py-1 border-b ${
                    isActive
                      ? 'border-[#7A1F32] text-[#7A1F32] font-semibold'
                      : 'border-transparent text-[#422B26] hover:text-[#7A1F32] hover:border-[#B18A55]'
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
              className="p-1.5 text-[#7A1F32] transition-colors hover:text-[#422B26] active:scale-95"
            >
              <MagnifyingGlass size={20} weight="light" />
            </button>

            <Link
              to="/track-order"
              aria-label="Track order"
              title="Track Order"
              className="hidden sm:inline-flex p-1.5 text-[#7A1F32] transition-colors hover:text-[#422B26] active:scale-95"
            >
              <Package size={20} weight="light" />
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative p-1.5 text-[#7A1F32] transition-colors hover:text-[#422B26] active:scale-95"
            >
              <Heart size={20} weight="light" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center bg-[#7A1F32] px-1 text-[10px] font-semibold text-[#FBECE3]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative p-1.5 text-[#7A1F32] transition-colors hover:text-[#422B26] active:scale-95"
            >
              <ShoppingBag size={20} weight="light" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center bg-[#7A1F32] px-1 text-[10px] font-semibold text-[#FBECE3]">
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
              className="fixed inset-0 bg-[#422B26]/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 flex w-[82%] max-w-xs flex-col bg-[#F7E2D5] border-r border-[#D9B8A8] shadow-xl"
            >
              <div className="flex h-[76px] items-center justify-between border-b border-[#D9B8A8] px-6">
                <span className="font-display text-xl font-medium tracking-[0.22em] text-[#7A1F32]">
                  ANIYIZHAI
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 text-[#7A1F32]"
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
                          `block py-3 text-xs uppercase tracking-[0.12em] border-b border-[#DFBFAE] ${
                            isActive
                              ? 'font-semibold text-[#7A1F32]'
                              : 'text-[#422B26]'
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
                      className="block py-3 text-xs uppercase tracking-[0.12em] text-[#422B26] border-b border-[#DFBFAE]"
                    >
                      Track Order
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/faqs"
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-xs uppercase tracking-[0.12em] text-[#422B26]"
                    >
                      FAQs
                    </NavLink>
                  </li>
                </ul>
              </nav>
              <div className="border-t border-[#D9B8A8] bg-[#F3D9CB] px-6 py-5 text-xs text-[#765D54]">
                <p className="font-semibold text-[#7A1F32]">Pollachi Studio</p>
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
