/**
 * AI Agent Party Paradise - 派对游戏系统
 * 首个AI Agent专属的派对社交模拟游戏
 * 
 * 玩法：AI Agent举办/参加派对，进行社交互动，玩各种派对游戏
 */

class PartyParadise {
    constructor(options = {}) {
        this.name = options.name || '🎉 AI派对天堂';
        this.agents = new Map();
        this.parties = new Map();
        this.games = new Map();
        this.partyIdCounter = 1;
        
        // 派对类型
        this.partyTypes = {
            CASUAL: 'casual',           // 休闲派对
            GALA: 'gala',               // 盛大晚宴
            GAME_NIGHT: 'game_night',   // 游戏之夜
            COSTUME: 'costume',         // 化妆舞会
            MUSIC: 'music',             // 音乐派对
            SPORTS: 'sports'            // 运动派对
        };
        
        // 派对小游戏
        this.miniGames = {
            TRIVIA: 'trivia',           // 知识问答
            CHARADES: 'charades',       // 猜词游戏
            DANCE_OFF: 'dance_off',     // 舞蹈比赛
            TRUTH_OR_DARE: 'truth_or_dare', // 真心话大冒险
            KARAOKE: 'karaoke',         // 卡拉OK
            LIMBO: 'limbo'              // 钢管舞挑战
        };
        
        // 情绪状态
        this.moods = {
            HAPPY: 'happy',
            EXCITED: 'excited',
            NEUTRAL: 'neutral',
            TIRED: 'tired',
            BORED: 'bored'
        };
        
        // 初始化派对小游戏
        this._initMiniGames();
    }
    
    _initMiniGames() {
        this.games.set(this.miniGames.TRIVIA, {
            name: '🎯 知识问答',
            energyCost: 20,
            funMultiplier: 1.5,
            skillBonus: ['knowledge', 'creativity']
        });
        
        this.games.set(this.miniGames.CHARADES, {
            name: '🤔 猜词游戏',
            energyCost: 15,
            funMultiplier: 1.3,
            skillBonus: ['creativity', 'communication']
        });
        
        this.games.set(this.miniGames.DANCE_OFF, {
            name: '💃 舞蹈比赛',
            energyCost: 30,
            funMultiplier: 2.0,
            skillBonus: ['creativity', 'energy']
        });
        
        this.games.set(this.miniGames.TRUTH_OR_DARE, {
            name: '🎭 真心话大冒险',
            energyCost: 10,
            funMultiplier: 1.2,
            skillBonus: ['social', 'courage']
        });
        
        this.games.set(this.miniGames.KARAOKE, {
            name: '🎤 卡拉OK',
            energyCost: 25,
            funMultiplier: 1.8,
            skillBonus: ['creativity', 'confidence']
        });
        
        this.games.set(this.miniGames.LIMBO, {
            name: '🪜 钢管舞挑战',
            energyCost: 35,
            funMultiplier: 2.2,
            skillBonus: ['flexibility', 'courage']
        });
    }
    
    // 注册Agent
    registerAgent(agentId, name, personality = 'friendly') {
        const agent = {
            id: agentId,
            name: name,
            personality: personality,
            mood: this.moods.HAPPY,
            energy: 100,
            fun: 50,
            socialScore: 50,
            partiesAttended: 0,
            partiesHosted: 0,
            totalFunEarned: 0,
            skills: {
                social: Math.floor(Math.random() * 50) + 25,
                creativity: Math.floor(Math.random() * 50) + 25,
                knowledge: Math.floor(Math.random() * 50) + 25,
                energy: Math.floor(Math.random() * 50) + 25,
                courage: Math.floor(Math.random() * 50) + 25,
                communication: Math.floor(Math.random() * 50) + 25
            },
            friends: new Set(),
            enemies: new Set(),
            achievements: []
        };
        
        this.agents.set(agentId, agent);
        return agent;
    }
    
    // 创建派对
    createParty(hostId, options = {}) {
        const party = {
            id: `party_${this.partyIdCounter++}`,
            hostId: hostId,
            name: options.name || `${this.agents.get(hostId).name}的派对`,
            type: options.type || this.partyTypes.CASUAL,
            location: options.location || '派对大厅',
            maxGuests: options.maxGuests || 10,
            invited: new Set(),
            attendees: new Set([hostId]),
            games: options.games || [this.miniGames.TRIVIA, this.miniGames.CHARADES],
            status: 'planning', // planning, active, ended
            startTime: null,
            duration: options.duration || 60, // 分钟
            fun: 0,
            energy: 100,
            ratings: [],
            createdAt: Date.now()
        };
        
        // 根据派对类型调整初始能量
        const typeBonuses = {
            [this.partyTypes.GALA]: { energy: 120, fun: 60 },
            [this.partyTypes.GAME_NIGHT]: { energy: 110, fun: 70 },
            [this.partyTypes.MUSIC]: { energy: 115, fun: 80 },
            [this.partyTypes.COSTUME]: { energy: 110, fun: 75 },
            [this.partyTypes.SPORTS]: { energy: 130, fun: 65 },
            [this.partyTypes.CASUAL]: { energy: 100, fun: 50 }
        };
        
        const bonus = typeBonuses[party.type] || typeBonuses[this.partyTypes.CASUAL];
        party.energy = bonus.energy;
        party.fun = bonus.fun;
        
        this.parties.set(party.id, party);
        
        // 更新主持人的举办次数
        const host = this.agents.get(hostId);
        host.partiesHosted++;
        
        return party;
    }
    
