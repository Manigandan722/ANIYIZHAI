import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from '@phosphor-icons/react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { formatINR, getDiscountPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discount = getDiscountPercent(product.originalPrice, product.sellingPrice);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8E0D6]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center bg-[#FAF7F2]/90 text-[#442C2B] transition-colors hover:bg-[#442C2B] hover:text-[#F4EFE6] active:scale-95"
        >
          <Heart size={17} weight={wishlisted ? 'fill' : 'light'} />
        </button>

        {/* Quick action bar */}
        {product.inStock ? (
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#FAF7F2]/95 backdrop-blur-sm border-t border-[#E8E0D6] p-2.5 transition-transform duration-300 ease-out group-hover:translate-y-0 hidden md:block">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1, true)}
              className="flex w-full items-center justify-center gap-2 bg-[#442C2B] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4EFE6] transition-colors hover:bg-[#2C1B1A] active:scale-[0.98]"
            >
              <ShoppingBag size={15} weight="light" />
              <span>Add to Bag</span>
            </button>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 bg-[#2C1B1A]/85 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]">
            Sold Out
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col pt-3.5">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E5250]">
          {product.fabric}
        </p>
        <Link
          to={`/product/${product.slug}`}
          className="mt-1 font-heading text-base font-medium leading-snug text-[#2C1B1A] transition-colors hover:text-[#6E5250]"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-sm font-semibold text-[#2C1B1A]">
            {formatINR(product.sellingPrice)}
          </span>
          {discount > 0 && (
            <>
              <span className="text-xs text-[#6E5250] line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-[11px] font-semibold text-[#442C2B]">
                ({discount}% off)
              </span>
            </>
          )}
        </div>
        <div className="mt-3 pt-1">
          <Link
            to={`/product/${product.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#442C2B] border-b border-[#D3B991] pb-0.5 transition-colors hover:border-[#442C2B] hover:text-[#2C1B1A]"
          >
            View Product
          </Link>
        </div>
      </div>
    </article>
  );
}
