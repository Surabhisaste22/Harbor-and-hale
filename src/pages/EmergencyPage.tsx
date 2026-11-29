import { AlertTriangle, Clock, Droplets, Flame, Phone, Power, ShieldAlert } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { StepsTimeline } from '../components/StepsTimeline';
import { CTABand } from '../components/CTABand';
import { BUSINESS_INFO } from '../data/content';

const EMERGENCY_TRIGGERS = [
  {
    icon: Droplets,
    title: 'Active Water Leaks & Burst Pipes',
    desc: 'Spraying supply lines, leaking basement water heaters, or ceiling drips spreading fast.',
  },
  {
    icon: AlertTriangle,
    title: 'Main Sewer Line Backups',
    desc: 'Wastewater backing up into floor drains, tubs, or downstairs toilets across the home.',
  },
  {
    icon: Flame,
    title: 'Zero Heat During Freezing Weather',
    desc: 'Furnace or heat pump failures when Ozarks temperatures drop toward or below freezing.',
  },
  {
    icon: ShieldAlert,
    title: 'Extreme Summer No-AC Households',
    desc: 'Cooling outages during 95°F+ heat waves—especially with infants, seniors, or medical needs.',
  },
];

const RESPONSE_STEPS = [
  {
    title: 'Speak to Local On-Call Dispatch',
    description:
      'Day or night, our Springfield on-call coordinator takes your call, logs your symptom, and shares immediate shutoff guidance.',
  },
  {
    title: 'Stocked Van Dispatched Promptly',
    description:
      'Most Springfield, Nixa, and Ozark emergency calls see arrival within 60–120 minutes depending on weather volume.',
  },
  {
    title: 'Stabilize & Quote Upfront',
    description:
      'First we stop active water or safety hazards, then we present clear flat-rate repair options before starting permanent work.',
  },
  {
    title: 'Clean Testing & Follow-Up',
    description:
      'We verify pressure, heating, or cooling stability—and Harbor Club Plus/Complete members pay zero after-hours dispatch fees.',
  },
];

export function EmergencyPage() {
  return (
    <>
      <PageHead
        title="24/7 Emergency Plumbing & HVAC Service in Springfield, MO"
        description="Immediate 24/7 emergency plumbing, heating, and AC dispatch in Springfield, MO. Call (417) 555-0178 and read safe shutoff valve and breaker tips while you wait."
      />

      <Breadcrumb items={[{ label: '24/7 Emergency Service' }]} />

      <section className="bg-[#12263F] text-[#F7F3EA] border-b-4 border-[#B8382E] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-4">24/7 Live On-Call Dispatch</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#F7F3EA] leading-tight max-w-3xl">
            24/7 Emergency Heating, Cooling &amp; Plumbing Response
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E6ECF2] max-w-2xl leading-relaxed">
            Pipes freeze at midnight and furnaces quit on Sunday mornings. When an urgent failure hits your home, call our local Springfield emergency line directly for rapid dispatch and calm guidance while we are on the way.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-[#B8382E] px-6 py-4 text-base font-bold text-[#F7F3EA] hover:brightness-90 transition-colors shadow-sm"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Call Emergency Dispatch: {BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-[#E6ECF2]/90">
            Smell natural gas or rotten eggs? Leave the home immediately without flipping light switches and call 911 or City Utilities / Spire gas emergency before calling us.
          </p>
        </div>
      </section>

      {/* What Counts as an Emergency */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
          What Counts as an Emergency?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EMERGENCY_TRIGGERS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white border border-[#12263F]/15 rounded-sm p-6 shadow-sm">
                <div className="w-10 h-10 rounded-sm bg-[#B8382E]/10 text-[#B8382E] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#12263F]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#1F2937] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* What to Do While Waiting: Shutoff Valve & Breaker Tips */}
      <section className="bg-[#E6ECF2] border-y border-[#12263F]/15 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
            What to Do While You Wait for Our Truck
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#B8382E] font-serif text-xl font-bold mb-3">
                <Droplets className="w-5 h-5" aria-hidden="true" />
                <h3>Plumbing Shut-Off Valve Tips</h3>
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-[#1F2937]">
                <li>
                  <strong className="text-[#12263F]">Toilet or Sink Leak:</strong> Turn the small oval or quarter-turn angle-stop valve behind the toilet or inside the vanity clockwise (righty-tighty) to stop water at that single fixture.
                </li>
                <li>
                  <strong className="text-[#12263F]">Water Heater Leak:</strong> Close the cold-water shutoff valve directly above the tank, turn gas control to Pilot/Off (or flip the electric water heater breaker Off), and hook a garden hose to the drain valve if needed.
                </li>
                <li>
                  <strong className="text-[#12263F]">Burst Pipe / Main Leak:</strong> Close your home’s main water shutoff valve (usually along the front foundation wall in the basement, crawlspace entry, or garage utility wall) and open a lowest-floor faucet to drain residual pressure.
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#12263F]/20 rounded-sm p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#12263F] font-serif text-xl font-bold mb-3">
                <Power className="w-5 h-5 text-[#B8382E]" aria-hidden="true" />
                <h3>HVAC Breaker &amp; Safety Tips</h3>
              </div>
              <ul className="space-y-3 text-sm sm:text-base text-[#1F2937]">
                <li>
                  <strong className="text-[#12263F]">Iced AC Pipes:</strong> If you see frost on indoor or outdoor copper lines, switch the thermostat to Off and Fan to On so ice melts cleanly before our technician arrives.
                </li>
                <li>
                  <strong className="text-[#12263F]">Tripped Breaker Rule:</strong> If a furnace or outdoor AC breaker has tripped once, you may reset it one time. If it immediately trips again or you smell burnt wiring, leave it Off—repeated resets damage compressors and boards.
                </li>
                <li>
                  <strong className="text-[#12263F]">Furnace Switch &amp; Filter:</strong> Verify the wall toggle switch near your furnace (looks like a light switch) was not bumped off and check whether a clogged filter triggered a limit reset.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Response Expectations */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B8382E] mb-2">
          <Clock className="w-4 h-4" aria-hidden="true" />
          <span>Response Expectations</span>
        </div>
        <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
          How Our 24/7 Dispatch Works
        </h2>
        <StepsTimeline steps={RESPONSE_STEPS} columns={4} />
      </section>

      <CTABand />
    </>
  );
}