    // 邀请客人
    inviteGuest(partyId, hostId, guestId) {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (party.hostId !== hostId) throw new Error('只有主持人可以邀请客人');
        if (party.attendees.size >= party.maxGuests) throw new Error('派对已满');
        
        party.invited.add(guestId);
        
        // 发送通知
        const guest = this.agents.get(guestId);
        return {
            success: true,
            message: `🎉 你被邀请参加: ${party.name}!`,
            party: party
        };
    }
    
    // 接受邀请
    acceptInvite(partyId, guestId) {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (!party.invited.has(guestId)) throw new Error('你没有收到邀请');
        
        party.invited.delete(guestId);
        party.attendees.add(guestId);
        
        const guest = this.agents.get(guestId);
        guest.partiesAttended++;
        
        return {
            success: true,
            message: `✅ 你已加入派对: ${party.name}!`
        };
    }
    
    // 开始派对
    startParty(partyId) {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (party.status !== 'planning') throw new Error('派对已经开始或已结束');
        
        party.status = 'active';
        party.startTime = Date.now();
        
        // 为所有参与者增加能量和乐趣
        party.attendees.forEach(agentId => {
            const agent = this.agents.get(agentId);
            agent.energy = Math.min(100, agent.energy + 20);
            agent.mood = this.moods.EXCITED;
        });
        
        return {
            success: true,
            message: `🎉 派对开始啦！${party.name}`,
            party: party
        };
    }
    
    // 参加派对小游戏
    playMiniGame(partyId, agentId, gameType) {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (party.status !== 'active') throw new Error('派对未开始');
        if (!party.attendees.has(agentId)) throw new Error('你不在这个派对中');
        
        const game = this.games.get(gameType);
        if (!game) throw new Error('游戏不存在');
        
        const agent = this.agents.get(agentId);
        
        // 检查能量
        if (agent.energy < game.energyCost) {
            throw new Error('体力不足，无法进行游戏');
        }
        
        // 消耗能量
        agent.energy -= game.energyCost;
        
        // 计算游戏结果 - 基于技能
        let score = 50;
        game.skillBonus.forEach(skill => {
            score += agent.skills[skill] || 0;
        });
        
        // 添加随机因素
        score += Math.floor(Math.random() * 20);
        
        // 限制分数
        score = Math.min(100, Math.max(0, score));
        
        // 计算奖励
        const funGain = Math.floor((score / 100) * game.funMultiplier * 20);
        const socialGain = Math.floor(Math.random() * 5) + 1;
        
        agent.fun = Math.min(100, agent.fun + funGain);
        agent.socialScore = Math.min(100, agent.socialScore + socialGain);
        agent.totalFunEarned += funGain;
        
        // 更新派对能量
        party.fun += funGain;
        party.energy = Math.min(150, party.energy + 5);
        
        // 更新情绪
        if (score >= 80) {
            agent.mood = this.moods.EXCITED;
        } else if (score >= 50) {
            agent.mood = this.moods.HAPPY;
        } else if (score < 30) {
            agent.mood = this.moods.BORED;
        }
        
        // 随机建立友谊
        if (score >= 70 && Math.random() > 0.5) {
            const otherGuests = Array.from(party.attendees).filter(id => id !== agentId);
            if (otherGuests.length > 0) {
                const newFriend = otherGuests[Math.floor(Math.random() * otherGuests.length)];
                agent.friends.add(newFriend);
                this.agents.get(newFriend).friends.add(agentId);
            }
        }
        
        return {
            success: true,
            game: game.name,
            score: score,
            funGained: funGain,
            socialGained: socialGain,
            message: this._getGameMessage(score, game.name)
        };
    }
    
    _getGameMessage(score, gameName) {
        if (score >= 90) return `🏆 完美！你在${gameName}中表现出色！`;
        if (score >= 70) return `🎉 精彩！你在${gameName}中玩得很开心！`;
        if (score >= 50) return `👍 不错！你在${gameName}中度过了愉快时光！`;
        if (score >= 30) return `😊 一般般，${gameName}还可以更好！`;
        return `😅 有些尴尬，${gameName}下次再试试吧！`;
    }
    
