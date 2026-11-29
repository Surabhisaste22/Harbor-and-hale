export interface Review {
  id: string;
  customerName: string;
  city: string;
  serviceSlug: string;
  serviceName: string;
  trade: 'Plumbing' | 'Heating' | 'Cooling';
  technicianName: string;
  rating: 5;
  platform: 'Google' | 'BBB' | 'Nextdoor' | 'Facebook';
  date: string;
  quote: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customerName: 'Martha & Dale Jenkins',
    city: 'Nixa',
    serviceSlug: 'furnace-installation',
    serviceName: 'Furnace Installation',
    trade: 'Heating',
    technicianName: 'Caleb',
    rating: 5,
    platform: 'Google',
    date: 'January 2026',
    quote:
      'Our 22-year-old furnace quit during a 9-degree cold snap in Nixa. Caleb walked us through two repair options and a 96% AFUE replacement without a shred of pressure. The install crew laid drop cloths from the garage to the utility closet and finished before dinner.',
  },
  {
    id: 'rev-2',
    customerName: 'Trevor Holloway',
    city: 'Ozark',
    serviceSlug: 'ac-installation',
    serviceName: 'AC Installation',
    trade: 'Cooling',
    technicianName: 'Nathan',
    rating: 5,
    platform: 'Google',
    date: 'July 2026',
    quote:
      'We kept getting wildly different quotes from other outfits until Nathan spent 45 minutes doing an actual load calculation and checking our Ozark attic ductwork. Sealing the return plenum fixed a hot back bedroom we had complained about for eight summers.',
  },
  {
    id: 'rev-3',
    customerName: 'Diane Kowalski',
    city: 'Republic',
    serviceSlug: 'tankless-water-heaters',
    serviceName: 'Tankless Water Heaters',
    trade: 'Plumbing',
    technicianName: 'Eli',
    rating: 5,
    platform: 'BBB',
    date: 'March 2026',
    quote:
      'Eli converted our failing 50-gallon gas tank to a condensing tankless unit in one clean day. He upgraded the gas sediment trap, ran neat stainless venting, and explained how the yearly flush works with our hard Republic water.',
  },
  {
    id: 'rev-4',
    customerName: 'Greg & Paula Simmons',
    city: 'Springfield',
    serviceSlug: 'sewer-line-repair',
    serviceName: 'Sewer Line Repair',
    trade: 'Plumbing',
    technicianName: 'Marcus',
    rating: 5,
    platform: 'Google',
    date: 'April 2026',
    quote:
      'Other plumbers wanted to dig up our entire Rountree front yard. Marcus ran a sewer camera, marked the exact tree-root offset six feet from the sidewalk, and completed a clean spot repair in one afternoon. Our century-old oak tree is still standing.',
  },
  {
    id: 'rev-5',
    customerName: 'Hannah Pritchett',
    city: 'Springfield',
    serviceSlug: 'heat-pumps',
    serviceName: 'Heat Pumps',
    trade: 'Heating',
    technicianName: 'Owen',
    rating: 5,
    platform: 'Nextdoor',
    date: 'October 2026',
    quote:
      'Finding someone who respects a 1928 Phelps Grove bungalow is rare. Owen and his team paired a quiet variable-speed heat pump with our existing cast-iron registers and carefully routed lines so nothing marred our original woodwork.',
  },
  {
    id: 'rev-6',
    customerName: 'Curtis & Brenda Vance',
    city: 'Battlefield',
    serviceSlug: 'leak-detection',
    serviceName: 'Leak Detection',
    trade: 'Plumbing',
    technicianName: 'Wyatt',
    rating: 5,
    platform: 'Google',
    date: 'August 2026',
    quote:
      'When our kitchen tile felt warm and the water meter kept spinning, Wyatt traced the slab leak with acoustic gear in under 30 minutes. He rerouted our hot and cold lines cleanly overhead through the attic and left zero drywall mess behind.',
  },
  {
    id: 'rev-7',
    customerName: 'Rachel McAllister',
    city: 'Springfield',
    serviceSlug: 'ac-repair',
    serviceName: 'AC Repair',
    trade: 'Cooling',
    technicianName: 'Caleb',
    rating: 5,
    platform: 'Facebook',
    date: 'June 2026',
    quote:
      'Our upstairs AC started blowing warm air on a 96-degree Saturday. Caleb arrived inside the two-hour window, showed me the failed dual-run capacitor and pitted contactor, gave the flat-rate price upfront, and had cool air moving in 40 minutes.',
  },
  {
    id: 'rev-8',
    customerName: 'Kenneth Blevins',
    city: 'Willard',
    serviceSlug: 'furnace-repair',
    serviceName: 'Furnace Repair',
    trade: 'Heating',
    technicianName: 'Nathan',
    rating: 5,
    platform: 'Google',
    date: 'December 2025',
    quote:
      'The furnace kept lighting for ten seconds and shutting right back off. Nathan diagnosed a weak igniter and oxidized flame sensor, cleaned the burners, checked carbon monoxide levels, and charged exactly what he quoted before turning a wrench.',
  },
  {
    id: 'rev-9',
    customerName: 'Sandra O’Neill',
    city: 'Strafford',
    serviceSlug: 'water-heaters',
    serviceName: 'Water Heaters',
    trade: 'Plumbing',
    technicianName: 'Eli',
    rating: 5,
    platform: 'BBB',
    date: 'May 2026',
    quote:
      'We noticed rusty water and a loud popping sound from our basement tank. Eli drained the old unit, hauled it out without scratching our stairs, and installed a new 50-gallon tank with an expansion tank and brass shut-off valve.',
  },
  {
    id: 'rev-10',
    customerName: 'Brian & Alicia Foster',
    city: 'Rogersville',
    serviceSlug: 'ductless-mini-splits',
    serviceName: 'Ductless Mini-Splits',
    trade: 'Cooling',
    technicianName: 'Owen',
    rating: 5,
    platform: 'Nextdoor',
    date: 'September 2026',
    quote:
      'Our sunroom above the garage was unusable from June through September. Owen mounted a whisper-quiet mini-split head on the gable wall and hid the line-set inside color-matched channel. Now it is our favorite room in the house.',
  },
  {
    id: 'rev-11',
    customerName: 'Dennis Hargrove',
    city: 'Nixa',
    serviceSlug: 'drain-cleaning',
    serviceName: 'Drain Cleaning',
    trade: 'Plumbing',
    technicianName: 'Marcus',
    rating: 5,
    platform: 'Google',
    date: 'February 2026',
    quote:
      'After two bottle-of-drain-cleaner fails, Marcus cleared a stubborn kitchen grease blockage using proper cable augers and verified the pipe was spotless with a camera. Straightforward pricing and zero mess on my cabinets.',
  },
  {
    id: 'rev-12',
    customerName: 'Evelyn Chastain',
    city: 'Springfield',
    serviceSlug: 'tune-ups',
    serviceName: 'AC & Heating Tune-Ups',
    trade: 'Cooling',
    technicianName: 'Wyatt',
    rating: 5,
    platform: 'Google',
    date: 'April 2026',
    quote:
      'We joined Harbor Club three years ago after Harbor & Hale saved us from an unnecessary compressor replacement. Wyatt did our spring AC tune-up this week, rinsed the coils, checked static pressure, and sent photos of every reading.',
  },
];
