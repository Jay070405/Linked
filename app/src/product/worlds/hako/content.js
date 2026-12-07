import {L} from '../../i18n';

/* Hako: the words and the film moments. Sources: aigc-vibecoding/saas-film/STORYBOARD.md (the product, the brand and
   the ten beats), src/brand.ts (palette and motion tokens), src/ui/Daybreak.tsx (the dashboard's numbers) and the
   film itself (public/assets/other-project/hako/hako.mp4; the stills under /assets/product/hako/ are frames of it,
   taken at the times below). Hako and Daybreak are fictional and untested; every usefulness claim is a Hypothesis.
   Copy: plain working notes. Headings name the subject; no staged lines, no dashes between clauses. The product's own
   UI text (the prompt, Daybreak, the code) stays in English in both languages. */

export const FILM_SRC = '/assets/other-project/hako/hako.mp4';
export const FILM_LENGTH = 50;
export const still = (name, w = 1600) => `/assets/product/hako/${name}-${w}.webp`;

export const T = {
  skip: L('Read without animation', '跳过动画'),
  back: L('Back to the animated version', '回到动画版'),
  flag: L('Fictional product, not tested with people', '虚构产品，未做用户测试'),
  taglineZh: L('', '画一个框，发布一个产品。'),
  outcome: L('Hako (箱, “box”) is a team canvas. Draw a box around something the team already has, such as a sketch, a board or a chart, and agents build what’s inside while teammates watch, comment and tick off their notes. The box you drew is what ships.',
    'Hako（箱，“盒子”）是团队画布。给团队已有的东西画一个框，比如草图、白板或图表，agent 把框里的内容做出来，队友在旁边看、评论、勾掉便签。你画的框就是发布的东西。'),
  role: L('Product and brand designed for a 50-second launch film.', '产品和品牌为一支 50 秒的发布片而设计。'),
  tryIt: L('Try the demo', '试用演示'),
  watch: L('Watch the film', '看发布片'),
  watchLen: L('50 s', '50 秒'),
  chips: [L('October 2026', '2026 年 10 月')],
  about: L('About this project', '项目概况'),
  effect: L('Each section builds the way Hako does: sketch, selection, agent frames, scan. The text is prewritten.',
    '各节按 Hako 的构建顺序成形：草图、框选、agent 虚线框、扫描。文字是预先写好的。'),
  filmLabel: L('hako.mp4 · launch film · 0:50 · 1080p60', 'hako.mp4 · 发布片 · 0:50 · 1080p60'),
  filmAlt: L('The opening of the Hako launch film: a persimmon selection box drawn around the words “Draw a box.”', 'Hako 发布片的开头：一个柿子橙色的选框框住 “Draw a box.” 这几个字'),
  playFilm: L('Play the film', '播放发布片'),
  filmNote: L('With sound.', '有声音。'),

  // 01
  k1: L('01 · How it’s used', '01 · 怎么用'),
  h1: L('Building from a selection box', '用选框发起构建'),
  l1: L('In the film, Mia, Theo and Ren have sketched Daybreak, a home-energy dashboard, and left notes beside it.',
    '片子里，Mia、Theo 和 Ren 画好了家庭能源仪表盘 Daybreak 的草图，旁边贴着便签。'),
  demoTitle: L('Demo with the film’s sketch', '用片中草图的演示'),
  demoLede: L('When a built region covers a teammate’s note, that teammate ticks it. Ship unlocks once one region is built.',
    '做好的区域满足谁的便签，谁就勾掉它。做好一块就能上线。'),
  stepsTitle: L('The full flow in the film', '片子里的完整流程'),
  stepsLede: L('Eight frames from the 50-second film.', '50 秒片子里的八帧。'),
  playFrom: s => L(`Play from ${s}`, `从 ${s} 开始播放`),

  // 02
  k2: L('02 · Why it’s built this way', '02 · 为什么这样设计'),
  h2: L('Six design decisions and why', '六个设计决定及理由'),
  l2: L('None is tested yet, so each is labelled Hypothesis.',
    '都还没验证，所以都标为 Hypothesis。'),

  // 03
  k3: L('03 · The brand', '03 · 品牌'),
  h3: L('The logo is a selection box', 'logo 是一个选框'),
  l3: L('The mark also resembles 口. In the film the box draws the first words, becomes the agents’ frames, extrudes into the box that ships and ends as the logo.',
    '标志也像“口”字。片子里，这个框先框出第一句话，再变成 agent 的工作框，然后拉伸成发布的盒子，最后变成 logo。'),
  paletteTitle: L('Colours and their jobs', '颜色与用途'),
  paletteRule: L('The product being built keeps its own palette, and two accents never lead the same frame.',
    '在做的产品用自己的配色；同一画面不会有两个强调色同时作主色。'),
  teammates: L('Teammates, on cursors and frames only', '队友色：只用于光标和选框'),
  typeTitle: L('Typefaces', '字体'),
  typeDisplay: L('Display. Weight 820–880, width 110–118, tracking −0.045 em.', '标题字。字重 820–880，字宽 110–118，字距 −0.045 em。'),
  typeUi: L('Product UI.', '产品界面。'),
  typeMono: L('Readouts: sizes, timings, code.', '读数：尺寸、时间、代码。'),
  width: L('Width', '字宽'),
  motionTitle: L('Motion tokens', '动效参数'),
  motionLede: L('Every move in the film uses one of these durations and eases. Each ease starts from rest, with peak speed under three times the average.',
    '片子里每个动作都用其中一个时长和一条缓动。每条缓动都从静止起步，峰值速度不超过平均速度的三倍。'),
  play: L('Move the box', '移动盒子'),
  boardTitle: L('The brand board', '品牌板'),
  boardAlt: L('The Hako brand board: the mark and wordmark, the line “Draw a box. Ship a product.”, the palette with the role of each colour, the three typefaces, the motion tokens and three components (your selection, an agent’s frame and a teammate’s cursor)',
    'Hako 品牌板：标志和字标，标语 “Draw a box. Ship a product.”，每种颜色的用途，三种字体，动效参数，以及三个组件（你的选框、agent 的工作框、队友的光标）'),

  // 04
  k4: L('04 · Limits, and what I’d test', '04 · 局限，以及我会怎么测'),
  h4: L('What the film and the demo leave out', '片子和演示没涉及的部分'),
  l4: L('The film shows only the happy path.', '片子只拍了一切顺利的情况。'),
  testsTitle: L('What I’d test first', '我会先测什么'),
  resultsTitle: L('Results', '结果'),
  resultsBadge: L('Not run yet', '还没测'),
  filmMade: L('How the launch film was made', '这支发布片是怎么做出来的'),
  filmMadeNote: L('Technical notes, on Other Project.', '技术说明在 Other Project 里。'),
};