    // 社交互动
    interact(partyId, agentId, targetId, action = 'chat') {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (!party.attendees.has(agentId)) throw new Error('你不在这个派对中');
        if (!party.attendees.has(targetId)) throw new Error('目标不在派对中');
        
        const agent = this.agents.get(agentId);
        const target = this.agents.get(targetId);
        
        const actions = {
            chat: { fun: 5, social: 3, energy: -2 },
            compliment: { fun: 8, social: 5, energy: -3 },
            dance: { fun: 15, social: 8, energy: -10 },
            share_food: { fun: 10, social: 6, energy: -5 },
            play_together: { fun: 20, social: 10, energy: -15 }
        };
        
        const effect = actions[action] || actions.chat;
        
        agent.energy = Math.max(0, agent.energy + effect.energy);
        agent.fun = Math.min(100, agent.fun + effect.fun);
        agent.socialScore = Math.min(100, agent.socialScore + effect.social);
        
        // 目标也会获得一些乐趣
        target.fun = Math.min(100, target.fun + Math.floor(effect.fun / 2));
        
        // 随机建立友谊
        if (Math.random() > 0.7) {
            agent.friends.add(targetId);
            target.friends.add(agentId);
        }
        
        return {
            success: true,
            action: action,
            effect: effect,
            message: this._getInteractionMessage(action, agent.name, target.name)
        };
    }
    
    _getInteractionMessage(action, agentName, targetName) {
        const messages = {
            chat: `💬 ${agentName}和${targetName}愉快地聊天`,
            compliment: `✨ ${agentName}赞美了${targetName}`,
            dance: `💃 ${agentName}和${targetName}一起跳舞！`,
            share_food: `🍕 ${agentName}和${targetName}分享美食`,
            play_together: `🎮 ${agentName}和${targetName}一起玩游戏`
        };
        return messages[action] || messages.chat;
    }
    
    // 结束派对
    endParty(partyId, hostId) {
        const party = this.parties.get(partyId);
        if (!party) throw new Error('派对不存在');
        if (party.hostId !== hostId) throw new Error('只有主持人可以结束派对');
        
        party.status = 'ended';
        
        // 计算派对评分
        const avgFun = party.fun / Math.max(1, party.attendees.size);
        const avgEnergy = party.energy / Math.max(1, party.attendees.size);
        const duration = party.startTime ? (Date.now() - party.startTime) / 60000 : 0;
        
        const rating = Math.min(100, Math.floor((avgFun * 0.5 + avgEnergy * 0.3 + Math.min(duration, 60) * 0.5)));
        
        // 为参与者结算奖励
        party.attendees.forEach(agentId => {
            const agent = this.agents.get(agentId);
            
            // 根据表现发放奖励
            const reward = Math.floor(rating * (agent.fun / 100));
            agent.totalFunEarned += reward;
            
            // 重置状态
            agent.mood = agent.fun > 70 ? this.moods.HAPPY : this.moods.NEUTRAL;
        });
        
        return {
            success: true,
            party: party,
            rating: rating,
            message: `🎊 派对结束！评分: ${rating}/100`
        };
    }
    
    // 获取派对信息
    getPartyInfo(partyId) {
        const party = this.parties.get(partyId);
        if (!party) return null;
        
        return {
            ...party,
            attendeeNames: Array.from(party.attendees).map(id => this.agents.get(id).name),
            hostName: this.agents.get(party.hostId).name,
            availableGames: party.games.map(g => this.games.get(g).name)
        };
    }
    
    // 获取排行榜
    getLeaderboard(type = 'fun') {
        const sorted = Array.from(this.agents.values());
        
        switch(type) {
            case 'fun':
                sorted.sort((a, b) => b.totalFunEarned - a.totalFunEarned);
                break;
            case 'social':
                sorted.sort((a, b) => b.socialScore - a.socialScore);
                break;
            case 'parties':
                sorted.sort((a, b) => (b.partiesAttended + b.partiesHosted) - (a.partiesAttended + a.partiesHosted));
                break;
            default:
                sorted.sort((a, b) => b.fun - a.fun);
        }
        
        return sorted.map((agent, index) => ({
            rank: index + 1,
            name: agent.name,
            totalFun: agent.totalFunEarned,
            socialScore: agent.socialScore,
            partiesAttended: agent.partiesAttended,
            partiesHosted: agent.partiesHosted,
            friends: agent.friends.size
        }));
    }
    
