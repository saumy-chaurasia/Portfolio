import { useState, useEffect, type MouseEvent } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_URL } from '../data/portfolioFacts';
import { downloadResumeFile } from '../utils/downloadResume';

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
  const [showThemeSwitch, setShowThemeSwitch] = useState(false);

  const handleResumeDownload = async (e: MouseEvent<HTMLAnchorElement>, closeMenu = false) => {
    if (closeMenu) setMobileOpen(false);
    e.preventDefault();
    const ok = await downloadResumeFile();
    if (!ok) {
      const fallback = document.createElement('a');
      fallback.href = '/api/resume';
      fallback.download = RESUME_DOWNLOAD_NAME;
      document.body.appendChild(fallback);
      fallback.click();
      fallback.remove();
    }
  };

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

      // Show dark/light theme switcher starting from the 3rd page (#projects)
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        const projectsRect = projectsEl.getBoundingClientRect();
        setShowThemeSwitch(projectsRect.top <= 140);
      } else {
        setShowThemeSwitch(false);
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
      className={`fixed top-3 sm:top-4 inset-x-3 sm:inset-x-6 z-40 transition-all duration-300 ease-out pointer-events-none ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-[140%] opacity-0'
      }`}
    >
      <div
        className={`relative overflow-hidden max-w-[1200px] mx-auto px-4 md:px-5 lg:px-7 h-14 sm:h-[60px] flex items-center justify-between gap-3 lg:gap-6 rounded-[24px] sm:rounded-[26px] border border-white/85 dark:border-white/45 bg-gradient-to-b from-white/55 via-white/30 to-white/40 dark:from-white/[0.17] dark:via-white/[0.07] dark:to-white/[0.12] backdrop-blur-2xl backdrop-saturate-[190%] shadow-[0_14px_38px_-10px_rgba(15,23,42,0.22),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-1.5px_1px_rgba(255,255,255,0.78),inset_0_0_18px_rgba(255,255,255,0.48)] dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.68),inset_0_1.5px_1px_rgba(255,255,255,0.58),inset_0_-1.5px_1px_rgba(255,255,255,0.34),inset_0_0_22px_rgba(255,255,255,0.14)] ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Inner refractive beveled glass rim matching the reference screenshot */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2.5px] rounded-[21px] sm:rounded-[23px] border border-white/65 dark:border-white/[0.28]"
        />
        {/* Specular liquid glass sheen & angled highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none block absolute inset-0 overflow-hidden rounded-[24px] sm:rounded-[26px]"
        >
          <span className="block absolute inset-0 bg-gradient-to-br from-white/55 via-transparent to-white/25 dark:from-white/[0.16] dark:via-transparent dark:to-white/[0.07]" />
          <span className="block absolute inset-x-4 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95 dark:opacity-75" />
          <span className="block absolute inset-x-6 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/95 dark:via-white/50 to-transparent" />
          <span className="navbar-glass-shine block absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/55 dark:via-white/[0.16] to-transparent" />
        </span>

        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          tabIndex={visible ? 0 : -1}
          className="relative z-10 font-display text-lg md:text-base lg:text-xl font-bold tracking-[-0.03em] text-[#09090B] dark:text-white dark:drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
        >
          {!wordmark || wordmark === 'Saumy' ? 'Saumy Chaurasia' : wordmark}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden md:flex items-center gap-4 lg:gap-8 text-[13px] font-medium text-zinc-800 dark:text-white/90 dark:drop-shadow-[0_1px_3px_rgba(0,0,0,0.45)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={visible ? 0 : -1}
              className="relative py-1 hover:text-[#09090B] dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#09090B] dark:after:bg-white after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme switch (from 3rd page onward) beside primary CTA */}
        <div className="relative z-10 flex items-center gap-1.5 lg:gap-2.5 shrink-0">
          {showThemeSwitch && (
            <div
              role="group"
              aria-label="Color theme"
              className="hidden md:inline-flex items-center p-1 rounded-full bg-white/55 dark:bg-white/[0.12] backdrop-blur-md border border-white/80 dark:border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] animate-fade-in"
            >
              <button
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => onToggleTheme('dark')}
                aria-label="Dark mode"
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#09090B] text-white dark:bg-white dark:text-[#09090B]'
                    : 'text-zinc-600 hover:text-[#09090B] dark:text-white/75 dark:hover:text-white'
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
                className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#09090B] text-white dark:bg-white dark:text-[#09090B]'
                    : 'text-zinc-600 hover:text-[#09090B] dark:text-white/75 dark:hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <a
            href={RESUME_PDF_URL}
            download={RESUME_DOWNLOAD_NAME}
            onClick={(e) => void handleResumeDownload(e)}
            tabIndex={visible ? 0 : -1}
            aria-label="Download Resume PDF"
            title="Download Resume"
            className="hidden md:inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-2 text-xs font-semibold text-[#09090B] dark:text-white bg-gradient-to-b from-white/60 via-white/35 to-white/45 dark:from-white/[0.18] dark:via-white/[0.08] dark:to-white/[0.12] backdrop-blur-xl border border-white/80 dark:border-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(255,255,255,0.14)] rounded-full hover:from-white/80 hover:to-white/65 dark:hover:from-white/[0.26] dark:hover:to-white/[0.18] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Resume</span>
          </a>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={onContactClick}
            className="hidden md:inline-flex items-center justify-center px-3.5 lg:px-4.5 py-2 text-xs font-semibold text-white bg-[#09090B]/90 dark:bg-white/95 dark:text-[#09090B] rounded-full border border-white/25 dark:border-white/70 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-[#2563EB] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAFA] dark:focus-visible:ring-offset-[#09090B]"
          >
            Get in Touch
          </button>

          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#09090B] dark:text-white hover:bg-white/45 dark:hover:bg-white/[0.14] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && visible && (
        <div className="relative z-10 pointer-events-auto md:hidden max-w-[1200px] mx-auto mt-2.5 rounded-[22px] border border-white/80 dark:border-white/40 bg-gradient-to-b from-white/75 via-white/55 to-white/65 dark:from-[#0C0C12]/78 dark:via-[#0C0C12]/68 dark:to-[#0C0C12]/76 backdrop-blur-2xl backdrop-saturate-[190%] shadow-[0_16px_40px_-10px_rgba(15,23,42,0.24),inset_0_1.5px_1px_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(255,255,255,0.6)] dark:shadow-[0_18px_44px_-10px_rgba(0,0,0,0.72),inset_0_1px_1px_rgba(255,255,255,0.35),inset_0_-1px_1px_rgba(255,255,255,0.16)] px-5 py-3.5 animate-fade-in">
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
            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              onClick={(e) => void handleResumeDownload(e, true)}
              className="mt-2 py-2.5 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#09090B] dark:text-white bg-zinc-100 dark:bg-white/[0.1] border border-zinc-200 dark:border-white/[0.16] rounded-full"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <div className="pt-3 flex items-center gap-3">
              {showThemeSwitch && (
                <div
                  role="group"
                  aria-label="Color theme"
                  className="inline-flex items-center p-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] shrink-0 animate-fade-in"
                >
                  <button
                    type="button"
                    onClick={() => onToggleTheme('dark')}
                    aria-label="Dark mode"
                    aria-pressed={theme === 'dark'}
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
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
                    className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors cursor-pointer ${
                      theme === 'light'
                        ? 'bg-[#09090B] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]'
                        : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                  </button>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="flex-1 py-3 px-4 text-sm font-semibold text-white bg-[#09090B] dark:bg-[#F4F4F5] dark:text-[#09090B] rounded-full"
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
