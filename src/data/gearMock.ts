export type SquadId =
  | 'SQ-00'
  | 'SQ-01'
  | 'SQ-02'
  | 'SQ-03'
  | 'SQ-04'
  | 'SQ-05'
  | 'SQ-06'
  | 'SQ-07';

export const SQUADS: SquadId[] = [
  'SQ-00',
  'SQ-01',
  'SQ-02',
  'SQ-03',
  'SQ-04',
  'SQ-05',
  'SQ-06',
  'SQ-07',
];

export const DEFAULT_SQUAD: SquadId = 'SQ-07';
export const DEFAULT_SQUAD_SIZE = 10;
export const MIN_SQUAD_SIZE = 0;
export const MAX_SQUAD_SIZE = 30;

export type GearCategory = 'ALL' | 'UNIFORM' | 'PATCHES' | 'PROTECTION' | 'WEAPONS';

export const GEAR_CATEGORIES: GearCategory[] = [
  'ALL',
  'UNIFORM',
  'PROTECTION',
  'WEAPONS',
];

export type GearItemType = 'sized' | 'numbered' | 'placeholder';

export type ShirtSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export const SHIRT_SIZES: ShirtSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export type PantsWaist = 28 | 30 | 32 | 34 | 36 | 38 | 40;
export const PANTS_WAISTS: PantsWaist[] = [28, 30, 32, 34, 36, 38, 40];

export type PantsInseam = 30 | 32 | 34;
export const PANTS_INSEAMS: PantsInseam[] = [30, 32, 34];

export type Rf2ShirtSize = 'S' | 'M' | 'L' | 'EL' | 'EE' | '3E' | '4E';
export const RF2_SHIRT_SIZES: Rf2ShirtSize[] = ['S', 'M', 'L', 'EL', 'EE', '3E', '4E'];

export type Rf2PantsSize = 'S' | 'M' | 'L' | 'EL' | 'EE' | '3E';
export const RF2_PANTS_SIZES: Rf2PantsSize[] = ['S', 'M', 'L', 'EL', 'EE', '3E'];

export interface MockGearProductLink {
  label: string;
  url: string;
}

export interface MockGallerySlide {
  id: string;
  title: string;
  caption: string;
  imageUrl?: string;
}

export interface MockGearItem {
  id: string;
  category: Exclude<GearCategory, 'ALL'>;
  title: string;
  shortHeaderTitle: string;
  type: GearItemType;
  active: boolean;
  unitPrice: number;
  raisedAmount: number;
  productLinks: MockGearProductLink[];
  gallery: MockGallerySlide[];
  donateUrl: string;
}

export const CURRENCY_SYMBOL = '₪';
export const TOTAL_RAISED_MOCK = 20000;
export const SUPPORT_EMAIL = 'support@dvoraunit.com';

export type FixedGearEntry =
  | 'ISSUED'
  | 'MISSING'
  | { status: 'ISSUED' | 'MISSING'; supporterId?: string };

/**
 * Config for pre-set / fixed gear statuses per squad and slot.
 * Add or remove entries here to fix or clear statuses for specific operators.
 */
export const FIXED_GEAR_STATUS: Partial<
  Record<SquadId, Record<number, Record<string, FixedGearEntry>>>
