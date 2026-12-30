import { useEffect, useState } from 'react';
import { Lock, Menu, ShieldCheck, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
] as const;

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="inline-flex items-center gap-2.5 rounded-xl text-text-primary transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-panel-dark shadow-sm">
            <ShieldCheck className="h-5 w-5 text-accent-light" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            SecureGen
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-1 py-0.5 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}

          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-main px-3 py-1 text-xs font-medium text-text-primary"
            title="All passwords are generated locally in your browser."
          >
            <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            Local-only · Private
          </span>
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-primary transition-colors hover:bg-bg-main md:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border-subtle bg-bg-card px-4 py-4 md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-text-primary transition-colors hover:bg-bg-main"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-main px-3 py-2.5 text-xs font-medium text-text-primary">
              <Lock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>Local-only · Generated in your browser</span>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
