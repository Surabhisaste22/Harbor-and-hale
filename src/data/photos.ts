export interface TradePhoto {
  url: string;
  alt: string;
}

export const TRADE_PHOTOS = {
  plumberCabinet: {
    url: 'https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?auto=format&fit=crop&w=1200&q=80',
    alt: 'Licensed plumber inspecting copper and braided supply lines inside a kitchen cabinet',
  },
  hvacUnit: {
    url: 'https://images.unsplash.com/photo-1777134057103-620bfda7a067?auto=format&fit=crop&w=1200&q=80',
    alt: 'Residential air conditioning and heat pump outdoor condenser unit next to a home',
  },
  technicianTools: {
    url: 'https://images.unsplash.com/photo-1620653713380-7a34b773fef8?auto=format&fit=crop&w=1200&q=80',
    alt: 'Service technician holding diagnostic and hand tools during a mechanical inspection',
  },
  wrenchHardware: {
    url: 'https://images.unsplash.com/photo-1507718055384-000d66ef0c99?auto=format&fit=crop&w=1200&q=80',
    alt: 'Precision steel wrench and mechanical fittings ready for system maintenance',
  },
  kitchenFaucet: {
    url: 'https://images.unsplash.com/photo-1596180744691-d19a1b90b53c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Newly installed brushed-finish kitchen faucet with clean hot and cold water flow',
  },
  bathroomFixtures: {
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Updated residential bathroom sink and plumbing fixtures after repipe and trim work',
  },
  serviceKit: {
    url: 'https://images.unsplash.com/photo-1613206485381-b028e578e791?auto=format&fit=crop&w=1200&q=80',
    alt: 'Organized diagnostic gauges and mechanical service tools for heating and cooling repair',
  },
  ozarksHome: {
    url: 'https://images.unsplash.com/photo-1635108200398-e4fb676ff5b4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Well-kept family home exterior in the Springfield, Missouri area',
  },
  neighborhoodHome: {
    url: 'https://images.unsplash.com/photo-1649160697540-919919405e76?auto=format&fit=crop&w=1200&q=80',
    alt: 'Residential Ozarks house with front porch served by Harbor & Hale technicians',
  },
} as const;