/** The flow, in the film: the moment (seconds), the still, what happens. */
export const STEPS = [
  {t: 5.3, img: 'draw', title: L('Draw a box around the team’s sketch', '给团队的草图画一个框'),
    body: L('The box marks the part you mean; the tag under it gives its size.', '框标出你要的那一块，下方标签写着尺寸。'),
    alt: L('A persimmon selection box around a hand-drawn dashboard sketch, with three sticky notes beside it', '一个柿子橙色的选框框住手绘的仪表盘草图，旁边贴着三张便签')},
  {t: 8.6, img: 'agents', title: L('Type a prompt, and three agents divide the box', '输入提示，三个 agent 分掉这个框'),
    body: L('The prompt is “Make it real — dark, live data.” Layout, Metrics and Devices each take a region and mark it with a dashed frame while they plan.', '提示是 “Make it real — dark, live data.”。Layout、Metrics、Devices 各领一块，规划时用虚线框标出。'),
    alt: L('The prompt “Make it real — dark, live data” under the sketch; three ultraviolet agent cursors, Layout, Metrics and Devices, each over a dashed frame', '草图下方是提示 “Make it real — dark, live data”；三个紫外色的 agent 光标 Layout、Metrics、Devices，各自停在一个虚线框上')},
  {t: 9.6, img: 'build', title: L('Agents build their regions under a scan line', 'agent 在扫描线下做出各自的区域'),
    body: L('Each agent’s label shows its task and percent done.', '每个 agent 的标签写着正在做什么、完成了百分之几。'),
    alt: L('The sketch half turned into a dark dashboard, with agent labels such as “3 cards · tokens/surface 21%”', '草图有一半已经变成深色仪表盘，agent 的标签上写着 “3 cards · tokens/surface 21%” 这样的进度')},
  {t: 16.4, img: 'team', title: L('Teammates on the same canvas', '队友在同一张画布上'),
    body: L('Mia, Theo and Ren tick off their notes once the build covers them; Theo switches the chart from Day to Week.', '便签上的要求做出来后，Mia、Theo、Ren 各自勾掉；Theo 把图表从“日”切到“周”。'),
    alt: L('The finished Daybreak dashboard with three teammate cursors, Theo, Mia and Ren, each in their own colour', '做好的 Daybreak 仪表盘上有三位队友的光标，Theo、Mia、Ren 各用一种颜色')},
  {t: 19.7, img: 'thread', title: L('An agent answers a comment', 'agent 回复画布上的评论'),
    body: L('Mia pins “Can we see this per room?” Hako replies in the thread and adds a per-room breakdown.', 'Mia 钉了一条评论 “Can we see this per room?”（能按房间看吗？），Hako 在讨论串里回复并加上按房间的明细。'),
    alt: L('A comment thread beside the dashboard: Mia asks “Can we see this per room?”, Hako, marked as an agent, replies “Added a per-room breakdown”', '仪表盘旁的讨论串：Mia 问 “Can we see this per room?”，标着 agent 的 Hako 回复 “Added a per-room breakdown”')},
  {t: 28.4, img: 'layers', title: L('Picking a bar writes code', '选中一根柱子就写出代码'),
    body: L('The screen splits into layers. Picking Saturday’s bar on the data layer adds highlight="sat" to the chart’s code.', '界面拆成几层。在数据层选中周六的柱子，图表代码里就多了 highlight="sat"。'),
    alt: L('The dashboard separated into labelled layers (Surface, Panels, Content); an inspector shows the chart’s code with the new line highlight="sat"', '仪表盘被拆成带标签的几层（Surface、Panels、Content）；检查器里是图表的代码，多了一行 highlight="sat"')},
  {t: 36.3, img: 'ship', title: L('Shipping the selection', '发布选中的部分'),
    body: L('Ship extrudes the selection into a box that travels a deploy track past Build, Checks and Edge, each marked as it passes.', '按下 Ship，选框拉伸成盒子，沿部署轨道经过 Build、Checks、Edge，每关通过都有显示。'),
    alt: L('A persimmon carton printed with the Hako mark and “Daybreak · v1” passes a deploy stage marked Edge, 38 regions', '印着 Hako 标志和 “Daybreak · v1” 的柿子橙色纸箱，正经过标着 “Edge, 38 regions” 的部署阶段')},
  {t: 39.6, img: 'live', title: L('Live at daybreak.energy', '在 daybreak.energy 上线'),
    body: L('The box unpacks into daybreak.energy in a browser; a card counts visitors since launch.', '盒子展开成浏览器里的 daybreak.energy，一张卡片记录上线以来的访客数。'),
    alt: L('Daybreak live in a browser, with a “Shipped to production · just now” notice and a visitors-since-launch card', 'Daybreak 在浏览器里上线了，旁边是 “Shipped to production · just now” 的提示和一张上线以来访客数的卡片')},
];

