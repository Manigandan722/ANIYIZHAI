export interface PolicyDocument {
  slug: string;
  title: string;
  subtitle: string;
  updatedAt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const POLICIES: Record<string, PolicyDocument> = {
  'shipping-policy': {
    slug: 'shipping-policy',
    title: 'Shipping Policy',
    subtitle: 'Pan-India delivery from our Pollachi studio.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Dispatch Timeline',
        paragraphs: [
          'All confirmed orders are carefully inspected, folded, and dispatched from Pollachi, Tamil Nadu within 24 to 48 working hours of payment verification.',
          'Orders placed on Sundays or public holidays are processed on the next working day.',
        ],
      },
      {
        heading: 'Delivery Coverage and Timelines',
        paragraphs: [
          'We deliver across India through trusted courier partners including Delhivery, Blue Dart, DTDC, and India Post Speed Post for remote pin codes.',
          'Orders within Tamil Nadu and Kerala typically arrive in 2 to 4 working days. Metro cities and rest of India deliveries take 4 to 7 working days.',
        ],
      },
      {
        heading: 'Shipping Charges',
        paragraphs: [
          'Complimentary pan-India shipping is offered on all orders of ₹1,499 and above.',
          'For orders below ₹1,499, a flat shipping charge of ₹79 applies regardless of destination.',
        ],
      },
      {
        heading: 'Tracking Your Parcel',
        paragraphs: [
          'Once dispatched, your tracking ID and courier link are shared directly on your WhatsApp number. You can also check recent orders on our Track Order page.',
        ],
      },
    ],
  },
  'return-policy': {
    slug: 'return-policy',
    title: 'Return & Exchange Policy',
    subtitle: 'Transparent guidelines for damaged or incorrect pieces.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Eligibility for Return or Exchange',
        paragraphs: [
          'Because every ANIYIZHAI textile is curated in small batches, returns or exchanges are accepted within 7 days of delivery only in the case of manufacturing defects, weave damage, or an incorrect item dispatched.',
          'Products must remain unused, unwashed, unstitched, and in original packaging with all tags intact.',
        ],
      },
      {
        heading: 'Mandatory Unboxing Video',
        paragraphs: [
          'To help us resolve concerns swiftly, please record a continuous, unedited parcel opening video from the sealed outer package to the unfolded fabric. Claims for transit damage or missing items require this video shared on WhatsApp (+91 97860 44040) within 48 hours of delivery.',
        ],
      },
      {
        heading: 'Handloom and Colour Notes',
        paragraphs: [
          'Subtle slubs, minor thread variations, and gentle tonal differences under natural versus studio lighting are natural characteristics of authentic handloom and artisan weaves, and are not treated as defects.',
        ],
      },
    ],
  },
  'cancellation-policy': {
    slug: 'cancellation-policy',
    title: 'Cancellation Policy',
    subtitle: 'Simple order modifications prior to dispatch.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Cancelling Before Dispatch',
        paragraphs: [
          'You may request an order cancellation or item modification within 6 hours of placing your order, or at any time before your parcel is packed and handed over to the courier.',
          'Message us directly on WhatsApp (+91 97860 44040) with your Order ID to cancel immediately.',
        ],
      },
      {
        heading: 'Orders Already Shipped',
        paragraphs: [
          'Once a tracking number is generated and the shipment is in transit, orders cannot be cancelled.',
        ],
      },
    ],
  },
  'refund-policy': {
    slug: 'refund-policy',
    title: 'Refund Policy',
    subtitle: 'Prompt UPI and bank refunds for approved returns.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Refund Processing',
        paragraphs: [
          'For approved cancellations prior to dispatch, or approved returns once the parcel reaches our Pollachi studio and clears quality inspection, refunds are initiated within 3 to 5 working days.',
        ],
      },
      {
        heading: 'Mode of Refund',
        paragraphs: [
          'All refunds are transferred directly to your original UPI ID or bank account. A confirmation screenshot and UTR reference are shared on WhatsApp as soon as the transfer completes.',
        ],
      },
    ],
  },
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'How ANIYIZHAI handles your contact and delivery information.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: [
          'When you prepare a WhatsApp order on our storefront, your name, phone number, delivery address, and bag items are stored locally in your browser for your convenience and formatted into your WhatsApp order message.',
          'We do not store payment card numbers, bank credentials, or sensitive authentication secrets on this website.',
        ],
      },
      {
        heading: 'Use of Information',
        paragraphs: [
          'Your delivery details are used solely to confirm stock availability, verify UPI payments, dispatch parcels, and send order tracking updates via WhatsApp or email.',
        ],
      },
      {
        heading: 'Contact for Privacy Questions',
        paragraphs: [
          'For any questions regarding your personal data, write to us at info@aniyizhai.com.',
        ],
      },
    ],
  },
  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    subtitle: 'Terms governing use of the ANIYIZHAI storefront.',
    updatedAt: 'December 2026',
    sections: [
      {
        heading: 'Orders and Availability',
        paragraphs: [
          'Placing an order via WhatsApp initiates a reservation request. Availability and final dispatch are confirmed by the ANIYIZHAI team once stock and UPI payment verification are complete.',
        ],
      },
      {
        heading: 'Pricing and Payments',
        paragraphs: [
          'All listed prices are in Indian Rupees (INR). Payments are accepted via verified UPI transfer only. Submission of a UTR or screenshot does not automatically mark an order as paid until verified against our bank records.',
        ],
      },
      {
        heading: 'Intellectual Property',
        paragraphs: [
          'All brand assets, lookbook imagery, product descriptions, and design elements on this site belong to ANIYIZHAI, Pollachi, Tamil Nadu.',
        ],
      },
    ],
  },
};

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'Ordering & WhatsApp',
    question: 'How do I place an order on ANIYIZHAI?',
    answer:
      'Add your chosen pieces to your shopping bag, proceed to checkout, fill in your pan-India delivery address, and click Place Order on WhatsApp. Your itemized order opens in WhatsApp (+91 97860 44040) where our team confirms availability and payment.',
  },
  {
    category: 'Ordering & WhatsApp',
    question: 'Do I need to create an account to shop?',
    answer:
      'No account or login is required. Your shopping bag, wishlist, and recent order references are saved safely on your device for quick checkout.',
  },
  {
    category: 'UPI Payments',
    question: 'How does UPI payment work?',
    answer:
      'You can scan the dynamic UPI QR code right on our Checkout page or pay after we confirm stock availability on WhatsApp. Once paid, share the 12-digit UTR reference so our team can verify the credit and dispatch your parcel.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'How much do you charge for shipping across India?',
    answer:
      'Shipping is free across India on all orders of ₹1,499 and above. Orders below ₹1,499 carry a flat ₹79 shipping fee.',
  },
  {
    category: 'Shipping & Delivery',
    question: 'How long will my order take to reach me?',
    answer:
      'Orders ship from Pollachi, Tamil Nadu within 24 to 48 working hours. Tamil Nadu and Kerala deliveries typically arrive in 2 to 4 working days; metro cities and other states take 4 to 7 working days.',
  },
  {
    category: 'Fabrics & Care',
    question: 'Are your salwar sets and dress fabrics unstitched?',
    answer:
      'Yes. All salwar materials and dress fabrics are sold as unstitched yardage with exact top, bottom, and dupatta measurements listed on every product page.',
  },
  {
    category: 'Returns & Exchanges',
    question: 'What if I receive a damaged or incorrect item?',
    answer:
      'Please share an unedited parcel unboxing video on WhatsApp (+91 97860 44040) within 48 hours of delivery. We will arrange an immediate replacement or full UPI refund.',
  },
];
