import { TRADE_PHOTOS } from './photos';

export const BUSINESS_INFO = {
  name: 'Harbor & Hale Heating, Cooling & Plumbing',
  shortName: 'Harbor & Hale',
  tagline: 'Family-Owned in Springfield Since 1981',
  phoneDisplay: '(417) 555-0178',
  phoneHref: 'tel:+14175550178',
  email: 'service@harborandhale.example',
  address: '1420 E Sunshine St, Springfield, MO 65804',
  hours: 'Mon–Fri 7:00 AM – 7:00 PM • Sat 8:00 AM – 4:00 PM • 24/7 Emergency Dispatch',
  licensePlaceholder: 'MO Master Mechanical & Plumbing Lic. #MO-417-81094 (Placeholder)',
  foundedYear: 1981,
};

export interface Coupon {
  id: string;
  discount: string;
  title: string;
  code: string;
  description: string;
  terms: string;
  serviceSlug: string;
}

export const COUPONS: Coupon[] = [
  {
    id: 'coupon-first-visit',
    discount: '$25 OFF',
    title: 'First Service Visit',
    code: 'WELCOME25',
    description: 'Take $25 off any heating, cooling, or plumbing repair on your first appointment with Harbor & Hale.',
    terms: 'Valid for residential repairs over $125. One coupon per household. Not valid with other offers.',
    serviceSlug: 'ac-repair',
  },
  {
    id: 'coupon-ac-repair',
    discount: '$50 OFF',
    title: 'Air Conditioning Repair',
    code: 'COOL50',
    description: 'Save $50 on any completed central air conditioner or heat pump cooling repair.',
    terms: 'Applies to completed repair work; does not apply to diagnostic fee alone. Present at time of service.',
    serviceSlug: 'ac-repair',
  },
  {
    id: 'coupon-new-furnace',
    discount: '$100 OFF',
    title: 'New Furnace Installation',
    code: 'WARM100',
    description: 'Enjoy $100 off a complete high-efficiency gas furnace or dual-fuel heating system installation.',
    terms: 'Valid on full system replacements quoted directly by Harbor & Hale. Cannot be combined with promotional financing.',
    serviceSlug: 'furnace-installation',
  },
  {
    id: 'coupon-second-opinion',
    discount: 'FREE',
    title: 'Second Opinion on Any Replacement Quote',
    code: 'HONESTCHECK',
    description: 'Received an expensive replacement quote? We will inspect your system and provide an honest written second opinion at no charge.',
    terms: 'Bring or show any written competitor quote dated within 30 days. Includes visual and diagnostic verification.',
    serviceSlug: 'furnace-repair',
  },
];

export interface MembershipTier {
  id: string;
  name: 'Basic' | 'Plus' | 'Complete';
  subtitle: string;
  priceMonthly: string;
  priceAnnual: string;
  featured?: boolean;
  perks: string[];
}

export const HARBOR_CLUB_TIERS: MembershipTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    subtitle: 'Essential annual protection for one HVAC system',
    priceMonthly: '$14 / mo',
    priceAnnual: '$168 billed annually',
    perks: [
      '1 Precision Heating Tune-Up (Fall)',
      '1 Precision Cooling Tune-Up (Spring)',
      '10% off HVAC repairs & parts',
      'Standard priority scheduling',
      '1-year workmanship guarantee on repairs',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    subtitle: 'Most popular for Springfield families — HVAC + Plumbing care',
    priceMonthly: '$22 / mo',
    priceAnnual: '$264 billed annually',
    featured: true,
    perks: [
      'Spring AC & Fall Heating Tune-Ups',
      'Annual Whole-Home Plumbing Safety Inspection',
      'Annual Tank Water Heater Sediment Flush',
      '15% off all HVAC & Plumbing repairs',
      'Waived after-hours emergency dispatch fee',
      '2-year workmanship guarantee on repairs',
    ],
  },
  {
    id: 'complete',
    name: 'Complete',
    subtitle: 'Maximum peace of mind with filter & tankless care',
    priceMonthly: '$34 / mo',
    priceAnnual: '$408 billed annually',
    perks: [
      'Everything in Harbor Club Plus',
      'Annual Tankless Water Heater Descaling Flush',
      'Complimentary 1" or 4" HVAC media filter replacements (up to 4/yr)',
      '20% off all repairs + $250 loyalty credit toward future replacement',
      'Guaranteed same-day emergency response',
      'Transferable membership if you sell your home',
    ],
  },
];

