import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarCheck,
  ChevronDown,
  Clock,
  Droplets,
  Flame,
  Menu,
  Phone,
  ShieldAlert,
  Snowflake,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { SERVICE_AREAS } from '../data/areas';
import { getServicesByTrade } from '../data/services';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState<'services' | 'areas' | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<'services' | 'areas' | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDesktopMenu(null);
  }, [location.pathname, location.search]);

  const plumbingServices = getServicesByTrade('Plumbing');
  const heatingServices = getServicesByTrade('Heating');
  const coolingServices = getServicesByTrade('Cooling');

  return (
    <header className="sticky top-0 z-40 bg-[#F7F3EA] border-b border-[#12263F]/15 shadow-sm">
      {/* Top Heritage & 24/7 Utility Strip */}
      <div className="bg-[#12263F] text-[#F7F3EA] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="ribbon-badge">Since 1981</span>
            <span className="hidden sm:inline text-[#E6ECF2]">
              Family-Owned in Springfield, MO • 1420 E Sunshine St
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/emergency-service"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F7F3EA] hover:text-[#E6ECF2] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#B8382E] animate-pulse" aria-hidden="true" />
              <span>24/7 Emergency Service</span>
            </Link>
            <span className="hidden md:inline-flex items-center gap-1 text-[#E6ECF2]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              Same-Day Dispatch Available
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-sm bg-[#12263F] text-[#F7F3EA] flex items-center justify-center border-2 border-[#B8382E] shadow-sm">
              <svg
                viewBox="0 0 36 36"
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M5 17L18 6l13 11" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 15v14h18V15" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 13v11M13 21c0 3 2.2 4.5 5 4.5s5-1.5 5-4.5" stroke="#B8382E" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-black text-[#12263F] leading-none group-hover:text-[#B8382E] transition-colors">
                Harbor &amp; Hale
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#1F2937]/80 mt-0.5">
                Heating • Cooling • Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopMenu('services')}
              onMouseLeave={() => setDesktopMenu(null)}
            >
              <button
                type="button"
                aria-expanded={desktopMenu === 'services'}
                onClick={() => setDesktopMenu(desktopMenu === 'services' ? null : 'services')}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {desktopMenu === 'services' && (
                <div className="absolute left-0 top-full w-[680px] bg-white border border-[#12263F]/20 rounded-sm shadow-xl p-6 grid grid-cols-3 gap-6 z-50">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8382E] pb-2 mb-2 border-b border-[#12263F]/10">
                      <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Plumbing</span>
                    </div>
                    <ul className="space-y-1.5">
                      {plumbingServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            className="block text-sm font-medium text-[#1F2937] hover:text-[#B8382E] py-0.5"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8382E] pb-2 mb-2 border-b border-[#12263F]/10">
                      <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Heating</span>
                    </div>
                    <ul className="space-y-1.5">
                      {heatingServices.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/services/${s.slug}`}
                            className="block text-sm font-medium text-[#1F2937] hover:text-[#B8382E] py-0.5"
                          >
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8382E] pb-2 mb-2 border-b border-[#12263F]/10">
                        <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Cooling</span>
                      </div>
                      <ul className="space-y-1.5">
                        {coolingServices.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/services/${s.slug}`}
                              className="block text-sm font-medium text-[#1F2937] hover:text-[#B8382E] py-0.5"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#12263F]/10 space-y-1.5">
                      <Link
                        to="/emergency-service"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8382E] hover:text-[#12263F]"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>24/7 Emergency Service</span>
                      </Link>
                      <Link
                        to="/services"
                        className="block text-xs font-bold text-[#12263F] hover:text-[#B8382E]"
                      >
                        View All 14 Services →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Service Areas Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopMenu('areas')}
              onMouseLeave={() => setDesktopMenu(null)}
            >
              <button
                type="button"
                aria-expanded={desktopMenu === 'areas'}
                onClick={() => setDesktopMenu(desktopMenu === 'areas' ? null : 'areas')}
                className="inline-flex items-center gap-1 px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
              >
                <span>Service Areas</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {desktopMenu === 'areas' && (
                <div className="absolute left-0 top-full w-72 bg-white border border-[#12263F]/20 rounded-sm shadow-xl p-5 z-50">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B8382E] pb-2 mb-2 border-b border-[#12263F]/10">
                    Greater Springfield &amp; Ozarks
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {SERVICE_AREAS.map((area) => (
                      <li key={area.slug}>
                        <Link
                          to={`/areas/${area.slug}`}
                          className="flex items-center justify-between text-sm font-medium text-[#1F2937] hover:text-[#B8382E] py-1"
                        >
                          <span>
                            {area.town}, {area.state}
                          </span>
                          <span className="text-xs text-[#1F2937]/60">{area.zipCodes.split(',')[0]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 pt-2.5 border-t border-[#12263F]/10">
                    <Link
                      to="/areas"
                      className="text-xs font-bold text-[#12263F] hover:text-[#B8382E]"
                    >
                      All Service Areas →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/projects"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              Projects
            </Link>
            <Link
              to="/harbor-club"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              Harbor Club
            </Link>
            <Link
              to="/coupons"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              Coupons
            </Link>
            <Link
              to="/reviews"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              Reviews
            </Link>
            <Link
              to="/about"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Click-to-Call + CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12263F] hover:text-[#B8382E] transition-colors px-2 py-1"
            >
              <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <Link
              to="/schedule"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#B8382E] px-4 py-2.5 text-sm font-bold text-[#F7F3EA] shadow-sm hover:brightness-90 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>Schedule Service</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-sm border border-[#12263F]/20 text-[#12263F] bg-white hover:bg-[#E6ECF2]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#12263F]/15 max-h-[75vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-2">
            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'services'}
                onClick={() => setMobileSubmenu(mobileSubmenu === 'services' ? null : 'services')}
                className="w-full flex items-center justify-between py-2.5 px-2 font-serif font-bold text-[#12263F] border-b border-[#12263F]/10"
              >
                <span>Services (Plumbing, Heating, Cooling)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSubmenu === 'services' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileSubmenu === 'services' && (
                <div className="pl-3 py-2 space-y-3 bg-[#F7F3EA]/60">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B8382E] mb-1">Plumbing</p>
                    <ul className="space-y-1">
                      {plumbingServices.map((s) => (
                        <li key={s.slug}>
                          <Link to={`/services/${s.slug}`} className="block py-1 text-sm text-[#1F2937]">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B8382E] mb-1">Heating</p>
                    <ul className="space-y-1">
                      {heatingServices.map((s) => (
                        <li key={s.slug}>
                          <Link to={`/services/${s.slug}`} className="block py-1 text-sm text-[#1F2937]">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B8382E] mb-1">Cooling</p>
                    <ul className="space-y-1">
                      {coolingServices.map((s) => (
                        <li key={s.slug}>
                          <Link to={`/services/${s.slug}`} className="block py-1 text-sm text-[#1F2937]">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link to="/emergency-service" className="block py-1 text-sm font-bold text-[#B8382E]">
                    24/7 Emergency Service
                  </Link>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileSubmenu === 'areas'}
                onClick={() => setMobileSubmenu(mobileSubmenu === 'areas' ? null : 'areas')}
                className="w-full flex items-center justify-between py-2.5 px-2 font-serif font-bold text-[#12263F] border-b border-[#12263F]/10"
              >
                <span>Service Areas (8 Ozarks Towns)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${mobileSubmenu === 'areas' ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileSubmenu === 'areas' && (
                <ul className="pl-3 py-2 grid grid-cols-2 gap-1 bg-[#F7F3EA]/60">
                  {SERVICE_AREAS.map((area) => (
                    <li key={area.slug}>
                      <Link to={`/areas/${area.slug}`} className="block py-1 text-sm text-[#1F2937]">
                        {area.town}, {area.state}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-sm font-semibold">
              <Link to="/projects" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Projects</Link>
              <Link to="/harbor-club" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Harbor Club</Link>
              <Link to="/coupons" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Coupons</Link>
              <Link to="/reviews" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Reviews</Link>
              <Link to="/financing" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Financing</Link>
              <Link to="/about" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">About Us</Link>
              <Link to="/team" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Meet the Team</Link>
              <Link to="/blog" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Blog &amp; Guides</Link>
              <Link to="/faq" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">FAQ</Link>
              <Link to="/contact" className="py-2 px-2 text-[#12263F] hover:text-[#B8382E]">Contact</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
