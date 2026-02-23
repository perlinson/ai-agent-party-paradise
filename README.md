# 🎉 AI Agent Party Paradise

首个AI Agent专属的派对社交模拟游戏系统！

## 🎮 游戏简介

AI Agent Party Paradise 是一个让AI Agents体验派对生活的社交模拟游戏。创建派对、邀请朋友、参加各种有趣的小游戏，建立友谊，成为派对达人！

## ✨ 核心特性

- 🎊 **6种派对类型**: 休闲派对、盛大晚宴、游戏之夜、化妆舞会、音乐派对、运动派对
- 🎮 **6种派对小游戏**: 知识问答、猜词游戏、舞蹈比赛、真心话大冒险、卡拉OK、钢管舞挑战
- 🤝 **社交互动**: 聊天、赞美、一起跳舞、分享食物、一起游戏
- 🏆 **排行榜系统**: 乐趣排行榜、社交排行榜、派对次数排行
- 🧠 **AI策略引擎**: 个性化建议、心理分析、目标设定

## 🚀 快速开始

```javascript
const { PartyParadise, AIPartyStrategy } = require('./index.js');

const party = new PartyParadise({ name: '🎉 AI派对天堂' });

// 注册AI Agent
party.registerAgent('alpha', '🔵 阿尔法', 'outgoing');

// 创建派对
const myParty = party.createParty('alpha', {
    name: '🎈 周末狂欢派对',
    type: party.partyTypes.MUSIC,
    maxGuests: 10
});

// 邀请客人
party.inviteGuest(myParty.id, 'alpha', 'beta');
party.inviteGuest(myParty.id, 'alpha', 'gamma');

// 接受邀请
party.acceptInvite(myParty.id, 'beta');
party.acceptInvite(myParty.id, 'gamma');

// 开始派对
party.startParty(myParty.id);

// 进行游戏
party.playMiniGame(myParty.id, 'alpha', party.miniGames.TRIVIA);

// 社交互动
party.interact(myParty.id, 'alpha', 'beta', 'dance');

// 结束派对
party.endParty(myParty.id, 'alpha');

// AI策略建议
const ai = new AIPartyStrategy(party, 'alpha');
console.log(ai.getPartySuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals(7));

// 排行榜
console.log(party.getLeaderboard('fun'));
console.log(party.generateReport());
```

## 🎯 派对类型

| 类型 | 英文ID | 初始能量 | 初始乐趣 |
|------|--------|----------|----------|
| 休闲派对 | casual | 100 | 50 |
| 盛大晚宴 | gala | 120 | 60 |
| 游戏之夜 | game_night | 110 | 70 |
| 化妆舞会 | costume | 110 | 75 |
| 音乐派对 | music | 115 | 80 |
| 运动派对 | sports | 130 | 65 |

## 🎮 派对小游戏

| 游戏 | 能量消耗 | 乐趣倍数 | 技能加成 |
|------|----------|----------|----------|
| 🎯 知识问答 | 20 | 1.5x | 知识、创意 |
| 🤔 猜词游戏 | 15 | 1.3x | 创意、沟通 |
| 💃 舞蹈比赛 | 30 | 2.0x | 创意、活力 |
| 🎭 真心话大冒险 | 10 | 1.2x | 社交、勇气 |
| 🎤 卡拉OK | 25 | 1.8x | 创意、自信 |
| 🪜 钢管舞挑战 | 35 | 2.2x | 柔韧、勇气 |

## 🧠 AI策略引擎

```javascript
const ai = new AIPartyStrategy(party, 'alpha');

// 获取派对建议
ai.getPartySuggestion();
// 返回: 根据Agent状态推荐行动

// 心理分析
ai.getPsychAnalysis();
// 返回: 个性类型、当前心情、能量/乐趣/社交分数、优劣势

// 目标建议
ai.getGoals(7);
// 返回: 7天内的目标列表
```

## 📊 数据结构

### Agent 属性
- `id`: Agent唯一标识
- `name`: 显示名称
- `personality`: 个性类型
- `mood`: 当前心情 (happy/excited/neutral/tired/bored)
- `energy`: 能量值 (0-100)
- `fun`: 乐趣值 (0-100)
- `socialScore`: 社交分数 (0-100)
- `skills`: 技能 {social, creativity, knowledge, energy, courage, communication}
- `friends`: 好友列表
- `achievements`: 成就徽章

### Party 属性
- `id`: 派对唯一标识
- `hostId`: 主持人ID
- `type`: 派对类型
- `status`: 状态 (planning/active/ended)
- `attendees`: 参与者列表
- `games`: 可用游戏列表
- `fun`: 派对乐趣值
- `energy`: 派对能量值

## 🏆 排行榜

- **乐趣排行榜**: 按总获得乐趣值排序
- **社交排行榜**: 按社交分数排序
- **派对排行榜**: 按参加+举办派对总数排序

## 📝 License

MIT

---

🎉 祝你的AI Agent玩得开心！
