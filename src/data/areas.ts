export interface ServiceArea {
  slug: string;
  town: string;
  state: string;
  county: string;
  zipCodes: string;
  driveTime: string;
  localIntro: string;
  neighborhoods: string[];
  housingProfile: string;
  climateNote: string;
  commonIssues: string[];
  featuredServiceSlugs: string[];
  localFaqs: { question: string; answer: string }[];
  coordinatesLabel: string;
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: 'springfield',
    town: 'Springfield',
    state: 'MO',
    county: 'Greene County',
    zipCodes: '65802, 65803, 65804, 65806, 65807, 65809, 65810',
    driveTime: 'Home Dispatch (10–20 min)',
    localIntro:
      'Based right on East Sunshine Street since 1981, Harbor & Hale serves every corner of Springfield—from century bungalows in Rountree and Phelps Grove to brick ranches in Brentwood and newer two-story homes in Ravenwood and Galloway. Ozarks humidity pushes AC coils hard in July, while clay soil, mature oak roots, and winter ice snaps test older cast-iron drains and furnaces.',
    neighborhoods: ['Rountree', 'Phelps Grove', 'Brentwood', 'Galloway', 'Walnut Street Historic District'],
    housingProfile: '1920s–1950s historic craftsman bungalows, mid-century ranches, and newer south-side subdivisions',
    climateNote: 'Humid 95°F summers and sudden January Arctic blasts with ice-storm power risks',
    commonIssues: [
      'Tree-root intrusion in older clay and cast-iron sewer laterals',
      'Undersized return ductwork in 1940s–1970s homes causing hot bedrooms',
      'Sediment buildup in tank water heaters from Greene County hard water',
      'Heat pump defrost & auxiliary-heat balance during freezing rain',
    ],
    featuredServiceSlugs: ['ac-repair', 'furnace-repair', 'sewer-line-repair', 'heat-pumps', 'water-heaters', 'drain-cleaning'],
    localFaqs: [
      {
        question: 'How quickly can a Springfield technician reach my home?',
        answer:
          'Because our shop and stocked parts warehouse sit on East Sunshine Street, most Springfield service calls receive same-day arrival within a tight two-hour window. True emergencies like burst pipes or zero-heat winter nights are dispatched 24/7.',
      },
      {
        question: 'Do you work on older crawlspace and radiator homes near Missouri State and Rountree?',
        answer:
          'Yes. Over four decades in Springfield, our crews have serviced hundreds of historic pier-and-beam homes, narrow attic air handlers, and older copper or galvanized plumbing lines without tearing up original plaster and woodwork.',
      },
      {
        question: 'Are City Utilities of Springfield rebates supported on high-efficiency installs?',
        answer:
          'When qualifying heat pumps, smart thermostats, or high-efficiency water heaters are eligible for City Utilities rebate programs, we provide full AHRI certificates, load calculations, and model documentation so your paperwork goes smoothly.',
      },
    ],
    coordinatesLabel: '37.1816° N, 93.2681° W • Greene County Dispatch',
  },
  {
    slug: 'nixa',
    town: 'Nixa',
    state: 'MO',
    county: 'Christian County',
    zipCodes: '65714',
    driveTime: '15–22 min south via US-160',
    localIntro:
      'Nixa’s fast-growing neighborhoods—including Kelley Manor, Autumn Brook, and the Fremont Hills corridor—feature a mix of 1990s builder-grade HVAC equipment reaching retirement age and newer custom homes along Highway CC. Harbor & Hale trucks roll south down Campbell and Highway 160 daily for furnace replacements, AC repairs, and water heater upgrades.',
    neighborhoods: ['Fremont Hills', 'Kelley Manor', 'Autumn Brook', 'Village at Wicklow', 'Northview'],
    housingProfile: '1990s–2010s family two-stories, slab-on-grade ranches, and newer custom builds',
    climateNote: 'Exposed ridge winds along Highway 14 and high summer cooling loads on west-facing attics',
    commonIssues: [
      'Builder-grade furnaces from the late 1990s and 2000s developing heat-exchanger cracks',
      'High static pressure and noisy returns in two-story Nixa floor plans',
      'Pressure-reducing valve (PRV) failures causing hammering pipes',
      'Condensate drain clogs in attic air handlers during peak August humidity',
    ],
    featuredServiceSlugs: ['furnace-installation', 'ac-repair', 'water-heaters', 'drain-cleaning', 'tune-ups', 'leak-detection'],
    localFaqs: [
      {
        question: 'Do you charge an extra travel fee for Nixa appointments?',
        answer:
          'Never. Nixa is part of our core service zone just south of Springfield, so you pay the exact same upfront flat-rate diagnostic and repair pricing as Springfield homeowners.',
      },
      {
        question: 'Can you balance uneven second-floor temperatures in two-story Nixa homes?',
        answer:
          'Yes. We evaluate static pressure, damper balance, and return-air sizing—and when appropriate, install zoned systems or ductless mini-splits for bonus rooms over garages.',
      },
      {
        question: 'Do you handle Christian County and City of Nixa mechanical permits?',
        answer:
          'Yes. For furnace replacements, water heaters, and full AC installations, our office pulls any required municipal permits and coordinates final inspection.',
      },
    ],
    coordinatesLabel: '37.0434° N, 93.2944° W • Christian County Route',
  },
  {
    slug: 'ozark',
    town: 'Ozark',
    state: 'MO',
    county: 'Christian County',
    zipCodes: '65721',
    driveTime: '18–25 min south via US-65',
    localIntro:
      'From historic brick homes around the Ozark Square and Finley River valley to hilltop subdivisions like Millwood, Timber Creek, and Rivercut Borders, Ozark homes face steep terrain water pressure swings and muggy river-valley summers. We keep dedicated HVAC and plumbing vans stationed along the US-65 corridor every weekday.',
    neighborhoods: ['Ozark Historic Square', 'Timber Creek', 'Stonebrook', 'Riverside Estates', 'Selmore'],
    housingProfile: 'Historic downtown cottages, split-foyer valley homes, and newer hilltop developments',
    climateNote: 'Valley humidity near Finley River paired with cold winter winds across Highway 14',
    commonIssues: [
      'Excessive municipal water pressure requiring PRV and thermal expansion tanks',
      'Leaky crawlspace ductwork robbing cooling capacity in valley homes',
      'Frozen exterior hose bibs and garage water lines during cold snaps',
      'Aging R-22 and early R-410A AC condensers struggling in 95°F heat',
    ],
    featuredServiceSlugs: ['ac-installation', 'ac-repair', 'water-heaters', 'ductless-mini-splits', 'leak-detection', 'furnace-repair'],
    localFaqs: [
      {
        question: 'Can Harbor & Hale inspect and seal leaky Ozark crawlspace ducts?',
        answer:
          'Yes. Before recommending a larger AC unit, we inspect accessible supply and return trunks in your crawlspace or attic and seal leaks with mastic so conditioned air reaches your rooms instead of cooling the floor joists.',
      },
      {
        question: 'Why does my water pressure surge or bang in Ozark?',
        answer:
          'Elevation changes around Ozark often create street pressures above 80 PSI. Testing and replacing a worn pressure-reducing valve (PRV) plus adding a thermal expansion tank protects your water heater and appliance solenoids.',
      },
      {
        question: 'Are emergency nights and weekends covered in Ozark?',
        answer:
          'Yes. Our on-call Springfield and Christian County technicians respond 24/7 for active leaks, sewer backups, and no-heat emergencies.',
      },
    ],
    coordinatesLabel: '37.0209° N, 93.2060° W • Finley River Corridor',
  },
  {
    slug: 'republic',
    town: 'Republic',
    state: 'MO',
    county: 'Greene & Christian Counties',
    zipCodes: '65738',
    driveTime: '20–25 min southwest via US-60',
    localIntro:
      'Republic blends established neighborhoods near Miller Park and Hines Street with bustling new additions along US-60 and Brookline. Hard mineral water and fast residential growth make water heater efficiency, tankless upgrades, and reliable summer AC performance top priorities for Republic families.',
    neighborhoods: ['Brookline Station', 'Stone Creek', 'Shuyler Ridge', 'Old Town Republic', 'Lakeshore'],
    housingProfile: '1970s–1980s brick ranches and fast-growing 2000s–2020s family subdivisions',
    climateNote: 'Open prairie winds along I-44 and US-60 causing higher winter heating loads',
    commonIssues: [
      'Mineral scale choking gas and electric water heater elements',
      'Failed furnace igniters and flame sensors during windy winter cold fronts',
      'Slow kitchen and main-bath drains in older ranch homes',
      'Under-charged or corroded outdoor AC coils',
    ],
    featuredServiceSlugs: ['tankless-water-heaters', 'water-heaters', 'furnace-repair', 'ac-repair', 'drain-cleaning', 'tune-ups'],
    localFaqs: [
      {
        question: 'Is a tankless water heater a good fit for Republic’s hard water?',
        answer:
          'Yes—provided it is paired with service isolation valves and annual descaling flushes (or a whole-home scale filter). We install condensing tankless units sized specifically for Missouri’s incoming winter groundwater temperatures.',
      },
      {
        question: 'Do you service both Greene County and Christian County sides of Republic?',
        answer:
          'Yes, our trucks cover every neighborhood in 65738 with no mileage surcharge.',
      },
      {
        question: 'Can you give a second opinion on a furnace replacement quote in Republic?',
        answer:
          'Gladly. We offer a free, written second opinion on any competitor’s replacement quote—checking the actual heat exchanger, static pressure, and amp draws before you spend thousands.',
      },
    ],
    coordinatesLabel: '37.1201° N, 93.4802° W • US-60 West Route',
  },
  {
    slug: 'battlefield',
    town: 'Battlefield',
    state: 'MO',
    county: 'Greene County',
    zipCodes: '65619',
    driveTime: '15 min southwest via FF / Sunshine',
    localIntro:
      'Just minutes down West Sunshine and Highway FF from our shop, Battlefield is filled with quiet slab-on-grade ranches, family cul-de-sacs near Wilson’s Creek, and larger rural-edge acreage properties. Because many Battlefield homes sit on concrete slabs, acoustic leak detection and clean overhead copper/PEX repipes are services we perform weekly.',
    neighborhoods: ['Sunset Strip', 'Autumn Woods', 'Cloverdale', 'Wilson’s Creek Corridor', 'Highway FF Estates'],
    housingProfile: 'Slab-on-grade single-story ranches, split-levels, and rural acreage homes',
    climateNote: 'Hot attic spaces above low-pitched ranch roofs and winter slab chill',
    commonIssues: [
      'Under-slab copper hot water pinhole leaks in 1980s–1990s ranches',
      'Low attic clearances requiring careful air-handler sizing',
      'Aging electric furnaces ready for dual-fuel or heat pump conversion',
      'Main sewer cleanout backups from settled yard piping',
    ],
    featuredServiceSlugs: ['leak-detection', 'fixture-installation', 'ac-installation', 'heat-pumps', 'sewer-line-repair', 'water-heaters'],
    localFaqs: [
      {
        question: 'If we have a slab leak in Battlefield, do you have to jackhammer the kitchen floor?',
        answer:
          'Often no! After pinpointing the leak acoustically, we frequently recommend rerouting the affected hot or cold line overhead through insulated attic chases with Type-A PEX—preserving your tile and hardwood floors.',
      },
      {
        question: 'Do you work on homes with private wells or septic connections near Battlefield?',
        answer:
          'Yes. While we focus on interior plumbing, drain lines, pressure tanks, and sewer lateral repairs up to your septic tank, we clearly explain what sits on the indoor/lateral side.',
      },
      {
        question: 'How soon can you come out for a leaking water heater or no-AC call?',
        answer:
          'Because Battlefield borders southwest Springfield, we can usually get a truck to your driveway the very same day.',
      },
    ],
    coordinatesLabel: '37.1159° N, 93.3688° W • Highway FF Corridor',
  },
  {
    slug: 'willard',
    town: 'Willard',
    state: 'MO',
    county: 'Greene County',
    zipCodes: '65781',
    driveTime: '20 min northwest via MO-13 / US-160',
    localIntro:
      'Along the Frisco Highline Trail and out toward Orchard Hills and Hoffman Estates, Willard homeowners value dependable tradespeople who fix things right the first time without big-city gimmicks. Harbor & Hale keeps Willard heating, cooling, and plumbing systems ready for both open-country winter freezes and July mugginess.',
    neighborhoods: ['Orchard Hills', 'Hoffman Estates', 'Old Town Willard', 'Frisco Trail Corridor', 'Jackson Street'],
    housingProfile: 'Established brick ranches, family subdivisions, and rural-fringe homesteads',
    climateNote: 'Brisk northwest winter gusts across open farmland and intense summer UV exposure on outdoor condensers',
    commonIssues: [
      'Short-cycling gas and propane furnaces during cold January winds',
      'Outdoor heat pump coils fouled with cottonwood seeds and field dust',
      'Basement sump and water heater pan drainage issues',
      'Kitchen and laundry drain clogs in older cast-iron branch lines',
    ],
    featuredServiceSlugs: ['furnace-repair', 'heat-pumps', 'tune-ups', 'drain-cleaning', 'water-heaters', 'ac-repair'],
    localFaqs: [
      {
        question: 'Do you service propane furnaces as well as natural gas in Willard?',
        answer:
          'Yes. Our heating technicians carry LP conversion kits, manifold gauges, and combustion analyzers for both natural gas and propane furnaces around Willard.',
      },
      {
        question: 'How does Harbor Club benefit Willard homeowners?',
        answer:
          'Harbor Club members get two scheduled seasonal tune-ups—spring coil cleaning (crucial with Willard’s cottonwood fluff) and fall furnace safety testing—plus priority scheduling and repair discounts.',
      },
      {
        question: 'Are your technicians background-checked before entering our home?',
        answer:
          'Every single Harbor & Hale technician passes pre-employment criminal background checks, drug screening, and ongoing technical training, and arrives in a marked truck wearing photo ID.',
      },
    ],
    coordinatesLabel: '37.3050° N, 93.4282° W • Northwest Greene Route',
  },
  {
    slug: 'strafford',
    town: 'Strafford',
    state: 'MO',
    county: 'Greene County',
    zipCodes: '65757',
    driveTime: '18–24 min northeast via I-44',
    localIntro:
      'Strafford sits along the I-44 ridge east of Springfield, where homes near Old Route 66, Crooked Creek, and the northern timberline rely heavily on heat pumps, propane or gas furnaces, and durable plumbing. Harbor & Hale provides straightforward flat-rate diagnostics and full replacements throughout Strafford.',
    neighborhoods: ['Old Route 66 Corridor', 'Crooked Creek', 'Pinewood Estates', 'Farm Road 213', 'Town Center'],
    housingProfile: 'Country ranches, custom timber-edge homes, and classic Route 66 era properties',
    climateNote: 'Elevated I-44 ridge winds and freezing rain that demand reliable backup heating',
    commonIssues: [
      'Heat pump auxiliary strips staying locked on and spiking winter electric bills',
      'Frozen exterior sillcocks and crawlspace supply pipes',
      'Worn blower motors and capacitors in aging air handlers',
      'Root-blocked sewer laterals and sluggish tub drains',
    ],
    featuredServiceSlugs: ['heat-pumps', 'furnace-installation', 'ac-repair', 'water-heaters', 'leak-detection', 'drain-cleaning'],
    localFaqs: [
      {
        question: 'Why does my Strafford electric bill jump every January with a heat pump?',
        answer:
          'When outdoor coils ice over or a reversing valve/defrost board misbehaves, your system falls back on expensive electric resistance heat strips. Our winter tune-up checks balance points and defrost sensors to keep bills steady.',
      },
      {
        question: 'Can you replace frost-free outdoor faucets before winter freezes hit?',
        answer:
          'Yes. Installing true frost-free sillcocks with proper slope and interior shut-off ball valves is one of our fastest autumn plumbing visits in Strafford.',
      },
      {
        question: 'Do you offer upfront pricing before work starts?',
        answer:
          'Always. After diagnosing the issue, your technician reviews a clear flat-rate quote before any repair begins.',
      },
    ],
    coordinatesLabel: '37.2698° N, 93.1160° W • I-44 East Corridor',
  },
  {
    slug: 'rogersville',
    town: 'Rogersville',
    state: 'MO',
    county: 'Greene & Webster Counties',
    zipCodes: '65742',
    driveTime: '20–26 min southeast via US-60',
    localIntro:
      'Out along US-60 toward Rogersville and Logan-Rogersville schools, homeowners deal with rolling Ozarks hills, high summer humidity, and rural water pressure variations. From ductless mini-splits for bonus rooms to whole-home AC replacements and reliable water heaters, Harbor & Hale brings 40+ years of Springfield craft to your doorstep.',
    neighborhoods: ['Logan-Rogersville Corridor', 'Redwood Estates', 'Center Street', 'Highway 60 South', 'Woodland Hills'],
    housingProfile: 'Brick family homes, walkout basements, and custom acreage builds',
    climateNote: 'Damp walkout basements in summer and chilly hilltop winter mornings',
    commonIssues: [
      'Basement moisture and oversized AC units short-cycling without dehumidifying',
      'Walkout-basement bonus rooms needing dedicated ductless zoning',
      'Failing tank water heaters past the 10-year mark',
      'Noisy furnace inducer motors and cracked pressure-switch tubing',
    ],
    featuredServiceSlugs: ['ductless-mini-splits', 'ac-installation', 'furnace-repair', 'water-heaters', 'boilers', 'fixture-installation'],
    localFaqs: [
      {
        question: 'Can a two-stage or variable-speed AC help my sticky Rogersville home feel cooler?',
        answer:
          'Yes. Longer, lower-speed cooling cycles pull noticeably more humidity out of Ozarks summer air than an oversized single-stage unit, letting you feel comfortable at a higher thermostat setting.',
      },
      {
        question: 'Do you install mini-splits for workshops, sunrooms, and walkout basements in Rogersville?',
        answer:
          'Yes—ductless mini-splits are ideal for spaces your main ductwork never reaches well, delivering efficient heating and cooling without tearing into finished walls.',
      },
      {
        question: 'How do I book an appointment in Rogersville?',
        answer:
          'Call (417) 555-0178 or use our online scheduling form to pick your preferred date and morning or afternoon arrival window.',
      },
    ],
    coordinatesLabel: '37.1167° N, 93.0555° W • US-60 Southeast Route',
  },
];
