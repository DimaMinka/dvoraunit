export type SquadId =
  | 'SQ-01'
  | 'SQ-02'
  | 'SQ-03'
  | 'SQ-04'
  | 'SQ-05'
  | 'SQ-06'
  | 'SQ-07';

export const SQUADS: SquadId[] = [
  'SQ-01',
  'SQ-02',
  'SQ-03',
  'SQ-04',
  'SQ-05',
  'SQ-06',
  'SQ-07',
];

export const DEFAULT_SQUAD: SquadId = 'SQ-07';
export const DEFAULT_SQUAD_SIZE = 16;
export const MIN_SQUAD_SIZE = 1;
export const MAX_SQUAD_SIZE = 30;

export type GearCategory = 'ALL' | 'UNIFORM' | 'PATCHES' | 'PROTECTION' | 'WEAPONS';

export const GEAR_CATEGORIES: GearCategory[] = [
  'ALL',
  'UNIFORM',
  'PATCHES',
  'PROTECTION',
  'WEAPONS',
];

export type GearItemType = 'sized' | 'numbered' | 'placeholder';
export type IssueStatus = 'ISSUED' | 'MISSING';

export type ShirtSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
export const SHIRT_SIZES: ShirtSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export type PantsWaist = 28 | 30 | 32 | 34 | 36 | 38;
export const PANTS_WAISTS: PantsWaist[] = [28, 30, 32, 34, 36, 38];

export type PantsInseam = 30 | 32 | 34;
export const PANTS_INSEAMS: PantsInseam[] = [30, 32, 34];

export interface MockFighter {
  slot: number;
  callsign: string;
  uniformStatus: IssueStatus;
  shirtSize: ShirtSize;
  pantsWaist: PantsWaist;
  pantsInseam: PantsInseam;
  patchStatus: IssueStatus;
}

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

const BASE_16_FIGHTERS: MockFighter[] = [
  { slot: 1, callsign: 'REAPER', uniformStatus: 'ISSUED', shirtSize: 'L', pantsWaist: 34, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 2, callsign: 'VIPER', uniformStatus: 'MISSING', shirtSize: 'L', pantsWaist: 34, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 3, callsign: 'COBRA', uniformStatus: 'ISSUED', shirtSize: 'XL', pantsWaist: 36, pantsInseam: 32, patchStatus: 'MISSING' },
  { slot: 4, callsign: 'FALCON', uniformStatus: 'ISSUED', shirtSize: 'M', pantsWaist: 32, pantsInseam: 30, patchStatus: 'ISSUED' },
  { slot: 5, callsign: 'GHOST', uniformStatus: 'MISSING', shirtSize: 'M', pantsWaist: 30, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 6, callsign: 'TITAN', uniformStatus: 'ISSUED', shirtSize: 'XL', pantsWaist: 36, pantsInseam: 34, patchStatus: 'ISSUED' },
  { slot: 7, callsign: 'SPECTRE', uniformStatus: 'ISSUED', shirtSize: 'L', pantsWaist: 32, pantsInseam: 32, patchStatus: 'MISSING' },
  { slot: 8, callsign: 'BLITZ', uniformStatus: 'MISSING', shirtSize: 'XL', pantsWaist: 34, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 9, callsign: 'HAWK', uniformStatus: 'ISSUED', shirtSize: 'M', pantsWaist: 32, pantsInseam: 30, patchStatus: 'ISSUED' },
  { slot: 10, callsign: 'WOLF', uniformStatus: 'ISSUED', shirtSize: 'L', pantsWaist: 34, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 11, callsign: 'RAVEN', uniformStatus: 'MISSING', shirtSize: 'XL', pantsWaist: 36, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 12, callsign: 'SHARK', uniformStatus: 'ISSUED', shirtSize: 'L', pantsWaist: 32, pantsInseam: 32, patchStatus: 'MISSING' },
  { slot: 13, callsign: 'IRON', uniformStatus: 'ISSUED', shirtSize: 'XXL', pantsWaist: 38, pantsInseam: 34, patchStatus: 'ISSUED' },
  { slot: 14, callsign: 'NOMAD', uniformStatus: 'MISSING', shirtSize: 'L', pantsWaist: 34, pantsInseam: 32, patchStatus: 'ISSUED' },
  { slot: 15, callsign: 'APEX', uniformStatus: 'ISSUED', shirtSize: 'L', pantsWaist: 32, pantsInseam: 32, patchStatus: 'MISSING' },
  { slot: 16, callsign: 'ECHO', uniformStatus: 'ISSUED', shirtSize: 'M', pantsWaist: 30, pantsInseam: 32, patchStatus: 'ISSUED' },
];

