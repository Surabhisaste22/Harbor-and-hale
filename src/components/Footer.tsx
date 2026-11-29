import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { SERVICE_AREAS } from '../data/areas';
import { SERVICES } from '../data/services';

export function Footer() {
  const featuredServices = SERVICES.slice(0, 8);

  return (
    <footer className="bg-[#12263F] text-[#E6ECF2] border-t border-[#E6ECF2]/15 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <span className="ribbon-badge mb-3">Since 1981</span>
              <p className="font-serif text-2xl font-bold text-[#F7F3EA]">
                {BUSINESS_INFO.name}
              </p>
              <p className="mt-2 text-sm text-[#E6ECF2]/90 leading-relaxed">
                Three generations of Springfield craftsmen keeping Ozarks homes warm in January, cool in July, and leak-free every day in between.
              </p>
            </div>

            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8382E] shrink-0" aria-hidden="true" />
                <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#F7F3EA] hover:underline">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B8382E] shrink-0" aria-hidden="true" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white underline-offset-2 hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.licensePlaceholder}</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#facebook-concept"
                aria-label="Harbor & Hale Facebook (Concept Link)"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-sm bg-white/10 hover:bg-[#B8382E] flex items-center justify-center text-[#F7F3EA] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.3.2-.5.5-.5z" />
                </svg>
              </a>
              <a
                href="#instagram-concept"
                aria-label="Harbor & Hale Instagram (Concept Link)"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-sm bg-white/10 hover:bg-[#B8382E] flex items-center justify-center text-[#F7F3EA] transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#linkedin-concept"
                aria-label="Harbor & Hale LinkedIn (Concept Link)"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-sm bg-white/10 hover:bg-[#B8382E] flex items-center justify-center text-[#F7F3EA] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 8.5A1.5 1.5 0 1 1 6.5 5a1.5 1.5 0 0 1 0 3.5zM5 10h3v9H5v-9zm5 0h2.8v1.2h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.7V19h-3v-4.1c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V19h-3v-9z" />
                </svg>
              </a>
              <a
                href="#youtube-concept"
                aria-label="Harbor & Hale YouTube (Concept Link)"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-sm bg-white/10 hover:bg-[#B8382E] flex items-center justify-center text-[#F7F3EA] transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-bold text-[#F7F3EA] pb-2 mb-3 border-b border-[#E6ECF2]/15">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm">
              {featuredServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-white hover:underline underline-offset-2">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/emergency-service" className="font-semibold text-[#F7F3EA] hover:underline">
                  24/7 Emergency Service
                </Link>
              </li>
              <li>
                <Link to="/services" className="font-semibold text-[#E6ECF2] hover:text-white">
                  All 14 Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-bold text-[#F7F3EA] pb-2 mb-3 border-b border-[#E6ECF2]/15">
              Service Areas
            </h3>
            <ul className="space-y-2 text-sm">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link to={`/areas/${area.slug}`} className="hover:text-white hover:underline underline-offset-2">
                    {area.town}, {area.state}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-bold text-[#F7F3EA] pb-2 mb-3 border-b border-[#E6ECF2]/15">
              Company &amp; Resources
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-sm">
              <li><Link to="/about" className="hover:text-white hover:underline">About Harbor &amp; Hale</Link></li>
              <li><Link to="/team" className="hover:text-white hover:underline">Meet the Team</Link></li>
              <li><Link to="/harbor-club" className="hover:text-white hover:underline">Harbor Club Membership</Link></li>
              <li><Link to="/coupons" className="hover:text-white hover:underline">Special Coupons</Link></li>
              <li><Link to="/financing" className="hover:text-white hover:underline">Financing Options</Link></li>
              <li><Link to="/projects" className="hover:text-white hover:underline">Recent Projects</Link></li>
              <li><Link to="/reviews" className="hover:text-white hover:underline">Customer Reviews</Link></li>
              <li><Link to="/blog" className="hover:text-white hover:underline">Homeowner Blog</Link></li>
              <li><Link to="/faq" className="hover:text-white hover:underline">Common FAQs</Link></li>
              <li><Link to="/schedule" className="font-semibold text-[#F7F3EA] hover:underline">Schedule Service</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Concept Design Notice */}
        <div className="mt-12 pt-6 border-t border-[#E6ECF2]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E6ECF2]/80">
          <div className="space-y-1">
            <p className="font-semibold text-[#F7F3EA]">
              Concept design — Fictional trade business showcase for Harbor &amp; Hale Heating, Cooling &amp; Plumbing (Springfield, MO).
            </p>
            <p>© {new Date().getFullYear()} Harbor &amp; Hale Heating, Cooling &amp; Plumbing. Concept sample website.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy" className="hover:text-white underline underline-offset-2">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white underline underline-offset-2">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
