import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle,
  Cube,
  Heart,
  Image as ImageIcon,
  Minus,
  Plus,
  ShoppingBag,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { ThreeFabricShowcase } from '../components/ThreeFabricShowcase';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, getCategoryMeta, getProductBySlug } from '../data/products';
import { formatINR, getDiscountPercent } from '../utils/format';
import { buildProductInquiryUrl } from '../utils/whatsapp';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  return <ProductDetailContent key={slug} slug={slug} />;
}

function ProductDetailContent({ slug }: { slug?: string }) {
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [viewMode, setViewMode] = useState<'photo' | '3d'>('photo');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl text-[#4B3A35]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#765D54]">
          This item may have been archived or moved to a different collection.
        </p>
        <Link
          to="/collections"
          className="mt-7 inline-block bg-[#76263A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2E0D2]"
        >
          Browse Collections
        </Link>
      </div>
    );
  }

  const categoryMeta = getCategoryMeta(product.category);
  const discount = getDiscountPercent(product.originalPrice, product.sellingPrice);
  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: product.images.map((img) => `https://aniyizhai.com${img}`),
    brand: {
      '@type': 'Brand',
      name: 'ANIYIZHAI',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.sellingPrice,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          {
            label: categoryMeta?.shortName ?? 'Collection',
            to: `/collections/${product.category}`,
          },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Product Gallery + 3D Silk Drape Toggle */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setViewMode('photo')}
              className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                viewMode === 'photo'
                  ? 'border-[#76263A] bg-[#76263A] text-[#F9EFE7]'
                  : 'border-[#DFC3B1] bg-[#F9EFE7] text-[#76263A]'
              }`}
            >
              <ImageIcon size={14} weight="light" />
              <span>Photos</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                viewMode === '3d'
                  ? 'border-[#76263A] bg-[#76263A] text-[#F9EFE7]'
                  : 'border-[#DFC3B1] bg-[#F9EFE7] text-[#76263A]'
              }`}
            >
              <Cube size={14} weight="light" />
              <span>3D Silk Drape</span>
            </button>
          </div>

          {viewMode === '3d' ? (
            <ThreeFabricShowcase
              imageSrc={product.images[activeImage] ?? product.images[0]}
              title={product.name}
              subtitle="Drag to Inspect 3D Silk Drape"
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`aspect-[3/4] w-20 overflow-hidden border transition-all sm:w-full ${
                      activeImage === idx
                        ? 'border-[#76263A] ring-1 ring-[#76263A]'
                        : 'border-[#EAD2C1] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="vintage-photo h-full w-full object-cover object-top" />
                  </button>
                ))}
              </div>

              <div className="order-1 aspect-[3/4] w-full overflow-hidden bg-[#EAD2C1] sm:order-2 sm:col-span-10">
                <img
                  src={product.images[activeImage] ?? product.images[0]}
                  alt={product.name}
                  className="vintage-photo h-full w-full object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-b border-[#EAD2C1] pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#765D54]">
              <span>SKU: {product.sku}</span>
              <span
                className={
                  product.inStock ? 'text-[#76263A] font-semibold' : 'text-[#8C3B38] font-semibold'
                }
              >
                {product.inStock
                  ? `In Stock (${product.stockCount} available)`
                  : 'Currently Sold Out'}
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-medium leading-tight text-[#4B3A35] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#4B3A35]">
                {formatINR(product.sellingPrice)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-base text-[#765D54] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="bg-[#EAD2C1] px-2.5 py-0.5 text-xs font-semibold text-[#76263A]">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>
            <p className="mt-1.5 text-xs text-[#765D54]">
              Inclusive of all taxes. Free pan-India shipping from ₹1,499.
            </p>
          </div>

          <p className="text-base leading-relaxed text-[#76263A]">{product.description}</p>

          {/* Quantity + Actions */}
          <div className="space-y-3 pt-1">
            {product.inStock && (
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3A35]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#DFC3B1] bg-[#F9EFE7]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-2.5 text-[#76263A] hover:bg-[#EAD2C1]"
                  >
                    <Minus size={14} weight="bold" />
                  </button>
                  <span className="min-w-[36px] text-center text-sm font-semibold text-[#4B3A35]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stockCount, q + 1))
                    }
                    aria-label="Increase quantity"
                    className="px-3.5 py-2.5 text-[#76263A] hover:bg-[#EAD2C1]"
                  >
                    <Plus size={14} weight="bold" />
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 pt-1">
              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => addToCart(product.id, quantity, true)}
                className="sm:col-span-10 flex items-center justify-center gap-2.5 bg-[#76263A] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2E0D2] transition-colors hover:bg-[#4B3A35] disabled:opacity-45"
              >
                <ShoppingBag size={18} weight="light" />
                <span>{product.inStock ? 'Add to Shopping Bag' : 'Sold Out'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="sm:col-span-2 flex items-center justify-center border border-[#DFC3B1] bg-[#F9EFE7] py-4 text-[#76263A] transition-colors hover:border-[#76263A]"
              >
                <Heart size={20} weight={wishlisted ? 'fill' : 'light'} />
              </button>
            </div>

            <a
              href={buildProductInquiryUrl(product, quantity)}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2.5 border border-[#76263A] bg-[#F9EFE7] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#76263A] transition-colors hover:bg-[#EAD2C1]"
            >
              <WhatsappLogo size={18} weight="light" />
              <span>Order Directly via WhatsApp</span>
            </a>
          </div>

          {/* Textile Details (2-column compact editorial cards, no cluttered row table) */}
          <div className="border-t border-[#EAD2C1] pt-6">
            <h2 className="font-heading text-lg font-medium text-[#4B3A35] mb-4">
              Textile Specifications
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border border-[#EAD2C1] bg-[#F9EFE7] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#765D54]">
                  Fabric
                </p>
                <p className="mt-1 text-sm font-semibold text-[#4B3A35]">
                  {product.fabric}
                </p>
              </div>
              <div className="border border-[#EAD2C1] bg-[#F9EFE7] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#765D54]">
                  Colour
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#4B3A35]">
                  <span
                    className="inline-block h-3 w-3 border border-[#DFC3B1]"
                    style={{ backgroundColor: product.colourHex }}
                  />
                  {product.colour}
                </p>
              </div>
              <div className="border border-[#EAD2C1] bg-[#F9EFE7] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#765D54]">
                  Weave & Pattern
                </p>
                <p className="mt-1 text-sm font-semibold text-[#4B3A35]">
                  {product.pattern}
                </p>
              </div>
              <div className="border border-[#EAD2C1] bg-[#F9EFE7] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#765D54]">
                  Measurements
                </p>
                <p className="mt-1 text-sm font-semibold text-[#4B3A35]">
                  {product.measurements}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 bg-[#EAD2C1]/55 p-3.5 text-xs leading-relaxed text-[#76263A]">
              <CheckCircle size={16} weight="light" className="mt-0.5 shrink-0 text-[#76263A]" />
              <p>
                <span className="font-semibold">Care Note:</span> {product.careInstructions}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#EAD2C1] pt-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-heading text-2xl font-normal text-[#4B3A35] sm:text-3xl">
              More from {categoryMeta?.shortName ?? 'Collection'}
            </h2>
            <Link
              to={`/collections/${product.category}`}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[#76263A] border-b border-[#B18A55] pb-0.5"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
