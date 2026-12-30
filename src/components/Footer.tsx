import { ShieldCheck } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border-subtle bg-bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-panel-dark">
              <ShieldCheck
                className="h-4 w-4 text-accent-light"
                aria-hidden="true"
              />
            </span>
            <span className="font-display text-base font-bold text-text-primary">
              SecureGen
            </span>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-text-secondary">
            Passwords are generated entirely on your device using your browser&apos;s
            Web Crypto API. Nothing is logged, saved, or sent over the network.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-secondary">
          <a
            href="#about"
            className="rounded-md px-1 py-0.5 font-medium transition-colors hover:text-text-primary"
          >
            About
          </a>
          <p className="text-xs text-text-secondary">
            &copy; {currentYear} SecureGen. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
