import { lib, game, ui, get, ai, _status } from '../../../../noname.js'

const 系列专属 = {
    // 墟杜夫人
    zshy_yise: {//异色
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'gainAfter',
            player: 'loseAsyncAfter',
        },
        filter(event, player) {
            if (event.name == 'loseAsync') {
                if (event.type != 'gain') {
                    return false;
                }
            }
            var cards = event.getl(player).cards2;
            return game.hasPlayer(function (current) {
                if (current == player) {
                    return false;
                }
                var cardsx = event.getg(current);
                for (var i of cardsx) {
                    if (cards.includes(i)) {
                        if (current.isDamaged()) {
                            return true;
                        }
                        return get.color(i, player) == 'black';
                    }
                }
                return false;
            });
        },
        direct: true,
        async content(event, trigger, player) {
            var cards = trigger.getl(player).cards2;
            event.cards = cards;
            event.targets = game.filterPlayer(function (current) {
                if (current == player) {
                    return false;
                }
                var cardsx = trigger.getg(current);
                for (var i of cardsx) {
                    if (cards.includes(i)) {
                        return true;
                    }
                }
                return false;
            }).sortBySeat();
            if (!event.targets.length) {
                return;
            }
            while (event.targets.length && player.isIn()) {
                var target = event.targets.shift();
                var cardsx = trigger.getg(target);
                var goon = false;
                for (var i of cardsx) {
                    if (event.cards.includes(i)) {
                        if (target.isDamaged() || get.color(i, player) == 'black') {
                            goon = true;
                            break;
                        }
                    }
                }
                if (goon) {
                    var next = game.createEvent('zshy_yise_insert');
                    next.player = player;
                    next.target = target;
                    next.cards = cardsx;
                    next.setContent(lib.skill.zshy_yise.contentx);
                    await next;
                }
            }
        },
        contentx() {
            'step 0';
            for (var i of cards) {
                event[get.color(i, player)] = true;
                if (event.red && event.black) {
                    break;
                }
            }
            if (event.red && target.isDamaged()) {
                player.chooseBool(get.prompt('zshy_yise', target), '令' + get.translation(target) + '回复1点体力').set('ai', () => get.recoverEffect(_status.event.getParent().target, _status.event.player, _status.event.player) > 0);
            }
            'step 1';
            if (event.black || (event.red && result.bool)) {
                player.logSkill('zshy_yise', target);
            }
            if (event.red && result.bool) {
                target.recover();
            }
            if (event.black) {
                target.addMark('zshy_yise_damage', 1, false);
                target.addSkill('zshy_yise_damage');
            }
        },
        subSkill: {
            damage: {
                trigger: { player: 'damageBegin1' },
                forced: true,
                charlotte: true,
                onremove: true,
                async content(event, trigger, player) {
                    trigger.num += player.countMark('zshy_yise_damage');
                    player.removeSkill('zshy_yise_damage');
                },
                intro: {
                    content: '下一次受到的伤害+#',
                },
            },
        },
    },

    zshy_shunshi: {//顺世
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: ['damageEnd', 'phaseZhunbeiBegin'] },
        direct: true,
        filter(event, player) {
            return game.hasPlayer(function (current) {
                return current != player;
            });
        },
        async content(event, trigger, player) {
            await player.draw();
            const result = await player.chooseCardTarget({
                prompt: get.prompt('zshy_shunshi'),
                prompt2: '将一张牌交给一名其他角色，并获得+1效果',
                filterCard: true,
                filterTarget(card, player, target) {
                    return target != player;
                },
                position: 'he',
                source: trigger.source,
                ai1(card) {
                    var player = _status.event.player;
                    if (player.hasSkill('zshy_yise')) {
                        if (
                            get.color(card, player) == 'red' &&
                            game.hasPlayer(function (current) {
                                return current != player && current != _status.event.source && current.isDamaged() && get.recoverEffect(current, player, player) > 0;
                            })
                        ) {
                            return 10 - get.value(card);
                        }
                        if (get.color(card, player) == 'black') {
                            return 4 - get.value(card);
                        }
                    }
                    return 8 - get.value(card);
                },
                ai2(target) {
                    var player = _status.event.player,
                        card = ui.selected.cards[0];
                    if (player.hasSkill('zshy_yise')) {
                        if (get.color(card) == 'red' && target.isDamaged()) {
                            return 2 * get.recoverEffect(target, player, player);
                        }
                        if (get.color(card) == 'black') {
                            return -get.attitude(player, target);
                        }
                    }
                    if (get.value(card, target) < 0) {
                        return -get.attitude(player, target);
                    }
                    if (get.value(card, target) < 1) {
                        return 0.01 * -get.attitude(player, target);
                    }
                    return Math.max(1, get.value(card, target) - get.value(card, player)) * get.attitude(player, target);
                },
            }).forResult();
            if (result.bool) {
                let target = result.targets[0];
                player.logSkill('zshy_shunshi', target);
                await player.give(result.cards, target);
                player.addMark('zshy_shunshi_mark', 1, false);
                player.addSkill('zshy_shunshi_mark');
            }
        },
        getIndex(event, player, triggername) {
            if (event.name == 'damage') return event.num;
            return 1;
        },
        subSkill: {
            mark: {
                onremove: true,
                trigger: { player: 'phaseDrawBegin2' },
                forced: true,
                charlotte: true,
                popup: false,
                filter(event, player) {
                    return !event.numFixed;
                },
                async content(event, trigger, player) {
                    trigger.num += player.countMark('zshy_shunshi_mark');
                },
                mod: {
                    maxHandcard(player, num) {
                        return num + player.countMark('zshy_shunshi_mark');
                    },
                    cardUsable(card, player, num) {
                        if (card.name == 'sha') {
                            return num + player.countMark('zshy_shunshi_mark');
                        }
                    },
                },
                intro: {
                    content: '拥有#层效果',
                },
            },
        },
    },

    // 墟卑弥呼
    zshy_zongkui: {//纵傀
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['phaseZhunbeiBegin', 'damageEnd'],
        },
        forced: true,
        filter(event, player, name) {
            return event.player != player;
        },
        async content(event, trigger, player) {
            trigger.player.addMark('zshy_zongkui_mark', 1);
        },
        subSkill: {
            mark: {
                marktext: '傀',
                intro: {
                    name2: '傀',
                    content: 'mark',
                },
                sub: true,
                sourceSkill: 'zshy_zongkui',
            },
        },
        ai: {
            combo: 'zshy_guju',
            threaten: 1.4,
        },
    },

    zshy_guju: {//骨疽
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['changeHp'],
        },
        forced: true,
        filter(event, player) {
            return event.player != player;
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(true);
            player.addMark(event.name, 1, false);
        },
        intro: {
            content: '已发动〖骨疽〗#次',
        },
        ai: {
            combo: 'zshy_zongkui',
        },
    },

    zshy_baijia: {//拜假
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'changeHpAfter',
        },
        lastDo: true,
        forced: true,
        skillAnimation: true,
        animationColor: 'thunder',
        derivation: 'zshy_BMHcanshi',
        filter(event, player) {
            return event.player != player && player.countMark('zshy_guju') > 0 && player.countMark('zshy_guju') % 7 == 0;
        },
        async content(event, trigger, player) {
            await player.gainMaxHp();
            await player.recover();
            const targets = game.filterPlayer(current => player != current);
            if (targets.length) {
                for (const target of targets.sortBySeat()) {
                    target.addMark('zshy_zongkui_mark', 1, false);
                    player.line(target, 'green');
                }
            }
            await player.addSkill('zshy_BMHcanshi');
        },
        ai: {
            combo: 'zshy_guju',
        },
    },

    zshy_BMHcanshi: {//蚕食
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCard2',
            target: 'useCardToTarget',
        },
        filter(event, player, name) {
            const { targets, card } = event;
            if (!['basic', 'trick'].includes(get.type(card))) return false;
            if (!targets || targets.length != 1) return false;
            if (name == 'useCardToTarget') return event.player.hasMark('zshy_zongkui_mark');
            const info = get.info(card);
            if (info.multitarget) return false;
            if (info.allowMultiple == false) return false;
            return game.hasPlayer(current => {
                if (!current.hasMark('zshy_zongkui_mark')) return false;
                return !targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
            });
        },
        check(event, player) {
            return get.attitude(event.player, player) < 0 && get.effect(player, event.card, event.player, player) < 0;
        },
        async cost(event, trigger, player) {
            if (event.triggername == 'useCardToTarget') {
                const { player: target } = trigger;
                const result = await player.chooseBool(get.prompt2(event.skill, target)).set('choice', get.info(event.skill).check(trigger, player)).forResult();
                if (result?.bool) event.result = { bool: true, targets: [target] };
            } else {
                event.result = await player
                    .chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player, target) => {
                        if (!target.hasMark('zshy_zongkui_mark')) return false;
                        const trigger = get.event().getTrigger();
                        return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, player, target);
                    })
                    .set('ai', target => {
                        const player = get.player();
                        return get.effect(target, get.event().getTrigger().card, player, player);
                    })
                    .forResult();
            }
        },
        async content(event, trigger, player) {
            if (event.triggername == 'useCardToTarget') {
                trigger.targets.remove(player);
                trigger.getParent().triggeredTargets2.remove(player);
                player.draw();
                await game.delay();
                trigger.player.removeMark('zshy_zongkui_mark', 1, false);
            } else {
                if (!event.isMine() && !event.isOnline()) await game.delayx();
                const { targets } = event;
                targets.sortBySeat().forEach(current => {
                    current.removeMark('zshy_zongkui_mark', 1, false);
                });
                player.chooseDrawRecover(true);
                trigger.targets.addArray(event.targets);
            }
        },
        ai: {
            combo: 'zshy_zongkui',
        },
    },

    // 墟李傕
    zshy_langxi: {//狼袭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['phaseZhunbeiBegin', 'phaseJieshuBegin'],
        },
        filter(event, player) {
            return game.hasPlayer(function (current) {
                return current != player;
            });
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseTarget(get.prompt(event.name.slice(0, -5)), `对一名其他角色造成0-X点随机伤害（X为其体力上限）`, (card, player, target) => {
                    return target !== player;
                })
                .set('ai', target => {
                    const player = get.event().player,
                        att = get.attitude(player, target);
                    if (att > 0) {
                        return 0;
                    }
                    return get.damageEffect(target, player, player);
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            if (get.mode() !== 'identity' || player.identity !== 'nei') {
                player.addExpose(0.3);
            }
            event.num = get.rand(2, target.maxHp * 2);
            const num = Math.ceil(event.num / 2);
            player.popup(num ? get.cnNumber(num) + '点' : '🐏袭');
            await target.damage(num);
        },
        ai: {
            threaten: 1.7,
        },
    },

    zshy_yisuan: {//亦算
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'useCardEnd',
        },
        frequent: true,
        check(event, player) {
            return get.value(event.cards) > 0;
        },
        prompt2(event, player) {
            return '你可获得' + get.translation(event.cards.filterInD()) + '。';
        },
        filter(event, player) {
            return event.player != player && get.type(event.card) == 'trick' && event.cards.filterInD().length > 0;
        },
        async content(event, trigger, player) {
            await player.gain(trigger.cards.filterInD(), 'gain2', 'log');
        },
    },

    // 墟许劭
    zshy_pingjian: {//评鉴
        audio: 'ext:诸神寰宇/audio/character:2',
        initList() {
            _status.characterlist = Object.keys(lib.character);
        },
        init(player) {
            player.addSkill('zshy_pingjian_check');
            if (!player.storage.zshy_pingjian_check) {
                player.storage.zshy_pingjian_check = {};
            }
        },
        trigger: {
            player: ['phaseZhunbeiBegin', 'phaseJudgeBegin', 'phaseDrawBegin', 'phaseUseBegin', 'phaseDiscardBegin', 'phaseJieshuBegin', 'damageEnd'],
        },
        frequent: true,
        async content(event, trigger, player) {
            let result;
            _status.characterlist = Object.keys(lib.character);
            var allList = _status.characterlist.slice(0);
            game.countPlayer(function (current) {
                if (current.name && lib.character[current.name] && current.name.indexOf('gz_shibing') != 0 && current.name.indexOf('gz_jun_') != 0) {
                    allList.add(current.name);
                }
                if (current.name1 && lib.character[current.name1] && current.name1.indexOf('gz_shibing') != 0 && current.name1.indexOf('gz_jun_') != 0) {
                    allList.add(current.name1);
                }
                if (current.name2 && lib.character[current.name2] && current.name2.indexOf('gz_shibing') != 0 && current.name2.indexOf('gz_jun_') != 0) {
                    allList.add(current.name2);
                }
            });
            var list = [];
            var skills = [];
            var map = [];
            allList.randomSort();
            var name2 = event.triggername;
            for (var i = 0; i < allList.length; i++) {
                var name = allList[i];
                if (name.indexOf('zuoci') !== -1 || name.indexOf('xushao') !== -1) {
                    continue;
                }
                var skills2 = get.character(name)[3] || [];
                for (var j = 0; j < skills2.length; j++) {
                    if (player.hasSkill(skills2[j], null, null, false)) {
                        continue;
                    }
                    if (skills.includes(skills2[j])) {
                        list.add(name);
                        if (!map[name]) {
                            map[name] = [];
                        }
                        map[name].push(skills2[j]);
                        skills.add(skills2[j]);
                        continue;
                    }
                    var list2 = [skills2[j]];
                    game.expandSkills(list2);
                    for (var k = 0; k < list2.length; k++) {
                        var info = lib.skill[list2[k]];
                        if (get.is.zhuanhuanji(list2[k], player)) {
                            continue;
                        }
                        if (!info || !info.trigger || !info.trigger.player || info.silent || info.limited || info.juexingji || info.hiddenSkill || info.dutySkill || (info.zhuSkill && !player.isZhu2())) {
                            continue;
                        }
                        if (info.trigger.player == name2 || (Array.isArray(info.trigger.player) && info.trigger.player.includes(name2))) {
                            if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                                continue;
                            }
                            if (info.init) {
                                continue;
                            }
                            if (info.filter) {
                                try {
                                    var bool = info.filter(trigger, player, name2);
                                    if (!bool) {
                                        continue;
                                    }
                                } catch (e) {
                                    continue;
                                }
                            }
                            list.add(name);
                            if (!map[name]) {
                                map[name] = [];
                            }
                            map[name].push(skills2[j]);
                            skills.add(skills2[j]);
                            break;
                        }
                    }
                }
                if (list.length > 2) {
                    break;
                }
            }
            if (skills.length) {
                event.list = list;
                result = await player.chooseControl(skills).set('dialog', ['评鉴：请选择尝试发动的技能', [list, 'character']]).forResult();
            } else {
                return;
            }
            if (player.getStorage('zshy_pingjian').includes(result.control)) {
                player.addSkill(result.control);
                await player.chooseDrawRecover(true);
            } else {
                player.markAuto('zshy_pingjian', [result.control]);
                player.addTempSkill(result.control);
                player.storage.zshy_pingjian_check[result.control] = trigger.name == 'damage' ? trigger : 'phaseJieshu';
                var name = event.list.find(name => (get.character(name)[3] || []).includes(result.control));
                // if(name) lib.skill.rehuashen.createAudio(name,result.control,'xushao');
                if (name) {
                    game.broadcastAll((player, name) => player.tempname.add(name), player, name);
                }
            }
        },
        group: 'zshy_pingjian_use',
        phaseUse_special: [],
        ai: { threaten: 5 },
        subSkill: {
            use: {
                audio: 'zshy_pingjian',
                enable: 'phaseUse',
                usable: 1,
                sourceSkill: 'zshy_pingjian',
                prompt: () => lib.translate.zshy_pingjian_info,
                async content(event, trigger, player) {
                    var list = [];
                    var skills = [];
                    var map = [];
                    var evt = event.getParent(2);
                    if (!_status.characterlist) {
                        game.initCharacterList();
                    }
                    var allList = _status.characterlist.slice(0);
                    game.countPlayer(function (current) {
                        if (current.name && lib.character[current.name] && current.name.indexOf('gz_shibing') != 0 && current.name.indexOf('gz_jun_') != 0) {
                            allList.add(current.name);
                        }
                        if (current.name1 && lib.character[current.name1] && current.name1.indexOf('gz_shibing') != 0 && current.name1.indexOf('gz_jun_') != 0) {
                            allList.add(current.name1);
                        }
                        if (current.name2 && lib.character[current.name2] && current.name2.indexOf('gz_shibing') != 0 && current.name2.indexOf('gz_jun_') != 0) {
                            allList.add(current.name2);
                        }
                    });
                    allList.randomSort();
                    for (var i = 0; i < allList.length; i++) {
                        var name = allList[i];
                        if (name.indexOf('zuoci') !== -1 || name.indexOf('xushao') !== -1) {
                            continue;
                        }
                        var skills2 = get.character(name)[3] || [];
                        for (var j = 0; j < skills2.length; j++) {
                            if (player.hasSkill(skills2[j], null, null, false)) {
                                continue;
                            }
                            if (get.is.locked(skills2[j], player)) {
                                continue;
                            }
                            var info = get.plainText(lib.translate[skills2[j] + '_info'] || '');
                            if (skills.includes(skills2[j]) || (info.includes('当你于出牌阶段') && !info.includes('当你于出牌阶段外'))) {
                                list.add(name);
                                map[name] ??= [];
                                map[name].push(skills2[j]);
                                skills.add(skills2[j]);
                                continue;
                            }
                            var list2 = [skills2[j]];
                            game.expandSkills(list2);
                            for (var k = 0; k < list2.length; k++) {
                                var info = lib.skill[list2[k]];
                                if (get.is.zhuanhuanji(list2[k], player)) {
                                    continue;
                                }
                                if (!info || !info.enable || info.charlotte || info.limited || info.juexingji || info.hiddenSkill || info.dutySkill || (info.zhuSkill && !player.isZhu2())) {
                                    continue;
                                }
                                if (info.enable == 'phaseUse' || (Array.isArray(info.enable) && info.enable.includes('phaseUse')) || info.enable == 'chooseToUse' || (Array.isArray(info.enable) && info.enable.includes('chooseToUse'))) {
                                    if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                                        continue;
                                    }
                                    if (info.init || info.onChooseToUse) {
                                        continue;
                                    }
                                    if (info.filter) {
                                        try {
                                            var bool = info.filter(evt, player);
                                            if (!bool) {
                                                continue;
                                            }
                                        } catch (e) {
                                            continue;
                                        }
                                    } else if (info.viewAs && typeof info.viewAs != 'function') {
                                        try {
                                            if (evt.filterCard && !evt.filterCard(info.viewAs, player, evt)) {
                                                continue;
                                            }
                                            if (info.viewAsFilter && info.viewAsFilter(player) == false) {
                                                continue;
                                            }
                                        } catch (e) {
                                            continue;
                                        }
                                    }
                                    list.add(name);
                                    if (!map[name]) {
                                        map[name] = [];
                                    }
                                    map[name].push(skills2[j]);
                                    skills.add(skills2[j]);
                                    break;
                                }
                            }
                        }
                        if (list.length > 2) {
                            break;
                        }
                    }
                    if (!skills.length) return;
                    event.list = list;
                    const result = await player.chooseControl(skills).set('dialog', ['评鉴：请选择尝试发动的技能', [list, 'character']]).forResult();
                    const recorded = player.getStorage('zshy_pingjian').includes(result.control);
                    if (recorded) {
                        player.addSkill(result.control);
                        await player.chooseDrawRecover(true);
                    } else {
                        player.markAuto('zshy_pingjian', [result.control]);
                        player.addTempSkill(result.control);
                        player.storage.zshy_pingjian_check[result.control] = 'phaseUse';
                    }
                    var name = event.list.find(name => (get.character(name)[3] || []).includes(result.control));
                    // if(name) lib.skill.rehuashen.createAudio(name,result.control,'xushao');
                    if (name) {
                        game.broadcastAll((player, name) => player.tempname.add(name), player, name);
                    }
                },
                ai: { order: 12, result: { player: 1 } },
            },
            check: {
                charlotte: true,
                trigger: { player: ['useSkill', 'logSkillBegin'] },
                sourceSkill: 'zshy_pingjian',
                filter(event, player) {
                    var info = get.info(event.skill);
                    if (info && info.charlotte) {
                        return false;
                    }
                    var skill = get.sourceSkillFor(event);
                    return player.storage.zshy_pingjian_check[skill];
                },
                direct: true,
                firstDo: true,
                priority: Infinity,
                async content(event, trigger, player) {
                    var skill = get.sourceSkillFor(trigger);
                    player.removeSkill(skill);
                    const names = player.tempname && player.tempname.filter(i => (get.character(i)[3] || []).includes(skill));
                    if (names) {
                        game.broadcastAll((player, names) => player.tempname.removeArray(names), player, names);
                    }
                    delete player.storage.zshy_pingjian_check[skill];
                },
                group: 'zshy_pingjian_check2',
            },
            check2: {
                charlotte: true,
                trigger: {
                    player: ['damageEnd', 'phaseZhunbeiBegin', 'phaseJudgeBegin', 'phaseDrawBegin', 'phaseUseBegin', 'phaseDiscardBegin', 'phaseJieshuBegin'],
                },
                sourceSkill: 'zshy_pingjian',
                filter(event, player) {
                    return Object.keys(player.storage.zshy_pingjian_check).find(function (skill) {
                        if (event.name != 'damage') {
                            return player.storage.zshy_pingjian_check[skill] == event.name;
                        }
                        return player.storage.zshy_pingjian_check[skill] == event;
                    });
                },
                direct: true,
                lastDo: true,
                priority: -Infinity,
                async content(event, trigger, player) {
                    var skills = Object.keys(player.storage.zshy_pingjian_check).filter(function (skill) {
                        if (trigger.name != 'damage') {
                            return player.storage.zshy_pingjian_check[skill] == trigger.name;
                        }
                        return player.storage.zshy_pingjian_check[skill] == trigger;
                    });
                    player.removeSkill(skills);
                    const names = player.tempname && player.tempname.filter(i => skills.some(skill => (get.character(i)[3] || []).includes(skill)));
                    if (names) {
                        game.broadcastAll((player, names) => player.tempname.removeArray(names), player, names);
                    }
                    for (var skill of skills) {
                        delete player.storage.zshy_pingjian_check[skill];
                    }
                },
            },
        },
    },
};

const skill = { ...系列专属 };
export default skill;
