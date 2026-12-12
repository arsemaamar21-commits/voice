export type LocationCategory =
  | 'all'
  | 'education'
  | 'services'
  | 'transport'
  | 'community';

export interface VerifiedDossier {
  id: string;
  name: string;
  amharicContext?: string;
  classification: string;
  administrativeUnit: string;
  zoneRegion: string;
  coordinates?: string;
  elevation?: string;
  distances: { label: string; value: string }[];
  summary: string;
  categories: Exclude<LocationCategory, 'all'>[];
  verifiedHighlights: {
    section: string;
    items: string[];
  }[];
  unavailableDetails: string[];
  mapPosition: { x: number; y: number };
  mapLabelAnchor?: 'top' | 'bottom' | 'left' | 'right';
}

export interface NeighboringWoreda {
  name: string;
  directionFromLegambo: string;
  notes: string;
}

export interface DirectoryEntry {
  id: string;
  title: string;
  category: Exclude<LocationCategory, 'all'>;
  locality: string;
  verifiedSummary: string;
  details: string[];
  unavailableNote: string;
}

export const VERIFIED_DOSSIERS: VerifiedDossier[] = [
  {
    id: 'tulu-awuliya-campus',
    name: 'Tulu Awuliya Campus',
    classification: 'Main Campus & Administrative Headquarters',
    administrativeUnit: 'Legambo Woreda (Gimba area)',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    coordinates: '10°59′06″ N, 39°16′12″ E (10.98502, 39.27011)',
    elevation: '~3,226 – 3,230 m a.s.l.',
    distances: [
      { label: 'Dessie (Zonal Hub)', value: '~79–80 km NE' },
      { label: 'Akesta (Woreda Capital)', value: '~22 km SW' },
      { label: 'Historic Mekdela Amba', value: '~58 km N' },
      { label: 'Mekane Selam Campus', value: '~100 km W' },
    ],
    summary:
      'The primary campus and administrative seat of Mekdela Amba University, situated on the high-altitude Gimba plateau in Legambo Woreda at roughly 3,226 meters above sea level.',
    categories: ['education', 'services', 'transport', 'community'],
    verifiedHighlights: [
      {
        section: 'Campus & Academic Role',
        items: [
          'Serves as the main administrative headquarters of Mekdela Amba University (established November 2015, Regulation No. 355/2015).',
          'Houses the Main Registrar Office (Academic Building, Ground Floor; +251 915 716 392) and Tulu Awuliya Assistant Registrar (+251 925 403 646).',
          'Features Student Services (residential, cafeteria, health, sports, sanitation), Main Library (part of 42,000+ books & 55,000+ e-books), and Highland Apple Research Center.',
        ],
      },
      {
        section: 'Geographic & Access Context',
        items: [
          'Situated within the Gimba highland pasture and groundwater discharge basin northeast of Akesta.',
          'Accessed via regional gravel and highland road corridors linking Dessie, Gimba, and Akesta.',
        ],
      },
    ],
    unavailableDetails: [
      'Clarifications pending on user-reported facility notes ("20 student dormitory" count/meaning, "CC address", and "Language" laboratory label).',
      'Specific daily cafeteria meal schedules and exact gate entry hours are not published in official records.',
    ],
    mapPosition: { x: 52, y: 50 },
    mapLabelAnchor: 'top',
  },
  {
    id: 'mekdela-amba-university',
    name: 'Mekdela Amba University',
    classification: 'Fourth-Generation Public Comprehensive University',
    administrativeUnit: 'Legambo Woreda & Borena Woreda',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    coordinates: '10°59′06″ N, 39°16′12″ E (Main Campus)',
    elevation: '~3,226 m a.s.l. (Tulu Awuliya)',
    distances: [
      { label: 'Founded', value: 'November 2015' },
      { label: 'Primary Campuses', value: '2 (Tulu Awuliya & Mekane Selam)' },
      { label: 'Inter-Campus Span', value: '~100 km' },
    ],
    summary:
      'Public higher education institution founded in November 2015 to serve the South Wollo highlands, operating across two main campuses at Tulu Awuliya (Legambo) and Mekane Selam (Borena).',
    categories: ['education', 'community'],
    verifiedHighlights: [
      {
        section: 'Verified Colleges & Schools',
        items: [
          'College of Agriculture & Natural Resources (Agricultural Economics, Agri-Business & Value Chain, Animal Science, Horticulture, Forestry, Natural Resource Management, Plant Science, Rural Development & Agricultural Extension).',
          'College of Business & Economics (Accounting & Finance, Economics, Management, Marketing Management).',
          'College of Computing & Informatics (Computer Science, Information Technology, Software Engineering).',
          'College of Natural Sciences (Biology, Chemistry, Mathematics, Statistics, Geology, Physics, Sport Science).',
          'College of Social Sciences & Humanities (Amharic, English, Geography & Environmental Studies, History & Heritage Management, Political Science & International Relations).',
          'School of Law and university-wide Freshman Program.',
        ],
      },
      {
        section: 'Research & Regional Collaboration',
        items: [
          'Operates the Highland Apple Research and Development Center suited to the cool 3,200 m+ highland agro-ecology.',
          'Engages in geological and rural development research collaborations across the Legambo–Gimba corridor.',
        ],
      },
    ],
    unavailableDetails: [
      'Current semester academic calendar dates, verified annual student enrollment headcounts, and faculty rosters are unavailable.',
      'Exact campus-by-campus allocation of every individual department between Tulu Awuliya and Mekane Selam is only partially documented in public sources.',
    ],
    mapPosition: { x: 52, y: 50 },
    mapLabelAnchor: 'top',
  },
  {
    id: 'abero-tulu-awuliya-town',
    name: 'Abero Tulu Awuliya Town',
    classification: 'Highland Settlement & University-Adjacent Locality',
    administrativeUnit: 'Legambo Woreda (Gimba / Tulu Awuliya area)',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    coordinates: '10°59′06″ N, 39°16′12″ E (Tulu Awuliya reference)',
    elevation: '~3,226 – 3,230 m a.s.l.',
    distances: [
      { label: 'Akesta (Woreda Seat)', value: '~22 km SW' },
      { label: 'Dessie (Zonal Hub)', value: '~79 km NE' },
      { label: 'Gimba Corridor', value: 'Co-located / Adjacent' },
    ],
    summary:
      'Expanding highland town and administrative locality around Tulu Awuliya (also spelled Tulu Awlia) within the Gimba area of Legambo Woreda, shaped by local government offices and Mekdela Amba University.',
    categories: ['services', 'transport', 'community'],
    verifiedHighlights: [
      {
        section: 'Verified Town & Service Context',
        items: [
          'Hosts local government administrative offices alongside small-scale commercial services supporting university staff, students, and surrounding rural kebeles.',
          'Positioned on the high-altitude Gimba pasture plateau, characterized by cool mountain weather and agricultural livelihoods.',
        ],
      },
      {
        section: 'Transportation & Connectivity',
        items: [
          'Relies on regional gravel and highland road corridors linking Gimba/Tulu Awuliya with Akesta (~22 km) and Dessie (~79 km).',
          'Passenger movement depends on regional transport associations, public minibuses, and 4WD vehicles; seasonal highland weather can affect travel reliability.',
        ],
      },
    ],
    unavailableDetails: [
      'Open geographic and census registries do not publish a separate municipal boundary or distinct census file titled "Abero Tulu Awuliya Town" independent of the Tulu Awuliya / Gimba locality.',
      'Street-level maps, exact town population totals, bank/ATM operating hours, lodging inventories, and fixed minibus departure schedules are unavailable.',
    ],
    mapPosition: { x: 48, y: 55 },
    mapLabelAnchor: 'bottom',
  },
  {
    id: 'akesta',
    name: 'Akesta (Aqesta)',
    classification: 'Legambo Woreda Administrative Center',
    administrativeUnit: 'Legambo Woreda',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    distances: [
      { label: 'Tulu Awuliya / Gimba', value: '~22 km NE' },
      { label: 'Dessie (Zonal Hub)', value: '~100 km NE' },
    ],
    summary:
      'Primary urban hub and administrative seat of Legambo Woreda, anchoring district governance, secondary healthcare, and preparatory education southwest of Tulu Awuliya.',
    categories: ['education', 'services', 'transport', 'community'],
    verifiedHighlights: [
      {
        section: 'Healthcare & Public Services',
        items: [
          'Akesta Health Center serves a multi-kebele catchment with outpatient departments (OPDs), maternal and child health (MNCH) care, laboratory testing, and pharmacy services.',
          'Regional infrastructure upgrades have targeted Akusta General Hospital to strengthen secondary care within Legambo District.',
          'Houses municipal governance offices and local small-scale enterprise hubs.',
        ],
      },
      {
        section: 'Educational Facilities',
        items: [
          'Serves as an urban center for secondary and preparatory schooling drawing students from surrounding rural kebeles.',
        ],
      },
    ],
    unavailableDetails: [
      'Verified hospital bed counts, specialist clinic schedules, emergency phone lines, and exact municipal population figures are unavailable.',
      'Individual primary and secondary school enrollment numbers are not published in open reference records.',
    ],
    mapPosition: { x: 34, y: 69 },
    mapLabelAnchor: 'bottom',
  },
  {
    id: 'gimba',
    name: 'Gimba Municipal & Highland Area',
    classification: 'Municipal Town & Highland Pasture Zone',
    administrativeUnit: 'Legambo Woreda',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    elevation: 'Highland plateau (~3,200 m+ belt)',
    distances: [
      { label: 'Akesta (Woreda Seat)', value: '~22 km SW' },
      { label: 'Tulu Awuliya Campus', value: 'Immediate locality' },
    ],
    summary:
      'Recognized municipal settlement and broad highland pastoral designation in Legambo Woreda encompassing the Tulu Awuliya university cluster and prominent highland groundwater discharge zones.',
    categories: ['services', 'community', 'education'],
    verifiedHighlights: [
      {
        section: 'Geography & Community Role',
        items: [
          'Functions as a local administrative sub-center roughly 22 km northeast of Akesta.',
          'Known in hydrological and agricultural studies for highland pastures, livestock grazing, and significant groundwater discharge springs.',
        ],
      },
    ],
    unavailableDetails: [
      'Detailed kebele sub-division maps, municipal utility coverage percentages, and itemized market-day schedules are unavailable.',
    ],
    mapPosition: { x: 56, y: 45 },
    mapLabelAnchor: 'right',
  },
  {
    id: 'mekane-selam',
    name: 'Mekane Selam Campus (Abero) & Borena Woreda',
    classification: 'Secondary Campus & Neighboring District Hub',
    administrativeUnit: 'Borena Woreda',
    zoneRegion: 'South Wollo Zone · Amhara Region, Ethiopia',
    distances: [
      { label: 'Tulu Awuliya Main Campus', value: '~100 km' },
    ],
    summary:
      'Town in Borena Woreda of South Wollo Zone hosting Mekdela Amba University’s Mekane Selam Campus (Abero) and Second Library, approximately 100 km from Tulu Awuliya.',
    categories: ['education', 'transport', 'community'],
    verifiedHighlights: [
      {
        section: 'Higher Education & Campus Contacts',
        items: [
          'Official website links College of Business & Economics and College of Social Sciences & Humanities to Mekane Selam Campus.',
          'Hosts the Second University Library and Mekane Selam Assistant Registrar (+251 914 062 900).',
        ],
      },
    ],
    unavailableDetails: [
      'Detailed building-by-building and service inventory for Mekane Selam Campus, plus direct transit timetables between campuses, remain unavailable.',
    ],
    mapPosition: { x: 16, y: 54 },
    mapLabelAnchor: 'top',
  },
  {
    id: 'dessie-corridor',
    name: 'Dessie & Surrounding Woredas',
    classification: 'Zonal Capital & Regional Administrative Belt',
    administrativeUnit: 'South Wollo Zone (Debub Wollo)',
    zoneRegion: 'Amhara Region, Ethiopia',
    elevation: 'Legambo spans ~1,500 – 3,700 m (Mt. Amba Ferit)',
    distances: [
      { label: 'Dessie to Tulu Awuliya', value: '~79–80 km SW' },
      { label: 'Dessie to Akesta', value: '~100 km SW' },
      { label: 'Tulu Awuliya to Mekdela Amba', value: '~58 km N' },
    ],
    summary:
      'Dessie serves as the primary zonal trade and transit node roughly 79–80 km northeast of Tulu Awuliya, linking Legambo Woreda with Tenta, Dessie Zuria, Kelala, Legehida, Sayint, and Mekdela.',
    categories: ['transport', 'services', 'community'],
    verifiedHighlights: [
      {
        section: 'Regional Transit & Topography',
        items: [
          'Dessie is the principal commercial and long-distance bus/transport gateway connecting Addis Ababa and regional highways to the Legambo highland road corridor.',
          'Legambo Woreda spans steep elevation gradients from 1,500 m to 3,700 m, featuring Mount Amba Ferit and localities such as Embacheber.',
          'Historic Mekdela Amba lies roughly 58 km north of Tulu Awuliya.',
        ],
      },
    ],
    unavailableDetails: [
      'Real-time seasonal road condition bulletins, private bus fare tables, and exhaustive inventories of every rural kebele health post across neighboring woredas are unavailable.',
    ],
    mapPosition: { x: 84, y: 27 },
    mapLabelAnchor: 'left',
  },
];

