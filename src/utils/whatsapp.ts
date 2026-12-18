import type { CustomerDetails, PaymentMethod, Product } from '../types/store';
import { formatINR } from './format';

export const WHATSAPP_NUMBER = '919786044040';
export const WHATSAPP_DISPLAY = '+91 97860 44040';
export const PHONE_DISPLAY = '+91 91569 97070';
export const STORE_EMAIL = 'info@aniyizhai.com';
export const UPI_ID = 'aniyizhai@okicici';
export const INSTAGRAM_HANDLE = '@aniyizhai_by_sindhu';
export const INSTAGRAM_URL = 'https://www.instagram.com/aniyizhai_by_sindhu/';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryUrl(product: Product, quantity = 1): string {
  const lines = [
    `Namaste ANIYIZHAI,`,
    `I would like to order this piece:`,
    ``,
    `Product: ${product.name}`,
    `SKU: ${product.sku}`,
    `Price: ${formatINR(product.sellingPrice)}`,
    `Quantity: ${quantity}`,
    `Total: ${formatINR(product.sellingPrice * quantity)}`,
    ``,
    `Please confirm availability and share payment details.`,
  ];
  return buildWhatsAppLink(lines.join('\n'));
}

export interface CheckoutOrderPayload {
  orderId: string;
  items: { product: Product; quantity: number }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  upiRef?: string;
}

export function buildCheckoutWhatsAppUrl(payload: CheckoutOrderPayload): string {
  const itemLines = payload.items.map(
    ({ product, quantity }, idx) =>
      `${idx + 1}. ${product.name} (${product.sku}) x ${quantity} = ${formatINR(
        product.sellingPrice * quantity
      )}`
  );

  const paymentLabel =
    payload.paymentMethod === 'upi-qr'
      ? `UPI QR Transfer${payload.upiRef ? ` (UTR/Ref: ${payload.upiRef})` : ' (Reference pending)'}`
      : 'Pay via UPI after WhatsApp confirmation';

  const lines = [
    `NEW ORDER | ANIYIZHAI`,
    `Order ID: ${payload.orderId}`,
    ``,
    `ITEMS:`,
    ...itemLines,
    ``,
    `Subtotal: ${formatINR(payload.subtotal)}`,
    `Shipping (Pan-India): ${payload.shippingFee === 0 ? 'Free' : formatINR(payload.shippingFee)}`,
    `Order Total: ${formatINR(payload.total)}`,
    ``,
    `PAYMENT:`,
    paymentLabel,
    ``,
    `DELIVERY DETAILS:`,
    `Name: ${payload.customer.fullName}`,
    `Phone / WhatsApp: ${payload.customer.phone}`,
    payload.customer.email ? `Email: ${payload.customer.email}` : null,
    `Address: ${payload.customer.address}`,
    `City & State: ${payload.customer.city}, ${payload.customer.state} - ${payload.customer.pincode}`,
    payload.customer.notes ? `Note: ${payload.customer.notes}` : null,
    ``,
    `Thank you! Please confirm my order.`,
  ].filter((line): line is string => line !== null);

  return buildWhatsAppLink(lines.join('\n'));
}

export function buildUpiPaymentUri(amount: number, orderId: string): string {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: 'ANIYIZHAI',
    am: String(amount),
    cu: 'INR',
    tn: `Order ${orderId}`,
  });
  return `upi://pay?${params.toString()}`;
}
