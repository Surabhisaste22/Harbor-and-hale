import { ReactNode, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, Phone } from 'lucide-react';
import { Header } from './Header';
import { Footer } from './Footer';
import { BUSINESS_INFO } from '../data/content';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1F2937]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#12263F] focus:text-[#F7F3EA] focus:px-4 focus:py-2 focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#12263F] border-t-2 border-[#B8382E] shadow-lg grid grid-cols-2">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold text-[#F7F3EA] border-r border-[#E6ECF2]/20 active:bg-white/10"
        >
          <Phone className="w-4 h-4 text-[#B8382E]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link
          to="/schedule"
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-bold bg-[#B8382E] text-[#F7F3EA] active:brightness-90"
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span>Free Estimate</span>
        </Link>
      </div>
    </div>
  );
}
