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

      <div className="mt-6 border-b border-[#EAD2C1] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#4B3A35] sm:text-5xl">
          Saved Wishlist
        </h1>
        <p className="mt-2 text-sm text-[#765D54]">
          {savedProducts.length}{' '}
          {savedProducts.length === 1 ? 'piece saved' : 'pieces saved'} on this device.
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 border border-[#EAD2C1] bg-[#F9EFE7] px-6 py-20 text-center">
          <Heart size={42} weight="light" className="mx-auto text-[#B18A55]" />
          <h2 className="mt-4 font-heading text-2xl text-[#4B3A35]">
            No saved pieces yet
          </h2>
          <p className="mt-2 text-sm text-[#765D54]">
            Tap the heart icon on any saree, dupatta, salwar set, or fabric to save it here.
          </p>
          <Link
            to="/collections"
            className="mt-7 inline-block bg-[#76263A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2E0D2] hover:bg-[#4B3A35]"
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