/** The six decisions. `mini` names the small working model beside each. */
export const PRINCIPLES = [
  {id: 'point', mini: 'point', title: L('Selecting what already exists', '直接框选已有的东西'),
    body: L('Teams usually have the thing half-made on a canvas already. Describing it again in a prompt leaves out what is drawn. A box points at the drawing and scopes the prompt in one gesture, the one design tools already use for selecting.',
      '团队要做的东西，通常已在画布上做了一半。再用提示词描述一遍，画好的部分就用不上了。一个框既指着草图，又划定提示的范围；设计工具本来就用这个手势做选择。'),
    claim: L('A box and a short prompt reach a first build worth keeping with fewer re-prompts than a written description.', '框加短提示，比文字描述用更少的返工提示得到值得保留的第一版。')},
  {id: 'colour', mini: 'colour', title: L('Colour shows who made a change', '用颜色区分谁做的改动'),
    body: L('Each colour has one owner, so with people and agents editing one canvas you can see who made each change. Every colour has a name beside it, so nothing relies on colour alone.',
      '每种颜色只归一方，人和 agent 同改一张画布时，能看出每处改动是谁做的。每种颜色旁都有名字，不只靠颜色区分。'),
    claim: L('People can point at everything the agent changed without asking.', '不用问别人，就能指出 agent 改过的所有地方。')},
  {id: 'frames', mini: 'frames', title: L('Showing agent progress on the canvas', '在画布上显示 agent 的进度'),
    body: L('Progress shows on the canvas itself, so you can see where work is happening, follow one region and leave the others.',
      '进度直接显示在画布上，能看到哪里正在做，也可以只盯一块，别的先不管。'),
    claim: L('People catch an agent’s wrong turn sooner in a frame on the canvas than in a chat log.', '在画布的框里，比在聊天记录里更早发现 agent 走错了方向。')},
  {id: 'team', mini: 'team', title: L('Comments and notes stay with the work', '评论和便签留在对应的位置'),
    body: L('Comments are pinned to the part they are about, and the agent replies in the same thread, so a request and its result are in one place. The agent can report a note done; only its author ticks it.',
      '评论钉在所指的部分，agent 在同一讨论串回复，请求和结果放在一处。agent 可以说做完了，但只有便签作者能勾掉。'),
    claim: L('Requests left on the canvas get resolved without a meeting.', '留在画布上的请求，不用开会就能解决。')},
  {id: 'code', mini: 'code', title: L('Canvas layers are production code', '画布上的图层就是生产代码'),
    body: L('Selecting a bar writes a chart prop in the demo. Direct canvas-to-code editing is a premise of this fictional product.',
      '演示里，选中柱子会写入图表属性。画布上的修改能直接进入生产代码，是虚构产品的设计前提。'),
    claim: L('Edits made on the canvas arrive in the code unchanged.', '在画布上做的修改，原样进入代码。')},
  {id: 'ship', mini: 'ship', title: L('Shipping the box you drew', '发布你画的那个框'),
    body: L('After Ship, you watch each deploy stage pass.',
      '按下 Ship 后，每个部署阶段通过都看得到。'),
    claim: L('Seeing the track lets people trust a one-click ship from a selection.', '能看到部署轨道，大家才会放心从一个选框一键发布。')},
];

