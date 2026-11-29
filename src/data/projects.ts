import { TRADE_PHOTOS } from './photos';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  city: string;
  state: string;
  serviceSlug: string;
  serviceName: string;
  trade: 'Plumbing' | 'Heating' | 'Cooling';
  timeline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  challenge: string;
  whatWeDid: string[];
  specs: ProjectSpec[];
  reviewId: string;
  relatedSlugs: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'nixa-high-efficiency-furnace-replacement',
    title: '96% AFUE Gas Furnace Replacement in Nixa',
    city: 'Nixa',
    state: 'MO',
    serviceSlug: 'furnace-installation',
    serviceName: 'Furnace Installation',
    trade: 'Heating',
    timeline: '1 day',
    summary:
      'Replaced a cracked 22-year-old 80% furnace in Kelley Manor with a two-stage 96% AFUE condensing gas furnace and sealed return transition.',
    heroImage: TRADE_PHOTOS.serviceKit.url,
    heroAlt: 'Diagnostic gauges and furnace installation tools used on a Nixa heating upgrade',
    beforeImage: TRADE_PHOTOS.wrenchHardware.url,
    beforeAlt: 'Aging mechanical fittings and worn components prior to Nixa furnace replacement',
    afterImage: TRADE_PHOTOS.serviceKit.url,
    afterAlt: 'Calibrated diagnostic instruments confirming steady static pressure on the new Nixa furnace',
    challenge:
      'During a single-digit January cold snap, the homeowners noticed a sharp metallic odor and frequent burner lockouts. A combustion and borescope inspection revealed hairline cracks in the 22-year-old heat exchanger plus an undersized return drop starving the blower of airflow.',
    whatWeDid: [
      'Performed a Manual J room-by-room heat load calculation to confirm a 70,000 BTU two-stage unit fit the 2,150 sq ft home.',
      'Safely disconnected, recovered, and hauled away the legacy 80% AFUE furnace and rusted flue transition.',
      'Installed a 96% AFUE two-stage variable-speed gas furnace on anti-vibration isolation pads.',
      'Ran new Schedule 40 PVC two-pipe direct combustion air intake and exhaust venting out the side wall.',
      'Fabricated a wider sheet-metal return boot with a 4-inch pleated media filter cabinet and verified 0.48" WC static pressure.',
    ],
    specs: [
      { label: 'Equipment Installed', value: 'Two-Stage Condensing Gas Furnace, 96% AFUE' },
      { label: 'Blower Motor', value: 'Variable-Speed ECM Constant-Torque' },
      { label: 'Filtration Upgrade', value: '4-Inch MERV 11 Pleated Media Cabinet' },
      { label: 'Venting', value: '2-Inch Schedule 40 PVC Direct-Vent Intake & Exhaust' },
      { label: 'Gas & Electrical', value: 'New Sediment Trap, Ball Valve & Dedicated Shutoff Switch' },
      { label: 'Commissioning Checks', value: 'Manifold Gas Pressure, Temperature Rise (44°F), CO Test (0 ppm)' },
    ],
    reviewId: 'rev-1',
    relatedSlugs: [
      'ozark-whole-home-ac-duct-sealing',
      'springfield-historic-home-heat-pump',
      'republic-tankless-water-heater-conversion',
    ],
  },
  {
    slug: 'ozark-whole-home-ac-duct-sealing',
    title: 'Whole-Home AC Replacement & Attic Duct Sealing in Ozark',
    city: 'Ozark',
    state: 'MO',
    serviceSlug: 'ac-installation',
    serviceName: 'AC Installation',
    trade: 'Cooling',
    timeline: '2 days',
    summary:
      'Installed a 16.2 SEER2 two-stage central air conditioner paired with mastic-sealed attic trunk lines to cure an overheated back bedroom.',
    heroImage: TRADE_PHOTOS.hvacUnit.url,
    heroAlt: 'High-efficiency outdoor air conditioning condenser installed at an Ozark residence',
    beforeImage: TRADE_PHOTOS.technicianTools.url,
    beforeAlt: 'Technician evaluating leaky attic air duct connections and worn condenser wiring',
    afterImage: TRADE_PHOTOS.hvacUnit.url,
    afterAlt: 'Level composite-pad outdoor AC condenser and insulated suction line in Ozark',
    challenge:
      'The homeowner’s old 3.5-ton single-stage unit ran continuously from noon until 9 PM on 95-degree days while the west-facing master bedroom stayed 6 degrees warmer than the hallway. Attic inspection showed disconnected boot collars and unsealed plenum seams bleeding cold air into the rafters.',
    whatWeDid: [
      'Completed a full Manual J load calculation and static-pressure duct test before sizing the 3-ton two-stage condenser.',
      'Recovered legacy R-22 refrigerant per EPA Section 608 guidelines and flushed and pressure-tested copper line sets.',
      'Set a level composite condenser pad with hail-guard louvering, new electrical whip, and surge protection.',
      'Re-strapped sagging flex runs in the attic and mastic-sealed every trunk seam, take-off collar, and plenum joint.',
      'Balanced manual trunk dampers and verified a 19°F indoor coil temperature split and subcooling to manufacturer spec.',
    ],
    specs: [
      { label: 'Cooling Efficiency', value: '16.2 SEER2 Two-Stage Scroll Condenser' },
      { label: 'Capacity & Matching', value: '3.0-Ton Matched Evaporator Coil & TXV Metering' },
      { label: 'Ductwork Remediation', value: 'Fiber-Mesh Tape + Water-Based Mastic on 14 Take-Offs' },
      { label: 'Condensate Protection', value: 'Secondary Drain Pan + Float Safety Cutout Switch' },
      { label: 'Thermostat', value: 'Programmable Two-Stage Humidity-Control Thermostat' },
      { label: 'Measured Split', value: '19.4°F Supply-to-Return Delta-T at Full Load' },
    ],
    reviewId: 'rev-2',
    relatedSlugs: [
      'nixa-high-efficiency-furnace-replacement',
      'springfield-historic-home-heat-pump',
      'battlefield-kitchen-repipe-slab-leak',
    ],
  },
  {
    slug: 'republic-tankless-water-heater-conversion',
    title: 'Condensing Tankless Water Heater Conversion in Republic',
    city: 'Republic',
    state: 'MO',
    serviceSlug: 'tankless-water-heaters',
    serviceName: 'Tankless Water Heaters',
    trade: 'Plumbing',
    timeline: '1 day',
    summary:
      'Converted a leaking 50-gallon garage tank to a wall-mounted 0.96 UEF condensing tankless system with scale protection.',
    heroImage: TRADE_PHOTOS.plumberCabinet.url,
    heroAlt: 'Clean copper and PEX manifold connections installed during a Republic plumbing upgrade',
    beforeImage: TRADE_PHOTOS.wrenchHardware.url,
    beforeAlt: 'Corroded legacy tank water heater fittings prior to Republic conversion',
    afterImage: TRADE_PHOTOS.plumberCabinet.url,
    afterAlt: 'Organized copper shut-off valves and braided connections after tankless installation',
    challenge:
      'A family of five in Republic kept running out of hot water halfway through morning showers, and mineral sediment at the bottom of their 12-year-old gas tank had begun weeping rust around the drain valve.',
    whatWeDid: [
      'Drained, disconnected, and removed the failing 50-gallon tank and patched the garage platform.',
      'Mounted a 199,000 BTU condensing gas tankless water heater on recessed structural wall framing.',
      'Upsized the gas branch line with a dedicated sediment trap and full-port shutoff to support full-fire demand.',
      'Installed brass service-isolation flush valves, a condensate neutralizer tube, and an inline scale-inhibitor cartridge.',
      'Tested simultaneous flow across two showers and a dishwasher at a steady 120°F.',
    ],
    specs: [
      { label: 'Unit Type', value: '199,000 BTU Condensing Gas Tankless (0.96 UEF)' },
      { label: 'Flow Rating', value: 'Up to 9.8 GPM at Missouri Groundwater Delta' },
      { label: 'Water Treatment', value: 'Polyphosphate Scale-Inhibitor Cartridge + Flush Kit' },
      { label: 'Valves & Piping', value: 'Brass Isolation Service Valves, Type-L Copper Header' },
      { label: 'Exhaust & Intake', value: 'Concentric Wall Termination Through Exterior Rim' },
      { label: 'Warranty Coverage', value: '15-Year Heat Exchanger / 5-Year Parts & Labor Plan' },
    ],
    reviewId: 'rev-3',
    relatedSlugs: [
      'battlefield-kitchen-repipe-slab-leak',
      'springfield-sewer-line-camera-spot-repair',
      'nixa-high-efficiency-furnace-replacement',
    ],
  },
  {
    slug: 'springfield-sewer-line-camera-spot-repair',
    title: 'Sewer Line Camera Inspection & Spot Repair in Rountree, Springfield',
    city: 'Springfield',
    state: 'MO',
    serviceSlug: 'sewer-line-repair',
    serviceName: 'Sewer Line Repair',
    trade: 'Plumbing',
    timeline: '1 day',
    summary:
      'Located an oak-root clay pipe offset by HD sewer camera and performed a surgical 8-foot Schedule 40 PVC spot repair without trenching the lawn.',
    heroImage: TRADE_PHOTOS.technicianTools.url,
    heroAlt: 'Harbor & Hale plumbing specialist inspecting sewer diagnostic gear in Springfield',
    beforeImage: TRADE_PHOTOS.ozarksHome.url,
    beforeAlt: 'Historic Springfield front yard prior to targeted sewer lateral spot repair',
    afterImage: TRADE_PHOTOS.kitchenFaucet.url,
    afterAlt: 'Restored indoor drainage flow tested at the kitchen sink after Springfield sewer repair',
    challenge:
      'A 1936 Rountree home experienced recurring basement floor-drain backups every six weeks. Another contractor had quoted full-yard excavation that would have cut directly through the root crown of a mature white oak tree.',
    whatWeDid: [
      'Cleared the active blockage with a sectional root-cutting auger so the line could be inspected cleanly.',
      'Fed a self-leveling HD sewer camera with sonde locator to pinpoint a single crushed 4-inch clay joint at 31 feet.',
      'Hand-excavated a compact 4x8-foot access pit around the damaged joint, avoiding main structural tree roots.',
      'Cut out the cracked clay section and installed Schedule 40 PVC with stainless steel shear-banded couplings.',
      'Added a two-way yard cleanout at grade, re-scoped the entire lateral to the city tap, and tamped sod back flush.',
    ],
    specs: [
      { label: 'Diagnostic Method', value: 'HD Color Sewer Camera + 512 Hz Sonde Depth Locator' },
      { label: 'Pipe Replaced', value: '8 Feet of 4-Inch Schedule 40 Solid-Core PVC' },
      { label: 'Transition Couplings', value: 'Heavy-Duty Stainless Steel Shielded Shear Couplings' },
      { label: 'Cleanout Addition', value: 'Two-Way Threaded Cast-Iron Cap Yard Cleanout' },
      { label: 'Post-Repair Verification', value: 'Full Video Recording From House Trap to City Main' },
      { label: 'Yard Impact', value: 'Single 4x8 ft Hand-Dug Pit; Mature Oak Preserved' },
    ],
    reviewId: 'rev-4',
    relatedSlugs: [
      'battlefield-kitchen-repipe-slab-leak',
      'republic-tankless-water-heater-conversion',
      'springfield-historic-home-heat-pump',
    ],
  },
  {
    slug: 'springfield-historic-home-heat-pump',
    title: 'Variable-Speed Heat Pump Installation in a 1928 Springfield Home',
    city: 'Springfield',
    state: 'MO',
    serviceSlug: 'heat-pumps',
    serviceName: 'Heat Pumps',
    trade: 'Heating',
    timeline: '3 days',
    summary:
      'Engineered an inverter-driven cold-climate heat pump with dual-fuel backup for a 1928 Phelps Grove craftsman while preserving historic woodwork.',
    heroImage: TRADE_PHOTOS.neighborhoodHome.url,
    heroAlt: '1920s Springfield craftsman home upgraded with a quiet variable-speed heat pump',
    beforeImage: TRADE_PHOTOS.ozarksHome.url,
    beforeAlt: 'Classic Phelps Grove exterior prior to dual-fuel heat pump and condenser placement',
    afterImage: TRADE_PHOTOS.hvacUnit.url,
    afterAlt: 'Side-discharge low-decibel inverter heat pump installed cleanly beside the Springfield home',
    challenge:
      'The 1928 craftsman bungalow relied on an aging straight-cool condenser and noisy single-stage furnace cramped into a low cellar. Tight framing clearances and historic quarter-sawn oak floors meant tearing out walls for larger sheet-metal chases was off the table.',
    whatWeDid: [
      'Conducted a room-by-room heat loss and duct-capacity audit across the main floor and finished attic.',
      'Recommended a slim side-discharge inverter heat pump paired with a compact 95% gas furnace for sub-15°F nights.',
      'Rebuilt the cellar supply plenum with acoustic lining to eliminate blower roar through floor registers.',
      'Hid refrigerant lines inside exterior cedar-matched line-hide trim on the shaded north wall.',
      'Set the dual-fuel changeover balance point at 25°F and trained the homeowners on smart-schedule zoning.',
    ],
    specs: [
      { label: 'Outdoor System', value: '17.5 SEER2 / 9.2 HSPF2 Inverter Side-Discharge Heat Pump' },
      { label: 'Backup Heating', value: 'Dual-Fuel 95% AFUE Compact Condensing Gas Furnace' },
      { label: 'Sound Rating', value: '54 dBA Outdoor Operating Level (Whisper-Quiet)' },
      { label: 'Plenum Upgrade', value: 'Internally Lined Acoustic Supply & Return Transitions' },
      { label: 'Changeover Control', value: 'Outdoor Temperature Sensor Locked at 25°F Balance Point' },
      { label: 'Preservation Detail', value: 'Zero Alterations to Original Oak Floors or Registers' },
    ],
    reviewId: 'rev-5',
    relatedSlugs: [
      'nixa-high-efficiency-furnace-replacement',
      'ozark-whole-home-ac-duct-sealing',
      'springfield-sewer-line-camera-spot-repair',
    ],
  },
  {
    slug: 'battlefield-kitchen-repipe-slab-leak',
    title: 'Kitchen Overhead PEX Repipe After Slab Leak in Battlefield',
    city: 'Battlefield',
    state: 'MO',
    serviceSlug: 'leak-detection',
    serviceName: 'Leak Detection',
    trade: 'Plumbing',
    timeline: '2 days',
    summary:
      'Pinpointed a hot-water slab leak beneath kitchen tile and rerouted lines cleanly overhead in Type-A PEX without breaking concrete.',
    heroImage: TRADE_PHOTOS.kitchenFaucet.url,
    heroAlt: 'Refreshed Battlefield kitchen sink and faucet following overhead PEX repipe',
    beforeImage: TRADE_PHOTOS.plumberCabinet.url,
    beforeAlt: 'Under-sink supply manifolds during Battlefield slab leak isolation and repipe',
    afterImage: TRADE_PHOTOS.kitchenFaucet.url,
    afterAlt: 'Completed kitchen sink hookup with quarter-turn valves after slab leak bypass',
    challenge:
      'The homeowners noticed warm spots on their kitchen ceramic tile and an unexpected jump in their Battlefield water bill. Acoustic leak detection confirmed a pressurized hot-water pinhole leak under the concrete slab.',
    whatWeDid: [
      'Isolated the hot distribution manifold and pinpointed the under-slab breach using electronic acoustic listening gear.',
      'Proposed an overhead attic bypass rather than jackhammering custom kitchen tile and cabinets.',
      'Abandoned the compromised under-slab copper run cleanly and capped both ends at the manifold.',
      'Pulled color-coded 3/4" and 1/2" Type-A expansion PEX through insulated interior ceiling chases.',
      'Installed new quarter-turn brass angle stops, braided stainless supply lines, and a customer-supplied pull-down faucet.',
    ],
    specs: [
      { label: 'Leak Location Method', value: 'Electronic Acoustic Listening + Thermal Imaging Verification' },
      { label: 'Piping Material', value: 'Uponor-Style Type-A Expansion PEX (Hot & Cold Zone)' },
      { label: 'Freeze Protection', value: 'Closed-Cell Foam Sleeving + R-38 Attic Insulation Tenting' },
      { label: 'Trim Hardware', value: '1/4-Turn Brass Compression Stops & Braided Stainless Lines' },
      { label: 'Flooring Impact', value: 'Zero Concrete Cutting; Tile & Cabinetry Untouched' },
      { label: 'Pressure Test', value: 'Held 80 PSI Static Pressure Test With Zero Drop' },
    ],
    reviewId: 'rev-6',
    relatedSlugs: [
      'republic-tankless-water-heater-conversion',
      'springfield-sewer-line-camera-spot-repair',
      'ozark-whole-home-ac-duct-sealing',
    ],
  },
];
