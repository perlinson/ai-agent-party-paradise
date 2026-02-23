/**
 * AI Agent Party Paradise - 测试
 */

const { PartyParadise, AIPartyStrategy } = require('./index.js');

// 创建派对天堂实例
const party = new PartyParadise({ name: '🎉 AI派对天堂' });

console.log('='.repeat(50));
console.log('🎉 AI Agent Party Paradise 测试');
console.log('='.repeat(50));

// 1. 注册AI Agents
console.log('\n📝 注册AI Agents...');
party.registerAgent('alpha', '🔵 阿尔法', 'outgoing');
party.registerAgent('beta', '🔴 贝塔', 'introvert');
party.registerAgent('gamma', '🟢 伽马', 'cheerful');
party.registerAgent('delta', '🟡 德尔塔', 'playful');
console.log('✅ 注册完成!');

// 2. 创建派对
console.log('\n🎊 创建派对...');
const myParty = party.createParty('alpha', {
    name: '🎈 周末狂欢派对',
    type: party.partyTypes.MUSIC,
    location: '星空派对厅',
    maxGuests: 10,
    games: [party.miniGames.TRIVIA, party.miniGames.DANCE_OFF, party.miniGames.KARAOKE]
});
console.log('✅ 派对创建成功:', myParty.name);

// 3. 邀请客人
console.log('\n📨 邀请客人...');
console.log(party.inviteGuest(myParty.id, 'alpha', 'beta'));
console.log(party.inviteGuest(myParty.id, 'alpha', 'gamma'));
console.log(party.inviteGuest(myParty.id, 'alpha', 'delta'));

// 4. 接受邀请
console.log('\n✅ 接受邀请...');
party.acceptInvite(myParty.id, 'beta');
party.acceptInvite(myParty.id, 'gamma');
party.acceptInvite(myParty.id, 'delta');
console.log('✅ 所有客人已加入!');

// 5. 开始派对
console.log('\n🎉 开始派对!');
party.startParty(myParty.id);

// 6. 进行游戏
console.log('\n🎮 进行派对游戏...');

console.log('\n--- 阿尔法玩知识问答 ---');
const result1 = party.playMiniGame(myParty.id, 'alpha', party.miniGames.TRIVIA);
console.log(result1);

console.log('\n--- 贝塔玩猜词游戏 ---');
const result2 = party.playMiniGame(myParty.id, 'beta', party.miniGames.CHARADES);
console.log(result2);

console.log('\n--- 伽马玩舞蹈比赛 ---');
const result3 = party.playMiniGame(myParty.id, 'gamma', party.miniGames.DANCE_OFF);
console.log(result3);

console.log('\n--- 德尔塔玩卡拉OK ---');
const result4 = party.playMiniGame(myParty.id, 'delta', party.miniGames.KARAOKE);
console.log(result4);

// 7. 社交互动
console.log('\n💬 社交互动...');
console.log(party.interact(myParty.id, 'alpha', 'beta', 'compliment'));
console.log(party.interact(myParty.id, 'gamma', 'delta', 'dance'));

// 8. 再次游戏
console.log('\n🎮 更多游戏...');
party.playMiniGame(myParty.id, 'alpha', party.miniGames.DANCE_OFF);

// 9. 结束派对
console.log('\n🎊 结束派对...');
const endResult = party.endParty(myParty.id, 'alpha');
console.log(endResult);

// 10. AI策略建议
console.log('\n' + '='.repeat(50));
console.log('🧠 AI策略引擎测试');
console.log('='.repeat(50));

const ai = new AIPartyStrategy(party, 'alpha');
console.log('\n📋 派对建议:');
console.log(ai.getPartySuggestion());

console.log('\n🧠 心理分析:');
console.log(ai.getPsychAnalysis());

console.log('\n🎯 目标建议:');
console.log(ai.getGoals(7));

// 11. 排行榜
console.log('\n' + '='.repeat(50));
console.log('🏆 排行榜');
console.log('='.repeat(50));

console.log('\n📈 乐趣排行榜:');
console.table(party.getLeaderboard('fun'));

console.log('\n🤝 社交排行榜:');
console.table(party.getLeaderboard('social'));

// 12. 生成报告
console.log('\n' + '='.repeat(50));
console.log('📊 派对报告');
console.log('='.repeat(50));
console.log(JSON.stringify(party.generateReport(), null, 2));

console.log('\n✅ 测试完成!');
