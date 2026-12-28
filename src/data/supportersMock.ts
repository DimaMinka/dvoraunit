import { SquadId } from './gearMock';

export interface SupporterRecord {
  id: string;
  name: string;
  nameRu: string;
  location: string;
  locationRu: string;
  amountDisplay: string;
  sortWeightIls: number;
  cashContributionIls?: number;
  issuedItemsCount?: number;
  gearItemIds: string[];
}

export interface HighPriorityConfig {
  itemId: string;
  /** Human-readable short label (falls back to item.shortHeaderTitle) */
  label?: string;
  labelRu?: string;
  /** Optional squad filter (when omitted, includes all squads with MISSING status) */
  squads?: SquadId[];
}

export const HIGH_PRIORITY_ITEMS: HighPriorityConfig[] = [
  {
    itemId: 'combatex-rf2-uniform',
    label: 'Combat Uniform RF2',
    labelRu: 'Боевая форма RF2',
  },
  {
    itemId: 'imi-mlok-handguard',
    label: 'M-LOK Handguard',
    labelRu: 'Цевьё M-LOK',
  },
  {
    itemId: 'uniform-511',
    label: '5.11 Tactical Uniform',
    labelRu: 'Тактическая форма 5.11',
  },
  {
    itemId: 'gbrs-riser-mount',
    label: 'Optic Riser Mount',
    labelRu: 'Крепление оптики',
  },
  {
    itemId: 'magpul-moe-qd-bipod',
    label: 'Rifle Bipod',
    labelRu: 'Сошки для винтовки',
  },
];

export const SUPPORTERS_LIST: SupporterRecord[] = [
  {
    id: 'ilya',
    name: 'Ilya',
    nameRu: 'Илья',
    location: 'Israel · Petah Tikva',
    locationRu: 'Израиль · Петах-Тиква',
    amountDisplay: '₪ 8,000+',
    sortWeightIls: 8000,
    gearItemIds: [
      'uniform-511',
      'multimission-vest',
      'gatorz-eyewear',
      'boots-511-xprt',
      'boots-merrell-moab',
      'masada-rifle-sling',
      'cap-511',
      'fleece-511',
      'tactical-tshirt',
    ],
  },
  {
    id: 'alex',
    name: 'Alex',
    nameRu: 'Алекс',
    location: 'Germany',
    locationRu: 'Германия',
    amountDisplay: '₪ 5,200+',
    sortWeightIls: 5200,
    gearItemIds: [
      'uniform-511',
      'gatorz-eyewear',
      'multimission-vest',
      'marom-dolphin-pouch',
      'reflex-rifle-sling',
      'lowa-zephyr-mk2-boots',
      'imi-mlok-handguard',
      'storm-suit-em',
      'kiro-cp30-stock',
    ],
  },
  {
    id: 'dave',
    name: 'Dave',
    nameRu: 'Дейв',
    location: 'USA · New York',
    locationRu: 'США · Нью-Йорк',
    amountDisplay: '₪ 3,700+',
    sortWeightIls: 3700,
    cashContributionIls: 3700,
    gearItemIds: ['uniform-511'],
  },
  {
    id: 'kosta',
    name: 'Kosta',
    nameRu: 'Коста',
    location: 'USA',
    locationRu: 'США',
    amountDisplay: '$ 800+',
    sortWeightIls: 2900,
    gearItemIds: ['boots-511'],
  },
  {
    id: 'alex-tlv',
    name: 'Alex',
    nameRu: 'Алекс',
    location: 'Israel · Tel Aviv',
    locationRu: 'Израиль · Тель-Авив',
    amountDisplay: '₪ 2,400+',
    sortWeightIls: 2400,
    cashContributionIls: 1000,
    gearItemIds: ['masada-high-cut-helmet'],
  },
  {
    id: 'denis',
    name: 'Denis',
    nameRu: 'Денис',
    location: 'Israel',
    locationRu: 'Израиль',
    amountDisplay: '₪ 2,189+',
    sortWeightIls: 2189,
    gearItemIds: ['marom-atlas-55'],
  },
];
