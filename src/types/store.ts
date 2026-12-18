export type CategorySlug =
  | 'salwar-materials'
  | 'dupattas'
  | 'sarees'
  | 'fabrics';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
  featuredNote: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  sellingPrice: number;
  originalPrice: number;
  description: string;
  fabric: string;
  colour: string;
  colourHex: string;
  pattern: string;
  measurements: string;
  careInstructions: string;
  inStock: boolean;
  stockCount: number;
  isNewArrival: boolean;
  isBestSeller: boolean;
  images: string[];
  tags: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
}

export type PaymentMethod = 'whatsapp-direct' | 'upi-qr';

export type OrderStatus =
  | 'WhatsApp Order Placed'
  | 'Payment Verification Pending'
  | 'Confirmed & Packing'
  | 'Dispatched';

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  items: {
    sku: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    slug: string;
  }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customer: CustomerDetails;
  paymentMethod: PaymentMethod;
  upiRef: string;
  status: OrderStatus;
  whatsappUrl: string;
}
