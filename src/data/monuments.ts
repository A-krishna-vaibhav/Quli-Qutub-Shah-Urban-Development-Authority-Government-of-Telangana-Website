// The 10 showcase monuments — seed for the interactive map + Projects
// (Design Plan §6, §8.1). Blurbs paraphrased from the deck; images use the exact
// asset filenames from §7. `zonePathId` matches the map zone id in mapData.ts.
import charminar from '../assets/charminar.jpg';
import mecca from '../assets/mecca.avif';
import taramati from '../assets/Taramati-Baradari.jpg';
import khazana from '../assets/khazana_samsheer_kota.png';
import khursheedOrig from '../assets/Khursheed_Jah_Devdi-orginal.png';
import khursheedNow from '../assets/Khursheed_Jah_Devdi-now.png';
import sardar from '../assets/Sadar_MAhal.png';
import mahaboob from '../assets/Mahaboob_Chowk.png';
import ladBazar from '../assets/lad_bazar.png';
import puranapul from '../assets/puranapool_darwaz.png';
import osmania from '../assets/Osmania_hospital.png';
import osmaniaArt from '../assets/Image.png';
import highCourt from '../assets/High_court.png';

// Status is the conservation state only. "Landmark" is a project TYPE, not a
// status (see projects.ts) — so the Projects status filter stays these three.
export type Status = 'Completed' | 'Ongoing' | 'Proposed';

export interface Monument {
  id: string;
  name: string;
  neighbourhood: string;
  status: Status;
  blurb: string; // 2–3 lines, paraphrased
  images: string[]; // resolved asset URLs (§7)
  zonePathId: string; // matches the map zone id
}

export const monuments: Monument[] = [
  {
    id: 'charminar',
    name: 'Charminar',
    neighbourhood: 'Old City',
    status: 'Completed',
    blurb:
      'The 1591 heart of Hyderabad. Its surrounding precinct has been pedestrianised with granite-and-cobblestone paving and heritage street works.',
    images: [charminar],
    zonePathId: 'charminar',
  },
  {
    id: 'mecca',
    name: 'Mecca Masjid',
    neighbourhood: 'Old City',
    // A standing, conserved landmark within the completed Charminar precinct;
    // its "Heritage Landmark" character is carried on the TYPE axis in projects.ts.
    status: 'Completed',
    blurb:
      'One of the city’s oldest and grandest mosques, anchoring the Charminar precinct and its skyline of domes and minarets.',
    images: [mecca],
    zonePathId: 'mecca',
  },
  {
    id: 'golconda',
    name: 'Golconda — Khazana & Shamsheer Kota',
    neighbourhood: 'Golconda',
    status: 'Proposed',
    blurb:
      'The 1580 Qutb Shahi treasury and the ruined armoury beside it, proposed for adaptive reuse as tourist amenities along a heritage circuit.',
    images: [khazana],
    zonePathId: 'golconda',
  },
  {
    id: 'taramati',
    name: 'Taramati Baradari',
    neighbourhood: 'Ibrahim Bagh',
    status: 'Proposed',
    blurb:
      'An 1880s hill-top pavilion proposed for sensitive revival as event and hospitality spaces, with restored sightlines back to the Musi.',
    images: [taramati],
    zonePathId: 'taramati',
  },
  {
    id: 'khursheed',
    name: 'Khursheed Jah Devdi',
    neighbourhood: 'Hussaini Alam',
    status: 'Ongoing',
    blurb:
      'A grand Asaf Jahi noble mansion under active conservation — lime work, structural stitching and flooring — on a long-term lease-develop-operate model.',
    images: [khursheedOrig, khursheedNow],
    zonePathId: 'khursheed',
  },
  {
    id: 'sardar',
    name: 'Sardar Mahal',
    neighbourhood: 'Near Charminar',
    status: 'Ongoing',
    blurb:
      'A 1900 palace blending European and Mughal styles, being conserved and adapted into a cultural and hospitality hub.',
    images: [sardar],
    zonePathId: 'sardar',
  },
  {
    id: 'mahboob',
    name: 'Mahboob Chowk & Laad Bazaar',
    neighbourhood: 'Old City markets',
    status: 'Ongoing',
    blurb:
      'Historic Nizam-era markets being rebuilt and uplifted — a new G+1 market block alongside pedestrian and façade improvements.',
    images: [mahaboob, ladBazar],
    zonePathId: 'mahboob',
  },
  {
    id: 'puranapul',
    name: 'Puranapul Darwaza',
    neighbourhood: 'Puranapul',
    status: 'Ongoing',
    blurb:
      'A 1600s city gateway being conserved as a Musi-river viewing gallery, interpreting the old city walls and the river’s floods.',
    images: [puranapul],
    zonePathId: 'puranapul',
  },
  {
    id: 'osmania',
    name: 'Osmania General Hospital',
    neighbourhood: 'Musi riverfront',
    status: 'Proposed',
    blurb:
      'Vincent Esch’s 1925 riverfront landmark, proposed as a cultural centre with restored gardens and galleries, with the World Monuments Fund.',
    images: [osmania, osmaniaArt],
    zonePathId: 'osmania',
  },
  {
    id: 'highcourt',
    name: 'High Court',
    neighbourhood: 'Musi riverfront',
    status: 'Proposed',
    blurb:
      'The 1919 dressed-granite-and-sandstone riverfront landmark, in early proposal stage with the World Monuments Fund.',
    images: [highCourt],
    zonePathId: 'highcourt',
  },
];

export const monumentById = new Map(monuments.map((m) => [m.id, m]));
