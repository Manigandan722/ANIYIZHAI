import { Link } from 'react-router-dom';
import { Heart } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />

      <div className="mt-6 border-b border-[#E8E0D6] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#2C1B1A] sm:text-5xl">
          Saved Wishlist
        </h1>
        <p className="mt-2 text-sm text-[#6E5250]">
          {savedProducts.length}{' '}
          {savedProducts.length === 1 ? 'piece saved' : 'pieces saved'} on this device.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 border border-[#E8E0D6] bg-[#FAF7F2] px-6 py-20 text-center">
          <Heart size={42} weight="light" className="mx-auto text-[#D3B991]" />
          <h2 className="mt-4 font-heading text-2xl text-[#2C1B1A]">
            No saved pieces yet
          </h2>
          <p className="mt-2 text-sm text-[#6E5250]">
            Tap the heart icon on any saree, dupatta, salwar set, or fabric to save it here.
          </p>
          <Link
            to="/collections"
            className="mt-7 inline-block bg-[#442C2B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