export const NEIGHBORING_WOREDAS: NeighboringWoreda[] = [
  {
    name: 'Tenta',
    directionFromLegambo: 'North',
    notes: 'Adjacent South Wollo highland district bordering Legambo to the north.',
  },
  {
    name: 'Dessie Zuria',
    directionFromLegambo: 'Northeast',
    notes: 'Surrounds the zonal hub of Dessie along the main northeastern access corridor.',
  },
  {
    name: 'Legehida & Kelala',
    directionFromLegambo: 'South',
    notes: 'Southern neighboring woredas within the South Wollo Zone.',
  },
  {
    name: 'Sayint',
    directionFromLegambo: 'Northwest',
    notes: 'Highland district bordering Legambo to the northwest.',
  },
  {
    name: 'Borena (Mekane Selam)',
    directionFromLegambo: 'West',
    notes: 'Hosts Mekdela Amba University’s secondary campus in Mekane Selam (~100 km from Tulu Awuliya).',
  },
  {
    name: 'Mekdela, Wegde, Debre Sina & Were Ilu',
    directionFromLegambo: 'Broader South Wollo Belt',
    notes: 'Nearby regional districts in the wider South Wollo highland administrative network.',
  },
];

export const VERIFIED_DIRECTORY: DirectoryEntry[] = [
  {
    id: 'dir-mau-colleges',
    title: 'Mekdela Amba University — Academic Units & Contacts',
    category: 'education',
    locality: 'Tulu Awuliya & Mekane Selam (Abero) Campuses',
    verifiedSummary:
      'About MAU lists 5 Colleges, 1 School (Law), and 28 Departments; main website homepage lists 6 Colleges and 38 Programs (count discrepancy noted until reconciled).',
    details: [
      'Units: Agriculture & Natural Resources (8 depts); Business & Economics (4); Computing & Informatics (3); Natural & Computational Sciences (7); Social Sciences & Humanities (5); School of Law (1).',
      'Main Registrar: +251 915 716 392 (registrar@mkau.edu.et) · ICT Directorate: +251 921 970 076 (ict@mkau.edu.et) · PIR: +251 332 405 111.',
    ],
    unavailableNote: 'Full Program Catalogue (Bachelor’s/Master’s levels & exact campus placement per program) and current admission dates require Registrar confirmation.',
  },
  {
    id: 'dir-legambo-schools',
    title: 'Legambo Woreda Primary & Secondary Schools',
    category: 'education',
    locality: 'Akesta, Gimba & Rural Kebeles',
    verifiedSummary:
      'District network of rural and urban primary schools feeding into secondary and preparatory institutions in urban hubs such as Akesta and Gimba.',
    details: [
      'Primary education is distributed across rural kebeles.',
      'Secondary and preparatory schooling concentrates in urban centers like Akesta and Gimba.',
    ],
    unavailableNote: 'Individual school names, exact student-teacher ratios, and examination results are unavailable.',
  },
  {
    id: 'dir-akesta-health',
    title: 'Akesta Health Center & Akusta General Hospital',
    category: 'services',
    locality: 'Akesta, Legambo Woreda (~22 km SW of Tulu Awuliya)',
    verifiedSummary:
      'Primary and secondary public healthcare facilities serving Akesta and surrounding kebele catchments.',
    details: [
      'Akesta Health Center provides outpatient departments (OPDs), maternal & child health (MNCH), laboratory, and pharmacy services.',
      'Akusta General Hospital has been the subject of regional facility maintenance and service expansion projects.',
    ],
    unavailableNote: 'Exact bed counts, ambulance dispatch numbers, and clinic hours in Tulu Awuliya town itself are unavailable.',
  },
  {
    id: 'dir-kebele-health',
    title: 'Rural Kebele Health Posts & Local Administration',
    category: 'services',
    locality: 'Gimba / Tulu Awuliya & Surrounding Kebeles',
    verifiedSummary:
      'Decentralized kebele-level health posts and local government offices operating under Legambo Woreda administration.',
    details: [
      'Primary care posts deliver routine immunizations and basic maternal health outreach.',
      'Tulu Awuliya hosts local government administrative offices alongside campus operations.',
    ],
    unavailableNote: 'Specific bank branches, postal codes, and private clinic listings in Abero Tulu Awuliya are unavailable.',
  },
  {
    id: 'dir-dessie-akesta-corridor',
    title: 'Dessie – Tulu Awuliya – Akesta Highland Road Corridor',
    category: 'transport',
    locality: 'Dessie (~79 km NE) · Gimba/Tulu Awuliya · Akesta (~22 km SW)',
    verifiedSummary:
      'Primary regional gravel and highland road network connecting the South Wollo zonal hub in Dessie with Tulu Awuliya and Akesta.',
    details: [
      'Served by regional cross-country transport associations, minibuses, and 4WD vehicles.',
      'Rugged highland terrain and seasonal weather can create transit delays.',
    ],
    unavailableNote: 'Verified daily bus departure times, fixed ticket fares, and taxi stand GPS coordinates are unavailable.',
  },
  {
    id: 'dir-highland-community',
    title: 'Highland Agro-Ecology, Livestock & University Economy',
    category: 'community',
    locality: 'Gimba Plateau & Legambo Woreda',
    verifiedSummary:
      'High-altitude community shaped by highland pastureland, groundwater discharge springs, apple cultivation research, and campus-linked commerce.',
    details: [
      'Gimba acts as a recognized highland pastoral zone with prominent groundwater discharge areas.',
      'Mekdela Amba University brings student life, academic conferences, and local service demand to Tulu Awuliya.',
    ],
    unavailableNote: 'Weekly market-day calendars, cultural festival dates, and verified local NGO directories are unavailable.',
  },
];
