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
    <article className="group flex flex-col border border-[#D9B8A8] bg-[#FBECE3] p-3 transition-colors hover:border-[#B18A55]">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3D9CB]">
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="vintage-photo h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        </Link>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center border border-[#D9B8A8] bg-[#FBECE3]/95 text-[#7A1F32] transition-colors hover:bg-[#7A1F32] hover:text-[#FBECE3] active:scale-95"
        >
          <Heart size={16} weight={wishlisted ? 'fill' : 'light'} />
        </button>

        {/* Quick action bar */}
        {product.inStock ? (
          <div className="absolute inset-x-0 bottom-0 translate-y-full border-t border-[#D9B8A8] bg-[#FBECE3]/95 backdrop-blur-sm p-2 transition-transform duration-300 ease-out group-hover:translate-y-0 hidden md:block">
            <button
              type="button"
              onClick={() => addToCart(product.id, 1, true)}
              className="flex w-full items-center justify-center gap-2 bg-[#7A1F32] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBECE3] transition-colors hover:bg-[#641829] active:scale-[0.98]"
            >
              <ShoppingBag size={14} weight="light" />
              <span>Add to Bag</span>
            </button>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 bg-[#641829]/90 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FBECE3]">
            Sold Out
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center text-center pt-3.5 pb-1 px-1">
        <p className="text-[10px] uppercase tracking-[0.16em] text-[#765D54]">
          {product.fabric}
        </p>
        <Link
          to={`/product/${product.slug}`}
          className="mt-1 font-heading text-[16px] font-normal leading-snug text-[#7A1F32] transition-colors hover:text-[#422B26]"
        >
          {product.name}
        </Link>
        <div className="mt-2 flex flex-wrap items-baseline justify-center gap-2">
          <span className="text-sm font-semibold text-[#422B26]">
            {formatINR(product.sellingPrice)}
          </span>
          {discount > 0 && (
            <>
              <span className="text-xs text-[#765D54] line-through">
                {formatINR(product.originalPrice)}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7A1F32]">
                {discount}% off
              </span>
            </>
          )}
        </div>
        <div className="mt-3">
          <Link
            to={`/product/${product.slug}`}
            className="inline-block border-b border-[#B18A55] pb-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A1F32] transition-colors hover:border-[#7A1F32] hover:text-[#422B26]"
          >
            View Piece
          </Link>
        </div>
      </div>
    </article>
  );
}
