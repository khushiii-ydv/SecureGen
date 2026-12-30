import { ShieldCheck } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto w-full max-w-3xl scroll-mt-24 px-4 pt-12 pb-8 text-center sm:px-6 sm:pt-16 sm:pb-10"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card px-3.5 py-1.5 text-xs font-medium text-text-primary shadow-xs">
        <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>Zero-storage · Web Crypto API</span>
      </div>

      <h1 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
        Create stronger passwords.
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-text-secondary sm:text-lg">
        Generate secure, random passwords in seconds. Customize your preferences
        and protect your digital accounts.
      </p>
    </section>
  );
}
