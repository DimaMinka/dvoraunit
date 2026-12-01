export type GearLang = 'en' | 'ru';

export interface GearUiStrings {
  dir: 'ltr' | 'rtl';
  // Header
  hubTitle: string;
  // Hub
  unitConfig: string;
  operatorsCount: string;
  activeRosterSize: string;
  soonBadge: string;
  projectImpact: string;
  totalRaised: string;
  impactDesc: string;
  creditsTitle: string;
  creditsOutro: string;
  emailSupport: string;
  copyLink: string;
  linkCopied: string;
  // Roster
  filterAll: string;
  filterMissing: string;
  filterIssued: string;
  emptyFilter: string;
  sendSquadReport: string;
  // FighterRow
  deficitBadge: string;
  sizeTbd: string;
  shirtSizeLabel: string;
  pantsSizeLabel: string;
  selectedLabel: string;
  sendMyStatus: string;
  // Summary
  statusLabel: string;
  missingPrefix: string;
  kitsUnit: string;
  patchesUnit: string;
  noDeficit: string;
  kitLabel: string;
  unitLabel: string;
  neededLabel: string;
  tbdLabel: string;
  galleryBtn: string;
  raisedLabel: string;
  donateBtn: string;
  // Gallery
  slideLabel: string;
  opticalPlaceholder: string;
  // Quick Claim
  selectYourNumber: string;
  confirmAndSendWa: string;
  resendWa: string;
  confirmedBadge: string;
  alreadyClaimedError: string;
  claimingText: string;
  claimNoticeTitle: string;
  claimNoticeBody: string;
}