> = {
  'SQ-00': {
    2: { 'combatex-rf2-uniform': 'MISSING' },
    3: { 'combatex-rf2-uniform': 'MISSING' },
  },
  'SQ-02': {
    1: {
      'uniform-511': { status: 'ISSUED', supporterId: 'alex' },
      'lowa-zephyr-mk2-boots': { status: 'ISSUED', supporterId: 'alex' },
    },
  },
  'SQ-03': {
    1: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    2: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    3: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    4: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    5: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    6: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    7: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
    8: {
      'combatex-rf2-uniform': 'MISSING',
      'uniform-511': 'MISSING',
    },
    9: {
      'combatex-rf2-uniform': 'MISSING',
      'uniform-511': 'MISSING',
      'gbrs-riser-mount': 'MISSING',
    },
    10: { 'combatex-rf2-uniform': 'MISSING', 'uniform-511': 'MISSING' },
  },
  'SQ-05': {
    5: { 'uniform-511': { status: 'ISSUED', supporterId: 'alex' } },
    13: {
      'uniform-511': { status: 'ISSUED', supporterId: 'alex' },
      'multimission-vest': { status: 'ISSUED', supporterId: 'alex' },
    },
    15: { 'combatex-rf2-uniform': 'MISSING' },
  },
  'SQ-06': {
    2: {
      'uniform-511': { status: 'ISSUED', supporterId: 'alex' },
      'multimission-vest': { status: 'ISSUED', supporterId: 'alex' },
      'marom-dolphin-pouch': { status: 'ISSUED', supporterId: 'alex' },
    },
    14: { 'uniform-511': { status: 'ISSUED', supporterId: 'alex' } },
  },
  'SQ-07': {
    1: { 'patches-numbered': 'ISSUED' },
    3: {
      'uniform-511': 'MISSING',
      'magpul-moe-qd-bipod': 'MISSING',
    },
    4: {
      'lowa-zephyr-mk2-boots': 'MISSING',
      'g3-combat-uniform': 'MISSING',
      'kiro-cp30-stock': 'MISSING',
    },
    5: { 'uniform-511': 'MISSING' },
    7: {
      'patches-numbered': 'ISSUED',
      'gatorz-eyewear': { status: 'ISSUED', supporterId: 'ilya' },
      'marom-atlas-55': { status: 'ISSUED', supporterId: 'denis' },
      'imi-mlok-handguard': { status: 'ISSUED', supporterId: 'alex' },
      'magpul-moe-qd-bipod': 'MISSING',
    },
    9: {
      'patches-numbered': 'ISSUED',
      'uniform-511': { status: 'ISSUED', supporterId: 'alex' },
      'gatorz-eyewear': { status: 'ISSUED', supporterId: 'alex' },
      'multimission-vest': { status: 'ISSUED', supporterId: 'alex' },
      'marom-dolphin-pouch': { status: 'ISSUED', supporterId: 'alex' },
      'boots-511': { status: 'ISSUED', supporterId: 'kosta' },
      'cap-511': { status: 'ISSUED', supporterId: 'ilya' },
      'masada-rifle-sling': { status: 'ISSUED', supporterId: 'ilya' },
      'masada-high-cut-helmet': { status: 'ISSUED', supporterId: 'alex-tlv' },
      'fleece-511': { status: 'ISSUED', supporterId: 'ilya' },
      'tactical-tshirt': { status: 'ISSUED', supporterId: 'ilya' },
      'boots-511-xprt': { status: 'ISSUED', supporterId: 'ilya' },
      'boots-merrell-moab': { status: 'ISSUED', supporterId: 'ilya' },
      'reflex-rifle-sling': { status: 'ISSUED', supporterId: 'alex' },
      'storm-suit-em': { status: 'ISSUED', supporterId: 'alex' },
      'magpul-moe-qd-bipod': 'MISSING',
    },
    10: {
      'imi-mlok-handguard': 'MISSING',
      'kiro-cp30-stock': { status: 'ISSUED', supporterId: 'alex' },
      'magpul-mlok-handstop': 'MISSING',
      'gbrs-riser-mount': 'MISSING',
      'zerodark-z101-sling': 'MISSING',
    },
  },
};

/**
 * Config for fixed callsigns per squad and slot.
 */
export const FIXED_CALLSIGNS: Partial<
  Record<SquadId, Record<number, string>>
> = {
  'SQ-07': {
    7: 'CONDOR',
    9: 'HAWK',
  },
};

export interface FixedSizeEntry {
  shirtSize: ShirtSize;
  pantsWaist: PantsWaist;
  pantsInseam: PantsInseam;
  rf2ShirtSize?: Rf2ShirtSize;
  rf2PantsSize?: Rf2PantsSize;
  bootSize?: number;
}

