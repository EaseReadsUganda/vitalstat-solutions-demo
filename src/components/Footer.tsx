import { Mail, MapPin } from 'lucide-react';
import { BrandLogoMark } from './Navbar';

interface FooterProps {
  onOpenContact: (prefill?: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenContact, onOpenLegal }: FooterProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#075C5C] text-white">
      {/* Subtle geometric pixel cluster in bottom-right */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 hidden sm:block select-none"
        aria-hidden="true"
      >
        <div className="relative h-36 w-44">
          <span className="absolute right-0 bottom-0 h-10 w-10 bg-[#0D7474]/60" />
          <span className="absolute right-10 bottom-0 h-10 w-10 bg-[#0B6A6A]/45" />
          <span className="absolute right-0 bottom-10 h-10 w-10 bg-[#0B6A6A]/50" />
          <span className="absolute right-10 bottom-10 h-6 w-6 bg-[#118080]/55" />
          <span className="absolute right-20 bottom-0 h-7 w-7 bg-[#0F7878]/40" />
          <span className="absolute right-6 bottom-24 h-5 w-5 bg-[#118080]/45" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-3"
            >
              <BrandLogoMark variant="light" />
              <span className="font-display text-xl font-bold tracking-tight text-white">
                VitalStat Solutions
              </span>
            </a>

            <p className="mt-4 max-w-[310px] text-sm leading-[1.68] text-teal-100/80">
              Biostatistics, Monitoring &amp; Evaluation, and Public Health Data Analytics for NGOs
              and health programs. Founded by Nixson Ayena.
            </p>

            <div className="mt-5 space-y-2 text-sm text-teal-100/85">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-200 shrink-0" />
                <span>Lira, Northern Uganda</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-200 shrink-0" />
                <a
                  href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  nixsonayena@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-teal-100/75">
              {[
                'Biostatistics',
                'Monitoring & Evaluation',
                'Public Health Data Analytics',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => scrollTo('services')}
                    className="transition-colors hover:text-white cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Overview Column */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Practice
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-teal-100/75">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('solutions')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Approach
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('process')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  How We Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('focus-areas')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Focus Areas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('about')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-teal-100/75">
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  Contact Section
                </button>
              </li>
              <li>
                <a
                  href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                  className="transition-colors hover:text-white"
                >
                  Email Directly
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-teal-100/70">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>&copy; 2026 VitalStat Solutions. All rights reserved.</p>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              ·
            </span>
            <p className="text-teal-100/65">Demo concept by Logicstac Studio</p>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
