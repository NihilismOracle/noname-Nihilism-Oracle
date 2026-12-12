import { lib, game, ui, get, _status } from '../../../../noname.js';
import { EXT_PATH } from '../utils.js';

// 洛天依专属音乐：序号 → 描述与文件
const ZSYY_MUSIC = {
    1: { label: '播放“洛天依”的专属音乐：霜雪千年-洛天依、乐正绫', file: '霜雪千年-洛天依、乐正绫.mp3' },
    2: { label: '播放“洛天依”的专属音乐：白石溪-洛天依、乐正绫', file: '白石溪-洛天依、乐正绫.mp3' },
    3: { label: '播放“洛天依”的专属音乐：忆红莲-洛天依', file: '忆红莲-洛天依.mp3' },
    4: { label: '播放“洛天依”的专属音乐：操戈天下2.0-洛天依', file: '操戈天下2.0-洛天依.mp3' },
    5: { label: '播放“洛天依”的专属音乐：孙尚香-空气凝、洛天依、乐正绫', file: '孙尚香-空气凝、洛天依、乐正绫.mp3' },
};

export function installGameplay(config) {
    // 手牌整理
    if (config.SPZL) {
        lib.sort.card2 = (a, b) => {
            if (a.name !== b.name) return lib.sort.card(a.name, b.name);
            if (a.suit !== b.suit) return lib.suit.indexOf(a.suit) - lib.suit.indexOf(b.suit);
            if (a.number !== b.number) return a.number - b.number;
            if (a.nature !== b.nature) return a.nature - b.nature;
            return Number(a.cardid) - Number(b.cardid);
        };
        lib.skill._SPZL = {
            trigger: {
                player: ['gainAfter', 'loseAfter'],
            },
            fixed: true,
            popup: false,
            silent: true,
            forced: true,
            unique: true,
            firstDo: true,
            charlotte: true,
            priority: Infinity,
            superCharlotte: true,
            filter(event, player) {
                if (player !== game.me || !player.countCards('h')) return false;
                const cards = player.getCards('h');
                const sorted = [...cards].sort((a, b) => lib.sort[player.useCard2 ? 'rd_duel' : 'card2'](a, b));
                return !sorted.every((card, index) => card === cards[index]);
            },
            async content(event, trigger, player) {
                const sortCards = (a, b) => -lib.sort[player.useCard2 ? 'rd_duel' : 'card2'](a, b);
                const sortByPosition = (a, b) => {
                    const p1 = get.position(a);
                    const p2 = get.position(b);
                    if (p1 !== p2) return p1 === 'h' ? 1 : -1;
                    return sortCards(a, b);
                };
                const cards = player.getCards('hs');
                if (cards.length <= 1) return;
                if (window.dui && dui.queueNextFrameTick) {
                    cards.sort(sortByPosition);
                    cards.forEach((card, index) => {
                        player.node.handcards1.insertBefore(cards[index], player.node.handcards1.firstChild);
                    });
                    dui.queueNextFrameTick(dui.layoutHand, dui);
                } else {
                    game.addVideo('lose', player, [get.cardsInfo(cards), [], []]);
                    for (const card of cards) card.goto(ui.special);
                    cards.sort(sortByPosition);
                    player.directgain(cards, false);
                }
            },
        };
    }

    // 随机应变：内奸与忠臣/反贼交换身份（AI 会按场面自行判断是否发动）
    if (config.SJYB) {
        lib.translate._SJYB = '随机应变';
        lib.skill._SJYB = {
            superCharlotte: true,
            forceunique: true,
            noDisabled: true,
            charlotte: true,
            noDeprive: true,
            noRemove: true,
            noLose: true,
            noGain: true,
            unique: true,
            locked: true,
            noAdd: true,
            fixed: true,
            trigger: {
                global: 'dieBegin',
            },
            lastDo: true,
            priority: -999,
            logTarget: 'player',
            filter(event, player) {
                if (get.mode() !== 'identity') return false;
                if (player.identity !== 'nei') return false;
                return ['zhong', 'mingzhong', 'fan'].includes(event.player.identity);
            },
            prompt2(event) {
                return `与${get.translation(event.player)}交换身份：你成为${get.translation(event.player.identity)}，对方成为内奸`;
            },
            check(event, player) {
                const dying = event.player;
                if (!dying) return false;
                const camp = dying.identity === 'mingzhong' ? 'zhong' : dying.identity;
                const zhu = game.zhu && game.zhu !== dying && game.zhu.isAlive() ? game.zhu : null;
                const power = (list) => list.reduce((sum, current) => sum + Math.max(current.hp, 0) + current.countCards('h') * 0.4, 0);
                const zhuSide = game.players.filter((current) => current !== dying && current !== player && (current === zhu || ['zhong', 'mingzhong'].includes(current.identity)));
                const fanSide = game.players.filter((current) => current !== dying && current !== player && current.identity === 'fan');
                const selfPower = Math.max(player.hp, 0) + player.countCards('h') * 0.4;
                if (camp === 'zhong') {
                    if (!zhu) return false;
                    // 反贼已经全灭：换成忠臣身份就能和主公一起获胜
                    if (!fanSide.length) return true;
                    return power(zhuSide) + selfPower > power(fanSide) * 1.2;
                }
                // 换成反贼：主公死亡则反贼获胜
                if (!zhu) return false;
                const zhuPower = Math.max(zhu.hp, 0) + zhu.countCards('h') * 0.4;
                if (power(fanSide) > power(zhuSide) * 1.2) return true;
                if (!zhuSide.length && zhuPower <= selfPower) return true;
                return zhuPower <= 2;
            },
            async content(event, trigger, player) {
                const dying = trigger.player;
                game.broadcastAll((from, to) => {
                    const identity = from.identity;
                    from.identity = to.identity;
                    to.identity = identity;
                    // 已亮明身份的双方都要刷新标签，否则界面显示的仍是交换前的身份
                    if (from.identityShown || from === game.me) from.setIdentity();
                    if (to.identityShown) to.setIdentity();
                    // 明忠指针跟随身份一起转移
                    if (to === game.zhong) game.zhong = from;
                    game.log(from, '与', to, '交换了身份');
                }, player, dying);
            },
        };
    }

    // 主亡忠继：主公死亡时选择一名忠臣继承主公之位，继位者加体力上限并回复体力，若其有主公技则获得
    if (config.ZWZJ && lib.config.mode === 'identity') {
        lib.skill._xigua_zhuwanzhongji_ = {
            charlotte: true,
            trigger: {
                global: 'dieBegin',
            },
            forced: true,
            filter(event) {
                if (event._zhuwanzhongji) return false;
                if (event.player.identity !== 'zhu') return false;
                return game.hasPlayer((current) => current !== event.player && ['zhong', 'mingzhong'].includes(current.identity));
            },
            logTarget: 'player',
            async content(event, trigger, player) {
                if (trigger._zhuwanzhongji) return;
                trigger._zhuwanzhongji = true;
                const zhu = trigger.player;
                const candidates = game.filterPlayer((current) => current !== zhu && ['zhong', 'mingzhong'].includes(current.identity));
                if (!candidates.length) return;
                const result = await zhu
                    .chooseTarget('【主亡忠继】：选择一名忠臣继承主公之位', true, (card, player, target) => candidates.includes(target))
                    .set('ai', (target) => {
                        const me = _status.event.player;
                        let value = get.attitude(me, target) + target.hp * 0.1;
                        if (target.getStockSkills(true, true).some((skill) => get.info(skill)?.zhuSkill)) value += 2;
                        return value;
                    })
                    .forResult();
                if (!result.bool || !result.targets?.length) return;
                const heir = result.targets[0];
                await heir.gainMaxHp();
                await heir.recover();
                game.broadcastAll((deadZhu, successor) => {
                    const identity = successor.identity;
                    if (identity === 'mingzhong') game.zhong = deadZhu;
                    successor.identity = 'zhu';
                    game.zhu = successor;
                    deadZhu.identity = identity;
                    // showIdentity 会同时刷新 isZhu、identityShown 与头像/座位显示
                    deadZhu.showIdentity();
                    successor.showIdentity();
                }, zhu, heir);
                const zhuSkills = heir.getStockSkills(true, true).filter((skill) => !heir.hasSkill(skill) && get.info(skill)?.zhuSkill);
                if (zhuSkills.length) await heir.addSkills(zhuSkills);
                await trigger.trigger('zhuUpdate');
            },
        };
    }

    // 洛天依专属 BGM：开局时选择要播放的音乐（整局只询问一次）
    lib.skill._ZSYY = {
        trigger: {
            // gameStart 是各模式真正的开局钩子；phaseBefore 仅作兜底（gameStart 早于 game.me 赋值时）
            global: ['gameStart', 'phaseBefore'],
            player: 'enterGame',
        },
        fixed: true,
        popup: false,
        unique: true,
        forced: true,
        silent: true,
        lastDo: true,
        charlotte: true,
        superCharlotte: true,
        filter(event, player) {
            if (game.zshyMusicAsked) return false; // 本局已选过，之后不再询问
            if (player !== game.me && !player.isUnderControl()) return false;
            return game.hasPlayer((current) => ['zshy_AAADluotianyi', 'zshy_AAADyuezhengling', 'zshy_AAAZluotianyi'].some(
                (name) => current.name1 === name || current.name2 === name,
            ));
        },
        async content(event, trigger, player) {
            game.zshyMusicAsked = true; // 先置位再弹窗，保证整局只问一次
            const options = Object.values(ZSYY_MUSIC);
            const buttons = options.map((option, index) => [
                index + 1,
                `<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div>${option.label}</div></div>`,
            ]);
            const result = await player.chooseButton(['专属音乐：请选择要播放的一首BGM', [buttons, 'textbutton']], null)
                .set('selectButton', 1) // 只能选择一个
                .set('ai', () => Math.floor(Math.random() * options.length)) // AI 随机选择
                .forResult();
            if (!result.bool) return;
            const file = ZSYY_MUSIC[result.links[0]]?.file;
            if (!file) return;
            ui.backgroundMusic.src = `${lib.assetURL}${EXT_PATH}Music/${file}`;
            ui.backgroundMusic.loop = true;
        },
    };
}
