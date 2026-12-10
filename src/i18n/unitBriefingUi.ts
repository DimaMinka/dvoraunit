import { GearCategory } from '../data/gearMock';
import { GearLang } from './gearUi';

export const IDF_ARTICLE_URL = 'https://www.idf.il/353593';

export interface PaymentMethodSlot {
  id: string;
  label: string;
  value: string;
  placeholder?: boolean;
}

export const COORDINATOR_PHONE = '+972546885244';

export const SUPPORT_PAYMENT_SLOTS: PaymentMethodSlot[] = [
  {
    id: 'bit',
    label: 'Bit / PayBox',
    value: '+972 54-688-5244',
  },
  {
    id: 'paypal',
    label: 'PayPal',
    value: 'support@dvoraunit.co.il',
  },
];

export interface UnitBriefingStrings {
  headerBrand: string;
  headerReviewsBtn: string;
  headerSupportBtn: string;
  backHome: string;

  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroPhotoAlt: string;

  idfBadgeLabel: string;
  idfBadgeTitle: string;
  idfBadgeAction: string;

  metricsTitle: string;
  metricsSubtitle: string;
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];

  storyTitle: string;
  storyLead: string;
  storyBlocks: {
    tag: string;
    title: string;
    body: string;
    photo: string;
    photoAlt: string;
    caption: string;
  }[];

  needsTitle: string;
  needsSubtitle: string;
  needsStatsFighters: string;
  needsStatsItems: string;
  needsStatsSquads: string;
  needsTopTitle: string;
  needsUnitsLabel: string;
  needsNoPricesNote: string;
  categoryLabels: Record<Exclude<GearCategory, 'ALL'>, string>;

  transparencyBadge: string;
  transparencyTitle: string;
  transparencyLead: string;
  transparencyPoints: {
    title: string;
    body: string;
  }[];

  closingTitle: string;
  closingBody: string;
  closingCta: string;

  reviewsTitle: string;
  reviewsSubtitle: string;
  reviewsBadge: string;
  reviews: {
    id: string;
    name: string;
    location: string;
    date: string;
    avatar?: string;
    video?: string;
    videoLayout?: 'full' | 'side';
    initials: string;
    text: string;
  }[];

  modalTitle: string;
  modalSubtitle: string;
  modalWhatsappBtn: string;
  modalWhatsappHint: string;
  modalEmailLabel: string;
  modalPaymentsTitle: string;
  modalCopyBtn: string;
  modalCopiedBtn: string;
  modalCloseBtn: string;

  footerNote: string;
}

