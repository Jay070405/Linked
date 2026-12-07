// Product case studies: the list, the routes and the words shared by the index, the case pages and /for/*.
// Chinese: each case may carry a `zh` block (localize() in i18n.jsx lays it over the English); pages switch language once
// they are listed in i18n.jsx TRANSLATED.

export const PRODUCT_HOME = '/product';

export const POSITIONING = 'I build products for people who make things.';
export const POSITIONING_LINES = ['I build products for', 'people who make things.'];
export const SUBLINE = 'Illustrator and Duke Fuqua business student. I ship software with AI agents. Seeking product roles from mid-2027.';
export const POSITIONING_LINES_ZH = ['我为创作者', '做产品。'];
export const SUBLINE_ZH = '插画师，杜克富卡商学院商科在读。用 AI agent 写软件并上线。求职：产品岗，2027 年年中入职。';

// What each evidence label means across the case studies. A case can narrow a meaning in its own legend.
export const EVIDENCE = ['Measured', 'Sourced', 'Estimated', 'Simulated', 'Hypothesis'];
export const EVIDENCE_MEANING = {
  Measured: 'Counted or recorded by me',
  Sourced: 'Public source, named',
  Estimated: 'My math, assumptions stated',
  Simulated: 'Model output, not real players',
  Hypothesis: 'Expected, not yet checked',
};

