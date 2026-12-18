import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check,
  Copy,
  QrCode,
  ShieldCheck,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { QRCodeSVG } from 'qrcode.react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useStore } from '../context/StoreContext';
import { getProductById } from '../data/products';
import type { CustomerDetails, OrderRecord, PaymentMethod } from '../types/store';
import {
  calculateShipping,
  formatINR,
  generateOrderId,
} from '../utils/format';
import {
  UPI_ID,
  buildCheckoutWhatsAppUrl,
  buildUpiPaymentUri,
} from '../utils/whatsapp';

const INDIAN_STATES = [
  'Tamil Nadu',
  'Kerala',
  'Karnataka',
  'Andhra Pradesh',
  'Telangana',
  'Maharashtra',
  'Delhi',
  'Gujarat',
  'West Bengal',
  'Rajasthan',
  'Uttar Pradesh',
  'Other Indian State / UT',
];

export function CheckoutPage() {
  const { cart, clearCart, saveOrder, showToast } = useStore();
  const navigate = useNavigate();

  const items = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = getProductById(entry.productId);
          return product ? { ...entry, product } : null;
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null),
    [cart]
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.sellingPrice * item.quantity,
    0
  );
  const shippingFee = calculateShipping(subtotal);
  const total = subtotal + shippingFee;

  const [orderId] = useState(() => generateOrderId());
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('whatsapp-direct');
  const [upiRef, setUpiRef] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Tamil Nadu',
    pincode: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});

  const upiUri = useMemo(() => buildUpiPaymentUri(total, orderId), [total, orderId]);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopiedUpi(true);
      showToast('UPI ID copied');
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      showToast(`UPI ID: ${UPI_ID}`);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CustomerDetails, string>> = {};
    if (!customer.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(customer.phone.replace(/\D/g, '').slice(-10))) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp / mobile number.';
    }
    if (!customer.address.trim()) nextErrors.address = 'Please enter your street / house address.';
    if (!customer.city.trim()) nextErrors.city = 'Please enter your city or town.';
    if (!/^\d{6}$/.test(customer.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit Indian PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const whatsappUrl = buildCheckoutWhatsAppUrl({
      orderId,
      items,
      subtotal,
      shippingFee,
      total,
      customer,
      paymentMethod,
      upiRef: upiRef.trim(),
    });

    const record: OrderRecord = {
      orderId,
      createdAt: new Date().toISOString(),
      items: items.map(({ product, quantity }) => ({
        sku: product.sku,
        name: product.name,
        price: product.sellingPrice,
        quantity,
        image: product.images[0],
        slug: product.slug,
      })),
      subtotal,
      shippingFee,
      total,
      customer,
      paymentMethod,
      upiRef: upiRef.trim(),
      status:
        paymentMethod === 'upi-qr' && upiRef.trim()
          ? 'Payment Verification Pending'
          : 'WhatsApp Order Placed',
      whatsappUrl,
    };

    saveOrder(record);
    clearCart();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    navigate(`/order-confirmation?id=${encodeURIComponent(orderId)}`);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl text-[#422B26]">Checkout</h1>
        <p className="mt-3 text-sm text-[#765D54]">
          Your shopping bag is empty. Add pieces before placing a WhatsApp order.
        </p>
        <Link
          to="/collections"
          className="mt-7 inline-block bg-[#7A1F32] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7E2D5]"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Breadcrumb
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shopping Bag', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="mt-6 border-b border-[#F3D9CB] pb-6">
        <h1 className="font-display text-4xl font-medium text-[#422B26] sm:text-5xl">
          WhatsApp & UPI Checkout
        </h1>
        <p className="mt-2 text-sm text-[#765D54]">
          No account needed. Complete your delivery details and send your itemized order directly to our Pollachi studio on WhatsApp.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} noValidate className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Delivery & Payment */}
        <div className="space-y-10 lg:col-span-7">
          {/* Delivery Form */}
          <section className="space-y-5">
            <h2 className="font-heading text-2xl font-normal text-[#422B26] border-b border-[#F3D9CB] pb-3">
              1. Pan-India Delivery Details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="fullName" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Enter recipient's full name"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
                {errors.fullName && <p className="text-xs text-[#8C3B38]">{errors.fullName}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  WhatsApp / Mobile Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
                {errors.phone && <p className="text-xs text-[#8C3B38]">{errors.phone}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  Email Address (Optional)
                </label>
                <input
                  id="email"
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="For order copy"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="address" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  House No., Street, Landmark *
                </label>
                <textarea
                  id="address"
                  rows={2}
                  required
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  placeholder="Door number, street name, apartment, landmark"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
                {errors.address && <p className="text-xs text-[#8C3B38]">{errors.address}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  City / Town *
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  placeholder="e.g. Coimbatore"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
                {errors.city && <p className="text-xs text-[#8C3B38]">{errors.city}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="state" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  State *
                </label>
                <select
                  id="state"
                  value={customer.state}
                  onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] focus:border-[#7A1F32] focus:outline-none"
                >
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="pincode" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  PIN Code *
                </label>
                <input
                  id="pincode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={customer.pincode}
                  onChange={(e) => setCustomer({ ...customer, pincode: e.target.value })}
                  placeholder="6-digit PIN code"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
                {errors.pincode && <p className="text-xs text-[#8C3B38]">{errors.pincode}</p>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="notes" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                  Delivery Note (Optional)
                </label>
                <input
                  id="notes"
                  type="text"
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                  placeholder="Gift note or preferred delivery time"
                  className="border border-[#DFBFAE] bg-[#FBECE3] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section className="space-y-5">
            <h2 className="font-heading text-2xl font-normal text-[#422B26] border-b border-[#F3D9CB] pb-3">
              2. Payment & WhatsApp Confirmation
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('whatsapp-direct')}
                className={`border p-5 text-left transition-colors ${
                  paymentMethod === 'whatsapp-direct'
                    ? 'border-[#7A1F32] bg-[#FBECE3]'
                    : 'border-[#DFBFAE] bg-[#F7E2D5] hover:border-[#7A1F32]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <WhatsappLogo size={22} weight="light" className="text-[#7A1F32]" />
                  <span
                    className={`h-4 w-4 border ${
                      paymentMethod === 'whatsapp-direct'
                        ? 'border-[#7A1F32] bg-[#7A1F32]'
                        : 'border-[#DFBFAE]'
                    }`}
                  />
                </div>
                <p className="mt-3 font-heading text-base font-medium text-[#422B26]">
                  Confirm on WhatsApp First
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#765D54]">
                  Send your order to WhatsApp first; pay via UPI once our studio confirms availability.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('upi-qr')}
                className={`border p-5 text-left transition-colors ${
                  paymentMethod === 'upi-qr'
                    ? 'border-[#7A1F32] bg-[#FBECE3]'
                    : 'border-[#DFBFAE] bg-[#F7E2D5] hover:border-[#7A1F32]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <QrCode size={22} weight="light" className="text-[#7A1F32]" />
                  <span
                    className={`h-4 w-4 border ${
                      paymentMethod === 'upi-qr'
                        ? 'border-[#7A1F32] bg-[#7A1F32]'
                        : 'border-[#DFBFAE]'
                    }`}
                  />
                </div>
                <p className="mt-3 font-heading text-base font-medium text-[#422B26]">
                  Pay via UPI QR Now
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#765D54]">
                  Scan the dynamic UPI QR for {formatINR(total)}, enter your UTR reference, and confirm on WhatsApp.
                </p>
              </button>
            </div>

            {paymentMethod === 'upi-qr' && (
              <div className="border border-[#DFBFAE] bg-[#FBECE3] p-6 space-y-5">
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                  <div className="border border-[#F3D9CB] bg-white p-3 shrink-0">
                    <QRCodeSVG
                      value={upiUri}
                      size={148}
                      bgColor="#FFFFFF"
                      fgColor="#422B26"
                      level="M"
                    />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#765D54]">
                        Payable Amount
                      </p>
                      <p className="text-2xl font-semibold text-[#422B26]">
                        {formatINR(total)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="border border-[#DFBFAE] bg-[#F7E2D5] px-3 py-1.5 text-xs font-semibold text-[#422B26]">
                        UPI ID: {UPI_ID}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1.5 border border-[#7A1F32] px-3 py-1.5 text-xs font-semibold text-[#7A1F32] hover:bg-[#F3D9CB]"
                      >
                        {copiedUpi ? <Check size={14} weight="bold" /> : <Copy size={14} weight="light" />}
                        <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-[#765D54]">
                      Scan with GPay, PhonePe, Paytm, or any UPI app.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="upiRef" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#422B26]">
                    UPI Transaction / UTR Reference Number
                  </label>
                  <input
                    id="upiRef"
                    type="text"
                    value={upiRef}
                    onChange={(e) => setUpiRef(e.target.value)}
                    placeholder="Enter 12-digit UTR number after payment"
                    className="border border-[#DFBFAE] bg-[#F7E2D5] px-4 py-3 text-sm text-[#422B26] placeholder:text-[#765D54]/70 focus:border-[#7A1F32] focus:outline-none"
                  />
                </div>

                <div className="flex items-start gap-2.5 bg-[#F3D9CB]/60 p-3 text-xs text-[#7A1F32]">
                  <ShieldCheck size={18} weight="light" className="mt-0.5 shrink-0" />
                  <p>
                    Payment verification is completed against actual bank records before dispatch. Submitting a reference does not automatically mark an order as paid.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 border border-[#F3D9CB] bg-[#FBECE3] p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#F3D9CB] pb-3">
              <h2 className="font-heading text-xl text-[#422B26]">Order Summary</h2>
              <span className="text-xs font-semibold text-[#765D54]">{orderId}</span>
            </div>

            <ul className="divide-y divide-[#F3D9CB] max-h-72 overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3.5 py-3 first:pt-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-16 w-12 shrink-0 object-cover bg-[#F3D9CB]"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm text-[#422B26]">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#765D54]">
                      {product.sku} | Qty {quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-[#422B26]">
                    {formatINR(product.sellingPrice * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-[#F3D9CB] pt-4 text-sm text-[#7A1F32]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#422B26]">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Pan-India Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between border-t border-[#F3D9CB] pt-3 text-lg font-semibold text-[#422B26]">
                <span>Order Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2.5 bg-[#7A1F32] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7E2D5] transition-colors hover:bg-[#422B26] active:scale-[0.99]"
            >
              <WhatsappLogo size={19} weight="light" />
              <span>Place Order on WhatsApp</span>
            </button>

            <p className="text-center text-xs text-[#765D54]">
              Clicking above opens WhatsApp (+91 97860 44040) with your complete order summary pre-filled.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