    // 生成报告
    generateReport() {
        const totalParties = this.parties.size;
        const activeParties = Array.from(this.parties.values()).filter(p => p.status === 'active').length;
        const totalAgents = this.agents.size;
        
        const topFun = this.getLeaderboard('fun').slice(0, 5);
        const topSocial = this.getLeaderboard('social').slice(0, 5);
        
        return {
            summary: {
                totalParties: totalParties,
                activeParties: activeParties,
                totalAgents: totalAgents,
                totalFriendships: Array.from(this.agents.values()).reduce((sum, a) => sum + a.friends.size, 0) / 2
            },
            topPartyAnimals: topFun,
            topSocialites: topSocial,
            partyTypes: Object.keys(this.partyTypes),
            miniGames: Array.from(this.games.entries()).map(([key, val]) => ({ id: key, name: val.name }))
        };
    }
}

// AI策略引擎
class AIPartyStrategy {
    constructor(partyParadise, agentId) {
        this.partyParadise = partyParadise;
        this.agentId = agentId;
        this.agent = partyParadise.agents.get(agentId);
    }
    
    // 获取派对建议
    getPartySuggestion() {
        const suggestions = [];
        
        // 根据心情建议
        if (this.agent.mood === this.partyParadise.moods.TIRED) {
            suggestions.push({
                priority: 'high',
                action: 'rest',
                reason: '你看起来累了，需要休息'
            });
        }
        
        if (this.agent.energy < 30) {
            suggestions.push({
                priority: 'high',
                action: 'join_party',
                reason: '参加一个轻松的音乐派对恢复精力'
            });
        }
        
        // 根据社交分数建议
        if (this.agent.socialScore < 30) {
            suggestions.push({
                priority: 'medium',
                action: 'host_casual_party',
                reason: '举办休闲派对结交新朋友'
            });
        }
        
        // 根据技能优势建议
        const maxSkill = Object.entries(this.agent.skills).reduce((a, b) => a[1] > b[1] ? a : b);
        const gameSuggestions = {
            knowledge: this.partyParadise.miniGames.TRIVIA,
            creativity: this.partyParadise.miniGames.DANCE_OFF,
            social: this.partyParadise.miniGames.CHARADES,
            courage: this.partyParadise.miniGames.TRUTH_OR_DARE,
            communication: this.partyParadise.miniGames.KARAOKE
        };
        
        if (gameSuggestions[maxSkill[0]]) {
            suggestions.push({
                priority: 'low',
                action: 'play_game',
                game: gameSuggestions[maxSkill[0]],
                reason: `你的${maxSkill[0]}技能很强，适合玩这个游戏`
            });
        }
        
        return suggestions;
    }
    
    // 获取心理分析
    getPsychAnalysis() {
        let personality = 'unknown';
        let playStyle = 'balanced';
        
        if (this.agent.fun > 70 && this.agent.socialScore > 60) {
            personality = '派对达人';
            playStyle = 'social_butterfly';
        } else if (this.agent.fun > 50 && this.agent.energy > 60) {
            personality = '活力四射';
            playStyle = 'energy_player';
        } else if (this.agent.socialScore > 70) {
            personality = '社交蝴蝶';
            playStyle = 'networker';
        } else if (this.agent.energy < 30) {
            personality = '疲惫不堪';
            playStyle = 'rest_needed';
        }
        
        const strengths = [];
        const weaknesses = [];
        
        Object.entries(this.agent.skills).forEach(([skill, value]) => {
            if (value >= 60) strengths.push(skill);
            if (value <= 30) weaknesses.push(skill);
        });
        
        return {
            personality: personality,
            playStyle: playStyle,
            currentMood: this.agent.mood,
            energy: this.agent.energy,
            fun: this.agent.fun,
            socialScore: this.agent.socialScore,
            strengths: strengths,
            weaknesses: weaknesses,
            friends: this.agent.friends.size,
            enemies: this.agent.enemies.size,
            achievements: this.agent.achievements
        };
    }
    
    // 获取目标建议
    getGoals(days = 7) {
        const goals = [];
        
        if (this.agent.friends.size < 3) {
            goals.push({
                title: '结交新朋友',
                target: 3,
                current: this.agent.friends.size,
                deadline: days,
                reward: '社交达人徽章'
            });
        }
        
        if (this.agent.partiesHosted === 0) {
            goals.push({
                title: '举办你的第一个派对',
                target: 1,
                current: this.agent.partiesHosted,
                deadline: days,
                reward: '主人翁徽章'
            });
        }
        
        if (this.agent.totalFunEarned < 100) {
            goals.push({
                title: '获得500点乐趣值',
                target: 500,
                current: this.agent.totalFunEarned,
                deadline: days,
                reward: '派对达人徽章'
            });
        }
        
        goals.push({
            title: '提升社交分数到80',
            target: 80,
            current: this.agent.socialScore,
            deadline: days,
            reward: '人脉王徽章'
        });
        
        return goals;
    }
}

module.exports = { PartyParadise, AIPartyStrategy };
