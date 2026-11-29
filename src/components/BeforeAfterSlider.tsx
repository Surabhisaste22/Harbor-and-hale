import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  beforeAlt,
  afterImage,
  afterAlt,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="bg-white border border-[#12263F]/20 rounded-sm p-3 sm:p-4 shadow-sm">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm select-none bg-[#E6ECF2]">
        <img
          src={afterImage}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            className="absolute inset-0 w-full h-full object-cover filter grayscale-[35%] contrast-95"
          />
        </div>

        <span className="absolute top-3 left-3 z-10 bg-[#12263F]/90 text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 z-10 bg-[#B8382E]/95 text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
          {afterLabel}
        </span>

        <div
          className="absolute top-0 bottom-0 z-10 w-0.5 bg-[#F7F3EA] shadow"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#12263F] border-2 border-[#F7F3EA] text-[#F7F3EA] flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label="Before and after project comparison slider"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between text-xs text-[#1F2937]/80 px-1">
        <span>Drag or use arrow keys to compare before and after ({position}%)</span>
        <button
          type="button"
          onClick={() => setPosition(50)}
          className="font-semibold text-[#12263F] hover:text-[#B8382E] underline underline-offset-2"
        >
          Reset 50/50
        </button>
      </div>
    </div>
  );
}