// The product-design portfolio, in reading order. Cases without a page yet (`page: false`) show on /product as
// in-progress tiles and are skipped by "next case".
export const PRODUCT_CASES = [
  {
    slug: 'ready-for-agents',
    title: 'Ready for agents',
    subtitle: 'What coding agents lose from Figma files, and my handoff design',
    pageTitle: 'Ready for agents',
    summary: 'I measured what coding agents lose building from Figma files (37 builds), then designed a Check designs view: bind chosen values in one undo, tell the agent the rest.',
    kind: 'Research, then product design',
    when: 'Oct 2026',
    status: 'Testing next',
    proof: {label: 'Measured', text: 'With only variables bound, 9 of 9 builds followed every token change; without, the median was 50%.'},
    zh: {
      subtitle: 'agent 读不出的 Figma 信息，和对应的交付设计',
      summary: '先测 coding agent 照 Figma 文件写代码会丢什么（37 次构建），再在 Check designs 里设计一个视图：选中的值一次绑定、一步撤销，其余告诉 agent。',
      kind: '先研究，再做产品设计',
      when: '2026 年 10 月',
      status: '即将测试',
      proof: {text: '只绑定 variables，9 次构建全部跟上 token 改动；不绑定，中位数 50%。'},
    },
    // The review state of the prototype (round 2), cropped to the canvas, Check designs and the properties panel.
    thumb: {src: '/assets/product/ready-for-agents/tile.webp', width: 1280, height: 830},
    page: true,
  },
  {
    slug: 'atelier',
    title: 'Atelier',
    subtitle: 'Illustrators sell prints without running a store',
    pageTitle: 'Atelier, a print studio for illustrators',
    summary: 'A mobile app that turns an illustration into a print for sale and blocks sizes that would print badly.',
    kind: 'Mobile product design, coded prototype',
    when: 'Oct 2026',
    status: 'Testing next',
    zh: {
      pageTitle: 'Atelier，给插画师的印品工作室',
      subtitle: '插画师不用开店，也能卖印品',
      summary: '手机 app：把插画变成能买的印品，会印糊的尺寸不让上架。',
      kind: '移动端产品设计，代码原型',
      when: '2026 年 10 月',
      status: '即将测试',
    },
    page: true,
  },
  {
    slug: 'last-100-feet',
    title: 'Last 100 Feet',
    subtitle: 'Residents map curb-to-door routes once; couriers follow without calling',
    pageTitle: 'Last 100 Feet, door routes for apartment deliveries',
    summary: 'A two-sided concept: residents mark the way in on a site plan; couriers follow photo cards to the door. The gate code works even when GPS is wrong.',
    kind: 'Service design, two-sided mobile',
    when: 'Oct 2026',
    status: 'Testing next',
    zh: {
      pageTitle: 'Last 100 Feet：公寓配送的入户路线',
      subtitle: '住户标一次路，骑手不打电话也能到门口',
      summary: '双边概念：住户在小区平面图上标出进门的路，骑手跟着照片卡片走到门口。GPS 出错，门禁码照样能用。',
      kind: '服务设计，双边移动端',
      when: '2026 年 10 月',
      status: '即将测试',
    },
    // The prototype's site plan with the whole route (presentation frame 1).
    thumb: {src: '/assets/product/last-100-feet/plan.webp', width: 808, height: 768},
    page: true,
  },
  {
    slug: 'choose-not-to-lose',
    title: 'Choose Not to Lose',
    subtitle: 'Flags the health plan that costs more for the same coverage',
    pageTitle: 'Choose Not to Lose, a health-plan picker',
    summary: 'A benefits-enrollment concept: four fictional plans on one yearly axis. It proves which costs more for the same coverage, and still lets you pick it.',
    kind: 'Decision support, desktop web',
    when: 'Oct 2026',
    status: 'Testing next',
    zh: {
      pageTitle: 'Choose Not to Lose：医保方案选择器',
      subtitle: '医保选择器：标出保障一样却更贵的方案',
      summary: '员工选保概念：四个虚构方案放在同一条全年费用轴上，证明哪个保障一样却更贵，仍然让你选。',
      kind: '决策辅助，桌面网页',
      when: '2026 年 10 月',
      status: '即将测试',
    },
    // The comparison chart of the prototype (round 2); the cost-difference note is lifted in front on the tile.
    thumb: {src: '/assets/product/choose-not-to-lose/tile.webp', width: 2192, height: 1340},
    page: true,
  },
  {
    slug: 'arden',
    title: 'Arden',
    subtitle: 'AI glasses that are glasses first, for wearers and bystanders',
    pageTitle: 'Arden, AI glasses that are glasses first',
    summary: 'Titanium AI glasses with a camera, open-ear audio and a small display: a capture light visible but not loud, an app for the glasses rather than the camera, and Hearing Check-in.',
    kind: 'Hardware and iOS concept',
    when: 'Oct 2026',
    status: 'Testing next',
    zh: {
      pageTitle: 'Arden：先是一副眼镜的 AI 眼镜',
      subtitle: 'AI 眼镜：对佩戴者和旁人，首先是一副眼镜',
      summary: '钛金属 AI 眼镜，带摄像头、开放式音频和小显示屏：拍摄指示灯看得见但不刺眼，app 为眼镜而不是摄像头服务，还有 Hearing Check-in。',
      kind: '硬件与 iOS 概念设计',
      when: '2026 年 10 月',
      status: '即将测试',
    },
    // The CMF still in natural titanium (cases/d5-glasses/renders/cmf-natural.png).
    thumb: {src: '/assets/product/arden/still/cmf-natural-800.webp', width: 800, height: 533},
    page: true,
  },
  {
    slug: 'hako',
    title: 'Hako',
    subtitle: 'A team canvas: box half-made work and agents build it',
    pageTitle: 'Hako, a canvas where agents build what you select',
    summary: 'A fictional SaaS canvas and brand, designed for a launch film. A selection box sets the scope, colour shows whether a person or an agent made a change, and the selected box is what ships.',
    kind: 'SaaS concept: product and brand',
    when: 'Oct 2026',
    status: 'Concept',
    zh: {
      pageTitle: 'Hako：agent 按你的框选来构建的画布',
      subtitle: '团队画布：框住半成品，agent 把它做完',
      summary: '虚构的 SaaS 画布和品牌，为一支发布片设计。选框划定范围，颜色区分改动来自人还是 agent，选中的框就是发布的内容。',
      kind: 'SaaS 概念设计：产品与品牌',
      when: '2026 年 10 月',
      status: '概念',
    },
    // The finished Daybreak dashboard on the canvas: a frame of the launch film at 22.5 s.
    thumb: {src: '/assets/product/hako/tile.webp', width: 1180, height: 820},
    page: true,
  },
  {
    slug: 'microclimate',
    title: 'Microclimate',
    subtitle: 'Office chair: three heat-or-air zones, motorised backrest and lumbar',
    pageTitle: 'Microclimate, a chair with three heated and cooled zones',
    summary: 'A concept office chair you operate in 3D: three zones heat or blow air separately, an AI moves the motorised backrest and lumbar within set limits, plus an armrest panel, a phone app and an 11-module teardown.',
    kind: 'Industrial design and iOS concept',
    when: 'Nov 2026',
    status: 'Concept',
    zh: {
      title: '小气候',
      pageTitle: '小气候：分三个区加热和吹风的椅子',
      subtitle: '办公椅：三区分别加热或吹风，靠背腰托电动',
      summary: '可在网页上操作的概念办公椅：三个区各自加热或吹风，AI 在限定范围内调电动靠背和腰托；有扶手面板和手机 App，整椅拆成 11 个模块。',
      kind: '工业设计与 iOS 概念设计',
      when: '2026 年 11 月',
      status: '概念',
    },
    // The live three.js chair from the page, three-quarter view on the page's light grey.
    thumb: {src: '/assets/product/microclimate/tile.webp', width: 1500, height: 1000},
    page: true,
  },
];
export const PUBLISHED_CASES = PRODUCT_CASES.filter(c => c.page);

