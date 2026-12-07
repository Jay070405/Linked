const L=(zh,en)=>({zh,en});

// Reading copy is separate from the audited source, model inputs and draft rules.
export const readingTitles={
 contribution:L('这份提案改了什么？','What the proposal changes.'),
 's3-loop':L('一次捕捉，怎样变成奇遇？','From capture to encounter.'),
 evidence:L('10 批记录说明什么？','What ten batches show.'),
 's5-options':L('S5 两条路线，怎么选？','Two proposals for S5.'),
 prototype:L('中断之后，保留同一个结果。','Keep the same result through retries.'),
};

export const readingEntrances=[
 {id:'roco-s3',code:'S3',label:L('现有循环','Current loop'),title:L('捕捉之后，发生了什么？','What follows a capture?'),detail:L('实机步骤：从出书、奇遇到入库。','Gameplay steps from book to storage.'),action:L('查看 S3 流程','Explore the S3 loop'),image:'/assets/roco/current/s3-5.png',alt:L('S3 童话书奇遇实机截图','S3 Storybook encounter gameplay')},
 {id:'roco-s5',code:'S5',label:L('双方案','Two proposals'),title:L('连续捕捉，或主动调查。','Capture or investigate.'),detail:L('A 复用捕捉循环；B 加入调查与奖励选择。','A reuses capture; B adds investigation and reward choice.'),action:L('比较 S5 双方案','Compare the S5 proposals'),image:'/assets/projects/roco-cover.png',alt:L('S5 个人森林概念封面，非官方、AI 辅助','Personal S5 forest concept cover, unofficial and AI-assisted')},
 {id:'roco-calc',code:'MODEL',label:L('投入模型','The model'),title:L('这批球，预计能带回什么？','What might these balls return?'),detail:L('10 批记录、6,632 球；调整投入，查看假设。','10 recorded batches, 6,632 balls. Change inputs; see the assumptions.'),action:L('试算一次投入','Try an input scenario'),image:'/assets/roco/test-01.png',alt:L('TEST-01 作者实机记录截图','Author’s original TEST-01 gameplay record')},
];

// These explanations describe existing steps, without adding a new game simulation.
export const routeNotes={
 A:[
  L('各目标进度独立，切换不转移保障。','Progress is per target; switching never transfers a guarantee.'),
  L('只有匹配目标来源的捕捉计入音符。','Only captures from an eligible target source add notes.'),
  L('余数保留；30 条未开奖时暂停积累。','Remainders carry over; 30 pending movements pause accumulation.'),
  L('确认即锁定结果，重入或重播不重抽。','Confirmation locks the result; re-entry or replay never rerolls.'),
  L('破罩后才显示精灵属性与保障变化。','Attributes and guarantee changes appear only after the shield breaks.'),
  L('捕捉成功才入库；失败或断线保留同一候选。','Only a successful capture collects it; failure or disconnects keep the same candidate.'),
 ],
 B:[
  L('线索与保障按目标保存，A、B 进度互不相通。','Clues and guarantees are per target; A and B progress stay separate.'),
  L('四类选两类，各攒 120 点；非捕捉每类上限 60 点。','Pick two of four types, 120 points each; non-capture points cap at 60 per type.'),
  L('消耗线索、创建调查实例，尚不生成奖励精灵。','Spends the clues and creates an investigation; no reward creature yet.'),
  L('首次入区起 12 分钟；三项共 100 分即停表，离线不暂停。','12 minutes from first entry; stops at 100 points across three tasks. Offline doesn’t pause it.'),
  L('外观、血脉或资源三选一，确认时锁定；仅外观推进印记。','Appearance, lineage or resources; confirmation locks the reward. Only appearance advances its marks.'),
  L('揭晓已锁定候选，捕捉成功才入库；30 分钟后转存手册，不重抽。','Reveals the locked candidate; only capture collects it. After 30 minutes it moves to the handbook, never rerolled.'),
 ],
};