const EXTRA_FIGHTERS: MockFighter[] = Array.from(
  { length: MAX_SQUAD_SIZE - BASE_16_FIGHTERS.length },
  (_, index) => {
    const slot = BASE_16_FIGHTERS.length + index + 1;
    return {
      slot,
      callsign: `OP-${String(slot).padStart(2, '0')}`,
      uniformStatus: slot % 4 === 0 ? 'MISSING' : 'ISSUED',
      shirtSize: 'L',
      pantsWaist: 32,
      pantsInseam: 32,
      patchStatus: slot % 5 === 0 ? 'MISSING' : 'ISSUED',
    };
  },
);

export const INITIAL_MOCK_FIGHTERS: MockFighter[] = [
  ...BASE_16_FIGHTERS,
  ...EXTRA_FIGHTERS,
];

export const MOCK_GEAR_CATALOG: MockGearItem[] = [
  {
    id: 'uniform-511',
    category: 'UNIFORM',
    title: '5.11 TACTICAL UNIFORM',
    shortHeaderTitle: '5.11 UNIFORM',
    type: 'sized',
    active: true,
    unitPrice: 650,
    raisedAmount: 1950,
    productLinks: [
      { label: '5.11 SHIRT', url: 'https://www.511tactical.com/rapid-assault-shirt.html' },
      { label: '5.11 PANTS', url: 'https://www.511tactical.com/stryke-pant.html' },
    ],
    gallery: [
      {
        id: 'u-1',
        title: '5.11 RAPID ASSAULT SHIRT',
        caption: 'Moisture-wicking torso with reinforced ripstop sleeves (Ranger Green / Multicam).',
      },
      {
        id: 'u-2',
        title: '5.11 STRYKE PANT',
        caption: 'Flex-Tac mechanical stretch ripstop with articulated knees and cargo pockets.',
      },
      {
        id: 'u-3',
        title: 'CUFF & COLLAR DETAIL',
        caption: 'Hook-and-loop cuffs and quarter-zip collar for plate carrier comfort.',
      },
      {
        id: 'u-4',
        title: 'FIELD LOADOUT FIT',
        caption: 'Standardized SQ-07 combat uniform configuration.',
      },
    ],
    donateUrl: `mailto:${SUPPORT_EMAIL}?subject=DVORA%20Support%20-%205.11%20Uniform`,
  },
  {
    id: 'patches-numbered',
    category: 'PATCHES',
    title: 'NUMBERED SQUAD PATCHES',
    shortHeaderTitle: 'NUMBERED PATCHES',
    type: 'numbered',
    active: true,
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
  {
    id: 'storm-suit-em',
    category: 'UNIFORM',
    title: 'EM TACTICAL STORM SUIT',
    shortHeaderTitle: 'STORM SUIT',
    type: 'sized',
    active: true,
    unitPrice: 0,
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
    id: 'gatorz-eyewear',
    category: 'PROTECTION',
    title: 'GATORZ EYEWEAR',
    shortHeaderTitle: 'GATORZ',
    type: 'placeholder',
    active: false,
    unitPrice: 0,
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
    active: false,
    unitPrice: 0,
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
    active: false,
    unitPrice: 0,
    raisedAmount: 0,
    productLinks: [],
    gallery: [],
    donateUrl: `mailto:${SUPPORT_EMAIL}`,
  },
];