export const LIMITS = [
  L('The film never shows an agent getting something wrong, or two people and an agent editing one region at once. The design has to handle both.', '片子没拍 agent 出错，也没拍两个人和一个 agent 同时改同一块区域。这两种情况设计都得能处理。'),
  L('Three teammate colours suit a team of three. A team of thirty would need another rule; for now names do that job.', '三种队友颜色够三个人用。三十人的团队需要别的规则，目前靠名字区分。'),
  L('“The canvas is the code” assumes the agents have a component library and tokens (Daybreak tokens, in the film). That library is the hard part, and it isn’t designed here.', '“画布就是代码”的前提是 agent 有组件库和 token 可用（片中是 Daybreak tokens）。难的是这套库，这里没有设计它。'),
  L('Ship goes from a selection to production through Checks, with no human review step.', 'Ship 从选框经 Checks 直接发布到生产环境，没有人工审核。'),
];

export const TESTS = [
  {claim: L('Box versus written description', '框选和文字描述对比'), how: L('Give six designers a half-made board: half build with a box and a short prompt, half with a written description. Count re-prompts and time to a first build each would keep.', '给六位设计师一块做了一半的白板：一半用框加短提示，一半写文字描述。记下返工提示次数，以及得到愿意保留的第一版所用的时间。')},
  {claim: L('Telling who made each change', '分辨每处改动是谁做的'), how: L('After five minutes with one agent and two teammates, ask each person to point at everything the agent changed, and score it against the canvas history.', '一个 agent 和两位队友一起做五分钟，请每人指出 agent 改过的所有地方，和画布历史记录对照打分。')},
  {claim: L('Frames versus a chat log', '工作框和聊天记录对比'), how: L('Plant one wrong turn in an agent’s build, and compare how soon people catch it with frames on the canvas and with a chat log.', '在 agent 的构建里埋一个错误，比较大家在画布框里和聊天记录里各多快发现。')},
  {claim: L('Canvas edits in the code', '画布上的修改是否进入代码'), how: L('After a session of canvas edits, have an engineer review the diff. Did every edit arrive as made, and would they merge it?', '一轮画布修改后，请工程师看代码 diff：每处修改是否原样到达，愿不愿意合并。')},
  {claim: L('Trust in Ship', '对 Ship 的信任'), how: L('Watch what people check before pressing Ship, with the track and without it.', '观察大家按 Ship 之前会检查什么，有轨道和没轨道各看一次。')},
];

export const RESULTS = [
  [L('Re-prompts, box and description', '返工提示次数：画框 / 描述'), L('— / —', '— / —')],
  [L('Agent edits found, of all made', '找出的 agent 修改 / 全部修改'), L('— of —', '— / —')],
  [L('Wrong turn caught, frames and log', '发现错误用时：工作框 / 聊天记录'), L('— s / — s', '— 秒 / — 秒')],
  [L('Edits arriving unchanged', '原样到达的修改'), L('— of —', '— / —')],
];