export const UNIT_BRIEFING_TEXT: Record<GearLang, UnitBriefingStrings> = {
  en: {
    headerBrand: 'DVORA UNIT',
    headerReviewsBtn: 'Reviews',
    headerSupportBtn: 'Support',
    backHome: 'Home',

    heroBadge: 'Reserve unit · Northern border',
    heroTitle: 'Standing guard for the North — away from home and family',
    heroSubtitle:
      'Since October 7, our reserve fighters have served nearly 800 days. More than 5 call-ups this year alone, protecting northern communities and operating under the 91st Division.',
    heroPrimaryCta: 'Support the guys',
    heroSecondaryCta: 'See what is needed',
    heroPhotoAlt: 'Reserve fighter inside a tactical vehicle at sunset',

    idfBadgeLabel: 'Verified unit',
    idfBadgeTitle: 'Featured on the official IDF website',
    idfBadgeAction: 'Read article (idf.il)',

    metricsTitle: 'The reality of our service',
    metricsSubtitle:
      'Behind every number are people leaving their jobs, families, and normal lives again and again.',
    metrics: [
      {
        value: '5+',
        label: 'Call-ups this year',
        detail: 'Returning to the border whenever the unit is needed.',
      },
      {
        value: '~800',
        label: 'Days since Oct 7',
        detail: 'Total reserve duty accumulated by our core fighters.',
      },
      {
        value: '350+',
        label: 'Days this year',
        detail: 'Some of our guys are crossing 350 days in reserve this year alone.',
      },
    ],

    storyTitle: 'Why we are asking for help',
    storyLead:
      'Our primary mission is protecting the northern communities along the Lebanese border. Following successful operations inside Lebanon last spring, the unit is also called up for special operations with the 91st Division.',
    storyBlocks: [
      {
        tag: 'Northern border',
        title: 'Protecting the northern communities',
        body: 'Long rotations on the Lebanese border mean constant readiness in harsh terrain, heat, rain, and dust. The priority is simple: keep the northern towns safe so families can live without fear.',
        photo: '/mission/north-panorama.jpg',
        photoAlt: 'View over the northern border sector',
        caption: 'Northern sector — protecting border communities.',
      },
      {
        tag: '91st Division',
        title: 'Special operations in Lebanon',
        body: 'After last spring’s operations inside Lebanon, our unit began getting called up for additional special missions under the 91st Division. Higher tempo demands reliable optics, comms, and field gear.',
        photo: '/mission/fpv-team.jpg',
        photoAlt: 'Drone operator and spotter in the field',
        caption: 'Field work with the 91st Division — every detail matters.',
      },
      {
        tag: 'Gear wear',
        title: 'Equipment wears out fast in the field',
        body: 'Nearly 800 days of cumulative service take a heavy toll on uniforms, boots, vests, and tactical gear. Standard issue wears down quickly when you live in it for months.',
        photo: '/mission/convoy-dust.jpg',
        photoAlt: 'Unit vehicles moving through dust',
        caption: 'Moving between sectors — heavy wear on every piece of kit.',
      },
      {
        tag: 'All-weather duty',
        title: 'Built for real terrain, not a warehouse',
        body: 'From rocky riverbeds to dense brush, fighters need gear that holds up without failing mid-mission.',
        photo: '/mission/river-gear.jpg',
        photoAlt: 'Fighter in full gear by a rocky stream',
        caption: 'Riverbed patrol — reliable boots and uniform are essential.',
      },
      {
        tag: 'Overwatch',
        title: 'Staying sharp on long shifts',
        body: 'Comfort and protection aren’t luxuries when you spend weeks in observation posts and ambushes.',
        photo: '/mission/bush-overwatch.jpg',
        photoAlt: 'Fighter in overwatch position in dry brush',
        caption: 'Observation post — hours in full kit.',
      },
    ],

    needsTitle: 'What the guys need right now',
    needsSubtitle:
      'Live summary pulled directly from our unit’s active gear requests — no inflated numbers, just what fighters actually asked for.',
    needsStatsFighters: 'Fighters with active requests',
    needsStatsItems: 'Items requested',
    needsStatsSquads: 'Squads',
    needsTopTitle: 'Most requested gear',
    needsUnitsLabel: 'requests',
    needsNoPricesNote:
      'We intentionally show equipment needs without price tags here — reach out to the coordinator if you want to sponsor a specific item or contribute any amount.',
    categoryLabels: {
      UNIFORM: 'Uniform & Boots',
      PROTECTION: 'Protection & Armor',
      WEAPONS: 'Optics & Tactical',
      PATCHES: 'Unit Patches',
    },

    transparencyBadge: '50% co-funding + 100% tracking',
    transparencyTitle: 'We put our own skin in the game',
    transparencyLead:
      'We don’t ask for handouts. Every fighter is ready to cover 50% of the cost themselves just to get truly reliable, high-grade equipment.',
    transparencyPoints: [
      {
        title: '50% funded by the fighters',
        body: 'To make sure we buy quality gear that lasts, our guys are ready to pay half the price out of their own pockets.',
      },
      {
        title: 'Logged in our system',
        body: 'Every ordered item, payment, and issue to a specific callsign is recorded in our tracking system — full accountability.',
      },
    ],

    closingTitle: 'Want to help the guys directly?',
    closingBody:
      'Message our unit coordinator on WhatsApp or email, or share this page with friends. Every contribution goes straight to equipping fighters on the ground.',
    closingCta: 'Contact coordinator & donate',

    reviewsTitle: 'People who stood with us',
    reviewsSubtitle:
      'Real words from supporters who have been helping the unit since 2023.',
    reviewsBadge: 'Verified supporter',
    reviews: [
      {
        id: 'ilya',
        name: 'Ilya',
        location: 'Petah Tikva, Israel',
        date: 'Supporting since Nov 2023',
        avatar: '/mission/reviewer-ilya.jpg',
        initials: 'IL',
        text: 'Somewhere in early November 2023, someone sent me Dima’s number with a short text: “the guys are in a tough spot.” In that first call everything clicked — the pub in Malkia I never got to visit, mutual friends, shared pain for our country. That very day the guys got what was vital for them, miraculously found in a single shop in Modi’in.\n\nBack then requests came in by the dozen, but the guys from Dvora were different. They knew exactly what they needed and why, and never asked for anything that wasn’t critical.\n\nThis bond has lasted three years now, and I’m glad I gained a true friend in November ’23 — someone I trust and would stand next to without a second thought. I hope one day our call starts not with “Are you back, everyone safe?” but with “Bro, need some AI advice.” I’m proud to have Dima and his guys from Dvora in my life. Thank you, and know that we remember you and what you do.',
      },
      {
        id: 'dave-ny',
        name: 'David',
        location: 'New York, USA',
        date: 'Supporting since 2024',
        avatar: '/mission/reviewer-david.jpg',
        initials: 'DA',
        text: 'I worked with Dima before the war, and since then he has spent almost all his time on reserve duty (miluim). When he reached out for help buying uniforms for a few guys in his unit, I tried rallying other supporters around me — honestly, people simply couldn’t believe that soldiers aren’t issued everything they need.\n\nBut I know Dima well. He left his job, his home, and his family, and for years now has been doing whatever is needed up north. Years of friendship and trust mean I know firsthand what he is giving to the country. So I didn’t wait for anyone else — I stepped in to help Dima and his fighters with the gear, and got a clear report and heartfelt thanks in return.',
      },
      {
        id: 'denis-il',
        name: 'Denis',
        location: 'Israel',
        date: 'Supporting since 2024',
        avatar: '/mission/reviewer-denis.jpg',
        video: '/mission/denis-drone-bag.mp4',
        videoLayout: 'side',
        initials: 'DE',
        text: 'I’ve known Dima for many years — I used to live up north myself and know how things work there. We’ve always helped out, bringing different kinds of aid to the northern communities, and it wasn’t the first time when Dima reached out in spring 2026.\n\nThey were spending a month in one of the border villages, and he told me that because they didn’t have a proper carry bag, his squad’s drone often couldn’t even be taken out on missions. I didn’t think twice — ordered the bag right away and closed that request. They know exactly what they need and why, and wouldn’t ask without a real reason. I believe God is with them and we pray for the guys, but sometimes you just have to step up and do something yourself — that’s the strength of our people.',
      },
      {
        id: 'alex-de',
        name: 'Alex',
        location: 'Germany',
        date: 'Supporting since 2024',
        video: '/mission/alex-thanks.mp4',
        videoLayout: 'full',
        initials: 'AL',
        text: 'What stands out most about Dvora Unit is zero noise and 100% clarity. You know exactly which squad needs gear, why it’s needed, and you see it tracked in the system. Real people doing hard work on the northern border.',
      },
    ],

    modalTitle: 'Support DVORA UNIT',
    modalSubtitle:
      'Reach out directly to our coordinator to sponsor a specific request or get payment details.',
    modalWhatsappBtn: 'Message coordinator on WhatsApp',
    modalWhatsappHint: 'Fastest way — pre-filled message, no spam',
    modalEmailLabel: 'Email',
    modalPaymentsTitle: 'Direct transfer details',
    modalCopyBtn: 'Copy',
    modalCopiedBtn: 'Copied',
    modalCloseBtn: 'Close',

    footerNote: 'An initiative by one of the unit’s fighters who cares.',
  },
  ru: {
    headerBrand: 'DVORA UNIT',
    headerReviewsBtn: 'Отзывы',
    headerSupportBtn: 'Помочь',
    backHome: 'На главную',

    heroBadge: 'Резервистская часть · Северная граница',
    heroTitle: 'Защита Севера — вдали от дома и семьи',
    heroSubtitle:
      'С 7 октября наши бойцы провели в строю почти 800 дней. Только в этом году нас призывали больше 5 раз — защищаем северные поселения и выполняем задачи в составе 91-й дивизии.',
    heroPrimaryCta: 'Помочь ребятам',
    heroSecondaryCta: 'Что нужно сейчас',
    heroPhotoAlt: 'Боец в технике на закате',

    idfBadgeLabel: 'Проверенная часть',
    idfBadgeTitle: 'Публикация о нас на официальном сайте ЦАХАЛа',
    idfBadgeAction: 'Читать статью (idf.il)',

    metricsTitle: 'Насколько тяжело мы работаем',
    metricsSubtitle:
      'За каждой цифрой — живые люди, которые снова и снова оставляют работу, дом и семьи.',
    metrics: [
      {
        value: '5+',
        label: 'Призывов в этом году',
        detail: 'Выходим на границу каждый раз, когда нужна наша часть.',
      },
      {
        value: '~800',
        label: 'Дней с 7 октября',
        detail: 'Столько дней в резерве уже сделали многие бойцы части.',
      },
      {
        value: '350+',
        label: 'Дней в этом году',
        detail: 'Часть ребят в этом году переходит отметку в 350 дней службы.',
      },
    ],

    storyTitle: 'Почему мы просим о поддержке',
    storyLead:
      'Главная цель части — защита северных поселений на границе с Ливаном. После успешных операций прошлой весны в самом Ливане нас стали привлекать и к другим спецзадачам в составе 91-й дивизии.',
    storyBlocks: [
      {
        tag: 'Северная граница',
        title: 'Защита северных поселений',
        body: 'Постоянные ротации на границе с Ливаном — это жизнь в поле, жара, дожди и пыль. Наша главная задача проста: чтобы жители северных поселений могли спокойно жить у себя дома.',
        photo: '/mission/north-panorama.jpg',
        photoAlt: 'Панорама северного сектора',
        caption: 'Северный сектор — прикрываем приграничные поселения.',
      },
      {
        tag: '91-я дивизия',
        title: 'Спецоперации в Ливане',
        body: 'После весенних операций в самом Ливане нас начали привлекать к дополнительным спецзадачам в 91-й дивизии. Такой темп требует надёжной оптики, связи и экипировки.',
        photo: '/mission/fpv-team.jpg',
        photoAlt: 'Оператор дрона и напарник в поле',
        caption: 'Работа в составе 91-й дивизии — важна каждая деталь.',
      },
      {
        tag: 'Износ экипировки',
        title: 'Снаряжение сгорает в разы быстрее',
        body: 'Почти 800 дней службы с 7.10 не проходят бесследно для формы, обуви, плитников и разгрузок. То, что рассчитано на пару недель сборов, при такой нагрузке быстро выходит из строя.',
        photo: '/mission/convoy-dust.jpg',
        photoAlt: 'Колонна техники в пыли',
        caption: 'Переброска между секторами — максимальная нагрузка на экипировку.',
      },
      {
        tag: 'Полевые условия',
        title: 'Для реального рельефа, а не для склада',
        body: 'Каменистые русла, сырость и пересечённая местность требуют снаряжения, которое не подведёт посреди выхода.',
        photo: '/mission/river-gear.jpg',
        photoAlt: 'Боец в полной экипировке у реки',
        caption: 'Патруль у русла — качественная обувь и форма критичны.',
      },
      {
        tag: 'Наблюдение',
        title: 'Долгие смены на позициях',
        body: 'Удобство и защита — это не роскошь, когда проводишь недели на точках наблюдения.',
        photo: '/mission/bush-overwatch.jpg',
        photoAlt: 'Боец на позиции в кустах',
        caption: 'Точка наблюдения — многочасовая работа в полном комплекте.',
      },
    ],

    needsTitle: 'Что нужно ребятам прямо сейчас',
    needsSubtitle:
      'Живая сводка из нашей системы учёта запросов — без выдуманных цифр, только реальные потребности бойцов.',
    needsStatsFighters: 'Бойцов с активными запросами',
    needsStatsItems: 'Позиций запрошено',
    needsStatsSquads: 'Отрядов',
    needsTopTitle: 'Чаще всего запрашивают',
    needsUnitsLabel: 'запросов',
    needsNoPricesNote:
      'Мы специально показываем картину потребностей без цен — напишите координатору, если хотите закрыть конкретную позицию или помочь любой суммой.',
    categoryLabels: {
      UNIFORM: 'Форма и обувь',
      PROTECTION: 'Защита и броня',
      WEAPONS: 'Оптика и тактика',
      PATCHES: 'Патчи части',
    },

    transparencyBadge: '50% от бойцов + 100% учёт',
    transparencyTitle: 'Мы вкладываемся сами и отчитываемся за всё',
    transparencyLead:
      'Мы не просим «просто скинуть деньги». Бойцы сами готовы вкладывать 50% от суммы, чтобы заказывать действительно качественную экипировку.',
    transparencyPoints: [
      {
        title: '50% софинансируют сами бойцы',
        body: 'Чтобы покупать надёжное снаряжение, которое реально прослужит в поле, ребята готовы оплачивать половину стоимости сами.',
      },
      {
        title: 'Всё фиксируется в нашей системе',
        body: 'Каждая заказанная вещь, оплата и выдача конкретному позывному обязательно отмечаются в системе учёта.',
      },
    ],

    closingTitle: 'Хотите поддержать ребят напрямую?',
    closingBody:
      'Напишите координатору части в WhatsApp или на почту, либо просто поделитесь этой страницей. Любая помощь идёт напрямую на экипировку бойцов.',
    closingCta: 'Контакты координатора и реквизиты',

    reviewsTitle: 'Отзывы тех, кто с нами',
    reviewsSubtitle:
      'Реальные истории людей, которые помогают части с 2023 года.',
    reviewsBadge: 'Проверенный саппортер',
    reviews: [
      {
        id: 'ilya',
        name: 'Илья',
        location: 'Петах-Тиква, Израиль',
        date: 'С нами с ноября 2023',
        avatar: '/mission/reviewer-ilya.jpg',
        initials: 'ИЛ',
        text: 'Где-то в начале ноября 2023 мне скинули телефон Димы и коротким текстом: «у ребят жопа». И в разговоре срослось многое: паб в Малкии, где я не успел побывать, общие знакомые, общая боль за нашу страну. В тот день ребята получили то, что им было жизненно важно и было чудом найдено в одном магазине в Модиине.\n\nВ то время просьбы шли десятками, но парни из Дворы отличались от многих. Они знали, что им нужно, для чего, и никогда не просили помочь с чем-то, что им не было критично.\n\nЭта связь идёт уже три года, и я рад тому, что мне довелось тогда, в ноябре 23-го, приобрести друга — одного из тех людей, кому я доверяю и с которым встану рядом, не задумываясь ни минуты. Надеюсь, что когда-то разговор начнётся не с «Вернулись, все целы?», а с «Бро, нужен совет по AI». Я горжусь тем, что в моей жизни появился Дима и его парни из Дворы. Спасибо вам и знайте, что мы помним о вас и о том, что вы делаете.',
      },
      {
        id: 'dave-ny',
        name: 'Давид',
        location: 'Нью-Йорк, США',
        date: 'С нами с 2024',
        avatar: '/mission/reviewer-david.jpg',
        initials: 'ДА',
        text: 'Я работал с Димой ещё до войны, но с тех пор он почти всё время проводит в резерве (милуим). Когда он обратился за помощью с покупкой формы для нескольких ребят, я попробовал подключить знакомых и найти ещё саппортеров — но люди просто не верят, что бойцам в армии не выдают всё, что им положено.\n\nНо я-то точно знаю: Дима оставил работу, дом, семью и уже несколько лет делает на севере всё, что нужно. За нашими плечами годы дружбы и доверия, и я по-настоящему ценю его вклад в страну. Поэтому не стал никого ждать — помог Диме и его бойцам со сбором, а в ответ получил чёткий отчёт и искреннюю благодарность.',
      },
      {
        id: 'denis-il',
        name: 'Денис',
        location: 'Израиль',
        date: 'С нами с 2024',
        avatar: '/mission/reviewer-denis.jpg',
        video: '/mission/denis-drone-bag.mp4',
        videoLayout: 'side',
        initials: 'ДН',
        text: 'С Димой я знаком уже много лет — сам жил на севере и знаю, как там всё устроено. Я всегда ему помогал, мы возили в приграничные поселения разную помощь, и весной 2026 года Дима обратился снова.\n\nОни как раз провели месяц в одной из деревень, и он рассказал, что из-за отсутствия подходящей сумки дрон его отряда часто просто не используется на вылазках. Я не раздумывая заказал ему сумку и сразу закрыл этот запрос — ребята точно знают, что им нужно и почему, и просто так не попросили бы. Я верю, что с ними Бог, мы молимся за них, но иногда нужно просто взять и самим что-то сделать — в этом сила нашего народа.',
      },
      {
        id: 'alex-de',
        name: 'Алекс',
        location: 'Германия',
        date: 'С нами с 2024',
        video: '/mission/alex-thanks.mp4',
        videoLayout: 'full',
        initials: 'АЛ',
        text: 'Больше всего в Dvora Unit цепляет отсутствие лишнего шума и полная ясность. Всегда понятно, что именно нужно бойцам, зачем это в поле, и всё честно отмечается в системе. Настоящие ребята, которые делают тяжёлую работу на севере.',
      },
    ],

    modalTitle: 'Поддержать DVORA UNIT',
    modalSubtitle:
      'Свяжитесь напрямую с координатором части, чтобы закрыть запрос или получить актуальные реквизиты.',
    modalWhatsappBtn: 'Написать координатору в WhatsApp',
    modalWhatsappHint: 'Самый быстрый способ — готовое сообщение без спама',
    modalEmailLabel: 'Почта',
    modalPaymentsTitle: 'Реквизиты для перевода',
    modalCopyBtn: 'Копировать',
    modalCopiedBtn: 'Скопировано',
    modalCloseBtn: 'Закрыть',

    footerNote: 'Инициатива одного из бойцов части, которому не всё равно.',
  },
};