export const GEAR_UI_TEXT: Record<GearLang, GearUiStrings> = {
  en: {
    dir: 'ltr',
    hubTitle: 'DVORA // GEAR SUPPLY',
    unitConfig: '// UNIT CONFIGURATION',
    operatorsCount: 'OPERATORS COUNT (1–30)',
    activeRosterSize: 'ACTIVE SQUAD ROSTER SIZE',
    soonBadge: 'SOON',
    projectImpact: '[PROJECT IMPACT // FIELD LOGISTICS]',
    totalRaised: 'TOTAL RAISED FOR FIGHTERS',
    impactDesc:
      'Direct civilian support supplying certified mil-spec gear directly to frontline operators.',
    creditsTitle: '[FIELD CREDITS // GRATITUDE]',
    creditsOutro:
      'And to many others who know our unit and understand the importance of supporting the northern front.',
    emailSupport: 'EMAIL // SUPPORT THE UNIT',
    copyLink: 'SHARE SQUAD LINK',
    linkCopied: 'LINK COPIED',
    filterAll: 'ALL',
    filterMissing: 'MISSING',
    filterIssued: 'ISSUED',
    emptyFilter: 'NO OPERATORS IN FILTER',
    sendSquadReport: 'WHATSAPP // SEND REPORT →',
    deficitBadge: 'DEFICIT',
    sizeTbd: 'SIZE: TBD',
    shirtSizeLabel: 'TOP / SHIRT SIZE:',
    pantsSizeLabel: 'PANTS SIZE:',
    selectedLabel: 'SELECTED',
    sendMyStatus: 'WHATSAPP // SEND MY STATUS',
    statusLabel: 'STATUS:',
    missingPrefix: 'MISSING:',
    kitsUnit: 'KITS',
    patchesUnit: 'PATCHES',
    noDeficit: 'NO DEFICIT MARKED',
    kitLabel: 'KIT:',
    unitLabel: 'UNIT:',
    neededLabel: 'NEEDED:',
    tbdLabel: 'TBD',
    galleryBtn: 'GALLERY',
    raisedLabel: 'RAISED:',
    donateBtn: 'DONATE // SPONSOR',
    slideLabel: 'SLIDE',
    opticalPlaceholder: '[OPTICAL FEED // PLACEHOLDER]',
    selectYourNumber: 'SELECT YOUR NUMBER',
    confirmAndSendWa: 'CONFIRM & SEND WHATSAPP',
    resendWa: 'SEND AGAIN // WHATSAPP',
    confirmedBadge: 'CONFIRMED',
    alreadyClaimedError: 'SLOT ALREADY CLAIMED BY ANOTHER OPERATOR',
    claimingText: 'CONFIRMING...',
    claimNoticeTitle: '// PATCH NUMBER SELECTION',
    claimNoticeBody:
      'Pick your favorite available number for the patch order. Callsigns are fictional for atmosphere — no personal data is stored. Just select one free number and tap the button below to send.',
  },
  ru: {
    dir: 'ltr',
    hubTitle: 'DVORA // СНАБЖЕНИЕ',
    unitConfig: '// КОНФИГУРАЦИЯ ОТРЯДА',
    operatorsCount: 'БОЙЦОВ В ОТРЯДЕ (1–30)',
    activeRosterSize: 'АКТИВНЫЙ СОСТАВ ОТРЯДА',
    soonBadge: 'СКОРО',
    projectImpact: '[ВКЛАД // ПОЛЕВАЯ ЛОГИСТИКА]',
    totalRaised: 'СОБРАНО ДЛЯ БОЙЦОВ',
    impactDesc:
      'Прямая гражданская поддержка: сертифицированная экипировка напрямую бойцам на передовой.',
    creditsTitle: '[БЛАГОДАРНОСТЬ // ПОДДЕРЖКА]',
    creditsOutro:
      'И многим другим, кто знает нашу часть и понимает важность поддержки северного фронта.',
    emailSupport: 'EMAIL // ПОДДЕРЖАТЬ ОТРЯД',
    copyLink: 'ССЫЛКА НА ОТРЯД',
    linkCopied: 'ССЫЛКА СКОПИРОВАНА',
    filterAll: 'ВСЕ',
    filterMissing: 'НЕТ',
    filterIssued: 'ЕСТЬ',
    emptyFilter: 'НЕТ БОЙЦОВ В ФИЛЬТРЕ',
    sendSquadReport: 'WHATSAPP // ОТПРАВИТЬ ОТЧЁТ →',
    deficitBadge: 'ДЕФИЦИТ',
    sizeTbd: 'РАЗМЕР: TBD',
    shirtSizeLabel: 'ВЕРХ / РУБАШКА:',
    pantsSizeLabel: 'БРЮКИ:',
    selectedLabel: 'ВЫБРАНО',
    sendMyStatus: 'WHATSAPP // ОТПРАВИТЬ МОЙ СТАТУС',
    statusLabel: 'СТАТУС:',
    missingPrefix: 'НЕ ХВАТАЕТ:',
    kitsUnit: 'КОМПЛ.',
    patchesUnit: 'ПАТЧЕЙ',
    noDeficit: 'ДЕФИЦИТ НЕ ОТМЕЧЕН',
    kitLabel: 'КОМПЛ.:',
    unitLabel: 'ШТ.:',
    neededLabel: 'НУЖНО:',
    tbdLabel: 'TBD',
    galleryBtn: 'ГАЛЕРЕЯ',
    raisedLabel: 'СОБРАНО:',
    donateBtn: 'ПОДДЕРЖАТЬ // ДОНАТ',
    slideLabel: 'СЛАЙД',
    opticalPlaceholder: '[ОПТИКА // ЗАГЛУШКА]',
    selectYourNumber: 'ВЫБЕРИ СВОЙ НОМЕР',
    confirmAndSendWa: 'ПОДТВЕРДИТЬ И В WHATSAPP',
    resendWa: 'ОТПРАВИТЬ В WHATSAPP',
    confirmedBadge: 'ПОДТВЕРЖДЕНО',
    alreadyClaimedError: 'ЭТОТ НОМЕР УЖЕ ЗАНЯТ ДРУГИМ БОЙЦЕМ',
    claimingText: 'ПОДТВЕРЖДЕНИЕ...',
    claimNoticeTitle: '// ВЫБОР НОМЕРА ДЛЯ ЗАКАЗА ПАТЧЕЙ',
    claimNoticeBody:
      'Выбери свой любимый свободный номер для заказа патчей. Имена здесь вымышленные (ники для атмосферы) — никакие личные данные не сохраняются. Просто выбери один свободный номер и нажми кнопку внизу для отправки.',
  },
};