export interface ClubComparisonRow {
  feature: string;
  basic: string;
  plus: string;
  complete: string;
}

export const HARBOR_CLUB_COMPARISON: ClubComparisonRow[] = [
  { feature: 'Spring AC Precision Tune-Up', basic: 'Included', plus: 'Included', complete: 'Included' },
  { feature: 'Fall Heating Safety & Tune-Up', basic: 'Included', plus: 'Included', complete: 'Included' },
  { feature: 'Annual Whole-Home Plumbing Inspection', basic: '—', plus: 'Included', complete: 'Included' },
  { feature: 'Tank Water Heater Flush & Anode Check', basic: '—', plus: 'Included', complete: 'Included' },
  { feature: 'Tankless Water Heater Descale Flush', basic: '—', plus: '—', complete: 'Included' },
  { feature: 'Pleated Filter Replacements', basic: '—', plus: '—', complete: 'Included (up to 4/yr)' },
  { feature: 'Repair Discount', basic: '10% off', plus: '15% off', complete: '20% off' },
  { feature: 'After-Hours Emergency Dispatch Fee', basic: 'Standard rate', plus: 'Waived', complete: 'Waived + First Priority' },
  { feature: 'Replacement Loyalty Credit', basic: '—', plus: '$100/yr accrued', complete: '$250/yr accrued' },
  { feature: 'Repair Workmanship Guarantee', basic: '1 Year', plus: '2 Years', complete: '3 Years' },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tenure: string;
  bio: string;
  specialty: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Arthur "Art" Harbor',
    role: 'Co-Founder & Master Plumber',
    tenure: '45 years (Est. 1981)',
    bio: 'Art started Harbor & Hale out of a single Ford Econoline van on East Sunshine in 1981. Though his son and operations team run day-to-day dispatch, Art still stops by morning shop huddles with fresh coffee.',
    specialty: 'Historic Springfield homes & copper hydronics',
    initials: 'AH',
  },
  {
    id: 'team-2',
    name: 'Diane Hale-Miller',
    role: 'President & Second-Generation Owner',
    tenure: '24 years',
    bio: 'Daughter of co-founder Walt Hale, Diane oversees customer care, technician training, and our flat-rate pricing book so every Springfield family gets a clear price before work begins.',
    specialty: 'Customer advocacy & apprentice mentoring',
    initials: 'DH',
  },
  {
    id: 'team-3',
    name: 'Caleb Dawson',
    role: 'Lead Heating & Cooling Technician',
    tenure: '14 years',
    bio: 'NATE-certified across heat pumps, gas furnaces, and airflow diagnostics. Caleb is the calm voice homeowners love seeing walk up the driveway on the coldest morning of January.',
    specialty: 'High-efficiency furnaces & dual-fuel heat pumps',
    initials: 'CD',
  },
  {
    id: 'team-4',
    name: 'Marcus Delgado',
    role: 'Master Drain & Sewer Specialist',
    tenure: '11 years',
    bio: 'Marcus leads our camera inspection and trenchless spot-repair crew. He knows nearly every clay sewer lateral from Rountree to Nixa and prides himself on saving mature shade trees.',
    specialty: 'HD sewer diagnostics & hydro-jetting',
    initials: 'MD',
  },
  {
    id: 'team-5',
    name: 'Eli Thompson',
    role: 'Water Heater & Repipe Foreman',
    tenure: '9 years',
    bio: 'Eli specializes in condensing tankless conversions, slab-leak overhead PEX repipes, and Missouri hard-water scale protection. His solder joints and manifold layouts look like textbook art.',
    specialty: 'Tankless conversions & acoustic leak repair',
    initials: 'ET',
  },
  {
    id: 'team-6',
    name: 'Claire Jennings',
    role: 'Dispatch & Comfort Coordinator',
    tenure: '8 years',
    bio: 'When you call (417) 555-0178, Claire or her Springfield-based team answers—never an overseas call center. She coordinates two-hour arrival windows and sends text alerts when your tech is en route.',
    specialty: 'Same-day dispatch & Harbor Club care',
    initials: 'CJ',
  },
];