// Long-form pages that sit behind a case: reachable by address and linked from their case, but not a tile and not in
// the "next case" cycle (their "next" leads back into the cycle).
export const APPENDIX_PAGES = [
  {
    slug: 'design-to-code',
    parent: 'ready-for-agents',
    title: 'Design-to-code readiness',
    // The case page leads with the question.
    pageTitle: 'What an AI agent can’t recover from a Figma file',
    summary: 'What coding agents can and can’t recover from a Figma file (24 builds).',
    dek: 'Clean and messy versions of six screens, 24 agent builds. Messy files produced code that looked as good; only variable bindings decided whether it followed the design system.',
    kind: 'Benchmark, ablation and plugin prototype',
    when: 'Oct 2026',
    proof: {label: 'Measured', text: 'Variable bindings alone took token-change coverage from 50% to 100% (6 of 6 builds).'},
    // Two of the six test screens (S2 pricing, S1 sign-in) in browser and phone frames.
    thumb: {src: '/assets/product/thumb-design-to-code.webp', width: 1080, height: 676},
    page: true,
  },
];
const PAGES = [...PUBLISHED_CASES, ...APPENDIX_PAGES];

// Research cases that moved to Systems. Their old product addresses redirect there (vercel.json, and the routers
// for moves inside the app); /for/* notes still list them, linking to their Systems pages.
export const MOVED = {
  '/product/roco': '/systems/roco',
  '/product/where-players-break': '/systems/league-of-legends',
};
export const SYSTEMS_CASES = [
  {
    slug: 'roco',
    href: '/systems/roco',
    title: 'Reverse-engineering a hidden system from 6,632 logged throws',
    summary: 'Roco Kingdom: World never shows collectors how close they are to a shiny. I logged my play until the rules showed, then redesigned the loop.',
    kind: 'Personal research',
    when: 'Aug – Sep 2026',
    proof: {label: 'Measured', text: '6,632 throws and 499 clover sketches, logged over 10 co-op sessions.'},
    // A crop of the case's own gameplay screenshot (assets/roco/current/s3-4.png), below the in-game banner.
    thumb: {src: '/assets/product/thumb-roco.webp', width: 960, height: 600},
  },
  {
    slug: 'where-players-break',
    href: '/systems/league-of-legends',
    title: 'Finding where players break',
    summary: 'In three settings, players broke where information arrived late or never. That became three League of Legends live-ops proposals, sized and ordered.',
    kind: 'Playtests and live-ops research',
    when: 'Jan 2025 – Sep 2026',
    proof: {label: 'Simulated', text: '20,000 simulated matches set the tiers for a fairer loading screen.'},
    // The case's gap-distribution chart, redrawn at card size (charts.jsx, GapThumb).
    thumb: {chart: 'gap'},
  },
];