export const FIXED_SIZES: Partial<
  Record<SquadId, Record<number, FixedSizeEntry>>
> = {
  'SQ-00': {
    2: { shirtSize: 'L', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'L', rf2PantsSize: 'L' },
    3: { shirtSize: 'L', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'L', rf2PantsSize: 'L' },
  },
  'SQ-03': {
    1: { shirtSize: 'M', pantsWaist: 30, pantsInseam: 30, rf2ShirtSize: 'M', rf2PantsSize: 'M' },
    2: { shirtSize: 'XL', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'EL', rf2PantsSize: 'EL' },
    3: { shirtSize: 'XL', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'EL', rf2PantsSize: 'EL' },
    4: { shirtSize: 'L', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'L', rf2PantsSize: 'L' },
    5: { shirtSize: 'XL', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'EL', rf2PantsSize: 'EL' },
    6: { shirtSize: 'L', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'L', rf2PantsSize: 'L' },
    7: { shirtSize: 'L', pantsWaist: 34, pantsInseam: 30, rf2ShirtSize: 'L', rf2PantsSize: 'L' },
    8: { shirtSize: 'XL', pantsWaist: 34, pantsInseam: 32, rf2ShirtSize: 'EL', rf2PantsSize: 'EL' },
    9: { shirtSize: 'M', pantsWaist: 30, pantsInseam: 32, rf2ShirtSize: 'M', rf2PantsSize: 'M' },
    10: { shirtSize: 'XXL', pantsWaist: 40, pantsInseam: 30, rf2ShirtSize: 'EE', rf2PantsSize: 'EE' },
  },
  'SQ-07': {
    4: { shirtSize: 'S', pantsWaist: 32, pantsInseam: 32, bootSize: 43.5 },
  },
};