export interface GeneralFAQ {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: GeneralFAQ[] = [
  {
    question: 'How does your diagnostic fee work?',
    answer:
      'We charge a straightforward, flat diagnostic fee to send a licensed, background-checked technician in a fully stocked truck to inspect your system and pinpoint the root cause. Before any repair begins, you receive an exact upfront quote—and if you move forward with the repair during that visit, we credit a portion of the diagnostic toward the job.',
  },
  {
    question: 'Do you provide upfront pricing before starting repairs?',
    answer:
      'Yes, every time. Harbor & Hale uses flat-rate repair pricing rather than open-ended hourly billing, so you are never penalized if a rusted bolt takes extra patience. You approve the exact total in writing before we turn a wrench.',
  },
  {
    question: 'Are financing options available for new HVAC systems or major plumbing projects?',
    answer:
      'Yes. For unexpected furnace, air conditioner, heat pump, or sewer replacements, we offer flexible monthly payment plans through trusted lending partners (subject to credit approval), including low-monthly-payment options and short-term promotional plans.',
  },
  {
    question: 'What warranties cover your repairs and new installations?',
    answer:
      'Standard repairs include a 1-year parts and workmanship guarantee (extending up to 3 years for Harbor Club Complete members). New HVAC and water heater installations carry full manufacturer equipment warranties—often 10 years on parts—plus our written labor warranty.',
  },
  {
    question: 'How do your scheduling windows work?',
    answer:
      'We respect your workday by booking tight two-hour arrival windows (such as 8–10 AM, 10 AM–12 PM, 1–3 PM, or 3–5 PM). Our Springfield dispatch desk also sends a courtesy text with your technician’s name and photo 20–30 minutes before arrival.',
  },
  {
    question: 'What does a Harbor Club membership include?',
    answer:
      'Harbor Club gives you two scheduled seasonal HVAC tune-ups (spring cooling and fall heating), priority scheduling, 10% to 20% off repairs, and—on Plus and Complete tiers—annual plumbing safety checks, water heater flushes, and waived after-hours dispatch fees.',
  },
  {
    question: 'How fast can you respond to a 24/7 emergency?',
    answer:
      'Our on-call Springfield technicians answer emergency dispatches 24 hours a day, 365 days a year. For active water leaks, sewer backups, gas odors, or zero-heat winter nights, we prioritize immediate dispatch and walk you through safe shut-off steps while we are on the road.',
  },
  {
    question: 'Do you really give free second opinions on replacement quotes?',
    answer:
      'Yes. If another company told you that your furnace, AC, or water heater must be replaced immediately, show us their written quote and we will inspect the unit at no charge. Sometimes a system genuinely needs replacement; other times a targeted repair buys several more good years.',
  },
  {
    question: 'Are your technicians licensed, insured, and background-checked?',
    answer:
      'Every technician is background-checked, drug-screened, and covered under our full general liability and workers’ compensation insurance. Our plumbing and mechanical crews work under active Missouri Master licensing.',
  },
  {
    question: 'Which towns around Springfield do you serve?',
    answer:
      'From our shop at 1420 E Sunshine St, we serve Springfield, Nixa, Ozark, Republic, Battlefield, Willard, Strafford, and Rogersville with no extra travel surcharges.',
  },
];

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Heating' | 'Cooling' | 'Plumbing' | 'Home Tips';
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: BlogSection[];
  relatedServiceSlugs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'preparing-hvac-for-ozarks-winter',
    title: 'Preparing Your HVAC System for an Ozarks Winter',
    category: 'Heating',
    author: 'Caleb Dawson',
    authorRole: 'Lead Heating & Cooling Technician',
    date: 'October 14, 2026',
    readTime: '5 min read',
    image: TRADE_PHOTOS.serviceKit.url,
    imageAlt: 'HVAC diagnostic tools laid out before a fall furnace safety inspection in Springfield',
    excerpt:
      'Southwest Missouri autumns have a habit of jumping from 74-degree afternoons straight into a 22-degree November freeze. When your furnace or heat pump sits idle for six humid months, dust settles on burners, condensate traps collect grime, and weak igniters wait for the first cold night to fail. Preparing your heating system in early fall takes less than an hour of homeowner prep paired with one thorough safety tune-up. Replacing a clogged air filter, clearing leaves two feet back from your outdoor heat pump coil, testing carbon monoxide detectors on every floor, and verifying your thermostat switches smoothly into heating mode all prevent midnight emergency calls. In this guide, we walk through the exact pre-winter checklist our Springfield technicians use on every call—plus the warning signs that mean it is smarter to schedule a repair before temperatures dip below freezing.',
    sections: [
      {
        id: 'test-before-freeze',
        heading: '1. Run a 15-Minute Heating Test in Mild Weather',
        paragraphs: [
          'Do not wait for the first hard frost to find out your furnace refuses to light. Set your thermostat to Heat and bump it three degrees above room temperature on a crisp morning.',
          'A slight dusty smell for the first five minutes is normal as dust burns off the heat exchanger, but metallic, electrical, or persistent fuel odors are reasons to shut the switch off and call a licensed technician.',
        ],
      },
      {
        id: 'airflow-and-filters',
        heading: '2. Fresh Filters and Unblocked Return Vents',
        paragraphs: [
          'Restricted airflow is the number-one cause of furnace limit-switch lockouts and cracked heat exchangers. Swap in a clean pleated filter (usually MERV 8 to MERV 11 unless your duct static pressure supports higher).',
        ],
        bullets: [
          'Walk through bedrooms and living areas to confirm rugs, drapes, or bookcases are not blocking large return grilles.',
          'Vacuum dust off supply registers and leave interior doors slightly cracked if rooms lack dedicated return vents.',
        ],
      },
      {
        id: 'heat-pump-clearance',
        heading: '3. Clear Leaves and Mulch Around Heat Pumps',
        paragraphs: [
          'If you rely on a heat pump, your outdoor unit works year-round. Wet oak leaves packed against aluminum fins block winter airflow and trigger premature defrost cycles or frozen coils.',
          'Keep at least 24 inches of clearance around all sides and verify the outdoor unit sits level above snow and ice runoff.',
        ],
      },
      {
        id: 'professional-safety-check',
        heading: '4. What a Pro Fall Tune-Up Checks That Homeowners Cannot',
        paragraphs: [
          'During a Harbor & Hale heating tune-up, we test micro-amp flame sensor signals, inspect heat exchangers for hairline fractures, measure gas manifold pressure, verify flue drafting, and check capacitor and blower motor amp draws.',
        ],
      },
    ],
    relatedServiceSlugs: ['furnace-repair', 'heat-pumps', 'tune-ups'],
  },
  {
    slug: 'signs-your-water-heater-is-failing',
    title: '6 Warning Signs Your Water Heater Is About to Fail',
    category: 'Plumbing',
    author: 'Eli Thompson',
    authorRole: 'Water Heater & Repipe Foreman',
    date: 'September 22, 2026',
    readTime: '5 min read',
    image: TRADE_PHOTOS.plumberCabinet.url,
    imageAlt: 'Plumber inspecting residential hot water piping and shutoff valves',
    excerpt:
      'Most homeowners rarely think about their water heater until a lukewarm morning shower or a spreading puddle in the garage demands immediate attention. In Springfield and the surrounding Ozarks, mineral-rich groundwater accelerates sediment buildup and anode rod wear, meaning traditional tank water heaters typically last 8 to 12 years. Fortunately, water heaters almost always give clear warning signs days or months before the steel tank bursts. Rusty hot water from kitchen faucets, rumbling or popping noises as burners heat through layers of calcium scale, dampness around the drain pan, fluctuating shower temperatures, and corrosion on top fittings all point to a unit nearing the end of its service life. Spotting these clues early lets you compare tank, tankless, and heat-pump options calmly instead of rushing an emergency swap after water damages your drywall or flooring.',
    sections: [
      {
        id: 'rust-and-sediment',
        heading: '1. Rusty Water and Popping Sounds',
        paragraphs: [
          'If cold water runs clear at your bathroom sink while hot water looks tea-colored, internal tank corrosion has likely moved past the sacrificial anode rod.',
          'Crackling, popping, or kettle-like rumbling happens when trapped water boils underneath thick mineral sediment at the bottom of the tank.',
        ],
      },
      {
        id: 'moisture-and-age',
        heading: '2. Moisture at the Base and the 10-Year Mark',
        paragraphs: [
          'First confirm dampness is not coming from a loose overhead supply nipple or dripping temperature-and-pressure relief valve. If water is seeping directly from the welded inner tank seam, replacement is the only safe fix.',
        ],
        bullets: [
          'Check the first four digits of your serial number—most brands encode the month and year of manufacture.',
          'Install a drain pan and battery water-alarm puck underneath any indoor closet or attic tank.',
        ],
      },
      {
        id: 'plan-before-burst',
        heading: '3. Plan Your Upgrade Before an Emergency',
        paragraphs: [
          'Scheduling a replacement before failure gives you time to evaluate a standard 40/50-gallon tank versus a condensing tankless or hybrid heat-pump model without emergency disruption.',
        ],
      },
    ],
    relatedServiceSlugs: ['water-heaters', 'tankless-water-heaters', 'leak-detection'],
  },
  {
    slug: 'seer-vs-seer2-missouri-homeowners',
    title: 'SEER vs. SEER2: What Changed and What It Means for Missouri Homeowners',
    category: 'Cooling',
    author: 'Caleb Dawson',
    authorRole: 'Lead Heating & Cooling Technician',
    date: 'August 11, 2026',
    readTime: '6 min read',
    image: TRADE_PHOTOS.hvacUnit.url,
    imageAlt: 'High-efficiency central air conditioning condenser unit in Springfield, MO',
    excerpt:
      'If you have started shopping for a new air conditioner or heat pump recently, you have probably noticed yellow EnergyGuide stickers now list SEER2 instead of SEER. That shift is not marketing fluff—it reflects updated Department of Energy testing rules designed to measure how HVAC systems actually perform inside real homes rather than ideal laboratory conditions. Older SEER tests assumed ultra-low duct static pressure that rarely exists in real Springfield attics and crawlspaces. SEER2 tests against five times more external static pressure, yielding slightly lower numerical ratings for the exact same mechanical efficiency. Under federal regional standards, Missouri homeowners installing a new split central AC must meet at least 13.4 SEER2 (equivalent to the old 14 SEER floor). Understanding how SEER2 compares across single-stage, two-stage, and variable-speed units helps you invest in real summer humidity comfort rather than paying for labels alone.',
    sections: [
      {
        id: 'why-seer2-exists',
        heading: 'Why Federal Testing Moved From SEER to SEER2',
        paragraphs: [
          'Real residential ductwork has bends, filters, and supply boots that create resistance called external static pressure. The legacy SEER test barely accounted for that resistance.',
          'SEER2 raises test static pressure from 0.1" WC to 0.5" WC, giving Springfield homeowners a far more honest snapshot of annual cooling electricity usage.',
        ],
      },
      {
        id: 'missouri-minimums',
        heading: 'Missouri Regional Minimums at a Glance',
        paragraphs: [
          'Missouri sits in the North regional zone for split central air conditioners (13.4 SEER2 minimum) while nationwide heat pump minimums start at 14.3 SEER2.',
        ],
        bullets: [
          '13.4–14.3 SEER2: Reliable entry-level single-stage systems with solid upfront value.',
          '15.2–16.5 SEER2: Two-stage units that run longer low-speed cycles for better Ozarks humidity control.',
          '17+ SEER2: Inverter variable-speed comfort for homeowners prioritizing whisper-quiet operation and lowest bills.',
        ],
      },
      {
        id: 'ducts-matter-most',
        heading: 'Why Ductwork Matters More Than Sticker Numbers',
        paragraphs: [
          'Even an 18 SEER2 condenser performs like an entry-level machine if connected to leaky, undersized ducts. That is why every Harbor & Hale AC replacement starts with a load calculation and static-pressure duct check.',
        ],
      },
    ],
    relatedServiceSlugs: ['ac-installation', 'heat-pumps', 'tune-ups'],
  },
  {
    slug: 'how-often-to-change-hvac-filters',
    title: 'How Often Should You Really Change Your HVAC Air Filter?',
    category: 'Home Tips',
    author: 'Diane Hale-Miller',
    authorRole: 'President & Second-Generation Owner',
    date: 'July 03, 2026',
    readTime: '4 min read',
    image: TRADE_PHOTOS.technicianTools.url,
    imageAlt: 'HVAC service specialist checking system airflow and filter cabinet fit',
    excerpt:
      'Every box of furnace filters prints "lasts up to 90 days" in bold letters, yet half the frozen evaporator coils and overheated furnaces our Springfield crews diagnose trace back to clogged filters changed too late. The honest answer to how often you should swap your filter depends far more on your household and filter thickness than the calendar printed on the cardboard. Standard one-inch pleated filters have limited surface area; in an Ozarks home with two golden retrievers, spring oak pollen, or ceiling fans running daily, a 1-inch filter can load up with dust in 30 to 45 days. Meanwhile, thicker 4-inch or 5-inch media cabinet filters hold several times more dust and legitimately last four to six months. Using a quick visual light test—plus choosing a sensible MERV 8 to 11 rating—keeps airflow strong, indoor coils clean, and utility bills steady all year.',
    sections: [
      {
        id: 'filter-thickness-table',
        heading: 'Filter Thickness Makes the Biggest Difference',
        paragraphs: [
          'Surface area determines how fast airflow resistance climbs as dust builds up.',
        ],
        bullets: [
          '1-inch fiberglass or pleated filter: Check monthly; replace every 30–60 days (30 days with pets or heavy remodeling dust).',
          '2-inch pleated filter: Usually lasts 60–90 days in normal Springfield households.',
          '4-inch or 5-inch deep media filter: Typically lasts 4–6 months while keeping static pressure low.',
        ],
      },
      {
        id: 'merv-trap',
        heading: 'The "Highest MERV" Mistake',
        paragraphs: [
          'Grabbing a dense MERV 13 or allergen 1-inch filter off a hardware store shelf can choke an older blower motor just as badly as a dirty filter. Unless your duct system was sized for high-MERV media, MERV 8 to MERV 11 is the sweet spot.',
        ],
      },
    ],
    relatedServiceSlugs: ['tune-ups', 'ac-repair', 'furnace-repair'],
  },
  {
    slug: 'what-to-do-when-pipes-freeze',
    title: 'What to Do When Pipes Freeze in Southwest Missouri (and How to Prevent It)',
    category: 'Plumbing',
    author: 'Marcus Delgado',
    authorRole: 'Master Drain & Sewer Specialist',
    date: 'January 19, 2026',
    readTime: '5 min read',
    image: TRADE_PHOTOS.wrenchHardware.url,
    imageAlt: 'Plumbing wrench and shutoff tools prepared for winter freeze pipe calls',
    excerpt:
      'When an Arctic front drops Springfield temperatures below zero with 25-mph north winds, crawlspace supply lines, garage water lines, and kitchen sink pipes along exterior walls can freeze solid within hours. If you turn on a faucet and only a slow trickle comes out, acting calmly in the first ten minutes can spare your home thousands of dollars in water damage—because pipes usually burst when ice expands and pressure builds right before thawing. Never use an open propane torch or high-heat propane heater inside wall cavities, and immediately locate your main water shut-off valve before attempting gentle warming. Opening cabinet doors, applying warm towels or a hair dryer toward the faucet end first, and knowing when to call our 24/7 emergency line protects both copper and PEX lines. Here is the exact step-by-step response plan and cold-weather prevention checklist we share with Ozarks neighbors.',
    sections: [
      {
        id: 'immediate-steps',
        heading: 'Immediate Steps When a Faucet Stops Flowing',
        paragraphs: [
          'First, find your main water shut-off valve (usually in the basement, crawlspace entry, or utility closet) so you can turn water off instantly if a split pipe begins spraying as ice melts.',
        ],
        bullets: [
          'Leave the affected faucet handle open slightly so expanding steam and water have an escape path.',
          'Apply gentle heat with a hair dryer, space heater safely watched from a distance, or warm damp towels—starting near the faucet and working back toward the freeze.',
          'Never use a blowtorch, kerosene heater, or open flame anywhere near framing or insulation.',
        ],
      },
      {
        id: 'when-to-call-emergency',
        heading: 'When to Call Harbor & Hale Immediately',
        paragraphs: [
          'If you see bulging copper, damp drywall, water in a ceiling fixture, or hear hissing inside a wall after turning the main valve back on, shut off the main immediately and call our 24/7 emergency dispatch.',
        ],
      },
    ],
    relatedServiceSlugs: ['leak-detection', 'water-heaters', 'fixture-installation'],
  },
  {
    slug: 'is-a-heat-pump-right-for-missouri',
    title: 'Is a Heat Pump Right for Missouri’s Four-Season Climate?',
    category: 'Heating',
    author: 'Caleb Dawson',
    authorRole: 'Lead Heating & Cooling Technician',
    date: 'May 28, 2026',
    readTime: '6 min read',
    image: TRADE_PHOTOS.neighborhoodHome.url,
    imageAlt: 'Springfield family home suited for modern inverter heat pump heating and cooling',
    excerpt:
      'For decades, Springfield homeowners heard the old rule of thumb that heat pumps stopped working well once Ozarks nights dipped below freezing. While that criticism held true for single-stage systems built in the 1990s, modern inverter-driven heat pumps have completely changed the math for Southwest Missouri. Today’s variable-speed heat pumps pull usable heat out of outdoor winter air efficiently down into the teens—and when paired with a high-efficiency gas furnace in a dual-fuel setup, you get the best of both worlds: low-cost electric heat through mild 30-to-55-degree Ozarks days and crisp gas furnace warmth during single-digit January snaps. Better yet, because a heat pump doubles as your central air conditioner in July, one well-matched system handles all four Missouri seasons smoothly. Here is how to decide between all-electric heat pump heating and a dual-fuel hybrid system for your home.',
    sections: [
      {
        id: 'how-modern-heat-pumps-work',
        heading: 'How Modern Inverter Heat Pumps Handle Cold Snaps',
        paragraphs: [
          'Unlike older units that ran either 100% on or 100% off, inverter compressors ramp smoothly from 25% to 100% capacity, delivering warmer supply air and far fewer icy coil lockouts.',
        ],
      },
      {
        id: 'all-electric-vs-dual-fuel',
        heading: 'All-Electric Heat Pump vs. Dual-Fuel Hybrid',
        paragraphs: [
          'If your home already has natural gas or propane, a dual-fuel hybrid pairs an electric heat pump with a condensing gas furnace. Your thermostat automatically switches to gas below roughly 25°F–30°F, keeping winter utility bills remarkably steady.',
          'For all-electric homes without gas service, upgrading from straight electric resistance heat to a cold-climate inverter heat pump can cut winter heating kWh substantially.',
        ],
      },
    ],
    relatedServiceSlugs: ['heat-pumps', 'furnace-installation', 'ac-installation'],
  },
];

