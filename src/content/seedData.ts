// Pure content data — the single source of truth for the baked-in defaults AND
// the Firestore seed script. It imports NO Vite assets (image fields are plain
// filenames), so it is safe to import from Node (scripts/seed-firestore.ts).
// The browser resolves the filenames to bundled URLs in seed.ts; the seed script
// uploads the files to Storage and rewrites them to download URLs.
import type { Project, SiteContent, User } from './types';

/** Raw media index entry (url is derived: bundled URL in browser / Storage URL in Firestore). */
export interface SeedMedia {
  id: string;
  path: string; // source filename
  alt: string;
}

export const seedProjects: Project[] = [
  {
    id: 'charminar',
    name: 'Charminar',
    slug: 'charminar',
    neighbourhood: 'Old City',
    type: 'Monuments',
    status: 'Completed',
    zoneId: 'charminar',
    blurb:
      'The 1591 heart of Hyderabad. Its surrounding precinct has been pedestrianised with granite-and-cobblestone paving and heritage street works.',
    images: ['charminar.jpg'],
    order: 0,
  },
  {
    id: 'mecca',
    name: 'Mecca Masjid',
    slug: 'mecca',
    neighbourhood: 'Old City',
    type: 'Landmark',
    status: 'Completed',
    zoneId: 'mecca',
    blurb:
      'One of the city’s oldest and grandest mosques, anchoring the Charminar precinct and its skyline of domes and minarets.',
    images: ['mecca.avif'],
    order: 1,
  },
  {
    id: 'golconda',
    name: 'Golconda — Khazana & Shamsheer Kota',
    slug: 'golconda',
    neighbourhood: 'Golconda',
    type: 'Monuments',
    status: 'Proposed',
    zoneId: 'golconda',
    blurb:
      'The 1580 Qutb Shahi treasury and the ruined armoury beside it, proposed for adaptive reuse as tourist amenities along a heritage circuit.',
    images: ['khazana_samsheer_kota.png'],
    order: 2,
  },
  {
    id: 'taramati',
    name: 'Taramati Baradari',
    slug: 'taramati',
    neighbourhood: 'Ibrahim Bagh',
    type: 'Monuments',
    status: 'Proposed',
    zoneId: 'taramati',
    blurb:
      'An 1880s hill-top pavilion proposed for sensitive revival as event and hospitality spaces, with restored sightlines back to the Musi.',
    images: ['Taramati-Baradari.jpg'],
    order: 3,
  },
  {
    id: 'khursheed',
    name: 'Khursheed Jah Devdi',
    slug: 'khursheed',
    neighbourhood: 'Hussaini Alam',
    type: 'Monuments',
    status: 'Ongoing',
    zoneId: 'khursheed',
    blurb:
      'A grand Asaf Jahi noble mansion under active conservation — lime work, structural stitching and flooring — on a long-term lease-develop-operate model.',
    images: ['Khursheed_Jah_Devdi-orginal.png', 'Khursheed_Jah_Devdi-now.png'],
    beforeImage: 'Khursheed_Jah_Devdi-orginal.png',
    afterImage: 'Khursheed_Jah_Devdi-now.png',
    order: 4,
  },
  {
    id: 'sardar',
    name: 'Sardar Mahal',
    slug: 'sardar',
    neighbourhood: 'Near Charminar',
    type: 'Monuments',
    status: 'Ongoing',
    zoneId: 'sardar',
    blurb:
      'A 1900 palace blending European and Mughal styles, being conserved and adapted into a cultural and hospitality hub.',
    images: ['Sadar_MAhal.png'],
    order: 5,
  },
  {
    id: 'mahboob',
    name: 'Mahboob Chowk & Laad Bazaar',
    slug: 'mahboob',
    neighbourhood: 'Old City markets',
    type: 'Markets',
    status: 'Ongoing',
    zoneId: 'mahboob',
    blurb:
      'Historic Nizam-era markets being rebuilt and uplifted — a new G+1 market block alongside pedestrian and façade improvements.',
    images: ['Mahaboob_Chowk.png', 'lad_bazar.png'],
    order: 6,
  },
  {
    id: 'puranapul',
    name: 'Puranapul Darwaza',
    slug: 'puranapul',
    neighbourhood: 'Puranapul',
    type: 'Riverfront',
    status: 'Ongoing',
    zoneId: 'puranapul',
    blurb:
      'A 1600s city gateway being conserved as a Musi-river viewing gallery, interpreting the old city walls and the river’s floods.',
    images: ['puranapool_darwaz.png'],
    order: 7,
  },
  {
    id: 'osmania',
    name: 'Osmania General Hospital',
    slug: 'osmania',
    neighbourhood: 'Musi riverfront',
    type: 'Riverfront',
    status: 'Proposed',
    zoneId: 'osmania',
    blurb:
      'Vincent Esch’s 1925 riverfront landmark, proposed as a cultural centre with restored gardens and galleries, with the World Monuments Fund.',
    images: ['Osmania_hospital.png', 'Image.png'],
    funder: 'World Monuments Fund',
    order: 8,
  },
  {
    id: 'highcourt',
    name: 'High Court',
    slug: 'highcourt',
    neighbourhood: 'Musi riverfront',
    type: 'Riverfront',
    status: 'Proposed',
    zoneId: 'highcourt',
    blurb:
      'The 1919 dressed-granite-and-sandstone riverfront landmark, in early proposal stage with the World Monuments Fund.',
    images: ['High_court.png'],
    funder: 'World Monuments Fund',
    order: 9,
  },
];

