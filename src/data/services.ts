import { TRADE_PHOTOS } from './photos';

export type TradeType = 'Plumbing' | 'Heating' | 'Cooling';

export interface ServiceOption {
  name: string;
  badge: string;
  description: string;
  pros: string[];
  idealUse: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  trade: TradeType;
  shortDesc: string;
  heroIntro: string;
  calloutNote?: string;
  image: string;
  imageAlt: string;
  whatsIncluded: string[];
  signs: string[];
  process: ServiceProcessStep[];
  options: ServiceOption[];
  costFactors: { factor: string; explanation: string }[];
  faqs: ServiceFAQ[];
  relatedServiceSlugs: string[];
}

export const SERVICES: ServiceItem[] = [
  // ================= PLUMBING (6) =================
  {
    slug: 'water-heaters',
    name: 'Water Heaters',
    trade: 'Plumbing',
    shortDesc: 'Reliable gas, electric, and hybrid tank water heater repairs and same-day replacements sized for Missouri homes.',
    heroIntro:
      'From rumbling basement tanks to leaking garage units, our licensed Springfield plumbers repair and replace residential water heaters with clean, code-compliant craftsmanship. We haul away your old tank and test every valve before we leave.',
    calloutNote: 'Same-day tank replacements stocked locally on East Sunshine St.',
    image: TRADE_PHOTOS.plumberCabinet.url,
    imageAlt: 'Licensed plumber checking copper supply valves and water heater connections',
    whatsIncluded: [
      'Full shut-off valve, supply line, and gas/electrical safety inspection',
      'Draining, disconnecting, and haul-away disposal of your existing tank',
      'New 40- or 50-gallon tank installation with code-required drain pan',
      'Thermal expansion tank installation to protect against street pressure spikes',
      'Brass quarter-turn cold water shut-off valve and sediment trap update',
      'Flue draft verification (gas) or amperage and thermostat calibration (electric)',
      'Temperature-and-pressure (T&P) relief discharge piping check',
    ],
    signs: [
      'Rusty or tea-colored hot water while cold taps run clear',
      'Rumbling, popping, or crackling sounds from mineral sediment buildup',
      'Dampness, rust rings, or active puddles around the tank base',
      'Water heater age exceeding 8 to 12 years',
      'Lukewarm showers or rapidly fluctuating hot water temperature',
    ],
    process: [
      {
        title: 'Inspect & Size Honestly',
        description:
          'We check whether a simple thermostat, element, or thermocouple repair can save your unit—or size the right replacement for your bathrooms and household.',
      },
      {
        title: 'Upfront Flat-Rate Quote',
        description:
          'You see all tank, valve, venting, and expansion-tank options with clear upfront pricing before we drain a single gallon.',
      },
      {
        title: 'Clean Code-Compliant Install',
        description:
          'Drop cloths protect your stairs and hallways while we remove the old tank, solder or press neat copper headers, and update shut-off valves.',
      },
      {
        title: 'Purge, Test & Walkthrough',
        description:
          'We purge air from every faucet, verify leak-free joints, check flue draft or heating amps, and label your main shutoff clearly.',
      },
    ],
    options: [
      {
        name: '40/50-Gallon Standard Tank',
        badge: 'Classic Value',
        description: 'Dependable atmospheric gas or dual-element electric storage water heater.',
        pros: ['Lowest upfront investment', 'Simple, proven parts availability', 'Fits most standard closets and basements'],
        idealUse: 'Households of 1–4 people replacing a like-for-like unit.',
      },
      {
        name: 'Condensing Tankless System',
        badge: 'Endless Hot Water',
        description: 'Wall-mounted high-efficiency unit that heats water only when a tap opens.',
        pros: ['Continuous hot water for back-to-back showers', 'Frees up closet or garage floor space', '15–20 year expected lifespan'],
        idealUse: 'Busy families, soaking tubs, and homeowners staying long-term.',
      },
      {
        name: 'Hybrid Heat-Pump Tank',
        badge: 'Ultra-Low Electric',
        description: 'Uses heat-pump air capture instead of resistance coils for up to 3x efficiency.',
        pros: ['Cuts electric water-heating kWh sharply', 'Dehumidifies surrounding basement or garage', 'Built-in backup electric elements'],
        idealUse: 'All-electric homes with roomy basements or garages.',
      },
    ],
    costFactors: [
      {
        factor: 'Tank Capacity & Recovery Rate',
        explanation: 'Moving from a 40-gallon to a 50-gallon or tall/short footprint changes equipment cost and framing requirements.',
      },
      {
        factor: 'Fuel Type (Gas vs. Electric vs. Hybrid)',
        explanation: 'Gas atmospheric, power-vent, and electric models require different safety controls, electrical wiring, or gas sediment traps.',
      },
      {
        factor: 'Venting & Flue Updates',
        explanation: 'Older galvanized B-venting that has corroded or fails pitch standards may need fresh double-wall venting or PVC runs.',
      },
      {
        factor: 'Code Upgrades & Expansion Tanks',
        explanation: 'Current Springfield and regional codes often require thermal expansion tanks, drip pans, and vacuum relief valves on closed systems.',
      },
      {
        factor: 'Municipal Permits & Access',
        explanation: 'Tight attic hatches, crawlspace installations, and local plumbing permit fees affect total labor time—always included upfront in your free estimate.',
      },
    ],
    faqs: [
      {
        question: 'Can you repair my water heater instead of replacing it?',
        answer:
          'Yes. If the steel tank itself is not leaking and is under 8–10 years old, replacing a failed heating element, thermostat, gas control valve, or igniter often restores reliable hot water.',
      },
      {
        question: 'How long does a standard water heater replacement take?',
        answer:
          'Most straightforward 40- or 50-gallon tank swaps in Springfield are completed in 2 to 4 hours, including draining, haul-away, code updates, and full pressure testing.',
      },
      {
        question: 'Why do I need a thermal expansion tank?',
        answer:
          'When homes have a pressure-reducing valve or backflow check valve, expanding heated water has nowhere to go. A small expansion tank absorbs that pressure spike so your tank seams and faucet cartridges do not wear out early.',
      },
      {
        question: 'Does Springfield hard water shorten water heater life?',
        answer:
          'Yes. Calcium and magnesium settle at the bottom of tanks and coat heating surfaces. Flushing your tank once a year and checking the anode rod adds years of dependable service.',
      },
      {
        question: 'Do you offer free estimates on water heater upgrades?',
        answer:
          'Yes! Call (417) 555-0178 or schedule online for a free replacement estimate with written tank, tankless, and hybrid options.',
      },
    ],
    relatedServiceSlugs: ['tankless-water-heaters', 'leak-detection', 'drain-cleaning'],
  },
  {
    slug: 'tankless-water-heaters',
    name: 'Tankless Water Heaters',
    trade: 'Plumbing',
    shortDesc: 'Space-saving condensing tankless installations, descaling flushes, and flow diagnostics for endless hot water.',
    heroIntro:
      'Stop scheduling showers around a 40-gallon tank. Harbor & Hale sizes, vents, and maintains high-efficiency tankless water heaters engineered for Southwest Missouri’s incoming winter water temperatures.',
    image: TRADE_PHOTOS.kitchenFaucet.url,
    imageAlt: 'Steady hot water flowing cleanly from a kitchen faucet fed by a tankless water heater',
    whatsIncluded: [
      'Peak GPM demand calculation across showers, tubs, and appliances',
      'Gas line BTU load verification or dedicated electric circuit audit',
      'Condensing stainless or PVC two-pipe direct venting',
      'Brass service-isolation flush valve kit installation',
      'Condensate neutralizer cartridge and scale-inhibitor filter',
      'Legacy tank removal and wall-mount structural backing',
    ],
    signs: [
      'Running out of hot water during back-to-back family showers',
      'Cold-water sandwich effect or error codes on an existing tankless display',
      'Visible white mineral scale around fittings or reduced hot tap flow',
      'Desire to reclaim closet, utility room, or basement floor space',
      'An aging 10+ year storage tank you want to upgrade permanently',
    ],
    process: [
      {
        title: 'Calculate Peak Flow Demand',
        description: 'We size BTU output using winter incoming groundwater temperatures (around 45°F in January) so showers stay hot year-round.',
      },
      {
        title: 'Check Gas & Vent Path',
        description: 'We verify gas meter and branch pipe capacity along with the cleanest exterior wall termination path.',
      },
      {
        title: 'Mount & Manifold Plumbing',
        description: 'Your unit is anchored securely with Type-L copper headers, isolation flush valves, and hard-water scale protection.',
      },
      {
        title: 'Multi-Tap Flow Test',
        description: 'We run simultaneous fixtures, confirm steady 120°F output, and teach you how annual descaling keeps warranty coverage intact.',
      },
    ],
    options: [
      {
        name: 'Non-Condensing Tankless',
        badge: '0.82 UEF',
        description: 'Reliable on-demand gas heater suited for garages and exterior vent walls.',
        pros: ['Lower equipment cost than condensing', 'Compact footprint', 'Great single-bath or 2-bath performance'],
        idealUse: 'Smaller Springfield homes with short, straight category-III vent runs.',
      },
      {
        name: 'Condensing Gas Tankless',
        badge: '0.96 UEF Best Seller',
        description: 'Captures exhaust heat with dual heat exchangers and vents cleanly through Schedule 40 PVC.',
        pros: ['Highest gas efficiency', 'Longer PVC venting flexibility', 'Ideal for 3+ bathroom family homes'],
        idealUse: 'Busy multi-bath households replacing an interior or basement tank.',
      },
      {
        name: 'Recirculation-Ready Tankless',
        badge: 'Instant Hot Tap',
        description: 'Includes a built-in recirculation pump for faster hot water at distant master baths.',
        pros: ['Dramatically cuts water wasted waiting for warm-up', 'Programmable timer or smart button', 'Seamless wall-mount integration'],
        idealUse: 'Ranch homes with long plumbing runs from garage to master suite.',
      },
    ],
    costFactors: [
      { factor: 'Flow Capacity (GPM)', explanation: 'Higher BTU units that serve 3–4 simultaneous fixtures cost more than single-shower units.' },
      { factor: 'Gas Pipe Upsizing', explanation: 'Tankless burners draw 150,000–199,000 BTUs and often require upgrading from 1/2" to 3/4" gas piping.' },
      { factor: 'Venting Materials & Distance', explanation: 'PVC condensing venting vs. stainless Category III venting depends on cabinet location and roof/wall distance.' },
      { factor: 'Hard Water Scale Protection', explanation: 'Adding a scale-inhibitor cartridge protects your heat exchanger against Springfield mineral hardness.' },
      { factor: 'Recirculation Loop Plumbing', explanation: 'Homes without a dedicated return line can add a crossover valve or recirculation loop for faster hot taps.' },
    ],
    faqs: [
      {
        question: 'Does a tankless water heater really never run out of hot water?',
        answer:
          'When properly sized for Missouri’s winter groundwater temperatures, a tankless unit heats water continuously on demand for as long as faucets remain open.',
      },
      {
        question: 'How often does a tankless heater need descaling in Springfield?',
        answer:
          'We recommend flushing the heat exchanger once every 12 months due to Ozarks calcium hardness. Harbor Club Complete includes your annual tankless flush.',
      },
      {
        question: 'Can you convert an electric tank to gas tankless?',
        answer:
          'If natural gas or propane is available at your home, yes—our team runs the new gas line, venting, and 120V outlet needed for the conversion.',
      },
      {
        question: 'Why does my existing tankless turn cold briefly mid-shower?',
        answer:
          'Often mineral scale on the flow sensor or a failing check valve causes temperature swings. We clean, descale, and repair all major tankless brands.',
      },
      {
        question: 'Can I get a written estimate comparing tank vs. tankless?',
        answer:
          'Yes! Request a free estimate and we will lay out both options side-by-side so you can choose comfortably.',
      },
    ],
    relatedServiceSlugs: ['water-heaters', 'leak-detection', 'fixture-installation'],
  },
  {
    slug: 'drain-cleaning',
    name: 'Drain Cleaning',
    trade: 'Plumbing',
    shortDesc: 'Rooter snaking, high-pressure hydro jetting, and HD camera inspections that clear stubborn clogs for good.',
    heroIntro:
      'Store-bought chemical drain cleaners eat away older pipes without clearing grease or tree roots. Our Springfield drain specialists clear kitchen, bath, floor, and main sewer drains cleanly and verify flow with HD cameras.',
    image: TRADE_PHOTOS.wrenchHardware.url,
    imageAlt: 'Plumbing tools and fittings ready for residential drain clearing service',
    whatsIncluded: [
      'Thorough trap, cleanout, and vent-stack diagnostic check',
      'Floor and cabinet protection with heavy neoprene work mats',
      'Right-sized cable auger snaking for tubs, sinks, toilets, and floor drains',
      'Optional high-pressure hydro jetting to scour built-up grease and scale',
      'HD sewer camera inspection for recurring or main-line backups',
      'Flow test across multiple fixtures and tidy cleanup',
    ],
    signs: [
      'Gurgling toilets when the washing machine or shower drains',
      'Slow-draining kitchen sinks even after cleaning the P-trap',
      'Foul sewer odors coming from basement floor drains',
      'Water backing up into a tub or shower when another toilet flushes',
      'Recurring clogs returning every few weeks after plunging',
    ],
    process: [
      {
        title: 'Pinpoint the Blockage',
        description: 'We check whether the clog sits in a single fixture branch or deep in the main building drain.',
      },
      {
        title: 'Choose Snaking or Hydro Jetting',
        description: 'Cable augers punch cleanly through hair and roots; hydro jetting washes full pipe walls clean of hardened kitchen grease.',
      },
      {
        title: 'Inspect With HD Camera',
        description: 'For stubborn or repeat clogs, we run a color camera down the pipe so you see exactly what caused the backup.',
      },
      {
        title: 'Prevent Repeat Backups',
        description: 'We verify brisk drainage across all taps and share straightforward tips to keep drains clear.',
      },
    ],
    options: [
      {
        name: 'Precision Cable Snaking',
        badge: 'Fast Fixture Clearing',
        description: 'Mechanical rotating cable and cutter heads tailored to 1.5" to 4" residential drains.',
        pros: ['Quick, economical clearing', 'Safe on copper, PVC, and older cast iron', 'Cuts through hair, soap, and light roots'],
        idealUse: 'Single slow sinks, tub drains, and isolated main-line blockages.',
      },
      {
        name: 'High-Pressure Hydro Jetting',
        badge: 'Full Pipe Scouring',
        description: 'Pressurized water jets strip years of kitchen grease, sludge, and scale off inner pipe walls.',
        pros: ['Restores near-original pipe diameter', 'Much longer-lasting results on grease lines', 'Zero harsh chemicals'],
        idealUse: 'Recurring kitchen backups and heavy commercial or older residential lines.',
      },
      {
        name: 'HD Sewer Camera & Sonde Locate',
        badge: 'See Inside Pipe',
        description: 'Live video feed with depth tracking to spot bellies, cracks, or root intrusion.',
        pros: ['Eliminates guesswork on repeat clogs', 'Shows exact depth and spot above ground', 'Great for pre-purchase home inspections'],
        idealUse: 'Homes built before 1985 or properties with recurring backups.',
      },
    ],
    costFactors: [
      { factor: 'Fixture Branch vs. Main Line', explanation: 'Clearing a bathroom P-trap is much quicker than cabling 75 feet through a main sewer cleanout.' },
      { factor: 'Cleanout Access', explanation: 'Accessible basement or yard cleanouts speed setup compared to pulling a toilet or roof-vent access.' },
      { factor: 'Snaking vs. Hydro Jetting', explanation: 'Heavy grease or root-bound lines requiring high-pressure hydro jetting take specialized setup and time.' },
      { factor: 'Camera Inspection Needed', explanation: 'Adding an HD video scope helps diagnose structural pipe offsets if a line repeatedly backs up.' },
      { factor: 'Pipe Age & Condition', explanation: 'Fragile clay or heavily scaled cast iron calls for careful equipment selection and gentle testing.' },
    ],
    faqs: [
      {
        question: 'Should I pour chemical drain cleaner down a slow sink first?',
        answer:
          'We strongly advise skipping caustic liquid cleaners. They rarely clear solid grease or hair clogs, can pit older brass and cast-iron pipes, and create hazardous splash risks if a plumber later has to open the trap.',
      },
      {
        question: 'What is the difference between snaking and hydro jetting?',
        answer:
          'Snaking pokes and cuts a path through a blockage, which works great for hair or isolated debris. Hydro jetting uses 360-degree pressurized water streams to scrub sticky grease and scale completely off the pipe walls.',
      },
      {
        question: 'Why does my basement floor drain back up when the washer runs?',
        answer:
          'That is a classic sign of a partial blockage downstream in your main sewer line—because the laundry pump pushes a high volume of water quickly, it rises out of the lowest floor drain first.',
      },
      {
        question: 'Can you inspect a sewer line before we buy a house in Springfield?',
        answer:
          'Yes! We perform pre-purchase HD sewer camera scopes across Springfield, Nixa, Ozark, and Republic so you know the condition of the underground lateral before closing.',
      },
      {
        question: 'Do you offer emergency drain clearing on weekends?',
        answer:
          'Yes—if a main sewer backup leaves your household without usable bathrooms, call (417) 555-0178 anytime for 24/7 emergency dispatch.',
      },
    ],
    relatedServiceSlugs: ['sewer-line-repair', 'leak-detection', 'fixture-installation'],
  },
  {
    slug: 'leak-detection',
    name: 'Leak Detection',
    trade: 'Plumbing',
    shortDesc: 'Non-invasive acoustic, thermal, and pressure leak detection for slab leaks, wall pipes, and hidden drips.',
    heroIntro:
      'A hidden hot-water leak beneath a concrete slab or inside a wall cavity wastes water quietly until warped floors or soaring bills appear. Our specialists pinpoint leaks accurately before opening a single inch of drywall or tile.',
    image: TRADE_PHOTOS.plumberCabinet.url,
    imageAlt: 'Plumber testing residential supply manifolds for hidden pressure drops and leaks',
    whatsIncluded: [
      'Water meter spin-test and static home pressure measurement',
      'Zone-by-zone hot and cold isolation testing',
      'Electronic acoustic listening and thermal camera scanning',
      'Clear written options: spot repair vs. clean overhead PEX bypass',
      'Pressure-reducing valve (PRV) inspection to stop future pinholes',
      'Final 80 PSI static hold verification after repair',
    ],
    signs: [
      'Warm tile or hardwood spots on concrete slab floors',
      'Water meter spinning continuously when all faucets are off',
      'Unexplained jump in Springfield or Nixa municipal water bills',
      'Faint hissing or running-water sounds behind quiet walls',
      'Musty odors, damp carpet tack strips, or bubbling baseboard paint',
    ],
    process: [
      { title: 'Confirm & Isolate', description: 'We check the meter, measure street water pressure, and isolate hot, cold, and irrigation zones.' },
      { title: 'Pinpoint Non-Invasively', description: 'Acoustic sensors and thermal imaging locate the exact leak footprint without destructive exploratory holes.' },
      { title: 'Compare Repair Paths', description: 'For slab leaks, we walk you through breaking a small tile patch vs. routing clean Type-A PEX overhead.' },
      { title: 'Repair & Pressure-Test', description: 'Once repaired, we pressure-test the system and verify the meter sits dead still.' },
    ],
    options: [
      {
        name: 'Targeted Spot Repair',
        badge: 'Localized Fix',
        description: 'Open only the exact marked area in drywall, crawlspace, or slab to replace the damaged pipe section.',
        pros: ['Minimal piping altered', 'Fast turnaround on accessible walls/ceilings', 'Preserves surrounding layout'],
        idealUse: 'Accessible crawlspace, basement, or single wall-cavity leaks.',
      },
      {
        name: 'Overhead Type-A PEX Reroute',
        badge: 'Zero Floor Demolition',
        description: 'Abandon the leaking under-slab copper run and route insulated PEX neatly overhead.',
        pros: ['Zero jackhammering through kitchen tile or wood floors', 'Eliminates future corrosion in acidic soil', 'Freeze-sleeved in attic chases'],
        idealUse: 'Battlefield and Springfield slab-on-grade ranch homes.',
      },
      {
        name: 'Whole-Zone Repipe',
        badge: 'Long-Term Peace',
        description: 'Replace aging galvanized or pitted copper supply branches across the home with PEX-A.',
        pros: ['Restores full water pressure', 'Ends recurring pinhole leaks', 'Includes new quarter-turn shutoff valves'],
        idealUse: 'Older homes experiencing multiple leaks over 12–24 months.',
      },
    ],
    costFactors: [
      { factor: 'Accessibility (Slab vs. Basement)', explanation: 'Exposed basement joists take far less labor than concrete slabs or multi-story wall chases.' },
      { factor: 'Spot Repair vs. Overhead Reroute', explanation: 'Rerouting overhead saves flooring restoration costs while using more feet of insulated PEX piping.' },
      { factor: 'Pipe Material & Diameter', explanation: 'Copper, Type-A PEX, and brass manifold fittings vary by run length and fixture count.' },
      { factor: 'Pressure-Regulating Upgrades', explanation: 'Installing a needed PRV and expansion tank stops high municipal pressure from causing new leaks.' },
      { factor: 'Permit & Multi-Fixture Tie-Ins', explanation: 'Multi-fixture repipes include testing and re-trimming every angle stop and supply line.' },
    ],
    faqs: [
      {
        question: 'How do you find a leak under concrete without tearing up my floor?',
        answer:
          'We isolate individual lines, introduce air or trace pressure if needed, and listen across the slab with calibrated acoustic amplification and thermal cameras to narrow the breach within inches.',
      },
      {
        question: 'Is an overhead PEX reroute safe from freezing in Missouri winters?',
        answer:
          'Yes, when routed inside conditioned framing or wrapped in closed-cell foam insulation tucked beneath attic R-38 batt insulation—the exact standard Harbor & Hale follows.',
      },
      {
        question: 'Can high water pressure cause pinhole leaks?',
        answer:
          'Yes. Street pressures above 80 PSI hammer pipe walls and water heater gaskets every time a valve shuts. Checking your PRV is part of every leak call.',
      },
      {
        question: 'Will you help document the leak for my homeowner’s insurance?',
        answer:
          'Yes—we provide detailed itemized invoices, photos, and cause-of-loss descriptions for sudden pipe failures.',
      },
      {
        question: 'How quickly can you come out for an active leak?',
        answer:
          'Active water leaks receive top priority, including 24/7 emergency dispatch—call (417) 555-0178 immediately.',
      },
    ],
    relatedServiceSlugs: ['water-heaters', 'sewer-line-repair', 'fixture-installation'],
  },
  {
    slug: 'sewer-line-repair',
    name: 'Sewer Line Repair',
    trade: 'Plumbing',
    shortDesc: 'HD sewer camera diagnostics, root removal, yard cleanouts, and surgical PVC spot or full-line replacements.',
    heroIntro:
      'A backed-up main sewer line stops every sink, tub, and toilet in your home. Harbor & Hale uses HD sewer cameras to locate exact root cracks or pipe bellies—saving historic Springfield lawns and mature trees whenever a spot repair can solve the problem.',
    image: TRADE_PHOTOS.ozarksHome.url,
    imageAlt: 'Residential Springfield yard where Harbor & Hale performs targeted sewer lateral repairs',
    whatsIncluded: [
      'Main-line blockage clearing to restore immediate household drainage',
      'Self-leveling HD color camera scope from house stack to city tap',
      'Electronic 512 Hz surface marking showing exact pipe path and depth',
      'Honest evaluation of spot repair vs. full Schedule 40 PVC replacement',
      'Two-way exterior cleanout installation for future maintenance access',
      'Post-repair camera verification and neat backfill grading',
    ],
    signs: [
      'Repeated main-line backups every few weeks or months',
      'Multiple toilets gurgling whenever a shower or washer drains',
      'Soggy, unusually green strips of grass over the sewer path',
      'Older clay tile, Orangeburg, or cast-iron pipe in homes built pre-1980',
      'Sewage odor near basement floor drains or yard cleanouts',
    ],
    process: [
      { title: 'Clear & Scope With HD Video', description: 'We open the flow and run a camera so you can watch the exact footage of your pipe interior on screen.' },
      { title: 'Mark Exact Depth & Spot', description: 'Our sonde locator marks paint flags on the lawn showing precisely where a break or root mass sits.' },
      { title: 'Surgical Repair or Replacement', description: 'We replace damaged clay or corroded cast iron with solid-core Schedule 40 PVC and shielded couplings.' },
      { title: 'Re-Scope & Restore Lawn', description: 'We record a clean final camera pass to the city tap, install a cleanout cap, and tamp soil flush.' },
    ],
    options: [
      {
        name: 'Targeted Spot Repair',
        badge: 'Preserve Trees & Lawn',
        description: 'Replace only the crushed 4- to 10-foot damaged section rather than digging the whole yard.',
        pros: ['Minimizes excavation cost and landscape impact', 'Protects mature oak and maple root crowns', 'Usually finished in 1 day'],
        idealUse: 'Sound clay or cast-iron lines with one localized root offset or crack.',
      },
      {
        name: 'Full Schedule 40 PVC Lateral',
        badge: '50+ Year Solution',
        description: 'Replace deteriorating Orangeburg or heavily root-cracked clay from foundation to city tap.',
        pros: ['Smooth wall resists grease and future roots', 'Eliminates sagging bellies', 'Adds permanent property value'],
        idealUse: 'Collapsed Orangeburg pipe or multiple broken joints along the run.',
      },
      {
        name: 'Exterior Cleanout Installation',
        badge: 'Easy Access',
        description: 'Add a flush two-way yard cleanout where older homes lack exterior service access.',
        pros: ['Avoids pulling indoor toilets during future snaking', 'Fast camera access', 'Neat, flush cast-iron cap'],
        idealUse: 'Older Springfield homes with no outdoor cleanout cap.',
      },
    ],
    costFactors: [
      { factor: 'Pipe Depth & Trench Length', explanation: 'A 4-foot-deep spot repair differs greatly from a 9-foot-deep tap near a street curb.' },
      { factor: 'Sidewalk, Driveway, or Utility Crossings', explanation: 'Working beneath concrete slabs or around buried fiber/gas lines requires hand digging and concrete restoration.' },
      { factor: 'Spot Repair vs. Full Lateral', explanation: 'If camera footage shows sound pipe elsewhere, a targeted spot repair saves substantial excavation.' },
      { factor: 'Municipal Tap & Right-of-Way Permits', explanation: 'Work crossing city right-of-way requires specific backfill specs, traffic cones, and city inspection.' },
      { factor: 'Cleanout & Backwater Valve Additions', explanation: 'Adding an exterior cleanout or backwater preventer changes parts and trench dimensions.' },
    ],
    faqs: [
      {
        question: 'Can I see the camera video before approving sewer excavation?',
        answer:
          'Yes! We invite every homeowner to view the live monitor alongside our technician and review the footage before any digging is quoted.',
      },
      {
        question: 'Do you always have to dig up the whole front yard?',
        answer:
          'No. Whenever our camera shows the rest of the pipe has good slope and solid joints, a surgical 6- to 10-foot spot repair fixes the issue cleanly.',
      },
      {
        question: 'What is Orangeburg pipe and why does it fail?',
        answer:
          'Used in some 1950s–1970s Springfield homes, Orangeburg was made of compressed wood fiber and tar. Over decades it blisters, flattens oval, and requires full PVC replacement.',
      },
      {
        question: 'How long does a typical sewer spot repair take?',
        answer:
          'Most residential spot repairs in Springfield and Nixa are completed in a single day, restoring bathroom use before evening.',
      },
      {
        question: 'Do you offer financing on major sewer replacements?',
        answer:
          'Yes, flexible monthly financing plans are available upon approval alongside free second opinions.',
      },
    ],
    relatedServiceSlugs: ['drain-cleaning', 'leak-detection', 'water-heaters'],
  },
  {
    slug: 'fixture-installation',
    name: 'Fixture Installation',
    trade: 'Plumbing',
    shortDesc: 'Clean, leak-free installation of kitchen faucets, toilets, disposals, frost-free hose bibs, and shutoff valves.',
    heroIntro:
      'Small plumbing leaks around worn supply stops, dripping outdoor spigots, or wobbly toilets quietly rot subfloors. Harbor & Hale installs dependable faucets, toilets, garbage disposals, and quarter-turn valves with neat, warrantied workmanship.',
    image: TRADE_PHOTOS.bathroomFixtures.url,
    imageAlt: 'Freshly installed bathroom vanity faucet and drain fixtures by Harbor & Hale',
    whatsIncluded: [
      'Safe shutoff and removal of your old fixture or appliance',
      'Upgrade from stiff multi-turn stops to brass 1/4-turn ball valves',
      'New braided stainless steel supply lines and wax/wax-free toilet seals',
      'Garbage disposal, kitchen faucet, shower valve, or frost-free hose bib install',
      'Under-sink P-trap alignment and leak-check under full operating flow',
      'Removal and haul-away of old porcelain or worn brass hardware',
    ],
    signs: [
      'Seized under-sink shut-off valves that drip or will not close fully',
      'Running toilets wasting hundreds of gallons a week',
      'Dripping kitchen or bath faucets that leave mineral staining',
      'Cracked or split exterior hose bibs noticed every spring',
      'Leaking garbage disposal housing or corroded basket strainers',
    ],
    process: [
      { title: 'Inspect Existing Connections', description: 'We check cabinet clearance, valve condition, and drain alignment before starting.' },
      { title: 'Quote Clearly Upfront', description: 'Whether installing your homeowner-supplied faucet or our pro-grade hardware, pricing is confirmed upfront.' },
      { title: 'Install With Upgraded Trim', description: 'We pair new fixtures with fresh braided supply lines and brass shutoff stops so nothing old fails next month.' },
      { title: 'Test & Clean Up', description: 'We check hot/cold orientation, drain flow, and floor seals, leaving the kitchen or bath spotless.' },
    ],
    options: [
      {
        name: 'Kitchen & Bath Faucets / Disposals',
        badge: 'Same-Day Upgrade',
        description: 'Pull-down kitchen faucets, bath vanity sets, basket strainers, and quiet 3/4 HP disposals.',
        pros: ['Pro-grade brass or homeowner-supplied models', 'Fresh braided supply lines included', 'Clean silicone sealing'],
        idealUse: 'Kitchen refreshes, dripping cartridges, and noisy disposals.',
      },
      {
        name: 'High-Efficiency Toilets & Wax Seals',
        badge: 'Floor Protection',
        description: 'Comfort-height porcelain toilets installed with flange inspection and solid shimming.',
        pros: ['Stops hidden subfloor rot from worn wax rings', 'Powerful single-flush performance', 'Old toilet hauled away'],
        idealUse: 'Rocking toilets, cracked tanks, and frequent cloggers.',
      },
      {
        name: 'Frost-Free Exterior Hose Bibs & PRVs',
        badge: 'Freeze & Pressure Care',
        description: 'True frost-free outdoor sillcocks and main pressure-reducing valves.',
        pros: ['Prevents split pipe leaks inside basement walls', 'Includes interior shutoff valve', 'Protects appliances from 80+ PSI spikes'],
        idealUse: 'Older Springfield homes preparing for winter freezes.',
      },
    ],
    costFactors: [
      { factor: 'Pro-Supplied vs. Customer-Supplied Fixture', explanation: 'We happily install customer-purchased fixtures or supply contractor-grade brass brands with full parts warranty.' },
      { factor: 'Shutoff Valve & Flange Condition', explanation: 'Corroded toilet flanges or seized under-sink valves add modest prep work to ensure a watertight finish.' },
      { factor: 'Wall Access for Shower Valves', explanation: 'Replacing a behind-the-wall shower mixing valve takes more tile/drywall care than swapping a faucet.' },
      { factor: 'Number of Fixtures Per Visit', explanation: 'Bundling two faucets or a toilet plus hose bib in one appointment saves dispatch time.' },
      { factor: 'Disposal Electrical / Dishwasher Tie-In', explanation: 'Hardwired vs. corded disposals and air-gap dishwasher drains affect installation steps.' },
    ],
    faqs: [
      {
        question: 'Can I buy my own faucet or toilet and have Harbor & Hale install it?',
        answer:
          'Yes! Many homeowners choose a specific finish or style themselves. We install it cleanly and supply fresh braided supply lines and shutoff valves as needed.',
      },
      {
        question: 'Why do you recommend replacing old oval multi-turn shutoff valves?',
        answer:
          'Older rubber-washer valves seize up or start dripping around the stem the moment you turn them. Quarter-turn brass ball valves open and close smoothly for decades.',
      },
      {
        question: 'How do I prevent outdoor faucets from freezing and bursting?',
        answer:
          'Always unhook garden hoses before November freezes, and consider upgrading older standard spigots to true frost-free sillcocks whose valve seat sits inside your heated wall.',
      },
      {
        question: 'Do you repair leaking shower valves behind tile walls?',
        answer:
          'Yes—we repair cartridges on Delta, Moen, and Kohler valves, and when full valve bodies need replacement we work through rear closet drywall whenever possible to spare your tile.',
      },
      {
        question: 'Are fixture repairs covered by your workmanship guarantee?',
        answer:
          'Yes, all Harbor & Hale installation labor is backed by our written 1-year workmanship guarantee (up to 3 years for Harbor Club Complete).',
      },
    ],
    relatedServiceSlugs: ['leak-detection', 'drain-cleaning', 'water-heaters'],
  },

  // ================= HEATING (4) =================
  {
    slug: 'furnace-repair',
    name: 'Furnace Repair',
    trade: 'Heating',
    shortDesc: 'Same-day Springfield furnace diagnostics and repair for no-heat calls, short cycling, strange noises, and rising winter bills.',
    heroIntro:
      'When your furnace quits on a freezing Ozarks night, you want a seasoned technician—not a pushy salesperson. Harbor & Hale stocks igniters, flame sensors, motors, and control boards right on our trucks for fast same-day furnace repair.',
    calloutNote: 'Same-day service available across Springfield, Nixa & Ozark — 24/7 emergency dispatch on freezing nights.',
    image: TRADE_PHOTOS.serviceKit.url,
    imageAlt: 'HVAC combustion and electrical diagnostic kit used for same-day furnace repair',
    whatsIncluded: [
      'Complete ignition sequence, flame-sensor micro-amp, and gas pressure test',
      'Heat exchanger visual and combustion carbon-monoxide safety inspection',
      'Igniter, flame sensor, limit switch, pressure switch, and capacitor check',
      'Blower motor amperage draw and static air pressure measurement',
      'Flue venting, condensate trap (high-efficiency), and thermostat check',
      'Upfront flat-rate repair quote before any replacement parts are installed',
    ],
    signs: [
      'Furnace blowing cold air or refusing to ignite at all (no heat)',
      'Short cycling—turning on and shutting off every few minutes',
      'Strange banging, squealing, scraping, or booming noises on startup',
      'Unexplained spike in winter gas or electric heating bills',
      'Yellow, flickering burner flames instead of crisp steady blue',
    ],
    process: [
      { title: 'Safety & Combustion Check First', description: 'We verify gas connections, venting, and heat-exchanger safety before focusing on the fault code.' },
      { title: 'Pinpoint the Failed Component', description: 'Using meters and manometers, we test igniters, flame sensors, blower motors, and control boards instead of guessing.' },
      { title: 'Review Clear Upfront Options', description: 'You see the exact flat-rate cost of the repair—plus an honest age check if major parts are failing on a 18+ year unit.' },
      { title: 'Repair & Verify Temperature Rise', description: 'We install OEM-grade parts from our truck stock and confirm steady heat across your supply vents.' },
    ],
    options: [
      {
        name: 'Ignition & Flame Sensor Service',
        badge: 'Common Same-Day Fix',
        description: 'Replace cracked silicon-nitride hot surface igniters and clean/replace oxidized flame sensors.',
        pros: ['Solves most "lights for 5 seconds then shuts off" calls', 'Fast truck-stock repair', 'Restores dependable winter starts'],
        idealUse: 'Furnaces clicking or glowing without staying lit.',
      },
      {
        name: 'Blower Motor & Inducer Repair',
        badge: 'Airflow & Draft Fix',
        description: 'Replace worn draft inducer motors, PSC/ECM blower motors, and run capacitors.',
        pros: ['Stops loud bearing squeals and overheating lockouts', 'Restores quiet, steady airflow', 'Extends overall furnace life'],
        idealUse: 'Noisy startups, pressure-switch errors, or weak vent airflow.',
      },
      {
        name: 'Control Board & Gas Valve Repair',
        badge: 'Precision Controls',
        description: 'Diagnose and replace failed integrated furnace boards, limit switches, and dual-stage gas valves.',
        pros: ['Eliminates intermittent thermostat dropouts', 'Backed by written parts warranty', 'Full safety limit testing'],
        idealUse: 'Erratic cycling or dead communication between thermostat and furnace.',
      },
    ],
    costFactors: [
      { factor: 'Component Type (Sensor vs. ECM Motor)', explanation: 'A flame sensor or hot-surface igniter is a quick replacement, whereas variable-speed ECM blower motors carry higher OEM part costs.' },
      { factor: 'Furnace Efficiency Class', explanation: '90%+ condensing furnaces use specialized condensate traps, secondary heat exchangers, and variable inducers.' },
      { factor: 'OEM Warranty Coverage', explanation: 'If your furnace is under 10 years old and registered, manufacturer part warranties may reduce your out-of-pocket cost.' },
      { factor: 'Airflow or Duct Corrections', explanation: 'If a clogged filter or undersized return tripped high-limit switches, fixing airflow prevents the new part from burning out.' },
      { factor: 'Standard vs. After-Hours Dispatch', explanation: 'Harbor Club Plus and Complete members enjoy waived after-hours dispatch fees and repair discounts.',
      },
    ],
    faqs: [
      {
        question: 'Why does my furnace turn on for 10 seconds and shut right back off?',
        answer:
          'That classic symptom usually points to a dirty or worn flame sensor failing to confirm burner ignition, or a clogged condensate trap/pressure switch on a high-efficiency unit.',
      },
      {
        question: 'Do you offer same-day furnace repair in Springfield?',
        answer:
          'Yes. We reserve daily same-day dispatch slots specifically for no-heat calls and stock common igniters, sensors, capacitors, and switches on our service vans.',
      },
      {
        question: 'Will you pressure me to buy a new furnace instead of fixing mine?',
        answer:
          'Never. If your heat exchanger is safe and the repair makes financial sense, we fix it. If we do find a cracked heat exchanger, we show you clear camera photos and give honest repair vs. replacement options.',
      },
      {
        question: 'What if another company said I have a cracked heat exchanger?',
        answer:
          'Ask for our Free Second Opinion! We perform an independent combustion and visual borescope inspection at no charge so you have complete peace of mind.',
      },
      {
        question: 'Is a burning smell when my furnace first starts dangerous?',
        answer:
          'A mild dusty smell during the first 10 minutes of fall operation is usually harmless dust burning off. A sharp electrical, plastic, or gas odor means shut the unit off and call us right away.',
      },
    ],
    relatedServiceSlugs: ['furnace-installation', 'heat-pumps', 'tune-ups'],
  },
  {
    slug: 'furnace-installation',
    name: 'Furnace Installation',
    trade: 'Heating',
    shortDesc: 'Properly sized 80% and 96% AFUE gas furnaces installed with Manual J load sizing and sealed ductwork transitions.',
    heroIntro:
      'A new furnace is only as reliable and quiet as the installation behind it. Harbor & Hale sizes every replacement with a real Manual J heat load calculation, fabricates tight sheet-metal transitions, and commissions gas pressure and airflow to factory spec.',
    image: TRADE_PHOTOS.technicianTools.url,
    imageAlt: 'HVAC technician inspecting ductwork and mechanical installation parameters',
    whatsIncluded: [
      'Manual J heat loss calculation—never guessing by old unit size',
      'Static pressure ductwork inspection and custom sheet-metal transitions',
      'Safe removal and recycling of your legacy furnace',
      'New gas shutoff, sediment trap, electrical disconnect, and PVC/metal venting',
      'Upgraded 4-inch pleated media filter cabinet option for cleaner airflow',
      'Full commissioning report: gas manifold pressure, temperature rise, and CO check',
    ],
    signs: [
      'Furnace is 15 to 20+ years old and needing frequent repairs',
      'Confirmed cracked heat exchanger or rusted burner cabinet',
      'Uneven room temperatures and loud rattling at startup',
      'Steadily climbing winter gas bills despite mild weather',
      'Yellow burner flames, soot marks, or tripped carbon-monoxide alarms',
    ],
    process: [
      { title: 'Load Calculation & Duct Audit', description: 'We measure windows, square footage, insulation, and return duct static pressure before recommending a BTU size.' },
      { title: 'Compare Good, Better, Best Options', description: 'You receive clear options from single-stage 80% to modulating 96%+ variable-speed with free written estimates.' },
      { title: 'One-Day Precision Installation', description: 'Our dedicated install crew protects your floors, sets the new unit level, and seals every seam tight.' },
      { title: 'Commission & Register Warranty', description: 'We verify 0 ppm CO, dial in blower speeds, register your manufacturer warranty, and walk you through filter care.' },
    ],
    options: [
      {
        name: '80% AFUE Single-Stage Gas Furnace',
        badge: 'Straightforward Value',
        description: 'Dependable metal-flue furnace ideal where side-wall PVC venting is impractical.',
        pros: ['Lower upfront installation cost', 'Simple reliable controls', 'Pairs cleanly with existing metal chimney flues'],
        idealUse: 'Tighter budgets or homes with difficult PVC vent routing.',
      },
      {
        name: '96% AFUE Two-Stage Variable ECM',
        badge: 'Springfield Favorite',
        description: 'Condensing gas furnace that runs quietly on low fire 80% of the winter.',
        pros: ['Uses 96 cents of every fuel dollar for heat', 'Steadier temperatures and quieter airflow', 'Qualifies for select utility rebates'],
        idealUse: 'Most Springfield, Nixa, and Ozark family homes.',
      },
      {
        name: 'Dual-Fuel Heat Pump + 96% Furnace',
        badge: 'Four-Season Hybrid',
        description: 'Combines an electric inverter heat pump with high-efficiency gas backup below freezing.',
        pros: ['Lowest combined winter utility cost', 'Redundancy during extreme weather', 'Includes high-efficiency summer AC'],
        idealUse: 'Homeowners replacing both furnace and outdoor AC together.',
      },
    ],
    costFactors: [
      { factor: 'AFUE Efficiency & Staging', explanation: 'Two-stage and variable-speed condensing furnaces cost more upfront than single-stage 80% units while cutting gas bills.' },
      { factor: 'Venting Conversion (Metal to PVC)', explanation: 'Upgrading from an 80% metal flue to a 96% furnace requires running new two-pipe PVC intake and exhaust outdoors.' },
      { factor: 'Ductwork & Return Sizing', explanation: 'Widening restrictive return drops or adding a 4-inch filter rack protects your new ECM blower motor.' },
      { factor: 'Paired AC Coil & Line Set', explanation: 'Replacing your furnace and indoor evaporator coil together saves duplicate labor and keeps matched warranties intact.' },
      { factor: 'Permits, Rebates & Accessories', explanation: 'Whole-home humidifiers, smart thermostats, and utility rebate paperwork are itemized clearly in your free estimate.' },
    ],
    faqs: [
      {
        question: 'Should I replace my furnace and AC at the same time?',
        answer:
          'If your AC is also 12–15+ years old, bundling both saves overlapping sheet-metal and refrigerant labor—and guarantees a matched high-efficiency blower for summer cooling.',
      },
      {
        question: 'Is an oversized furnace bad for my home?',
        answer:
          'Yes! An oversized furnace blasts hot air too fast, shuts off quickly (short cycling), heats bedrooms unevenly, and cracks heat exchangers years early.',
      },
      {
        question: 'How long does a furnace installation take?',
        answer:
          'Nearly all single-family furnace replacements in Springfield and Nixa finish in one full workday.',
      },
      {
        question: 'Do you offer financing on new furnace installations?',
        answer:
          'Yes, flexible monthly payment options are available upon credit approval—plus our $100 Off New Furnace coupon.',
      },
      {
        question: 'How do I get a free furnace replacement estimate?',
        answer:
          'Call (417) 555-0178 or fill out our quote form for an unhurried in-home load calculation and written options.',
      },
    ],
    relatedServiceSlugs: ['furnace-repair', 'heat-pumps', 'ac-installation'],
  },
  {
    slug: 'heat-pumps',
    name: 'Heat Pumps',
    trade: 'Heating',
    shortDesc: 'Year-round inverter heat pump repairs, cold-climate installs, and dual-fuel hybrid conversions for Missouri homes.',
    heroIntro:
      'Modern variable-speed heat pumps deliver efficient summer cooling and reliable winter heating across Southwest Missouri’s four seasons. Harbor & Hale services all brands and designs both all-electric and dual-fuel hybrid systems.',
    image: TRADE_PHOTOS.hvacUnit.url,
    imageAlt: 'Quiet side-discharge heat pump condenser installed beside a Springfield home',
    whatsIncluded: [
      'Heating and cooling Manual J sizing tailored to Ozarks winter balance points',
      'Defrost board, reversing valve, and auxiliary heat strip diagnostics',
      'Dual-fuel gas-backup changeover calibration (when paired with a furnace)',
      'Matched indoor air handler or coil with TXV expansion valve',
      'Outdoor snow-riser feet to keep coils clear of freezing sleet',
      'Refrigerant subcooling/superheat verification in both modes',
    ],
    signs: [
      'Electric heat strips running constantly and spiking January utility bills',
      'Outdoor coil icing up solid without entering defrost mode',
      'System stuck blowing cool air in winter or warm air in summer',
      'Loud buzzing or chattering from reversing valve or contactor',
      'Aging 12+ year heat pump struggling during single-digit snaps',
    ],
    process: [
      { title: 'Audit Winter & Summer Loads', description: 'We inspect existing ducts, electrical panel capacity, and whether gas backup is present.' },
      { title: 'Compare Electric vs. Dual-Fuel', description: 'We explain real operating costs so you know how the system handles 15°F vs. 45°F days.' },
      { title: 'Install on Elevated Snow Feet', description: 'Your outdoor heat pump is mounted on elevated composite risers so defrost water drains freely.' },
      { title: 'Calibrate Defrost & Balance Point', description: 'We program your thermostat balance point and verify quiet heating and cooling transition.' },
    ],
    options: [
      {
        name: 'Standard Split Heat Pump',
        badge: '14.3–15.2 SEER2',
        description: 'Straightforward all-electric heating and cooling paired with electric air-handler backup.',
        pros: ['Reliable single- or two-stage design', 'Affordable replacement option', 'Heats and cools with one outdoor unit'],
        idealUse: 'All-electric homes replacing an aging heat pump.',
      },
      {
        name: 'Cold-Climate Inverter Heat Pump',
        badge: '54 dBA Quiet',
        description: 'Side-discharge variable-speed compressor that holds high heating output well below freezing.',
        pros: ['Whisper-quiet outdoor footprint', 'Strong heating output in cold Ozarks air', 'Superior summer dehumidification'],
        idealUse: 'Historic Springfield homes, patio placements, and all-electric properties.',
      },
      {
        name: 'Dual-Fuel Hybrid System',
        badge: 'Best of Both Worlds',
        description: 'Electric heat pump for 30°F–95°F weather + condensing gas furnace for deep winter freezes.',
        pros: ['Lowest annual utility bills in many homes', 'Warm 120°F+ supply air on sub-zero mornings', 'Energy redundancy'],
        idealUse: 'Gas-equipped homes in Springfield, Nixa, Ozark, and Strafford.',
      },
    ],
    costFactors: [
      { factor: 'Compressor Staging (Single vs. Inverter)', explanation: 'Variable-speed inverter systems cost more upfront than standard single-stage heat pumps but deliver major comfort and quietness gains.' },
      { factor: 'Electrical Service & Backup Strips', explanation: 'Upgrading air-handler breaker sizes or installing new disconnect whips can affect installation scope.' },
      { factor: 'Dual-Fuel Gas Pairing', explanation: 'Pairing a heat pump with a new gas furnace adds dual-fuel controls and venting.' },
      { factor: 'Ductwork & Line-Set Condition', explanation: 'Undersized copper line sets or leaky crawlspace trunks may need updating for inverter refrigerants.' },
      { factor: 'Local Utility & Federal Incentives', explanation: 'Select high-efficiency inverter heat pumps may qualify for utility rebates or tax credits—we provide AHRI documentation.' },
    ],
    faqs: [
      {
        question: 'Do heat pumps actually work in Springfield winters?',
        answer:
          'Yes! Modern inverter heat pumps pull heat efficiently even down into the teens, and pairing one with auxiliary strips or a gas furnace keeps your house cozy during rare sub-zero snaps.',
      },
      {
        question: 'Is steam rising off my outdoor heat pump in winter normal?',
        answer:
          'Yes—brief steam clouds and a short whoosh sound happen during normal defrost cycles as the unit melts frost off the outdoor coil.',
      },
      {
        question: 'Why did my electric bill jump when my heat pump got noisy?',
        answer:
          'When a defrost sensor, reversing valve, or low refrigerant charge stops the compressor from heating well, backup electric resistance strips stay on—doubling kWh use. Schedule a check promptly.',
      },
      {
        question: 'Can a heat pump replace my old straight-cool AC without replacing my gas furnace?',
        answer:
          'In many cases yes, if your furnace blower and evaporator coil match properly! We check compatibility during your free estimate.',
      },
      {
        question: 'How often does a heat pump need maintenance?',
        answer:
          'Twice a year—spring for cooling and fall for heating/defrost testing—since one machine works all 12 months.',
      },
    ],
    relatedServiceSlugs: ['furnace-repair', 'ac-installation', 'tune-ups'],
  },
  {
    slug: 'boilers',
    name: 'Boilers',
    trade: 'Heating',
    shortDesc: 'Hydronic radiator and cast-iron boiler diagnostics, circulator pump repairs, air bleeding, and high-efficiency upgrades.',
    heroIntro:
      'Springfield’s historic Walnut Street, Phelps Grove, and Rountree homes include treasured hot-water radiator and radiant floor systems. Harbor & Hale maintains, repairs, and upgrades residential boilers with rare hydronic know-how.',
    image: TRADE_PHOTOS.wrenchHardware.url,
    imageAlt: 'Precision pipe wrench and fittings used on residential hydronic boiler piping',
    whatsIncluded: [
      'Circulator pump, zone valve, and aquastat control diagnostics',
      'Expansion tank air-charge check and automatic air-vent bleeding',
      'Pressure-reducing fill valve and backflow preventer testing',
      'Combustion analysis, gas valve pressure, and flue draft safety check',
      'Radiator balance and trapped-air purging across upper floors',
      'High-efficiency condensing boiler replacement estimates',
    ],
    signs: [
      'Upstairs cast-iron radiators staying cold while downstairs runs hot',
      'Banging, gurgling, or rushing-water noises through baseboard pipes',
      'Boiler pressure gauge climbing past 25–30 PSI or relief valve weeping',
      'Circulator pump humming loudly or overheating',
      'Pilot outages or soot marks around an aging cast-iron boiler',
    ],
    process: [
      { title: 'Inspect Hydronic Loop Pressure', description: 'We check expansion tank bladder integrity, fill pressure, and zone valve operation.' },
      { title: 'Purge Air & Test Controls', description: 'Trapped air pockets are bled cleanly and aquastat/ignition sequences are verified.' },
      { title: 'Quote Repairs Upfront', description: 'Replacing a leaky zone valve, circulator cartridge, or air scoop is quoted clearly before work starts.' },
      { title: 'Balance Even Warmth', description: 'We walk every radiator and baseboard loop to confirm silent, steady heat.' },
    ],
    options: [
      {
        name: 'Hydronic Repair & Air Purging',
        badge: 'Historic Home Care',
        description: 'Targeted replacement of circulators, expansion tanks, zone valves, and radiator air vents.',
        pros: ['Preserves classic cast-iron radiators', 'Eliminates pipe banging', 'Restores second-floor heat'],
        idealUse: 'Older Springfield homes with sluggish zones or weeping valves.',
      },
      {
        name: 'Cast-Iron Atmospheric Boiler',
        badge: 'Classic Durability',
        description: 'Heavy-duty replacement boiler matching traditional high-temperature radiator loops.',
        pros: ['Decades-long cast-iron heat exchanger life', 'Matches existing chimney flue setup', 'Simple, rugged parts'],
        idealUse: 'Historic homes retaining original high-temp radiators.',
      },
      {
        name: 'Modulating Condensing Combi Boiler',
        badge: '95% AFUE Compact',
        description: 'Wall-hung condensing boiler with outdoor reset curves and optional domestic hot water.',
        pros: ['Dramatically reduces winter gas bills', 'Whisper-quiet wall-mounted footprint', 'Modulates water temp to outdoor weather'],
        idealUse: 'Radiant floor heating and updated multi-zone hydronic homes.',
      },
    ],
    costFactors: [
      { factor: 'Zone Count & Manifold Complexity', explanation: 'Single-loop boilers are straightforward; 4- to 6-zone manifolds with mixing valves involve more piping.' },
      { factor: 'Cast Iron vs. Condensing', explanation: 'High-efficiency condensing boilers require primary/secondary piping, magnetic dirt separators, and PVC venting.' },
      { factor: 'Expansion & Backflow Updates', explanation: 'Code-compliant backflow preventers and air-elimination scoops protect your home water supply.' },
      { factor: 'Radiator Valve Replacement', explanation: 'Stuck antique steam or hot-water radiator valves may need careful repacking or swapping.' },
      { factor: 'Basement Access & Rigging', explanation: 'Removing a 500-lb legacy cast-iron boiler safely up narrow cellar stairs requires crew planning.' },
    ],
    faqs: [
      {
        question: 'Why are my upstairs radiators cold while the boiler is running?',
        answer:
          'Usually trapped air pockets, low system fill pressure, or a stuck zone valve prevent hot water from climbing to the second floor. Bleeding and balancing the loop resolves it.',
      },
      {
        question: 'Do you service older cast-iron boilers in Phelps Grove and Rountree?',
        answer:
          'Yes! Co-founder Art Harbor trained our senior crew on historic Springfield hydronic systems, and we still stock common circulators, zone actuators, and air vents.',
      },
      {
        question: 'Why is water dripping from the pipe on the side of my boiler?',
        answer:
          'A dripping relief valve usually points to a waterlogged expansion tank or faulty pressure-reducing fill valve driving loop pressure above 30 PSI.',
      },
      {
        question: 'Can we add central AC to a boiler-heated house?',
        answer:
          'Yes—we frequently pair ductless mini-splits or compact high-velocity/attic air handlers with boiler homes so you stay cool without disturbing radiators.',
      },
      {
        question: 'How often should a residential boiler be serviced?',
        answer:
          'Once every autumn before heating season starts to verify combustion safety, relief valve operation, and expansion tank pressure.',
      },
    ],
    relatedServiceSlugs: ['furnace-repair', 'ductless-mini-splits', 'tune-ups'],
  },

  // ================= COOLING (4) =================
  {
    slug: 'ac-repair',
    name: 'AC Repair',
    trade: 'Cooling',
    shortDesc: 'Fast air conditioner diagnostics and flat-rate repairs for warm air, frozen coils, refrigerant leaks, and noisy outdoor units.',
    heroIntro:
      'When July humidity climbs into the upper 90s in Springfield, waiting three days for AC service is miserable. Harbor & Hale dispatches licensed cooling technicians with fully stocked vans to diagnose the exact failure and quote flat-rate repairs upfront.',
    calloutNote: 'Straightforward diagnostic fee credited toward completed same-day repairs.',
    image: TRADE_PHOTOS.hvacUnit.url,
    imageAlt: 'Outdoor central air conditioning unit inspected during a Springfield AC repair visit',
    whatsIncluded: [
      'Upfront diagnostic check of thermostat, indoor coil, blower, and outdoor condenser',
      'Capacitor, contactor, relay, and fan motor electrical testing',
      'Evaporator coil airflow check and condensate drain line clearing',
      'Subcooling, superheat, and electronic refrigerant leak testing',
      'Outdoor condenser coil inspection and debris clearing',
      'Written flat-rate repair options presented before work begins',
    ],
    signs: [
      'Warm or lukewarm air blowing from vents while the thermostat calls for Cool',
      'Ice buildup on indoor evaporator coils or outdoor copper suction lines',
      'Refrigerant hissing, oily coil residue, or steadily declining cooling power',
      'Water pooling around the indoor furnace or air-handler drain pan',
      'Loud buzzing, clanking, or screeching noises from the outdoor condenser',
    ],
    process: [
      { title: 'Transparent Diagnostic Visit', description: 'Our technician explains our flat diagnostic fee upfront, tests airflow and electrical draws, and inspects both indoor and outdoor units.' },
      { title: 'Pinpoint Root Cause', description: 'We never just "top off Freon"—if refrigerant is low, we locate the leak; if a coil froze, we find why airflow or charge failed.' },
      { title: 'Approve Flat-Rate Quote', description: 'You receive exact repair pricing upfront, with a portion of the diagnostic applied when you proceed with the repair.' },
      { title: 'Verify 18–20°F Cooling Split', description: 'After repair, we check supply-vs-return air temperature drop and drain flow so your home cools reliably.' },
    ],
    options: [
      {
        name: 'Electrical & Start-Kit Repair',
        badge: 'Most Common Fix',
        description: 'Replace blown dual-run capacitors, pitted contactors, condenser fan motors, and hard-start kits.',
        pros: ['Completed in under an hour from truck stock', 'Prevents compressor burnout', 'Affordable flat-rate fix'],
        idealUse: 'Outdoor unit humming or fan not spinning on hot afternoons.',
      },
      {
        name: 'Condensate & Frozen-Coil Recovery',
        badge: 'Water Leak Fix',
        description: 'Thaw iced coils safely, clear algae-plugged drain lines, and test float safety switches.',
        pros: ['Stops ceiling and closet water damage', 'Fixes airflow restrictions', 'Includes drain-pan treatment'],
        idealUse: 'Ice on copper lines or water puddles beneath the air handler.',
      },
      {
        name: 'Refrigerant Leak Locate & Repair',
        badge: 'Stop Repeat Top-Offs',
        description: 'Electronic nitrogen pressure leak search, brazed repair or coil swap, vacuum evacuation, and weighed charge.',
        pros: ['Stops paying to recharge leaking lines every summer', 'Protects compressor oil integrity', 'EPA-compliant recovery'],
        idealUse: 'Units blowing lukewarm air after an earlier recharge.',
      },
    ],
    costFactors: [
      { factor: 'Diagnostic Fee & Repair Credit', explanation: 'Covers full system testing from thermostat to compressor; a portion is credited back when you approve the repair.' },
      { factor: 'Electrical vs. Sealed Refrigeration Work', explanation: 'Swapping a capacitor or contactor is quick, while brazing a refrigerant leak, pulling a deep vacuum, and weighing refrigerant takes hours.' },
      { factor: 'Refrigerant Type (R-410A vs. Legacy R-22)', explanation: 'Older phased-out R-22 systems carry steep refrigerant supply costs compared to modern R-410A or R-454B units.' },
      { factor: 'Outdoor Fan or Blower Motor Type', explanation: 'Standard PSC motors are less expensive than programmed variable-speed ECM motors.' },
      { factor: 'Active Manufacturer Parts Warranty', explanation: 'If your AC is under 10 years old, covered parts can lower your total significantly.' },
    ],
    faqs: [
      {
        question: 'How does your AC diagnostic fee work?',
        answer:
          'You pay one flat diagnostic fee for a complete multi-point inspection of electrical, airflow, drain, and refrigerant performance. We tell you the exact repair price before starting, and credit part of that diagnostic when you approve the repair.',
      },
      {
        question: 'What should I do if I see ice on my AC pipes?',
        answer:
          'Switch your thermostat from Cool to Off, set the Fan to On to help melt the ice safely, check your air filter, and give us a call so we can diagnose the airflow or low-charge root cause.',
      },
      {
        question: 'Why did my AC stop cooling right after a thunderstorm?',
        answer:
          'Summer lightning and power flickers frequently blow outdoor dual-run capacitors or trip condenser breakers. Always check your outdoor disconnect and main breaker once, then call if it trips again.',
      },
      {
        question: 'Can you fix older R-22 air conditioners?',
        answer:
          'Yes—we repair electrical components, fans, and drains on R-22 systems every week, and give honest guidance if a major compressor or coil leak makes replacement smarter.',
      },
      {
        question: 'Do you charge extra for Saturday AC repair?',
        answer:
          'We keep regular Saturday daytime hours at standard rates, and Harbor Club Plus/Complete members pay zero after-hours dispatch fees.',
      },
    ],
    relatedServiceSlugs: ['ac-installation', 'tune-ups', 'ductless-mini-splits'],
  },
  {
    slug: 'ac-installation',
    name: 'AC Installation',
    trade: 'Cooling',
    shortDesc: 'Custom Manual J sized central AC installations featuring SEER2 comparisons, ductwork checks, and rebate guidance.',
    heroIntro:
      'In Missouri’s humid summers, an oversized air conditioner cools too fast and leaves rooms clammy, while leaky attic ducts waste half your efficiency. Harbor & Hale pairs exact load calculations with clean ductwork inspection for lasting whole-home comfort.',
    image: TRADE_PHOTOS.hvacUnit.url,
    imageAlt: 'Newly commissioned high-efficiency central air conditioning condenser in Ozark MO',
    whatsIncluded: [
      'Full Manual J room-by-room cooling load calculation',
      'Ductwork static-pressure check and attic/crawlspace seal inspection',
      'SEER2 efficiency comparison (single-stage, two-stage, variable-speed)',
      'Matched indoor evaporator coil, TXV metering device, and copper line set flush/replace',
      'Level composite condenser pad, electrical whip, disconnect, and surge protector',
      'Rebate & federal tax-credit documentation support (AHRI certificates)',
    ],
    signs: [
      'AC unit is 12 to 18+ years old and struggling on 95°F afternoons',
      'Compressor or evaporator coil failure on an older R-22 system',
      'Home feels sticky and humid even when the thermostat reads 72°F',
      'Back bedrooms or second floors stay 5–8 degrees warmer than downstairs',
      'Multiple costly repairs over the last two cooling seasons',
    ],
    process: [
      { title: 'Load Calc & Duct Inspection', description: 'We measure windows, sun exposure, attic insulation, and existing supply/return ducts—never just swapping ton-for-ton.' },
      { title: 'Compare SEER2 & Staging Options', description: 'We lay out single-stage vs. two-stage vs. variable-speed choices clearly alongside available rebate notes.' },
      { title: 'Clean Installation & Sealing', description: 'We recover old refrigerant cleanly, braze with nitrogen purge, seal plenum seams, and pressure-test to 400+ PSI.' },
      { title: 'Commission & Balance Airflow', description: 'We weigh refrigerant subcooling precisely, check static pressure, and balance dampers for even room comfort.' },
    ],
    options: [
      {
        name: 'Single-Stage 13.4–14.3 SEER2',
        badge: 'Dependable Baseline',
        description: 'Meets modern federal SEER2 standards with straightforward single-speed cooling.',
        pros: ['Lowest upfront investment', 'Simple, rugged parts', 'Big efficiency jump over 20-year-old 10 SEER units'],
        idealUse: 'Well-ducted smaller homes, shaded lots, and budget-focused replacements.',
      },
      {
        name: 'Two-Stage 15.2–16.5 SEER2',
        badge: 'Humidity Control Pick',
        description: 'Runs quietly at ~65% capacity on mild days and ramps to 100% during July heat waves.',
        pros: ['Pulls noticeably more Ozarks humidity out of indoor air', 'Fewer hot-and-cold swings', 'Quieter starts and stops'],
        idealUse: 'Most Springfield, Nixa, and Ozark family homes.',
      },
      {
        name: 'Variable-Speed Inverter (17+ SEER2)',
        badge: 'Maximum Comfort',
        description: 'Continuously modulates compressor speed in tiny increments to match exact outdoor heat.',
        pros: ['Lowest summer electric bills', 'Whisper-quiet patio operation', 'Best second-floor temperature balance'],
        idealUse: 'Two-story homes and families prioritizing maximum comfort and efficiency.',
      },
    ],
    costFactors: [
      { factor: 'Tonnage & Equipment Staging', explanation: 'Moving from a 2.5-ton single-stage unit to a 3.5-ton two-stage or variable-speed system shifts equipment tier.' },
      { factor: 'Ductwork Sealing or Return Upgrades', explanation: 'Fixing undersized returns or mastic-sealing leaky attic trunks ensures your new SEER2 rating actually performs.' },
      { factor: 'Paired Furnace / Air Handler Match', explanation: 'Variable-speed outdoor units often require an ECM indoor blower to achieve full rated efficiency and rebates.' },
      { factor: 'Line Set & Electrical Upgrades', explanation: 'Replacing corroded or undersized copper lines and installing outdoor surge protection adds long-term reliability.' },
      { factor: 'Utility Rebates & Credits', explanation: 'Qualifying high-efficiency models may earn City Utilities or federal efficiency incentives—Ask during your free estimate.' },
    ],
    faqs: [
      {
        question: 'Why does Harbor & Hale insist on a load calculation instead of matching my old tonnage?',
        answer:
          'Many older homes received oversized units decades ago—or have since added new windows and attic insulation. Right-sizing prevents short cycling and improves summer humidity removal.',
      },
      {
        question: 'Is two-stage AC worth it in Springfield?',
        answer:
          'For most homeowners, yes. Because Missouri summers combine 90°F+ heat with heavy humidity, longer low-stage cycles make indoor air feel crisp at 73°F instead of clammy.',
      },
      {
        question: 'Are utility rebates available on new high-efficiency AC installs?',
        answer:
          'Utility rebate programs like City Utilities and regional co-ops update periodically for qualifying SEER2 heat pumps and AC units. We provide full AHRI matched certificates to support your claim.',
      },
      {
        question: 'How long does central AC replacement take?',
        answer:
          'Standard condenser and evaporator coil installations finish in 1 day; installations adding attic duct sealing or zoning typically wrap up in 1 to 2 days.',
      },
      {
        question: 'Can I get a free second opinion or estimate on AC replacement?',
        answer:
          'Yes! Schedule a free in-home consultation or bring us any competitor quote for an honest, no-pressure comparison.',
      },
    ],
    relatedServiceSlugs: ['ac-repair', 'heat-pumps', 'ductless-mini-splits'],
  },
  {
    slug: 'ductless-mini-splits',
    name: 'Ductless Mini-Splits',
    trade: 'Cooling',
    shortDesc: 'Whisper-quiet single-zone and multi-zone ductless heat pumps for bonus rooms, sunrooms, workshops, and historic homes.',
    heroIntro:
      'Have a hot upstairs bedroom, sunroom addition, garage workshop, or historic home without ductwork? Ductless mini-splits deliver ultra-efficient zoned cooling and heating with zero bulky sheet-metal chases.',
    image: TRADE_PHOTOS.neighborhoodHome.url,
    imageAlt: 'Residential Ozarks home ideal for quiet zoned ductless mini-split climate control',
    whatsIncluded: [
      'Room-by-room BTU load sizing for additions, garages, or whole homes',
      'Clean wall, floor-console, or ceiling-cassette indoor head mounting',
      'Color-matched exterior line-hide trim protecting refrigerant lines',
      'Dedicated electrical disconnect, whip, and surge protection',
      'Nitrogen pressure test and deep micron vacuum before opening valves',
      'Remote and smart-app schedule setup walkthrough',
    ],
    signs: [
      'Bonus room over the garage that stays 10 degrees hotter in July',
      'Finished walkout basement or sunroom where main ducts never reach',
      'Historic home cooling upgrade without tearing up plaster walls',
      'Workshop, studio, or home office needing independent temperature control',
      'Desire to stop paying to condition empty guest rooms all week',
    ],
    process: [
      { title: 'Select Head Style & Placement', description: 'We choose wall, low-wall floor, or ceiling-recessed heads for optimal airflow and clean aesthetics.' },
      { title: 'Drill One 3-Inch Pass-Through', description: 'Only a neat 3-inch sleeve is needed behind the unit for power, condensate drain, and insulated lines.' },
      { title: 'Install Line-Hide & Condenser', description: 'Exterior lines are encased in paintable UV-resistant channel and anchored cleanly to an outdoor pad or wall bracket.' },
      { title: 'Vacuum Test & Demo', description: 'We pull below 300 microns, verify quiet cooling/heating output, and demonstrate filter rinsing.' },
    ],
    options: [
      {
        name: 'Single-Zone Wall Mini-Split',
        badge: 'Room Solution',
        description: 'One outdoor inverter paired with one whisper-quiet indoor wall unit.',
        pros: ['Up to 22+ SEER2 efficiency', 'Installed in a single day', 'Independent remote control'],
        idealUse: 'Sunrooms, bonus rooms over garages, workshops, and master suites.',
      },
      {
        name: 'Multi-Zone Ductless System',
        badge: '2 to 5 Zones',
        description: 'One outdoor condenser powering independent indoor heads across multiple rooms.',
        pros: ['Individual room thermostats', 'No ductwork energy losses', 'Mix wall and floor-console heads'],
        idealUse: 'Historic Springfield bungalows, radiator homes, and multi-room additions.',
      },
      {
        name: 'Low-Ambient Cold-Climate Mini-Split',
        badge: 'Year-Round Heat',
        description: 'Hyper-heat inverter engineered to keep heating strongly down to -13°F.',
        pros: ['Reliable winter heat without electric space heaters', 'Built-in drain-pan heater', 'Ideal for detached studios'],
        idealUse: 'Detached garages, ADUs, and all-season Ozarks sunrooms.',
      },
    ],
    costFactors: [
      { factor: 'Number of Indoor Zones', explanation: 'Single-zone room units cost substantially less than 3- or 4-zone whole-home configurations.' },
      { factor: 'Indoor Unit Style', explanation: 'Standard high-wall heads are most economical; floor consoles and ceiling cassettes add material and framing time.' },
      { factor: 'Line-Set Length & Condensate Pumps', explanation: 'Interior rooms requiring small silent condensate pumps or attic line routing require extra labor.' },
      { factor: 'Electrical Subpanel Capacity', explanation: 'Adding a new 240V breaker from a distant electrical panel affects electrical scope.' },
      { factor: 'Cold-Climate Rating', explanation: 'Low-ambient heating models cost slightly more than cooling-focused units.' },
    ],
    faqs: [
      {
        question: 'Can a ductless mini-split heat a room in winter too?',
        answer:
          'Yes! Almost every residential mini-split we install is a heat pump that both cools in summer and heats cleanly in winter—often far cheaper than plug-in space heaters.',
      },
      {
        question: 'How loud are ductless mini-splits?',
        answer:
          'Indoor heads typically run around 19–26 dBA on low—quieter than a whispered library conversation.',
      },
      {
        question: 'Do mini-splits need filter changes like central HVAC?',
        answer:
          'Instead of buying disposable filters, most wall heads use washable mesh screens you simply rinse in your sink every 4–6 weeks, plus an annual coil cleaning.',
      },
      {
        question: 'Can line-hide trim match our brick or siding?',
        answer:
          'Yes—we install clean architectural PVC line-hide covers that can be painted to blend neatly with siding, brick, or trim.',
      },
      {
        question: 'How long does installation take?',
        answer:
          'Single-zone installations finish in half to one full day; multi-zone homes take 1 to 3 days depending on room count.',
      },
    ],
    relatedServiceSlugs: ['ac-installation', 'heat-pumps', 'boilers'],
  },
  {
    slug: 'tune-ups',
    name: 'AC & Heating Tune-Ups',
    trade: 'Cooling',
    shortDesc: 'Thorough 24-point spring AC and fall furnace precision tune-ups that prevent breakdowns and keep warranties valid.',
    heroIntro:
      'Most emergency HVAC breakdowns start as small, inexpensive issues—a weak capacitor, algae in a drain line, or an oxidized flame sensor. Our 24-point precision tune-ups catch wear early so your system sails through Missouri extremes.',
    image: TRADE_PHOTOS.serviceKit.url,
    imageAlt: 'HVAC gauges and inspection checklist during a seasonal Harbor & Hale tune-up',
    whatsIncluded: [
      'Outdoor condenser coil rinse (spring) or burner & heat exchanger inspection (fall)',
      'Capacitor microfarad, contactor pit, and blower amp-draw measurements',
      'Condensate drain flush and safety float-switch test',
      'Refrigerant subcooling/superheat check (spring) or gas manifold pressure (fall)',
      'Carbon monoxide safety test and flue draft inspection (heating)',
      'Digital checklist report with actual readings and photos—no scare tactics',
    ],
    signs: [
      'System has not been professionally inspected in over 12 months',
      'Cottonwood seeds, grass clippings, or oak pollen coating your outdoor coil',
      'Noticeably longer run times or slightly higher utility bills',
      'Manufacturer warranty requiring documented annual maintenance',
      'Preparing for a newborn, guests, or extreme summer/winter forecast',
    ],
    process: [
      { title: 'Clean & Clear Airflow', description: 'We wash outdoor coil fins gently, inspect indoor blower wheels, and check filter fit.' },
      { title: 'Measure Every Electrical Spec', description: 'We test capacitors, motors, relays, and flame signals against factory nameplate tolerances.' },
      { title: 'Verify Safety & Efficiency', description: 'Heating tune-ups include CO and heat-exchanger checks; cooling tune-ups verify temperature split and drain flow.' },
      { title: 'Share Transparent Report', description: 'You receive actual readings and honest notes—never unnecessary upsells.' },
    ],
    options: [
      {
        name: 'Single Seasonal Precision Tune-Up',
        badge: 'One-Time Visit',
        description: 'Full 24-point spring cooling or fall heating checkup for any brand.',
        pros: ['Great before buying/selling or catching up on skipped maintenance', 'Clear written condition summary', 'No long-term commitment'],
        idealUse: 'Homeowners wanting a standalone pre-season checkup.',
      },
      {
        name: 'Harbor Club Membership',
        badge: 'Best Value',
        description: 'Covers BOTH spring AC and fall furnace tune-ups plus priority dispatch and 10%–20% repair savings.',
        pros: ['Costs less than two standalone tune-ups', 'Automatic seasonal reminders', 'Waived after-hours fees on Plus & Complete'],
        idealUse: 'Families wanting worry-free year-round HVAC & plumbing protection.',
      },
    ],
    costFactors: [
      { factor: 'Number of Heating/Cooling Systems', explanation: 'Homes with two separate furnaces/ACs (upstairs and downstairs) require inspecting both systems.' },
      { factor: 'Harbor Club Plan vs. One-Time Visit', explanation: 'Joining Harbor Club bundles both seasonal visits at a lower effective rate with repair discounts.' },
      { factor: 'Equipment Type (Boiler / Geothermal / Mini-Split)', explanation: 'Multi-zone mini-splits or hydronic boilers involve additional indoor heads or zones.' },
      { factor: 'Heavy Coil Cleaning Needs', explanation: 'Severely impacted cottonwood or dryer-lint buildup may call for deep chemical coil restoration.' },
      { factor: 'Optional Media Filter Replacements', explanation: 'If you need 4-inch pleated cabinet filters stocked on your visit, we bring exact sizes.' },
    ],
    faqs: [
      {
        question: 'When is the best time to schedule AC and furnace tune-ups in Springfield?',
        answer:
          'Schedule your AC tune-up in March–May before the first 90-degree weekend, and your heating tune-up in September–November before hard freezes arrive.',
      },
      {
        question: 'Do tune-ups really keep my manufacturer warranty valid?',
        answer:
          'Yes! Almost all HVAC manufacturers include language in their 10-year parts warranty requiring documented regular maintenance.',
      },
      {
        question: 'What brands do Harbor & Hale technicians service?',
        answer:
          'We tune up and repair every major residential brand—Trane, Lennox, Carrier, American Standard, Rheem, Ruud, Goodman, Amana, Bryant, Mitsubishi, Daikin, and Bosch.',
      },
      {
        question: 'How long does a precision tune-up take?',
        answer:
          'Plan on 60 to 90 minutes per system so our technician never rushes measurements or coil rinsing.',
      },
      {
        question: 'Can I sign up for Harbor Club during my tune-up?',
        answer:
          'Yes—you can enroll online on our Harbor Club page or ask your technician during your appointment to apply member savings right away.',
      },
    ],
    relatedServiceSlugs: ['ac-repair', 'furnace-repair', 'heat-pumps'],
  },
];

export const getServiceBySlug = (slug: string): ServiceItem | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const getServicesByTrade = (trade: TradeType): ServiceItem[] =>
  SERVICES.filter((s) => s.trade === trade);
