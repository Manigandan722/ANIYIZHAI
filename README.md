# ANIYIZHAI

**Elegance Woven in Tradition.**

Frontend e-commerce storefront for **ANIYIZHAI**, a women's ethnic wear boutique based in Pollachi, Tamil Nadu, India. Designed as a static React application with client-side persistence and direct WhatsApp + UPI ordering.

## Key Features

- **Curated Ethnic Wear Catalogue**: Browse 24 products across 4 collections (`Salwar Materials`, `Dupattas`, `Sarees`, and `Fabrics`) priced between ₹650 and ₹1,980.
- **Discovery, Filtering & Search**: Filter by price range, category, colour, fabric, pattern, and stock availability; sort by recommended, new arrivals, best sellers, or price; and search live across product names, fabrics, colours, tags, and SKUs.
- **Product Details**: Multi-image gallery switcher, SKU and stock status, discount breakdown, grouped textile specifications, care notes, wishlist toggle, and direct single-item WhatsApp inquiry.
- **Shopping Bag & Wishlist**: Persistent `localStorage` cart drawer and wishlist with automatic pan-India shipping calculation (complimentary on orders ₹1,499+, otherwise ₹79).
- **WhatsApp & Dynamic UPI QR Checkout**:
  - Pan-India delivery address validation.
  - Option to confirm stock on WhatsApp first or pay immediately via a dynamically generated UPI QR code (`qrcode.react`) with optional 12-digit UTR entry.
  - Pre-formatted itemized WhatsApp order message (`https://wa.me/919786044040?text=...`).
  - Client-side order confirmation and local order tracker.
- **Information & Policy Pages**: About Us, Contact Us (WhatsApp inquiry form), FAQs accordion, and Shipping, Return & Exchange, Cancellation, Refund, Privacy, and Terms & Conditions pages.
- **Technical SEO**: Structured JSON-LD (`Organization`, `BreadcrumbList`, `Product`), canonical metadata, `public/robots.txt`, and `public/sitemap.xml`.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Routing**: `react-router-dom`
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Typography**: Self-hosted `Cormorant Garamond`, `Playfair Display`, and `Lato` via `@fontsource`
- **Icons & Motion**: `@phosphor-icons/react` and `motion` (`motion/react`)
- **UPI QR Generation**: `qrcode.react`

## Project Structure

```text
├── public/
│   ├── images/              # Editorial and studio product photography
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/          # Navbar, Footer, ProductCard, CartDrawer, SearchModal, Breadcrumb
│   ├── context/             # StoreContext (cart, wishlist, orders in localStorage)
│   ├── data/                # Product catalogue & policy/FAQ content
│   ├── pages/               # Storefront, checkout, tracking, info & policy pages
│   ├── types/               # TypeScript interfaces
│   ├── utils/               # INR formatting & WhatsApp/UPI URI builders
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json              # SPA rewrite rule for client-side routes
└── vite.config.ts
```

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the local development server:

   ```bash
   npm run dev
   ```

3. Build for production:

   ```bash
   npm run build
   ```

4. Run the linter:

   ```bash
   npm run lint
   ```

## Configuration

Update storefront contact details, UPI ID, and WhatsApp destination in [src/utils/whatsapp.ts](src/utils/whatsapp.ts):

- `WHATSAPP_NUMBER`: `919786044040`
- `UPI_ID`: `aniyizhai@okicici`
- `STORE_EMAIL`: `info@aniyizhai.com`
- `INSTAGRAM_URL`: `https://www.instagram.com/aniyizhai_by_sindhu/`

> **Note:** Verify the business UPI ID and contact details before launching to production.

## Deployment (Vercel)

This project includes [vercel.json](vercel.json) with a rewrite rule routing all paths to `/index.html` so direct visits and page refreshes on React Router routes work seamlessly on Vercel:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
