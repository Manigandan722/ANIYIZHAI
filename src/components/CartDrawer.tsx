import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash, WhatsappLogo, X } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { calculateShipping, formatINR } from '../utils/format';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  const detailedItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.quantity,
    0
  );
  const shipping = calculateShipping(subtotal);
  const freeShippingRemaining = Math.max(0, 1499 - subtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#2C1B1A]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#FAF7F2] border-l border-[#E8E0D6] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8E0D6] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} weight="light" className="text-[#442C2B]" />
                <h2 className="font-heading text-lg font-medium text-[#2C1B1A]">
                  Shopping Bag ({detailedItems.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#442C2B] hover:text-[#2C1B1A] active:scale-95"
              >
                <X size={20} weight="light" />
              </button>
            </div>

            {/* Free shipping indicator */}
            {detailedItems.length > 0 && (
              <div className="border-b border-[#E8E0D6] bg-[#F4EFE6] px-6 py-3 text-xs text-[#442C2B]">
                {freeShippingRemaining === 0 ? (
                  <p className="font-semibold text-[#2C1B1A]">
                    Your order qualifies for complimentary pan-India shipping.
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="font-semibold text-[#2C1B1A]">
                      {formatINR(freeShippingRemaining)}
                    </span>{' '}
                    more for complimentary pan-India shipping.
                  </p>
                )}
                <div className="mt-2 h-1 w-full bg-[#E8E0D6]">
                  <div
                    className="h-full bg-[#442C2B] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 1499) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {detailedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag size={40} weight="light" className="text-[#D3B991]" />
                  <h3 className="mt-4 font-heading text-xl text-[#2C1B1A]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6E5250]">
                    Explore our curated salwar materials, handwoven dupattas,
                    and traditional sarees.
                  </p>
                  <Link
                    to="/collections/salwar-materials"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 bg-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6] transition-colors hover:bg-[#2C1B1A]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E8E0D6]">
                  {detailedItems.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#E8E0D6]"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-heading text-sm font-medium text-[#2C1B1A] hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-[#6E5250]">
                              {product.sku}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-[#6E5250] hover:text-[#2C1B1A]"
                          >
                            <Trash size={16} weight="light" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#D6CBBF] bg-[#F4EFE6]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#442C2B] hover:bg-[#E8E0D6]"
                            >
                              <Minus size={12} weight="bold" />
                            </button>
                            <span className="min-w-[28px] text-center text-xs font-semibold text-[#2C1B1A]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#442C2B] hover:bg-[#E8E0D6]"
                            >
                              <Plus size={12} weight="bold" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#2C1B1A]">
                            {formatINR(product.sellingPrice * quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {detailedItems.length > 0 && (
              <div className="border-t border-[#E8E0D6] bg-[#F4EFE6] px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-sm text-[#442C2B]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#2C1B1A]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6E5250]">
                  <span>Pan-India Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#E8E0D6] pt-3 text-base font-semibold text-[#2C1B1A]">
                  <span>Estimated Total</span>
                  <span>{formatINR(subtotal + shipping)}</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center border border-[#442C2B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#442C2B] transition-colors hover:bg-[#E8E0D6]"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[#442C2B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4EFE6] transition-colors hover:bg-[#2C1B1A]"
                  >
                    <WhatsappLogo size={16} weight="light" />
                    <span>Checkout</span>
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
