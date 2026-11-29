import { useState } from 'react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProjectCard } from '../components/ProjectCard';
import { CTABand } from '../components/CTABand';
import { PROJECTS } from '../data/projects';

export function ProjectsIndexPage() {
  const [selectedTrade, setSelectedTrade] = useState<string>('All');
  const [selectedCity, setSelectedCity] = useState<string>('All');

  const trades = ['All', 'Plumbing', 'Heating', 'Cooling'];
  const cities = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.city)))];

  const filtered = PROJECTS.filter((project) => {
    const matchesTrade = selectedTrade === 'All' || project.trade === selectedTrade;
    const matchesCity = selectedCity === 'All' || project.city === selectedCity;
    return matchesTrade && matchesCity;
  });

  return (
    <>
      <PageHead
        title="Recent Heating, Cooling & Plumbing Projects"
        description="Explore completed furnace, air conditioner, heat pump, tankless water heater, sewer, and repipe projects across Springfield, Nixa, Ozark, Republic, and Battlefield."
      />

      <Breadcrumb items={[{ label: 'Projects' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Proof in the Work</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Recent Ozarks Home Projects
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Every case study below features real local installation details, materials, timelines, and before-and-after comparisons from Springfield-area homes.
          </p>

          {/* Working Filter Chips */}
          <div className="mt-8 space-y-4 bg-white border border-[#12263F]/15 rounded-sm p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] mr-2">
                Filter by Trade:
              </span>
              {trades.map((trade) => (
                <button
                  key={trade}
                  type="button"
                  onClick={() => setSelectedTrade(trade)}
                  className={`px-3.5 py-1.5 rounded-sm text-sm font-bold transition-colors ${
                    selectedTrade === trade
                      ? 'bg-[#B8382E] text-[#F7F3EA]'
                      : 'bg-[#E6ECF2] text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA]'
                  }`}
                >
                  {trade}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#12263F]/10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] mr-2">
                Filter by City:
              </span>
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-3.5 py-1.5 rounded-sm text-sm font-bold transition-colors ${
                    selectedCity === city
                      ? 'bg-[#12263F] text-[#F7F3EA]'
                      : 'bg-[#F7F3EA] border border-[#12263F]/20 text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA]'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#12263F]/20 rounded-sm p-10 text-center">
            <p className="font-serif text-xl font-bold text-[#12263F]">
              No projects match that exact trade and city combination.
            </p>
            <p className="mt-2 text-sm text-[#1F2937]">
              Reset the filters below to browse all 6 recent projects across Southwest Missouri.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTrade('All');
                setSelectedCity('All');
              }}
              className="mt-4 rounded-sm bg-[#B8382E] px-5 py-2.5 text-sm font-bold text-[#F7F3EA]"
            >
              Show All Projects
            </button>
          </div>
        )}
      </section>

      <CTABand />
    </>
  );
}
