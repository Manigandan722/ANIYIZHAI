import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, Package, WhatsappLogo } from '@phosphor-icons/react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export function OrderConfirmationPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id');
  const { orders } = useStore();

  const order = orders.find((o) => o.orderId === orderId) ?? orders[0];

  if (!order) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl text-[#4B3A35]">No Recent Order Found</h1>
        <p className="mt-3 text-sm text-[#765D54]">
          Place an order from your shopping bag to generate a WhatsApp order summary.
        </p>
        <Link
          to="/collections"
          className="mt-7 inline-block bg-[#76263A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2E0D2]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Order Confirmation' },
        ]}
      />

      <div className="mt-8 border border-[#DFC3B1] bg-[#F9EFE7] p-7 sm:p-10 space-y-6">
        <div className="flex items-start gap-4 border-b border-[#EAD2C1] pb-6">
          <CheckCircle size={32} weight="light" className="shrink-0 text-[#76263A]" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#765D54]">
              Order Reference {order.orderId}
            </p>
            <h1 className="mt-1 font-display text-3xl font-medium text-[#4B3A35] sm:text-4xl">
              Your Order is Ready on WhatsApp
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#765D54]">
              Send the pre-filled WhatsApp message to our Pollachi studio (+91 97860 44040) if it did not open automatically. Our team will verify payment and confirm dispatch.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={order.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#76263A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F2E0D2] hover:bg-[#4B3A35]"
          >
            <WhatsappLogo size={18} weight="light" />
            <span>Open WhatsApp Message</span>
          </a>
          <Link
            to="/track-order"
            className="inline-flex items-center gap-2 border border-[#76263A] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#76263A] hover:bg-[#EAD2C1]"
          >
            <Package size={18} weight="light" />
            <span>Track Order</span>
          </Link>
        </div>

        <div className="border-t border-[#EAD2C1] pt-6 space-y-4">
          <h2 className="font-heading text-lg text-[#4B3A35]">Items Ordered</h2>
          <ul className="divide-y divide-[#EAD2C1]">
            {order.items.map((item) => (
              <li key={item.sku} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="vintage-photo h-14 w-11 object-cover object-top bg-[#EAD2C1]"
                  />
                  <div>
                    <p className="font-heading text-[#4B3A35]">{item.name}</p>
                    <p className="text-xs text-[#765D54]">
                      {item.sku} | Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-[#4B3A35]">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#EAD2C1] pt-4 text-sm space-y-1.5 text-[#76263A]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(order.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shippingFee === 0 ? 'Complimentary' : formatINR(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base text-[#4B3A35] pt-1">
              <span>Order Total</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#EAD2C1] pt-5 text-xs leading-relaxed text-[#765D54] space-y-1">
          <p className="font-semibold text-[#4B3A35]">Delivery Address</p>
          <p>{order.customer.fullName} ({order.customer.phone})</p>
          <p>{order.customer.address}</p>
          <p>
            {order.customer.city}, {order.customer.state} - {order.customer.pincode}
          </p>
          {order.upiRef && <p className="pt-1">Submitted UTR: {order.upiRef}</p>}
        </div>
      </div>
    </div>
  );
}
