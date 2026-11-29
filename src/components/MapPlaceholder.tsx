import { MapPin, Navigation } from 'lucide-react';

interface MapPlaceholderProps {
  title: string;
  subtitle: string;
  coordinatesLabel?: string;
  neighborhoods?: string[];
}

export function MapPlaceholder({
  title,
  subtitle,
  coordinatesLabel = '1420 E Sunshine St, Springfield, MO 65804',
  neighborhoods = [],
}: MapPlaceholderProps) {
  return (
    <div className="bg-[#E6ECF2] border border-[#12263F]/20 rounded-sm overflow-hidden shadow-sm">
      <div className="relative h-64 sm:h-72 bg-[#E6ECF2] p-6 flex flex-col justify-between overflow-hidden">
        {/* Subtle stylized road grid lines */}
        <svg
          className="absolute inset-0 w-full h-full text-[#12263F]/10 pointer-events-none"
          aria-hidden="true"
          viewBox="0 0 600 300"
          preserveAspectRatio="none"
        >
          <path d="M0 70 H600 M0 155 H600 M0 230 H600 M120 0 V300 M290 0 V300 M460 0 V300" stroke="currentColor" strokeWidth="2" />
          <path d="M40 280 Q260 170 570 40" stroke="#B8382E" strokeOpacity="0.22" strokeWidth="4" fill="none" strokeDasharray="8 6" />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 bg-[#12263F] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
            <Navigation className="w-3.5 h-3.5 text-[#F7F3EA]" aria-hidden="true" />
            Service Map Concept
          </span>
          <span className="bg-white/90 text-[#12263F] text-xs font-semibold px-2.5 py-1 rounded-sm border border-[#12263F]/15">
            {coordinatesLabel}
          </span>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center my-auto">
          <div className="w-12 h-12 rounded-full bg-[#B8382E] text-[#F7F3EA] flex items-center justify-center shadow-md border-2 border-white mb-2">
            <MapPin className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-serif text-lg font-bold text-[#12263F]">{title}</p>
          <p className="text-sm text-[#1F2937] max-w-md">{subtitle}</p>
        </div>

        {neighborhoods.length > 0 && (
          <div className="relative z-10 flex flex-wrap justify-center gap-1.5">
            {neighborhoods.map((n) => (
              <span
                key={n}
                className="bg-white/95 text-[#12263F] text-xs font-semibold px-2.5 py-0.5 rounded-sm border border-[#12263F]/15"
              >
                {n}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
