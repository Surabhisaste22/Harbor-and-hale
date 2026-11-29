export interface TimelineStep {
  title: string;
  description: string;
}

interface StepsTimelineProps {
  steps: TimelineStep[];
  columns?: 2 | 4;
}

export function StepsTimeline({ steps, columns = 4 }: StepsTimelineProps) {
  const gridClass =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 md:grid-cols-2';

  return (
    <ol className={`grid ${gridClass} gap-6`}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative bg-white border border-[#12263F]/15 rounded-sm p-6 shadow-sm flex flex-col"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#12263F] text-[#F7F3EA] font-serif font-bold text-sm shrink-0">
              {index + 1}
            </span>
            <div className="h-px flex-1 bg-[#12263F]/15" aria-hidden="true" />
          </div>
          <h3 className="font-serif text-lg font-bold text-[#12263F]">{step.title}</h3>
          <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
