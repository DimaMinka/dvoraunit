import { GearLang } from './gearUi';

export interface SupportersUiStrings {
  dir: 'ltr' | 'rtl';
  hubTitle: string;
  top3Title: string;
  allSupportersTitle: string;
  colSupporter: string;
  colAmount: string;
  itemsCountLabel: string;
  emailSupport: string;
  // Detail
  detailPrefix: string;
  copyProfileLink: string;
  linkCopied: string;
  suppliedGearTitle: string;
  issuedToLabel: string;
  openInGear: string;
  noOperatorsAssigned: string;
  soonBadge: string;
  activeBadge: string;
  backToGear: string;
  // High Priority
  highPriorityTitle: string;
  eachShort: string;
  // Active Requests
  activeRequestsTitle: string;
  operatorsUnit: string;
  itemsShort: string;
  sponsorBtn: string;
  sponsorFullKit: string;
  directFundingTitle: string;
  directFundingDesc: string;
}

export const SUPPORTERS_UI_TEXT: Record<GearLang, SupportersUiStrings> = {
  en: {
    dir: 'ltr',
    hubTitle: 'DVORA // SUPPORTERS',
    top3Title: '// TOP 3 SUPPORTERS',
    allSupportersTitle: '// ALL SUPPORTERS',
    colSupporter: 'SUPPORTER / LOCATION',
    colAmount: 'CONTRIBUTION',
    itemsCountLabel: 'GEAR ITEMS',
    emailSupport: 'EMAIL // SUPPORT THE UNIT',
    detailPrefix: 'SUPPORTERS //',
    copyProfileLink: 'SHARE LINK',
    linkCopied: 'COPIED',
    suppliedGearTitle: '// SUPPLIED EQUIPMENT',
    issuedToLabel: 'ISSUED TO',
    openInGear: 'OPEN IN /GEAR →',
    noOperatorsAssigned: 'NO OPERATORS ASSIGNED YET',
    soonBadge: 'SOON',
    activeBadge: 'ACTIVE',
    backToGear: 'OPEN GEAR SUPPLY →',
    highPriorityTitle: '// HIGH PRIORITY',
    eachShort: ' / EA',
    activeRequestsTitle: '// ACTIVE REQUESTS',
    operatorsUnit: 'OPERATORS',
    itemsShort: 'ITEMS',
    sponsorBtn: 'SPONSOR',
    sponsorFullKit: 'SPONSOR FULL KIT',
    directFundingTitle: 'DIRECT UNIT FUNDING',
    directFundingDesc: 'Direct financial contribution allocated to unit gear and logistics.',
  },
  ru: {
    dir: 'ltr',
    hubTitle: 'DVORA // САППОРТЕРЫ',
    top3Title: '// ТОП-3 ДОНАТЕРА',
    allSupportersTitle: '// ВСЕ САППОРТЕРЫ',
    colSupporter: 'ИМЯ / ЛОКАЦИЯ',
    colAmount: 'ВКЛАД',
    itemsCountLabel: 'ПОЗИЦИЙ',
    emailSupport: 'EMAIL // ПОДДЕРЖАТЬ ОТРЯД',
    detailPrefix: 'САППОРТЕР //',
    copyProfileLink: 'ССЫЛКА',
    linkCopied: 'СКОПИРОВАНО',
    suppliedGearTitle: '// ЗАКУПЛЕННАЯ ЭКИПИРОВКА',
    issuedToLabel: 'ВЫДАНО',
    openInGear: 'ОТКРЫТЬ В /GEAR →',
    noOperatorsAssigned: 'ПОКА НЕТ ОТМЕЧЕННЫХ БОЙЦОВ',
    soonBadge: 'СКОРО',
    activeBadge: 'АКТИВНО',
    backToGear: 'ПЕРЕЙТИ В /GEAR →',
    highPriorityTitle: '// ВЫСОКИЙ ПРИОРИТЕТ',
    eachShort: ' / ШТ',
    activeRequestsTitle: '// АКТИВНЫЕ ЗАПРОСЫ БОЙЦОВ',
    operatorsUnit: 'БОЙЦОВ',
    itemsShort: 'ПОЗ.',
    sponsorBtn: 'ПОМОЧЬ',
    sponsorFullKit: 'ЗАКРЫТЬ ВЕСЬ ЗАПРОС',
    directFundingTitle: 'ПРЯМАЯ ФИНАНСОВАЯ ПОДДЕРЖКА',
    directFundingDesc: 'Прямой денежный вклад на нужды отряда и закупку экипировки.',
  },
};
