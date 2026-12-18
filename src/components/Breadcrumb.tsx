import { Link } from 'react-router-dom';
import { CaretRight } from '@phosphor-icons/react';

export interface CrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumb({ items }: { items: CrumbItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.to ? { item: `https://aniyizhai.com${item.to}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#6E5250]">
        {items.map((item, idx) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            {idx > 0 && <CaretRight size={11} weight="bold" className="text-[#B5976A]" />}
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="hover:text-[#2C1B1A] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#2C1B1A]">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </>
  );
}