// Unlisted pages for one reader. Not in the navigation, not indexed.
export const FOR_PAGES = {
  figma: {
    slug: 'figma',
    title: 'For the Figma team',
    order: ['ready-for-agents', 'where-players-break', 'roco'],
    // Source: cases/for-figma.md (the note only).
    note: [
      'I trained as an illustrator at ArtCenter and am finishing a management degree at Duke Fuqua. Most of what I build starts as a Figma file that an AI agent turns into code.',
      'That handoff is what I want to work on. In 24 agent builds from clean and messy versions of the same screens, agents rebuilt messy layouts fine but lost the design system’s names unless the file carried them as variables. The case below has the data and where Figma could surface that check.',
      'The other two come from games: where players get stuck, and systems that hide their rules.',
    ],
    signoff: ['Thanks for reading.', 'Jay'],
  },
};

const clean = pathname => (String(pathname).split(/[?#]/)[0].replace(/\/+$/, '') || '/');

/** Where an old product address lives now, or null. */
export const movedProductPath = pathname => MOVED[clean(pathname)] || null;

/** The product page a path names, or null. Shared by the homepage router and the standalone product entry.
    A moved address resolves to {type: 'moved', to}; each router sends it on to its new home. */
export function resolveProductPath(pathname) {
  const path = clean(pathname);
  if (path === '/about') return {type: 'about'};
  if (path === PRODUCT_HOME) return {type: 'product'};
  if (MOVED[path]) return {type: 'moved', to: MOVED[path]};
  const match = path.match(/^\/product\/([a-z0-9-]+)$/);
  if (match) {
    const item = PAGES.find(c => c.slug === match[1]);
    return item ? {type: 'product-case', item} : null;
  }
  const unlisted = path.match(/^\/for\/([a-z0-9-]+)$/);
  if (unlisted && FOR_PAGES[unlisted[1]]) return {type: 'for', item: FOR_PAGES[unlisted[1]]};
  return null;
}

export function productRouteFor(page) {
  if (page?.type === 'about') return '/about';
  if (page?.type === 'product') return PRODUCT_HOME;
  if (page?.type === 'product-case') return PAGES.some(c => c.slug === page.item?.slug) ? `${PRODUCT_HOME}/${page.item.slug}` : null;
  if (page?.type === 'for') return FOR_PAGES[page.item?.slug] ? `/for/${page.item.slug}` : null;
  return null;
}

/** True for every path the standalone product entry should own (including unknown /product/* paths, which get a 404 view). */
export const isProductPath = pathname => clean(pathname)==='/about' || /^\/(product|for)(\/|$)/.test(clean(pathname) + '/');

/** The page's title for the browser tab, in the site language (lang 'zh' or 'en'). */
export function productTitle(page, lang = 'en') {
  const zh = lang === 'zh';
  if (page?.type === 'about') return zh ? '关于我' : 'About';
  if (page?.type === 'product-case') return (zh && page.item.zh?.pageTitle) || page.item.pageTitle || page.item.title;
  if (page?.type === 'for') return 'For the Figma team';
  if (page?.type === 'product') return zh ? '产品设计' : 'Product design';
  if (page?.type === 'moved') return zh ? '已迁移' : 'Moved';
  return zh ? '页面不存在' : 'Page not found';
}

/** The next case that has a page, wrapping around. */
export const nextCase = slug => {
  const i = PUBLISHED_CASES.findIndex(c => c.slug === slug);
  return PUBLISHED_CASES[(i + 1) % PUBLISHED_CASES.length];
};