export const seedSiteContent: SiteContent = {
  hero: {
    eyebrow: 'Government of Telangana',
    headlineLines: ['Preserving', 'Hyderabad’s'],
    headlineAccent: 'Timeless Heritage',
    subhead:
      'Safeguarding four centuries of Deccan history while shaping a vibrant urban future for the city of Hyderabad.',
    primaryCta: { label: 'Explore Projects', target: 'projects' },
    secondaryCta: { label: 'Discover the Heritage Map', target: 'heritage' },
    imageAlt: 'The Qutb Shahi tombs of Hyderabad at golden hour.',
  },

  stats: {
    eyebrow: 'By the Numbers',
    items: [
      { value: 1591, prefix: 'Since ', label: 'Four centuries of Hyderabad’s heritage safeguarded' },
      { value: 40, suffix: '+', label: 'Heritage structures under conservation & development' },
      { value: 5, label: 'Musi riverfront landmarks with the World Monuments Fund' },
      { value: 12, label: 'Monuments with the Deccan Heritage Foundation' },
    ],
  },

  about: {
    eyebrow: 'Who We Are',
    mission: {
      pre: 'We safeguard the ',
      em: 'living heritage',
      post: ' of Hyderabad — conserving the monuments, markets and riverfront of the Qutb Shahi and Asaf Jahi city, and carrying its craft into a contemporary urban future.',
    },
    support: [
      'Constituted under the Government of Telangana, the Quli Qutub Shah Urban Development Authority brings conservation architects, planners and partner institutions together around a single charge: to restore the Old City’s landmarks, revive the Musi riverfront, and weave centuries of built history into the everyday life of a growing metropolis.',
      'The work is deliberate and museum-grade — lime mortar and dressed stone, archival research and public space — so that what made Hyderabad endures for the city’s next four centuries.',
    ],
    pullquote: {
      text: 'Heritage kept in use, not under glass — a city conserved so it can go on being lived in.',
      caption: 'The QQSUDA approach',
    },
    archiveEyebrow: 'From the Archive',
    archive: [
      {
        src: 'Quli_qutub_shah.jpg',
        alt: 'Portrait of Muhammad Quli Qutb Shah, founder of Hyderabad.',
        caption: 'Muhammad Quli Qutb Shah, founder of the city (r. 1580–1612).',
      },
      {
        src: 'Dancing_before_Muhammad_Quli_Qutb_Shah,_Golconda,_about_1590.jpg',
        alt: 'Mughal-era miniature of a dance before Muhammad Quli Qutb Shah at Golconda.',
        caption: 'Dance at the Golconda court, c. 1590.',
      },
      {
        src: 'Wedding_procession_of_Muhammad_Quli_Qutub_Shah.jpg',
        alt: 'Miniature of the wedding procession of Muhammad Quli Qutub Shah.',
        caption: 'The wedding procession of Muhammad Quli Qutub Shah.',
      },
      {
        src: 'Image.png',
        alt: 'Watercolour of Osmania General Hospital on the Musi riverfront.',
        caption: 'Osmania General Hospital on the Musi — a watercolour study.',
      },
    ],
  },

  partners: {
    eyebrow: 'In Partnership With',
    intro:
      'QQSUDA’s work is delivered with government departments, metropolitan agencies and heritage institutions — Indian and international.',
    items: [
      { name: 'GHMC' },
      { name: 'HMDA' },
      { name: 'MA&UD' },
      { name: 'World Monuments Fund' },
      { name: 'DHT' },
      { name: 'NIUM' },
      { name: 'NTPC' },
    ],
  },

  heritage: {
    eyebrow: 'Heritage of Hyderabad',
    title: { pre: 'A city built in ', em: 'stone & water', post: '.' },
    intro:
      'Four and a half centuries of building line the Musi and climb the Golconda heights — gateways and palaces, mosques and markets. Explore ten of the landmarks the Authority is conserving, district by district.',
    mapEyebrow: 'The Heritage Map',
    mapTitle: 'Ten landmarks, one living city.',
    mapText:
      'From the Golconda heights to the banks of the Musi, ten Qutb Shahi and Asaf Jahi landmarks trace four and a half centuries of Hyderabad.',
    mapPrompt: 'Select a district to explore its monument.',
    browseLabel: 'Browse all structures',
  },

  projects: {
    eyebrow: 'Projects',
    title: { pre: 'Conservation, ', em: 'monument by monument', post: '.' },
    intro:
      'A growing portfolio of completed, ongoing and proposed works across the Qutb Shahi and Asaf Jahi city. Filter by status or type, and open any project for detail.',
    emptyLabel: 'No projects match those filters.',
  },

  tourist: {
    eyebrow: 'Tourist Information',
    title: { pre: 'Walk the ', em: 'living city', post: '.' },
    intro:
      'Trails, timings and tickets for exploring Hyderabad’s heritage — on the ground, at your own pace.',
    trails: [
      {
        src: 'charminar.jpg',
        name: 'The Old City Charminar Walk',
        text: 'A morning on foot through the Charminar precinct — Mecca Masjid, the bangle lanes of Laad Bazaar and the Char Kaman.',
      },
      {
        src: 'High_court.png',
        name: 'The Musi Riverfront Circuit',
        text: 'A heritage circuit along the river — the High Court, Osmania General Hospital and the Puranapul gateway.',
      },
      {
        src: 'khazana_samsheer_kota.png',
        name: 'Golconda & the Qutb Shahi Belt',
        text: 'West of the city, the fort’s treasury and armoury and the pavilions of Ibrahim Bagh.',
      },
    ],
    ticketingHead: 'Tickets & timings',
    ticketingBody:
      'Entry to Charminar, Golconda Fort and the Qutb Shahi Tombs is ticketed on site and through Telangana Tourism counters. Most monuments open through the day; the riverfront landmarks are best seen in the cooler hours. Confirm current timings and rates before you set out.',
    linksHead: 'Plan with',
    links: [
      { label: 'Telangana Tourism (TGTDC)', href: 'https://www.telanganatourism.gov.in' },
      { label: 'Uniquely Telangana', href: 'https://www.telanganatourism.gov.in' },
      { label: 'NIUM', href: '#' },
    ],
  },

  properties: {
    eyebrow: 'Properties',
    title: { pre: 'Grounds & ', em: 'green spaces', post: '.' },
    intro:
      'Public sporting and recreation properties in the Authority’s care. Showcase only — there is no booking or payment on this site.',
    venues: [
      {
        id: 'qqs-stadium',
        name: 'Quli Qutub Shah Stadium',
        text: 'A floodlit sports ground hosting tournaments and community events, maintained as part of the Authority’s public realm.',
        amenities: ['Floodlit main ground', 'Spectator seating', 'Athletics track', 'Changing rooms'],
      },
      {
        id: 'dhoolpet-stadium',
        name: 'Dhoolpet Stadium',
        text: 'A neighbourhood sporting facility in the Old City, supporting local clubs, practice and weekend fixtures.',
        amenities: ['Practice nets', 'Community courts', 'Open practice lawns', 'Spectator stands'],
      },
      {
        id: 'deccan-park',
        name: 'Deccan Park',
        text: 'A green lung of lawns and walking trails — a place to rest between the city’s monuments.',
        amenities: ['Walking trails', 'Heritage gardens', 'Children’s play area', 'Shaded seating'],
      },
    ],
    rulesSummary: 'Rules & info',
    rulesBody:
      'Open daily through daylight hours; the park is free to enter. Grounds are available for events by arrangement with the facility office on site. Please carry a valid ID, keep the grounds litter-free, and follow on-ground staff instructions.',
    rulesNote:
      'Timings, fees and event bookings are handled off-site by the facility office — not on this website.',
    shopsEyebrow: 'Heritage retail',
    shopsName: 'The markets & shops',
    shopsText:
      'Around Charminar, the lanes of Laad Bazaar and Mahboob Chowk still trade in lacquer bangles, pearls and Nizam-era crafts. As the markets are conserved, their shopfronts and trades are kept working — heritage you can walk into. Informational only; the Authority does not sell or let retail space here.',
    shopsImage: 'lad_bazar.png',
    shopsImageAlt: 'Laad Bazaar, the historic bangle market near Charminar',
  },

  contact: {
    eyebrow: 'Contact',
    title: { pre: 'Start a ', em: 'conversation', post: '.' },
    intro:
      'For enquiries on conservation, partnerships or visiting the monuments, write to the Heritage and Urban Renewal Team.',
    // VERIFY: placeholder inbox — replace with the Authority's real address before publishing.
    email: 'heritage@qqsuda.telangana.gov.in',
    phones: [],
    addressLines: [
      'Heritage and Urban Renewal Team, NIUM',
      '3rd Floor, ENC (PH) Building, MA&UD Campus',
      'Opp. PTI Building, AC Guards, Masab Tank',
      'Hyderabad – 500004',
    ],
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=78.448%2C17.394%2C78.470%2C17.411&layer=mapnik&marker=17.4025%2C78.459',
    mapTitle: 'Approximate office location — AC Guards, Masab Tank',
    mapNote: 'Approximate location · AC Guards, Masab Tank',
    departments: [
      { label: 'GHMC', href: 'https://www.ghmc.gov.in' },
      { label: 'HMDA', href: 'https://www.hmda.gov.in' },
      { label: 'MA&UD', href: '#' },
    ],
  },

  social: {
    items: [
      { label: 'Facebook', href: '#' },
      { label: 'Instagram', href: '#' },
      { label: 'X', href: '#' },
      { label: 'YouTube', href: '#' },
    ],
  },

  footer: {
    tagline:
      'Quli Qutub Shah Urban Development Authority — preserving Hyderabad’s timeless heritage.',
    officeLines: [
      'Heritage & Urban Renewal Team, NIUM',
      'MA&UD Campus, AC Guards, Masab Tank',
      'Hyderabad – 500004',
    ],
    copyrightHolder: 'Government of Telangana — QQSUDA',
    credit: 'A first web presence for the Authority.',
  },
};

