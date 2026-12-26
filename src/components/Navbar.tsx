import { useState, useEffect } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  wordmark: string;
  theme: 'light' | 'dark';
  onToggleTheme: (theme: 'light' | 'dark') => void;
  onContactClick: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ wordmark, theme, onToggleTheme, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkPosition = () => {
      const portfolioEl = document.getElementById('portfolio');
      if (!portfolioEl) {
        setVisible(false);
        return;
      }
      const rect = portfolioEl.getBoundingClientRect();
      // Only show fixed top navbar once the user has completely reached the second page
      const arrived = rect.top <= 4;
      setVisible(arrived);
      if (!arrived) {
        setMobileOpen(false);
      }
    };

    checkPosition();
    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkPosition);
      window.removeEventListener('resize', checkPosition);
    };
  }, []);

  return (
    <header
      aria-hidden={!visible}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out border-b bg-[#FAFAFA]/90 dark:bg-[#09090B]/90 backdrop-blur-xl border-zinc-200 dark:border-white/[0.08] ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          tabIndex={visible ? 0 : -1}
          className="font-display text-xl font-bold tracking-[-0.03em] text-[#09090B] dark:text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
        >
          {wordmark || 'Saumy'}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={visible ? 0 : -1}
              className="relative py-1 hover:text-[#09090B] dark:hover:text-[#F4F4F5] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#09090B] dark:after:bg-[#F4F4F5] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme switch beside primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Color theme"
            className="hidden md:inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1]"
          >
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => onToggleTheme('dark')}
              aria-label="Dark mode"
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors cursor-pointer ${
                theme === 'dark'
                  ? 'bg-[#09090B] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]'
                  : 'text-zinc-500 hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              onClick={() => onToggleTheme('light')}
              aria-label="Light mode"
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center justify-center w-7 h-7 rounded-md transition-colors cursor-pointer ${
                theme === 'light'
                  ? 'bg-[#09090B] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]'
                  : 'text-zinc-500 hover:text-[#09090B] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={onContactClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-lg hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-offset-[#09090B]"
          >
            Get in Touch
          </button>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#09090B] dark:text-[#F4F4F5] hover:bg-zinc-200/70 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && visible && (
        <div className="md:hidden border-t border-zinc-200 dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#09090B] px-6 py-4 animate-fade-in">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#09090B] dark:text-[#F4F4F5] border-b border-zinc-200/70 dark:border-white/[0.06] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex items-center gap-3">
              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onToggleTheme('dark')}
                  aria-label="Dark mode"
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-[#09090B] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <Moon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme('light')}
                  aria-label="Light mode"
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
                    theme === 'light'
                      ? 'bg-[#09090B] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  <Sun className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="flex-1 py-3 px-4 text-sm font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-lg"
              >
                Get in Touch
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
