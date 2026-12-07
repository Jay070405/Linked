const L = (zh, en) => ({ zh, en });

export const loopSteps = [
  {
    title: L('掷骰，选择路线', 'Roll and choose a route'),
    body: L(
      '沿棋盘前进，岔路自选方向；道具可调整移动或干扰对手。',
      'Choose a direction at each junction. Items adjust your movement or disrupt a rival.',
    ),
  },
  {
    title: L('停下，获得线索', 'Land and find a clue'),
    body: L(
      '停在线索格才得到线索；外貌与街区线索逐步缩小二十位居民的范围。',
      'Only landing on a clue tile gives a clue. Appearance and district clues narrow twenty residents down.',
    ),
  },
  {
    title: L('判断，再走下一步', 'Reconsider the next move'),
    body: L(
      '继续调查，还是赶往主人可能所在的街区；饱食度让拖延有代价。',
      'Investigate further, or head toward a likely owner. Hunger makes waiting costly.',
    ),
  },
  {
    title: L('找到主人，尝试相认', 'Find your owner'),
    body: L(
      '向前经过寻人格即可相认，不必集齐线索。先认对者获胜，认错损失时间和饱食度。',
      'Pass a reunion tile moving forward to guess, even without every clue. The first correct guess wins; a wrong one costs time and food.',
    ),
  },
];

export const decisions = [
  {
    number: '01',
    title: L('线索必须停下拿', 'Clues require a landing'),
    body: L(
      '“路过就拿”更快，但削弱了落点选择。我保留停下取线索，调整线索格与精准移动道具，让路线规划仍有用。',
      'Collecting clues in passing sped games up but weakened landing decisions. I kept exact landings and adjusted clue tiles and precise-movement items so route planning still mattered.',
    ),
  },
  {
    number: '02',
    title: L('允许冒险，用代价约束', 'Keep the choice to take a risk'),
    body: L(
      '相认不设线索门槛。为免盲猜取代推理，认错停三回合、扣三点饱食度；若因此归零，改为住院五回合，不叠加。',
      'Reunions have no clue requirement. To keep blind guessing from replacing deduction, a wrong guess costs three turns and three food points; if food hits zero, five hospital turns replace that penalty instead of stacking.',
    ),
  },
  {
    number: '03',
    title: L('改路网，让小路成为捷径', 'Make side paths meaningful'),
    body: L(
      '星星岛对称，便于平衡，但路线变化有限。比较三套路网后，我选方案 C 做成河湾岛，再用模拟检查功能建筑与格子分布。',
      'Star Island’s symmetry eased balancing but limited route variety. I compared three networks, built option C as Riverbend Island, then used simulations to check facility and tile placement.',
    ),
  },
];

export const iterations = [
  {
    version: '01',
    label: L('先跑通一局', 'Complete the first playable loop'),
    body: L(
      '从独立规则核心和灰盒开始，连通选角、掷骰、线索、相认与结算。',
      'A standalone rules core and greybox, connecting character selection, movement, clues, reunions and results.',
    ),
  },
  {
    version: '02',
    label: L('重排信息与视觉', 'Restructure the interface'),
    body: L(
      '按 Figma 样稿整理常驻信息，把教程、手牌和按钮统一成撕纸、贴纸与蓝色标题。',
      'Persistent information reorganized from the Figma layouts; tutorials, cards and buttons unified with torn paper, stickers and blue headings.',
    ),
  },
  {
    version: '03',
    label: L('让每次行动说清楚', 'Make each action readable'),
    body: L(
      '补上落点预告、卡面说明与收牌确认；演出依次交代顶骰、移动和格子效果。',
      'Landing previews, card explanations and collection confirmation; the dice roll, movement and tile effect play in sequence.',
    ),
  },
  {
    version: 'v0.8',
    label: L('整理为可交付 Demo', 'Package the playable demo'),
    body: L(
      '提交版含两张地图、十五种小游戏和局域网联机，附演示视频、设计讲解与迭代记录。',
      'The submission build: two maps, fifteen minigames and LAN multiplayer, plus a gameplay video, design presentation and iteration records.',
    ),
  },
];

export const metrics = [
  {
    label: L('获胜轮数中位数', 'Median winning round'),
    star: '20',
    river: '18',
  },
  {
    label: L('“见面就猜”代理胜率', 'Reckless agent win rate'),
    star: '19.5%',
    river: '24.6%',
  },
  {
    label: L('每人每局无法行动回合', 'Inactive turns per player / game'),
    star: '1.46',
    river: '1.17',
  },
];

export const simulationNote = L(
  '数据来自讲解 PPT 中的三批机器人模拟，每批一万局，操作类小游戏以简化骰子规则代替。仅为规则验证，非真人试玩，也非 v0.8 最新复测。',
  'From the three 10,000-game bot batches used in the presentation; simplified dice rules replace the action minigames. Rules validation only, not human playtests or the latest v0.8 results.',
);

export const contributions = L(
  '我负责主题与规则边界、Figma 界面和卡牌方向，以及试玩后的取舍与审阅。AI 编程代理协助代码、场景搭建与模拟；角色模型由 Tripo 生成后导入调整。',
  'I set the theme and rule boundaries, directed the Figma interface and cards, and made the post-playtest trade-offs and reviews. AI coding agents assisted with code, scene setup and simulation; character models were generated with Tripo, then imported and adjusted.',
);