export const seedMedia: SeedMedia[] = [
  { id: 'charminar', path: 'charminar.jpg', alt: 'Charminar' },
  { id: 'mecca', path: 'mecca.avif', alt: 'Mecca Masjid' },
  { id: 'khazana', path: 'khazana_samsheer_kota.png', alt: 'Golconda Khazana & Shamsheer Kota' },
  { id: 'khursheed-orig', path: 'Khursheed_Jah_Devdi-orginal.png', alt: 'Khursheed Jah Devdi, before conservation' },
  { id: 'khursheed-now', path: 'Khursheed_Jah_Devdi-now.png', alt: 'Khursheed Jah Devdi, after conservation' },
  { id: 'sardar', path: 'Sadar_MAhal.png', alt: 'Sardar Mahal' },
  { id: 'mahaboob', path: 'Mahaboob_Chowk.png', alt: 'Mahboob Chowk' },
  { id: 'lad-bazar', path: 'lad_bazar.png', alt: 'Laad Bazaar' },
  { id: 'puranapul', path: 'puranapool_darwaz.png', alt: 'Puranapul Darwaza' },
  { id: 'osmania', path: 'Osmania_hospital.png', alt: 'Osmania General Hospital' },
  { id: 'osmania-art', path: 'Image.png', alt: 'Osmania General Hospital, watercolour' },
  { id: 'highcourt', path: 'High_court.png', alt: 'High Court' },
  { id: 'taramati', path: 'Taramati-Baradari.jpg', alt: 'Taramati Baradari' },
  { id: 'quli', path: 'Quli_qutub_shah.jpg', alt: 'Muhammad Quli Qutb Shah' },
  { id: 'hero', path: 'home_image(Tombs)-hero.jpg', alt: 'The Qutb Shahi tombs at golden hour' },
];

// No staff accounts are seeded — an admin creates them (no public sign-up).
export const seedUsers: User[] = [];
