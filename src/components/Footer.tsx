import { useState, type FormEvent } from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { AANGAN_CONTACT, NAV_LINKS } from '../data/aanganData';
import { validateEmailSignup } from '../utils/restaurantLogic';

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmedEmail, setConfirmedEmail] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateEmailSignup(email);
    if (!result.valid || !result.email) {
      setError(result.error ?? 'Please enter a valid email.');
      setConfirmedEmail('');
      return;
    }

    setError('');
    setConfirmedEmail(result.email);
    setEmail('');
  };

  return (
    <footer className="w-full border-t border-white/10 bg-[#141414] pt-16 pb-10">
      <div className="mx-auto max-w-[1220px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8 items-start">
          {/* Column 1: Links */}
          <div className="md:col-span-3">
            <ul className="space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#e0ddd3] hover:text-[#c0b153] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Email signup */}
          <div className="md:col-span-5 md:text-center">
            <p className="text-[15px] text-[#e0ddd3]">
              Join our mailing list for updates.
            </p>
            <p className="mt-1 text-[14px] text-[#b8b5aa]">
              Get seasonal menus &amp; evening event notes.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 flex flex-col sm:flex-row items-stretch justify-center gap-0 max-w-[440px] md:mx-auto"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                  if (confirmedEmail) setConfirmedEmail('');
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'footer-email-error' : undefined}
                className="flex-1 border border-white/35 bg-transparent px-4 py-2.5 text-[14px] text-[#f5f4ef] placeholder:text-[#9c998e] focus:border-[#c0b153] focus:outline-none"
              />
              <button
                type="submit"
                className="border border-white bg-[#f5f4ef] px-7 py-2.5 text-[14px] font-semibold text-[#161616] transition-colors hover:border-[#c0b153] hover:bg-[#c0b153] cursor-pointer whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>

            {error && (
              <p
                id="footer-email-error"
                role="alert"
                className="mt-2.5 text-xs text-[#f09b90]"
              >
                {error}
              </p>
            )}

            {confirmedEmail && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2.5 text-xs text-[#c0b153]"
              >
                Demo signup noted for {confirmedEmail} — nothing is sent or saved.
              </p>
            )}
          </div>

          {/* Column 3: Contacts + Social Icons */}
          <div className="md:col-span-4 md:text-right">
            <h3 className="font-serif text-[20px] text-[#f5f4ef]">Contacts:</h3>
            <div className="mt-3 space-y-1.5 text-[14px] text-[#c8c5ba]">
              <p className="tabular-nums">{AANGAN_CONTACT.phone}</p>
              <p>{AANGAN_CONTACT.address}</p>
              <p>
                <a
                  href={`mailto:${AANGAN_CONTACT.email}`}
                  className="hover:text-[#c0b153] transition-colors"
                >
                  {AANGAN_CONTACT.email}
                </a>
              </p>
            </div>

            <div className="mt-5 flex items-center gap-4 md:justify-end">
              <a
                href="#home"
                aria-label="Aangan on Instagram (demo link)"
                className="text-[#c8c5ba] hover:text-[#c0b153] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#home"
                aria-label="Aangan on Facebook (demo link)"
                className="text-[#c8c5ba] hover:text-[#c0b153] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#home"
                aria-label="Aangan on Twitter (demo link)"
                className="text-[#c8c5ba] hover:text-[#c0b153] transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Demo Note */}
        <div className="mt-14 border-t border-white/[0.08] pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#9e9b90]">
          <p className="font-serif text-[#c0b153] tracking-wide">
            {AANGAN_CONTACT.brand}
          </p>
          <p>
            Demo website — sample content only; forms do not send or save data.
          </p>
        </div>
      </div>
    </footer>
  );
}
