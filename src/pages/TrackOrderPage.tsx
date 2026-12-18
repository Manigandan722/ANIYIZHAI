import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, WhatsappLogo } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';
import { buildWhatsAppLink } from '../utils/whatsapp';

const STEPS = [
  'WhatsApp Order Placed',
  'Payment Verification Pending',
  'Confirmed & Packing',
  'Dispatched',
] as const;

export function TrackOrderPage() {
  const { orders } = useStore();
  const [lookupId, setLookupId] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(
    orders[0]?.orderId ?? null
  );

  const activeOrder = orders.find(
    (o) => o.orderId.toLowerCase() === (selectedId ?? lookupId).trim().toLowerCase()
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (lookupId.trim()) {
      setSelectedId(lookupId.trim());
    }
  };

  const activeStepIndex = activeOrder
    ? Math.max(0, STEPS.indexOf(activeOrder.status))
    : 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Track Order' }]} />

      <div className="mt-6 border-b border-[#E8E0D6] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#2C1B1A] sm:text-5xl">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-[#6E5250]">
          Enter your ANIYIZHAI Order ID (e.g. ANZ-2026-1042) or request a live courier update directly on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-8 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="track-order-id" className="sr-only">
            Order ID
          </label>
          <input
            id="track-order-id"
            type="text"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            placeholder="Enter your Order ID (e.g. ANZ-2026-1042)"
            className="w-full border border-[#D6CBBF] bg-[#FAF7F2] px-4 py-3 text-sm text-[#2C1B1A] placeholder:text-[#6E5250]/75 focus:border-[#442C2B] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
        >
          Check Status
        </button>
      </form>

      {activeOrder ? (
        <div className="mt-8 border border-[#E8E0D6] bg-[#FAF7F2] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E0D6] pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#6E5250]">
                Order ID
              </p>
              <p className="font-heading text-2xl text-[#2C1B1A]">{activeOrder.orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-[0.14em] text-[#6E5250]">
                Order Total
              </p>
              <p className="text-lg font-semibold text-[#2C1B1A]">
                {formatINR(activeOrder.total)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {STEPS.map((step, idx) => {
              const reached = idx <= activeStepIndex;
              return (
                <div
                  key={step}
                  className={`border-t-2 pt-3 ${
                    reached ? 'border-[#442C2B]' : 'border-[#D6CBBF]'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2C1B1A]">
                    <CheckCircle
                      size={15}
                      weight={reached ? 'fill' : 'light'}
                      className={reached ? 'text-[#442C2B]' : 'text-[#D6CBBF]'}
                    />
                    <span className={reached ? 'text-[#2C1B1A]' : 'text-[#6E5250]'}>
                      {step}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E8E0D6] pt-5">
            <p className="text-xs text-[#6E5250]">
              Tracking numbers are shared on WhatsApp within 48 hours of payment verification.
            </p>
            <a
              href={buildWhatsAppLink(
                `Namaste ANIYIZHAI, please share the shipping update for Order ID: ${activeOrder.orderId}.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#442C2B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6] hover:bg-[#2C1B1A]"
            >
              <WhatsappLogo size={16} weight="light" />
              <span>Ask Update on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-8 border border-[#E8E0D6] bg-[#FAF7F2] p-8 text-center space-y-4">
          <Package size={36} weight="light" className="mx-auto text-[#D3B991]" />
          <h2 className="font-heading text-xl text-[#2C1B1A]">
            {selectedId
              ? `No local record found for "${selectedId}"`
              : 'Request Your Tracking Link via WhatsApp'}
          </h2>
          <p className="mx-auto max-w-md text-sm text-[#6E5250]">
            Because ANIYIZHAI operates as a direct WhatsApp boutique, orders placed from another device can be checked instantly with our Pollachi team.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppLink(
                selectedId
                  ? `Namaste ANIYIZHAI, could you share the tracking status for my Order ID ${selectedId}?`
                  : `Namaste ANIYIZHAI, I would like to track my recent order.`
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]"
            >
              <WhatsappLogo size={17} weight="light" />
              <span>Track via WhatsApp</span>
            </a>
            <Link
              to="/collections"
              className="border border-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#442C2B]"
            >
              Browse Collections
            </Link>
          </div>
        </div>
      )}

      {orders.length > 0 && (
        <div className="mt-10">
          <h2 className="font-heading text-lg text-[#2C1B1A] mb-3">
            Orders Saved on This Device
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {orders.map((order) => (
              <button
                key={order.orderId}
                type="button"
                onClick={() => {
                  setSelectedId(order.orderId);
                  setLookupId(order.orderId);
                }}
                className="flex items-center justify-between border border-[#E8E0D6] bg-[#FAF7F2] p-4 text-left hover:border-[#442C2B]"
              >
                <div>
                  <p className="font-semibold text-sm text-[#2C1B1A]">{order.orderId}</p>
                  <p className="text-xs text-[#6E5250]">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'} |{' '}
                    {order.status}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#2C1B1A]">
                  {formatINR(order.total)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