export const MOCK_GEAR_CATALOG: MockGearItem[] = [
  {
    id: 'patches-numbered',
    category: 'PATCHES',
    title: 'NUMBERED SQUAD PATCHES',
    shortHeaderTitle: 'NUMBERED PATCHES',
    type: 'numbered',
    active: false,
    unitPrice: 18,
    raisedAmount: 54,
    productLinks: [
      { label: 'SPEC', url: 'https://www.dvoraunit.com/patch' },
    ],
    gallery: [
      {
        id: 'p-1',
        title: 'FIELD RIG MOUNT',
        caption: 'Cordura-500D laser-cut squad identifier #01–#30.',
        imageUrl: '/patch-field.jpg',
      },
      {
        id: 'p-2',
        title: 'EMBROIDERY CLOSEUP',
        caption: 'High-density stitching with hook-and-loop backing.',
        imageUrl: '/patch-closeup.jpg',
      },
      {
        id: 'p-3',
        title: 'ALT LIGHTING CHECK',
        caption: 'Low-vis olive drab contrast under field conditions.',
        imageUrl: '/patch-alt.jpg',
      },
      {
        id: 'p-4',
        title: 'IR / CORDURA SPEC',
        caption: 'Numbered slot #01..#16 allocation per squad roster.',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%20Numbered%20Patches`,
  },
  // Frozen items (set active: true to unfreeze)
  {
    id: 'uniform-511',
    category: 'UNIFORM',
    title: '5.11 TACTICAL UNIFORM',
    shortHeaderTitle: '5.11 UNIFORM',
    type: 'sized',
    active: true,
    unitPrice: 2400,
    raisedAmount: 1950,
    productLinks: [
      {
        label: '5.11 SHIRT',
        url: 'https://www.511unidress-israel.com/items/6304831-%D7%97%D7%95%D7%9C%D7%A6%D7%94-%D7%98%D7%A7%D7%98%D7%99%D7%AA-%D7%93%D7%92%D7%9D-V-XI-XTU-RAPID-5-11',
      },
      {
        label: '5.11 PANTS',
        url: 'https://www.511unidress-israel.com/items/9739520-%D7%9E%D7%9B%D7%A0%D7%A1%D7%99%D7%99%D7%9D-%D7%98%D7%A7%D7%98%D7%99%D7%99%D7%9D-%D7%93%D7%92%D7%9D-XTU-STRAIGHT-FIT-PANT-5-11',
      },
    ],
    gallery: [
      {
        id: 'u-1',
        title: '5.11 RAPID ASSAULT SHIRT',
        caption: 'Moisture-wicking torso with reinforced ripstop sleeves (Ranger Green).',
        imageUrl: '/uniform-511-shirt.jpg',
      },
      {
        id: 'u-2',
        title: '5.11 COMBAT & STRYKE PANTS',
        caption: 'Articulated knees with cargo pockets and reinforced ripstop.',
        imageUrl: '/uniform-511-pants.jpg',
      },
      {
        id: 'u-3',
        title: 'FIELD LOADOUT FIT',
        caption: 'Standardized combat uniform configuration under plate carrier.',
        imageUrl: '/uniform-511-field.jpg',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%205.11%20Uniform`,
  },
  {
    id: 'storm-suit-em',
    category: 'UNIFORM',
    title: 'EM TACTICAL STORM SUIT',
    shortHeaderTitle: 'STORM SUIT',
    type: 'sized',
    active: true,
    unitPrice: 870,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'NERIA-DAVID',
        url: 'https://neria-david.co.il/product/%D7%97%D7%9C%D7%99%D7%A4%D7%AA-%D7%A1%D7%A2%D7%A8%D7%94-%D7%98%D7%A7%D7%98%D7%99%D7%AA-%D7%9E%D7%A2%D7%99%D7%9C-%D7%A2%D7%9E%D7%99%D7%93-%D7%9C%D7%92%D7%A9%D7%9D-em/',
      },
    ],
    gallery: [
      {
        id: 'ss-1',
        title: 'EM TACTICAL STORM SUIT',
        caption: 'Waterproof tactical storm jacket & pants set.',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%20EM%20Storm%20Suit`,
  },
  {
    id: 'reflex-rifle-sling',
    category: 'WEAPONS',
    title: 'RE-FLEX3D™ RIFLE SLING',
    shortHeaderTitle: 'RIFLE SLING',
    type: 'numbered',
    active: true,
    unitPrice: 0,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'AGILITE',
        url: 'https://agilite.co.il/en/products/re-flex-rifle-sling',
      },
    ],
    gallery: [
      {
        id: 'rs-1',
        title: 'RE-FLEX3D™ RIFLE SLING',
        caption: 'Agilite rapid-adjust 2-point tactical rifle sling.',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%20RE-FLEX3D%20Sling`,
  },
  {
    id: 'masada-rifle-sling',
    category: 'WEAPONS',
    title: 'MASADA ARMOUR RIFLE SLING',
    shortHeaderTitle: 'MASADA SLING',
    type: 'placeholder',
    active: true,
    unitPrice: 200,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%20Masada%20Sling`,
  },
  {
    id: 'gatorz-eyewear',
    category: 'PROTECTION',
    title: 'GATORZ EYEWEAR',
    shortHeaderTitle: 'GATORZ',
    type: 'placeholder',
    active: true,
    unitPrice: 1350,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'multimission-vest',
    category: 'PROTECTION',
    title: 'MULTIMISSION VEST',
    shortHeaderTitle: 'MULTIMISSION VEST',
    type: 'placeholder',
    active: true,
    unitPrice: 1300,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'marom-dolphin-pouch',
    category: 'PROTECTION',
    title: 'MAROM DOLPHIN 15L VEST BAG',
    shortHeaderTitle: 'MAROM 15L BAG',
    type: 'placeholder',
    active: true,
    unitPrice: 150,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'masada-high-cut-helmet',
    category: 'PROTECTION',
    title: 'MASADA HIGH CUT HELMET',
    shortHeaderTitle: 'HIGH CUT HELMET',
    type: 'placeholder',
    active: true,
    unitPrice: 1400,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'm4-hand-guards',
    category: 'WEAPONS',
    title: 'M4 HAND GUARDS',
    shortHeaderTitle: 'M4 HAND GUARDS',
    type: 'placeholder',
    active: false,
    unitPrice: 0,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'boots-511',
    category: 'UNIFORM',
    title: '5.11 TACTICAL BOOTS',
    shortHeaderTitle: '5.11 BOOTS',
    type: 'placeholder',
    active: true,
    unitPrice: 850,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'boots-511-xprt',
    category: 'UNIFORM',
    title: '5.11 XPRT 3.0 BOOTS',
    shortHeaderTitle: 'XPRT 3.0',
    type: 'placeholder',
    active: true,
    unitPrice: 810,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'boots-merrell-moab',
    category: 'UNIFORM',
    title: 'MERRELL MOAB 3 BOOTS',
    shortHeaderTitle: 'MERRELL MOAB',
    type: 'placeholder',
    active: true,
    unitPrice: 700,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'cap-511',
    category: 'UNIFORM',
    title: '5.11 TACTICAL CAP',
    shortHeaderTitle: '5.11 CAP',
    type: 'placeholder',
    active: true,
    unitPrice: 120,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'fleece-511',
    category: 'UNIFORM',
    title: '5.11 TACTICAL FLEECE',
    shortHeaderTitle: '5.11 FLEECE',
    type: 'placeholder',
    active: true,
    unitPrice: 100,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'tactical-tshirt',
    category: 'UNIFORM',
    title: 'TACTICAL T-SHIRTS (2 PCS)',
    shortHeaderTitle: 'TACTICAL TEES',
    type: 'placeholder',
    active: true,
    unitPrice: 100,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'marom-atlas-55',
    category: 'PROTECTION',
    title: 'MAROM DOLPHIN ATLAS 55 BIONIC',
    shortHeaderTitle: 'ATLAS 55L',
    type: 'placeholder',
    active: true,
    unitPrice: 2189,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'imi-mlok-handguard',
    category: 'WEAPONS',
    title: 'IMI DEFENSE OTS M-LOK HANDGUARD',
    shortHeaderTitle: 'IMI M-LOK',
    type: 'placeholder',
    active: true,
    unitPrice: 980,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'TIMETOEDC',
        url: 'https://www.timetoedc.com/products/imi-defense-ots-polymer-mlok-handguard',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'kiro-cp30-stock',
    category: 'WEAPONS',
    title: 'KIRO KA-MCBM-CP30 STOCK',
    shortHeaderTitle: 'KIRO STOCK',
    type: 'placeholder',
    active: true,
    unitPrice: 330,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'ISE-TACTICAL',
        url: 'https://www.ise-tactical.co.il/items/7550280-%D7%A7%D7%AA-%D7%A2%D7%9D-%D7%AA%D7%95%D7%9E%D7%9A-%D7%9C%D7%97%D7%99-%D7%A7%D7%99%D7%A8%D7%95-Kiro',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'magpul-mlok-handstop',
    category: 'WEAPONS',
    title: 'MAGPUL M-LOK HAND STOP KIT',
    shortHeaderTitle: 'HAND STOP',
    type: 'placeholder',
    active: true,
    unitPrice: 280,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'TSAHAL-EQ',
        url: 'https://www.tsahal-equipment.co.il/%D7%94%D7%9E%D7%95%D7%A6%D7%A8%D7%99%D7%9D-%D7%A9%D7%9C%D7%A0%D7%95/m-lok-magpul-m-lok-hand-stop-kit',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'gbrs-riser-mount',
    category: 'WEAPONS',
    title: 'GBRS OPTIC RISER MOUNT',
    shortHeaderTitle: 'GBRS RISER',
    type: 'placeholder',
    active: true,
    unitPrice: 2000,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'SPARTA-TACTICAL',
        url: 'https://sparta-tactical.co.il/product/gbrs-group-hydra-v2-mount-kit-eotech-xps/',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'zerodark-z101-sling',
    category: 'WEAPONS',
    title: 'ZERODARK Z101 IMI RIFLE SLING',
    shortHeaderTitle: 'Z101 SLING',
    type: 'placeholder',
    active: true,
    unitPrice: 300,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'TIMETOEDC',
        url: 'https://www.timetoedc.com/products/retzuat-neshek-zerodark-z101-imi-defense-klipsim',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'lowa-zephyr-mk2-boots',
    category: 'UNIFORM',
    title: 'LOWA ZEPHYR MK2 MID BOOTS',
    shortHeaderTitle: 'ZEPHYR MK2',
    type: 'placeholder',
    active: true,
    unitPrice: 780,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'NERIA-DAVID',
        url: 'https://neria-david.co.il/product/%D7%A0%D7%A2%D7%9C%D7%99-%D7%9C%D7%95%D7%90%D7%94-%D7%98%D7%A7%D7%98%D7%99%D7%95%D7%AA-lowa-zephyr-mk2-mid-%D7%9C%D7%9C%D7%90-%D7%92%D7%95%D7%A8%D7%98%D7%A7%D7%A1/',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'combatex-rf2-uniform',
    category: 'UNIFORM',
    title: 'COMBATEX RF2 COMBAT UNIFORM',
    shortHeaderTitle: 'COMBATEX RF2',
    type: 'sized',
    active: true,
    unitPrice: 1699,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'COMBATEX',
        url: 'https://combatex-tac.com/products/%D7%9E%D7%93%D7%99-%D7%9C%D7%97%D7%99%D7%9E%D7%94-rf2',
      },
    ],
    gallery: [
      {
        id: 'rf2-1',
        title: 'COMBATEX RF2 FIELD SET',
        caption: 'Flame-retardant RF2 combat uniform in field conditions.',
        imageUrl: '/combatex-rf2-field.jpg',
      },
      {
        id: 'rf2-2',
        title: 'COMBATEX RF2 COMBAT SHIRT',
        caption: 'Breathable FR torso with reinforced ripstop sleeves.',
        imageUrl: '/combatex-rf2-shirt.png',
      },
      {
        id: 'rf2-3',
        title: 'COMBATEX RF2 COMBAT PANTS',
        caption: 'Tactical RF2 pants with knee-pad slots and cargo pockets.',
        imageUrl: '/combatex-rf2-pants.jpg',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'magpul-moe-qd-bipod',
    category: 'WEAPONS',
    title: 'MAGPUL MOE QD M-LOK BIPOD',
    shortHeaderTitle: 'MOE QD BIPOD',
    type: 'placeholder',
    active: true,
    unitPrice: 580,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'ELEVEN-PRO',
        url: 'https://www.eleven.pro/product/%D7%93%D7%95%D7%A8%D7%92%D7%9C%D7%99-mlok-moe-qd-eleven-pro-magpul/',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'g3-combat-uniform',
    category: 'UNIFORM',
    title: 'G3 COMBAT UNIFORM',
    shortHeaderTitle: 'G3 UNIFORM',
    type: 'sized',
    active: true,
    unitPrice: 950,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'NERIA-DAVID',
        url: 'https://neria-david.co.il/product/%D7%91%D7%99%D7%92%D7%95%D7%93-%D7%98%D7%A7%D7%98%D7%99/',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
  {
    id: 'g4-combat-uniform',
    category: 'UNIFORM',
    title: 'G4 COMBAT UNIFORM',
    shortHeaderTitle: 'G4 UNIFORM',
    type: 'sized',
    active: true,
    unitPrice: 850,
    raisedAmount: 0,
    productLinks: [
      {
        label: 'NERIA-DAVID',
        url: 'https://neria-david.co.il/product/%D7%A1%D7%98-%D7%9E%D7%93%D7%99%D7%9D-%D7%98%D7%A7%D7%98%D7%99-g4-%D7%A2%D7%9E%D7%99%D7%93%D7%99%D7%9D-%D7%9C%D7%90%D7%A9/',
      },
    ],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
];
