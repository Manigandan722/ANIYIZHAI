import { Link, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { POLICIES } from '../data/policies';

export function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const policy = slug ? POLICIES[slug] : undefined;

  if (!policy) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl text-[#2C1B1A]">Policy Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-block bg-[#442C2B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4EFE6]"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: policy.title }]} />

      <div className="mt-6 border-b border-[#E8E0D6] pb-6">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6E5250]">
          Updated {policy.updatedAt}
        </p>
        <h1 className="mt-2 font-display text-4xl font-medium text-[#2C1B1A] sm:text-5xl">
          {policy.title}
        </h1>
        <p className="mt-2 text-sm text-[#6E5250]">{policy.subtitle}</p>
      </div>

      <div className="mt-8 space-y-8">
        {policy.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-heading text-xl text-[#2C1B1A]">{section.heading}</h2>
            {section.paragraphs.map((text, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#442C2B]">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
