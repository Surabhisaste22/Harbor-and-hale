import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export function Breadcrumb({ items, dark = false }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`border-b ${
        dark
          ? 'bg-[#12263F] border-[#E6ECF2]/15 text-[#E6ECF2]'
          : 'bg-[#E6ECF2]/70 border-[#12263F]/10 text-[#1F2937]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className={`inline-flex items-center gap-1 font-medium transition-colors ${
                dark ? 'text-[#E6ECF2] hover:text-white' : 'text-[#12263F] hover:text-[#B8382E]'
              }`}
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className={`w-3.5 h-3.5 ${dark ? 'text-[#E6ECF2]/60' : 'text-[#12263F]/50'}`}
                  aria-hidden="true"
                />
                {item.to && !isLast ? (
                  <Link
                    to={item.to}
                    className={`font-medium transition-colors ${
                      dark ? 'text-[#E6ECF2] hover:text-white' : 'text-[#12263F] hover:text-[#B8382E]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={`font-semibold ${dark ? 'text-[#F7F3EA]' : 'text-[#B8382E]'}`}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
