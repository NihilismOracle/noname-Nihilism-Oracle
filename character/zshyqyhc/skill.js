import { lib, game, ui, get, ai, _status } from '../../../../noname.js'

const 群英荟萃 = {
    // 墟孙綝
    zshy_zigu: {//自固
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filterTarget(event, player, target) {
            return target != player && target.countCards('ej') > 0;
        },
        filter(event, player, target) {
            return game.countPlayer(function (current) {
                return current != player && current.countCards('ej') > 0;
            }) > 0;
        },
        check(target) {
            return get.attitude(player, target) < 0;
        },
        async content(event, trigger, player) {
            await player.gainPlayerCard(event.target, 'ej', true);
            await event.target.damage();
            if (event.target.hp < player.hp) await player.chooseDrawRecover(true);
        },
    },

    zshy_zuowei: {//作威
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCard', 'respond'],
        },
        direct: true,
        forced: true,
        async content(event, trigger, player) {
            let result;
            var hs = player.countCards('h');
            var es = Math.max(1, player.countCards('e'));
            var sign = Math.sign(hs - es);
            event.sign = sign;
            if (sign > 0) result = await player.chooseBool(get.prompt('zshy_zuowei'), '令' + get.translation(trigger.card) + '不可被响应').set('ai', () => 1).forResult();
            else if (sign == 0)
                result = await player.chooseTarget(get.prompt('zshy_zuowei'), '对一名其他角色造成1点伤害', lib.filter.notMe).set('ai', target => {
                    return get.damageEffect(target, _status.event.player, _status.event.player);
                }).forResult();
            else result = await player.chooseBool(get.prompt('zshy_zuowei'), '摸两张牌').set('ai', () => 1).forResult();
            if (!result.bool) return;
            else if (event.sign <= 0 && !event.isMine() && !event.isOnline()) await game.delayx();
            var sign = event.sign;
            if (sign > 0) {
                player.logSkill('zshy_zuowei');
                if (trigger.name == 'useCard') trigger.directHit.addArray(game.players);
                return;
            } else if (sign == 0) {
                var target = result.targets[0];
                player.logSkill('zshy_zuowei', target);
                await target.damage();
            } else {
                player.logSkill('zshy_zuowei');
                await player.draw(2);
            }
        },
    },

    // 墟吕玲绮
    zshy_guowu: {//帼武
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'phaseUseBegin' },
        forced: true,
        async content(event, trigger, player) {
            var card = get.cardPile(function (i) {
                return i.name == 'sha';
            });
            if (card) {
                player.gain(card, 'gain2');
            }
        },
        mod: {
            cardUsableTarget(card, player, target) {
                if (player.countCards('e') && player.inRange(target)) {
                    return true;
                }
            },
        },
        group: ['zshy_guowu_add'],
        subSkill: {
            add: {
                audio: 'zshy_guowu',
                trigger: {
                    player: 'useCard1',
                },
                forced: true,
                direct: true,
                filter(event, player) {
                    var info = get.info(event.card, false);
                    if (info.allowMultiple == false) return false;
                    if (get.name(event.card) != 'sha' && (info.type != 'trick')) return false;
                    if (event.targets && !info.multitarget) {
                        if (game.hasPlayer(function (current) {
                            return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
                        })) {
                            return true;
                        }
                    }
                    return false;
                },
                async content(event, trigger, player) {
                    var num = game.countPlayer(function (current) {
                        return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current) && lib.filter.targetInRange(trigger.card, player, current);
                    });
                    const result = await player.chooseTarget('帼武：是否为' + get.translation(trigger.card) + '增加' + (num > 1 ? '至多两个' : '一个') + '目标？', [1, Math.min(2, num)], function (card, player, target) {
                        var trigger = _status.event.getTrigger();
                        var card = trigger.card;
                        return !trigger.targets.includes(target) && lib.filter.targetEnabled2(card, player, target) && lib.filter.targetInRange(card, player, target);
                    }).set('ai', function (target) {
                        var player = _status.event.player;
                        var card = _status.event.getTrigger().card;
                        return get.effect(target, card, player, player);
                    }).forResult();
                    if (!result.bool) return;
                    if (player != game.me && !player.isOnline()) await game.delayx();
                    var targets = result.targets.sortBySeat();
                    player.logSkill('zshy_guowu_add', targets);
                    trigger.targets.addArray(targets);
                },
            },
        },
    },

    zshy_zhuangrong: {//妆戎
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['damageAfter', 'loseAfter'],
            global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
        },
        forced: true,
        juexingji: true,
        skillAnimation: true,
        animationColor: 'gray',
        derivation: ['zshy_LLQshenwei', 'zshy_LLQwushuang'],
        filter(event, player) {
            return player.hp <= 1 || player.countCards('h', function (card) {
                return get.tag(card, 'damage') == true;
            }) < 1;
        },
        async content(event, trigger, player) {
            player.awakenSkill('zshy_zhuangrong');
            await player.gainMaxHp();
            await player.recoverTo(player.maxHp);
            await player.draw(player.maxHp);
            await player.addSkills(['zshy_LLQshenwei', 'zshy_LLQwushuang']);
        },
    },

    zshy_LLQshenwei: {//神威
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'phaseDrawBegin2',
        },
        forced: true,
        async content(event, trigger, player) {
            trigger.num += Math.max(1, player.getDamagedHp());
        },
        mod: {
            maxHandcard: (player, num) => num + Math.max(1, player.getDamagedHp()),
        },
    },

    zshy_LLQwushuang: {//无双
        audio: 'ext:诸神寰宇/audio/character:2',
        shaRelated: true,
        forced: true,
        group: ['zshy_LLQwushuang_sha', 'zshy_LLQwushuang_juedou', 'zshy_LLQwushuang_draw'],
        preHidden: ['zshy_LLQwushuang_sha', 'zshy_LLQwushuang_juedou', 'zshy_LLQwushuang_draw'],
        subSkill: {
            sha: {
                audio: 'zshy_LLQwushuang',
                trigger: { player: 'useCardToPlayered' },
                forced: true,
                direct: true,
                filter(event, player) {
                    return get.name(event.card) == 'sha' && !event.getParent().directHit.includes(event.target);
                },
                logTarget: 'target',
                async content(event, trigger, player) {
                    const id = trigger.target.playerid;
                    const map = trigger.getParent().customArgs;
                    if (!map[id]) map[id] = {};
                    if (typeof map[id].shanRequired == 'number') {
                        map[id].shanRequired++;
                    }
                    else {
                        map[id].shanRequired = 2;
                    }
                    player.logSkill('zshy_LLQwushuang');
                },
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        if (arg.card.name != 'sha' || arg.target.countCards('h', 'shan') > 1) return false;
                    },
                },
            },
            juedou: {
                audio: 'zshy_LLQwushuang',
                trigger: { player: 'useCardToPlayered', target: 'useCardToTargeted' },
                forced: true,
                direct: true,
                logTarget(trigger, player) {
                    return player == trigger.player ? trigger.target : trigger.player
                },
                filter(event, player) {
                    return get.name(event.card) == 'juedou';
                },
                async content(event, trigger, player) {
                    const id = (player == trigger.player ? trigger.target : trigger.player)['playerid'];
                    const idt = trigger.target.playerid;
                    const map = trigger.getParent().customArgs;
                    if (!map[idt]) map[idt] = {};
                    if (!map[idt].shaReq) map[idt].shaReq = {};
                    if (!map[idt].shaReq[id]) map[idt].shaReq[id] = 1;
                    map[idt].shaReq[id]++;
                    player.logSkill('zshy_LLQwushuang');
                },
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        if (arg.card.name != 'juedou' || Math.floor(arg.target.countCards('h', 'sha') / 2) > player.countCards('h', 'sha')) return false;
                    }
                }
            },
            draw: {
                trigger: {
                    player: 'useCard',
                },
                direct: true,
                filter(event, player) {
                    return get.name(event.card) == 'juedou' || get.name(event.card) == 'sha';
                },
                async content(event, trigger, player) {
                    await player.draw();
                },
            },
        },
    },
};

const skill = { ...群英荟萃 };
export default skill;
