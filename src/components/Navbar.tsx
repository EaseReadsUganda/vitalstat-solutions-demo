import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Mail, Menu, X } from 'lucide-react';
import { DashboardTabKey, FOCUS_AREA_NAV, SERVICES, ServiceItem } from '../data/siteData';

interface NavbarProps {
  onJumpToContact: () => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectFocusArea: (tab: DashboardTabKey) => void;
}

export function BrandLogoMark({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const isLight = variant === 'light';
  return (
    <span
      className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full shrink-0 transition-transform duration-200 group-hover:scale-105 ${
        isLight ? 'bg-white text-[#075C5C]' : 'bg-[#171E1E] text-white'
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none">
        <path
          d="M6.5 8.5L14 21L21.5 8.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="8.2" r="1.8" fill={isLight ? '#0A8585' : '#43C6C6'} />
      </svg>
    </span>
  );
}

export function Navbar({ onJumpToContact, onSelectService, onSelectFocusArea }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'focus' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    // Allow body overflow to unlock before scrolling on mobile
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled || mobileOpen
            ? 'bg-[#EDF7F7]/96 backdrop-blur-md border-b border-[#0A8585]/12 shadow-[0_2px_16px_rgba(10,133,133,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[70px] sm:h-[74px] max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8">
          {/* Zone 1: Brand mark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2 rounded-full"
            aria-label="VitalStat Solutions Home"
          >
            <BrandLogoMark />
            <span className="font-display text-[15px] sm:text-[15.5px] font-bold tracking-tight text-[#1C2323]">
              VitalStat Solutions
            </span>
          </a>

          {/* Zone 2: Center navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#2A3737]">
            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
                aria-expanded={openMenu === 'services'}
                className="inline-flex items-center gap-1.5 py-2 text-[#2A3737] hover:text-[#0A8585] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] rounded-md"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#5C6B6B] transition-transform duration-200 ${
                    openMenu === 'services' ? 'rotate-180 text-[#0A8585]' : ''
                  }`}
                />
              </button>

              {openMenu === 'services' && (
                <div className="absolute left-1/2 top-full mt-2 w-[330px] -translate-x-1/2 rounded-2xl border border-[#D4E6E6] bg-white p-2.5 shadow-[0_18px_40px_rgba(12,68,68,0.12)]">
                  {SERVICES.slice(0, 3).map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        scrollToSection('services');
                        onSelectService(service);
                      }}
                      className="flex w-full flex-col items-start rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF6F6] cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#1C2323]">{service.title}</span>
                      <span className="mt-0.5 line-clamp-1 text-xs text-[#607070]">
                        {service.description}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Focus Areas Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'focus' ? null : 'focus')}
                aria-expanded={openMenu === 'focus'}
                className="inline-flex items-center gap-1.5 py-2 text-[#2A3737] hover:text-[#0A8585] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] rounded-md"
              >
                <span>Focus Areas</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#5C6B6B] transition-transform duration-200 ${
                    openMenu === 'focus' ? 'rotate-180 text-[#0A8585]' : ''
                  }`}
                />
              </button>

              {openMenu === 'focus' && (
                <div className="absolute left-1/2 top-full mt-2 w-[315px] -translate-x-1/2 rounded-2xl border border-[#D4E6E6] bg-white p-2.5 shadow-[0_18px_40px_rgba(12,68,68,0.12)]">
                  {FOCUS_AREA_NAV.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectFocusArea(area.dashboardTab);
                        scrollToSection('solutions');
                      }}
                      className="flex w-full flex-col items-start rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[#EFF6F6] cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[#1C2323]">{area.name}</span>
                      <span className="mt-0.5 text-xs text-[#607070]">{area.summary}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('process');
              }}
              className="py-2 text-[#2A3737] hover:text-[#0A8585] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] rounded-md"
            >
              Process
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="py-2 text-[#2A3737] hover:text-[#0A8585] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] rounded-md"
            >
              About
            </a>
          </nav>

          {/* Zone 3: Single primary CTA + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpToContact}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#0A8585] px-6 py-2.5 text-sm font-medium text-white shadow-[0_6px_16px_rgba(10,133,133,0.22)] transition-all duration-200 hover:bg-[#076E6E] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585] focus-visible:ring-offset-2"
            >
              Contact Us
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CBE0E0] bg-white/90 text-[#1C2323] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8585]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Fixed Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-0 top-[70px] z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0C2626]/45 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <nav className="relative max-h-[calc(100vh-70px)] overflow-y-auto border-b border-[#D4E6E6] bg-white px-4 pb-6 pt-3 shadow-[0_20px_48px_rgba(8,52,52,0.22)]">
            <div className="flex flex-col gap-1">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                Services
              </a>
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('solutions');
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                Analytical Approach
              </a>
              <a
                href="#process"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('process');
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                How We Work
              </a>
              <a
                href="#focus-areas"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('focus-areas');
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                Focus Areas
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('about');
                }}
                className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                About &amp; Founder
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="mt-3 flex min-h-[46px] items-center justify-center rounded-full bg-[#0A8585] px-5 py-3 text-center text-sm font-semibold text-white hover:bg-[#076E6E]"
              >
                Contact Us
              </a>
              <a
                href="mailto:nixsonayena@gmail.com?subject=VitalStat%20Solutions%20Inquiry"
                onClick={() => setMobileOpen(false)}
                className="mt-1.5 flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#CBE0E0] bg-[#FAFDFD] px-5 py-2.5 text-sm font-medium text-[#1C2323] hover:bg-[#EFF6F6]"
              >
                <Mail className="h-4 w-4 text-[#0A8585]" />
                <span>nixsonayena@gmail.com</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
