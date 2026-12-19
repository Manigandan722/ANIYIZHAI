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
            className="fixed inset-0 bg-[#422B26]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#FBECE3] border-l border-[#F3D9CB] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F3D9CB] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={20} weight="light" className="text-[#7A1F32]" />
                <h2 className="font-heading text-lg font-medium text-[#422B26]">
                  Shopping Bag ({detailedItems.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#7A1F32] hover:text-[#422B26] active:scale-95"
              >
                <X size={20} weight="light" />
              </button>
            </div>

            {/* Free shipping indicator */}
            {detailedItems.length > 0 && (
              <div className="border-b border-[#F3D9CB] bg-[#F7E2D5] px-6 py-3 text-xs text-[#7A1F32]">
                {freeShippingRemaining === 0 ? (
                  <p className="font-semibold text-[#422B26]">
                    Your order qualifies for complimentary pan-India shipping.
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="font-semibold text-[#422B26]">
                      {formatINR(freeShippingRemaining)}
                    </span>{' '}
                    more for complimentary pan-India shipping.
                  </p>
                )}
                <div className="mt-2 h-1 w-full bg-[#F3D9CB]">
                  <div
                    className="h-full bg-[#7A1F32] transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 1499) * 100)}%` }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {detailedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag size={40} weight="light" className="text-[#B18A55]" />
                  <h3 className="mt-4 font-heading text-xl text-[#422B26]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#765D54]">
                    Explore our curated salwar materials, handwoven dupattas,
                    and traditional sarees.
                  </p>
                  <Link
                    to="/collections/salwar-materials"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 bg-[#7A1F32] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7E2D5] transition-colors hover:bg-[#422B26]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#F3D9CB]">
                  {detailedItems.map(({ product, quantity }) => (
                    <li key={product.id} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden bg-[#F3D9CB]"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="vintage-photo h-full w-full object-cover object-top"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-heading text-sm font-medium text-[#422B26] hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-[#765D54]">
                              {product.sku}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 text-[#765D54] hover:text-[#422B26]"
                          >
                            <Trash size={16} weight="light" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#DFBFAE] bg-[#F7E2D5]">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1.5 text-[#7A1F32] hover:bg-[#F3D9CB]"
                            >
                              <Minus size={12} weight="bold" />
                            </button>
                            <span className="min-w-[28px] text-center text-xs font-semibold text-[#422B26]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1.5 text-[#7A1F32] hover:bg-[#F3D9CB]"
                            >
                              <Plus size={12} weight="bold" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#422B26]">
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
              <div className="border-t border-[#F3D9CB] bg-[#F7E2D5] px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-sm text-[#7A1F32]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#422B26]">{formatINR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#765D54]">
                  <span>Pan-India Shipping</span>
                  <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#F3D9CB] pt-3 text-base font-semibold text-[#422B26]">
                  <span>Estimated Total</span>
                  <span>{formatINR(subtotal + shipping)}</span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center border border-[#7A1F32] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#7A1F32] transition-colors hover:bg-[#F3D9CB]"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[#7A1F32] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7E2D5] transition-colors hover:bg-[#422B26]"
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
