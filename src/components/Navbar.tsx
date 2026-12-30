import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AANGAN_CONTACT, NAV_LINKS } from '../data/aanganData';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#161616]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#161616]/90 via-[#161616]/55 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-8 px-6 md:px-10 py-5">
        <a
          href="#home"
          className="font-serif text-[26px] leading-none text-[#c0b153] tracking-wide whitespace-nowrap shrink-0 hover:text-[#d6c86b] transition-colors"
        >
          {AANGAN_CONTACT.brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[15px] font-medium text-[#f5f4ef]/90 whitespace-nowrap shrink-0 transition-colors hover:text-[#c0b153] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#c0b153] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center border border-white/25 text-[#f5f4ef] hover:border-[#c0b153] hover:text-[#c0b153] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#161616]/98 px-6 pb-6 pt-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-base font-medium text-[#f5f4ef] border-b border-white/5 hover:text-[#c0b153] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