export interface LearnArticle {
  slug: string;
  title: string;
  subtitle: string;
  readTime: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  comparisonTable?: { headers: string[]; rows: string[][] };
  relatedServiceSlugs: string[];
}

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: 'seer-ratings-explained',
    title: 'SEER & SEER2 Ratings Explained for Ozarks Homeowners',
    subtitle: 'What efficiency numbers actually save you—and when staging matters more than chasing the highest sticker.',
    readTime: '6 min guide',
    image: TRADE_PHOTOS.hvacUnit.url,
    imageAlt: 'Residential central cooling unit installed beside a Springfield home',
    intro:
      'Understanding SEER and SEER2 ratings keeps you from overpaying for features you do not need—or buying an entry-level unit that struggles through humid Springfield Julys.',
    sections: [
      {
        id: 'what-seer-means',
        heading: 'What Does SEER2 Actually Measure?',
        paragraphs: [
          'Seasonal Energy Efficiency Ratio 2 (SEER2) divides total cooling output over a typical cooling season by total watt-hours of electricity consumed, tested against realistic duct static pressure.',
          'Think of it like highway miles per gallon for your central air conditioner: higher numbers use less electricity for the same cooling work.',
        ],
      },
      {
        id: 'single-two-variable',
        heading: 'Staging Matters Just as Much as Efficiency',
        paragraphs: [
          'In Southwest Missouri, summer humidity makes 74°F feel clammy if your air conditioner blasts cold air for seven minutes and shuts right off. Two-stage and variable-speed units run longer on low speed, wringing far more moisture out of indoor air.',
        ],
      },
    ],
    comparisonTable: {
      headers: ['Tier', 'Typical SEER2', 'Compressor Type', 'Best Fit For'],
      rows: [
        ['Standard Efficiency', '13.4 – 14.3 SEER2', 'Single-Stage', 'Tight budgets, rental properties, well-shaded smaller homes'],
        ['Comfort Mid-Tier', '15.2 – 16.5 SEER2', 'Two-Stage', 'Most Springfield & Nixa family homes needing humidity control'],
        ['Premium Variable', '17.0 – 20+ SEER2', 'Inverter Variable', 'Forever homes, hot two-story layouts, quiet patio spaces'],
      ],
    },
    relatedServiceSlugs: ['ac-installation', 'heat-pumps', 'tune-ups'],
  },
  {
    slug: 'tank-vs-tankless-water-heaters',
    title: 'Tank vs. Tankless Water Heaters: An Honest Springfield Comparison',
    subtitle: 'Recovery rates, Missouri hard water care, venting requirements, and real lifespan differences.',
    readTime: '6 min guide',
    image: TRADE_PHOTOS.plumberCabinet.url,
    imageAlt: 'Clean copper and PEX residential hot water manifold connections',
    intro:
      'Choosing between a classic 50-gallon tank and an on-demand tankless water heater comes down to household hot water habits, gas or electrical capacity, and how long you plan to stay in your home.',
    sections: [
      {
        id: 'how-they-differ',
        heading: 'Stored Hot Water vs. Endless On-Demand Heating',
        paragraphs: [
          'A tank water heater keeps 40 or 50 gallons heated around the clock—simple to replace, lower upfront cost, and forgiving during brief power flickers on standing-pilot gas models.',
          'A condensing tankless heater fires high-capacity burners only when a faucet opens, delivering endless hot water for back-to-back showers while freeing up closet or garage floor space.',
        ],
      },
      {
        id: 'hard-water-note',
        heading: 'Missouri Hard Water & Venting Realities',
        paragraphs: [
          'Because Greene and Christian County water carries mineral hardness, tankless heat exchangers require a quick annual descaling flush (included in Harbor Club Complete) and often a gas-line or stainless/PVC vent upgrade during installation.',
        ],
      },
    ],
    comparisonTable: {
      headers: ['Factor', '40/50-Gal Tank', 'Condensing Tankless', 'Hybrid Heat-Pump Tank'],
      rows: [
        ['Typical Lifespan', '8–12 years', '15–20 years (with flushes)', '12–15 years'],
        ['Upfront Investment', 'Lowest', 'Higher (vent/gas upgrades)', 'Moderate–High'],
        ['Endless Showers', 'Limited by tank size', 'Yes (sized to GPM)', 'High efficiency + recovery'],
        ['Annual Maintenance', 'Drain sediment & check anode', 'Isolate & descale flush', 'Wash intake filter + flush'],
      ],
    },
    relatedServiceSlugs: ['water-heaters', 'tankless-water-heaters', 'leak-detection'],
  },
];
