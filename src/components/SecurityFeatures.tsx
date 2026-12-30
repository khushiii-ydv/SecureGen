import { DatabaseZap, Lock, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SecurityFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES: readonly SecurityFeature[] = [
  {
    icon: ShieldCheck,
    title: 'Cryptographically Secure',
    description:
      "Uses the browser's Web Crypto API to produce unbiased, unpredictable random passwords.",
  },
  {
    icon: Lock,
    title: 'Privacy First',
    description:
      'Passwords are generated locally and never transmitted to a server or external service.',
  },
  {
    icon: DatabaseZap,
    title: 'No Password Storage',
    description:
      'Generated passwords are not stored in browser storage, cookies, or databases.',
  },
];

export function SecurityFeatures() {
  return (
    <section
      id="about"
      aria-labelledby="security-features-heading"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="security-features-heading"
          className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
        >
          Built for privacy and security
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
          Everything happens inside your browser with transparent, standard web
          security primitives and zero tracking.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <article
            key={title}
            className="rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-light/70 hover:shadow-md sm:last:col-span-2 lg:last:col-span-1"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bg-main text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-text-primary">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
