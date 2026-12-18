import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash, WhatsappLogo } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import { calculateShipping, formatINR } from '../utils/format';

export function CartPage() {
  const { cart, updateCartQuantity, removeFromCart } = useStore();

  const items = cart
    .map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { ...entry, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.quantity,
    0
  );
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />

      <h1 className="mt-6 font-display text-4xl font-medium text-[#2C1B1A] sm:text-5xl">
        Shopping Bag
      </h1>

      {items.length === 0 ? (
        <div className="mt-10 border border-[#E8E0D6] bg-[#FAF7F2] px-6 py-20 text-center">
          <ShoppingBag size={44} weight="light" className="mx-auto text-[#D3B991]" />
          <h2 className="mt-4 font-heading text-2xl text-[#2C1B1A]">
            Your shopping bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-[#6E5250]">
            Browse our collections to add handwoven salwar materials, dupattas,
            sarees, and fabrics.
          </p>
          <Link
            to="/collections"
            className="mt-7 inline-block bg-[#442C2B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#E8E0D6] border-t border-b border-[#E8E0D6]">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="h-32 w-24 shrink-0 overflow-hidden bg-[#E8E0D6]"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E5250]">
                        {product.sku} | {product.fabric}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="block font-heading text-lg text-[#2C1B1A] hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm font-semibold text-[#442C2B]">
                        {formatINR(product.sellingPrice)} each
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="inline-flex items-center border border-[#D6CBBF] bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-3 py-2 text-[#442C2B] hover:bg-[#E8E0D6]"
                        >
                          <Minus size={13} weight="bold" />
                        </button>
                        <span className="min-w-[32px] text-center text-xs font-semibold text-[#2C1B1A]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-3 py-2 text-[#442C2B] hover:bg-[#E8E0D6]"
                        >
                          <Plus size={13} weight="bold" />
                        </button>
                      </div>

                      <span className="min-w-[78px] text-right text-base font-semibold text-[#2C1B1A]">
                        {formatINR(product.sellingPrice * quantity)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1.5 text-[#6E5250] hover:text-[#2C1B1A]"
                      >
                        <Trash size={18} weight="light" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-[#E8E0D6] bg-[#FAF7F2] p-6 space-y-4">
              <h2 className="font-heading text-xl text-[#2C1B1A] border-b border-[#E8E0D6] pb-3">
                Order Summary
              </h2>
              <div className="flex justify-between text-sm text-[#442C2B]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2C1B1A]">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#442C2B]">
                <span>Pan-India Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : formatINR(shipping)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E8E0D6] pt-4 text-lg font-semibold text-[#2C1B1A]">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>

              <Link
                to="/checkout"
                className="mt-2 flex w-full items-center justify-center gap-2 bg-[#442C2B] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EFE6] transition-colors hover:bg-[#2C1B1A]"
              >
                <WhatsappLogo size={18} weight="light" />
                <span>Proceed to WhatsApp Checkout</span>
              </Link>

              <p className="text-xs leading-relaxed text-[#6E5250]">
                Orders are confirmed directly on WhatsApp (+91 97860 44040) with
                verified UPI payment.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
