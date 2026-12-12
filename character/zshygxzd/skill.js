import { lib, game, ui, get, ai, _status } from '../../../../noname.js'
const 蜀汉虎将 = {
    //墟关羽
    zshy_wusheng: {//武圣
        audio: 'ext:诸神寰宇/audio/character:5',
        audioname2: {
            zshy_AAZZguanxingzhangbaoYJCM: 'zshy_wusheng_zshy_AAZZguanxingzhangbaoYJCM',
            zshy_AAZZguanyuSP: 'zshy_wusheng_zshy_AAZZguanyuSP',
            zshy_AAZZguansuoJMGX: 'zshy_wusheng_zshy_AAZZguansuoJMGX',
        },
        enable: ['chooseToUse', 'chooseToRespond'],
        locked: true,
        hiddenCard(player, name) {
            if (!['sha'].includes(name)) return false;
            return player.countCards('hes');
        },
        filter(event, player) {
            if (!player.countCards('hes')) return false;
            return event.filterCard(get.autoViewAs({ name: 'sha' }, 'unsure'), player, event);
        },
        prompt: '你可将一张牌当作任意属性的【杀】<span data-nature="shenmm">使用/打出</span>',
        chooseButton: {
            dialog(event, player) {
                var list = [];
                if (event.filterCard(get.autoViewAs({ name: 'sha' }, 'unsure'), player, event)) {
                    list.push(['基本', '', 'sha']);
                    const natures = (lib.inpile_nature || []).slice();
                    for (const nature of ['ice', 'stab', 'poison', 'kami']) {
                        if (!natures.includes(nature)) natures.push(nature);
                    }
                    for (const nature of natures) {
                        list.push(['基本', '', 'sha', nature]);
                    }
                }
                return ui.create.dialog('武圣：请选择声明的【杀】', [list, 'vcard']);
            },
            filter(button, player) {
                return _status.event.getParent().filterCard(get.autoViewAs({ name: button.link[2] }, 'unsure'), player, _status.event.getParent());
            },
            check(button) {
                var player = _status.event.player;
                return player.getUseValue({ name: button.link[2] }) + 1;
            },
            backup(links, player) {
                return {
                    filterCard: true,
                    position: 'hes',
                    popname: true,
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                    },
                    check(card, player, target) {
                        return 7 - get.value(card);
                    },
                    async precontent(event, trigger, player) {
                        player.logSkill('zshy_wusheng');
                    },
                }
            },
            prompt(links, player) {
                var name = links[0][2], nature = links[0][3];
                return '将一张牌当作' + (get.translation(nature) || '') + '【' + get.translation(name) + '】使用或打出';
            },
        },
        mod: {
            targetInRange(card) {
                if (get.suit(card) == 'diamond') return true;
            },
            cardUsable(card) {
                if (get.color(card) == 'red' || get.color(card) == 'unsure') return Infinity;
            },
        },
        ai: {
            order(skill, player) {
                if (player.countCards('hes')) return 10;
                return 4;
            },
            presha: true,
            fireAttack: true,
            respondSha: true,
            skillTagFilter(player, tag) {
                return player.countCards('hes');
            },
            result: {
                player: 1,
            },
        },
        group: ['zshy_wusheng_Red'],
        subSkill: {
            zshy_AAZZguanxingzhangbaoYJCM: { audio: 'ext:诸神寰宇/audio/character:2' },
            zshy_AAZZguanyuSP: { audio: 'ext:诸神寰宇/audio/character:2' },
            zshy_AAZZguansuoJMGX: { audio: 'ext:诸神寰宇/audio/character:2' },
            Red: {
                trigger: {
                    player: 'useCard',
                },
                forced: true,
                silent: true,
                popup: false,
                filter(event, player) {
                    return event.card && get.suit(event.card) == 'heart';
                },
                async content(event, trigger, player) {
                    trigger.baseDamage++;
                },
                ai: {
                    skillTagFilter(player, tag, arg) {
                        return arg.card.suit == 'heart';
                    },
                },
            },
        },
    },
    zshy_yijue: {//义绝
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        selectTarget: [1, Infinity],
        filterTarget(event, player, target) {
            return player != target && target.countCards('he');
        },
        check(event, player) {
            return get.attitude(player, event.target) < 0;
        },
        filter(event, player) {
            return game.hasPlayer(function (current) {
                return current != player && current.countCards('he') > 0;
            });
        },
        prompt: '出牌阶段限一次，你可获得任意名其他角色各一张牌，然后这些角色不能<span data-nature="shenmm">使用/打出</span>牌、非状态技失效且受到来自你的红色牌的伤害+1直到回合结束',
        async content(event, trigger, player) {
            const target = event.target;
            await player.gainPlayerCard(target, 'hes', true);
            if (!target.hasSkill('baiban')) {
                target.addTempSkill('baiban');
            }
            target.addTempSkill('zshy_yijue_refuse');
        },
        ai: {
            order: 15,
            result: {
                target(player, target) {
                    if (get.attitude(player, target) < 0) return -10;
                    return 0;
                },
            },
            directHit_ai: true,
        },
        group: ['zshy_yijue_usetarget'],
        subSkill: {
            usetarget: {
                audio: 'zshy_yijue',
                trigger: {
                    player: 'useCardToTargeted',
                },
                logTarget: 'target',
                prompt2(event, player) {
                    return '获得' + get.translation(event.target) + '一张牌，若此牌为黑桃，则其不能响应此牌';
                },
                filter(event, player, card, target) {
                    return get.tag(event.card, 'damage') > 0.5 && event.target && event.target.hasCard(function (card) {
                        return lib.filter.canBeGained(card, event.target, player);
                    }, 'hes');
                },
                check(event, player) {
                    return get.attitude(player, event.target) < 0;
                },
                async content(event, trigger, player) {
                    const result = await player.gainPlayerCard('hes', trigger.target, true).forResult();
                    if (result.bool && result.cards.length && get.suit(result.cards[0], trigger.target) == 'spade') {
                        game.log(trigger.target, '不能响应', trigger.card);
                        trigger.directHit.push(trigger.target);
                    };
                },
            },
            refuse: {
                trigger: {
                    player: 'damageBegin1',
                },
                filter(event) {
                    return event.source && event.source == _status.currentPhase && event.card && get.color(event.card) == 'red' && event.notLink();
                },
                popup: false,
                forced: true,
                charlotte: true,
                async content(event, trigger, player) {
                    trigger.num++;
                },
                mark: true,
                mod: {
                    cardEnabled2(card) {
                        return false;
                    },
                },
                intro: {
                    content: '不能使用或打出牌',
                },
            },
        },
    },

    //墟张飞
    zshy_paoxiao: {//咆哮
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZguanxingzhangbaoYJCM: 'zshy_paoxiao_zshy_AAZZguanxingzhangbaoYJCM',
            zshy_AAZZxiahoubaJMGX: 'zshy_paoxiao_zshy_AAZZxiahoubaJMGX',
        },
        trigger: { player: 'useCard' },
        forced: true,
        filter(event, card) {
            return get.name(event.card) == 'sha' || get.type(event.card) == 'equip';
        },
        async content(event, trigger, player) {
            if (trigger.card.name == 'sha') {
                trigger.baseDamage += (player.getDamagedHp() + 1);
                trigger.directHit.addArray(game.filterPlayer(function (current) {
                    return current.isDamaged();
                }));
            } else {
                const result = await player.chooseTarget(get.prompt('zshy_paoxiao'), '选择一名其他角色，视为对其使用一张【杀】', function (card, player, target) {
                    return player.canUse('sha', target);
                }).set('ai', function (target) {
                    var player = _status.event.player;
                    return get.effect(target, { name: 'sha' }, player, player);
                }).forResult();
                if (result.bool && result.targets.length) {
                    await player.useCard({ name: 'sha', isCard: true }, result.targets[0], false);
                }
            }
        },
        mod: {
            cardUsable(card, player) {
                if (get.name(card) == 'sha') return Infinity;
            },
        },
        ai: {
            reverseEquip: true,
            presha: true,
        },
        subSkill: {
            zshy_AAZZguanxingzhangbaoYJCM: { audio: 'ext:诸神寰宇/audio/character:2' },
            zshy_AAZZxiahoubaJMGX: { audio: 'ext:诸神寰宇/audio/character:2' },
        },
    },
    zshy_tishen: {//替身
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['useCard', 'respond'],
        },
        forced: true,
        filter(event, player) {
            return player != _status.currentPhase && event.card.name == 'sha';
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(true);
        },
    },

    //墟赵云
    zshy_longdan: {//龙胆
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZzhaoyunSP: 'zshy_longdan_zshy_AAZZzhaoyunSP',
        },
        enable: ['chooseToUse', 'chooseToRespond'],
        hiddenCard(player, name) {
            if (get.type2(name) == 'basic') return player.countCards('hs');
        },
        filter(event, player) {
            for (var i of lib.inpile) {
                var type = get.type2(i), filter = event.filterCard;
                if (type == 'basic' && filter({ name: i }, player, event) && player.countCards('hs')) return true;
            }
            return false;
        },
        prompt: '你可将一张手牌当作任意基本牌使用或打出',
        chooseButton: {
            dialog(event, player) {
                var list = [];
                for (var i of lib.inpile) {
                    var type = get.type2(i), filter = event.filterCard;
                    if (type == 'basic' && player.countCards('hs')) {
                        if (filter({ name: i }, player, event)) list.push(['基本', '', i]);
                        if (i == 'sha') {
                            for (var j of lib.inpile_nature) {
                                if (filter({ name: i, nature: j }, player, event)) list.push(['基本', '', 'sha', j]);
                            }
                        }
                    }
                }
                return ui.create.dialog('龙胆', [list, 'vcard'], 'hidden');
            },
            filter(button, player) {
                return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
            },
            check(button) {
                var player = _status.event.player;
                return player.getUseValue({ name: button.link[2] }) + 1;
            },
            backup(links, player) {
                return {
                    filterCard(card, player, target) {
                        return true;
                    },
                    check(card, player, target) {
                        return 15 - get.value(card);
                    },
                    viewAs: { name: links[0][2], nature: links[0][3] },
                    position: 'hs',
                    popname: true,
                }
            },
            prompt(links, player) {
                return '将一张牌当做' + get.translation(links[0][3] || '') + get.translation(links[0][2]) + '使用或打出';
            },
        },
        ai: {
            prejiu: true,
            respondSha: true,
            respondShan: true,
            respondTao: true,
            respondJiu: true,
            fireAttack: true,
            skillTagFilter(player, tag) {
                if (!player.countCards('hs')) return false;
            },
            order: 1,
            result: {
                player(player) {
                    if (_status.event.type == 'dying') {
                        return get.attitude(player, _status.event.dying);
                    }
                    return 1;
                },
            },
        },
        group: ['zshy_longdan_Deputy'],
        subSkill: {
            zshy_AAZZzhaoyunSP: { audio: 'ext:诸神寰宇/audio/character:2' },
            Deputy: {
                audio: 'zshy_longdan',
                trigger: {
                    player: ['useCard', 'respond'],
                },
                frequent: true,
                firstDo: true,
                filter(event, player) {
                    return get.type(event.card) == 'basic';
                },
                async content(event, trigger, player) {
                    await player.draw();
                },
            },
        },
    },
    zshy_yajiao: {//涯角
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCardAfter', 'respondAfter'],
        },
        direct: true,
        filter(event, player) {
            return player != _status.currentPhase;
        },
        async content(event, trigger, player) {
            const result = await player.chooseTarget(get.prompt('zshy_yajiao'), '弃置一名角色区域内的一张牌；若此牌为基本牌，则你获得之，否则你对其造成1点伤害', function (card, player, target) {
                return target.countDiscardableCards(player, 'hej') > 0;
            }).set('ai', function (target) {
                const player = _status.event.player;
                return get.effect(target, { name: 'guohe_copy2' }, player, player);
            }).forResult();
            if (!result.bool || !result.targets.length) return;
            const target = result.targets[0];
            await player.line(target);
            player.logSkill('zshy_yajiao', target);
            const result1 = await player.discardPlayerCard(target, 'hej', true).forResult();
            if (result1.bool && result1.cards && result1.cards.length) {
                if (get.type(result1.cards[0]) == 'basic') {
                    await player.gain(result1.cards[0], 'gain2');
                } else {
                    await target.damage(1, player);
                }
            }
        },
        ai: {
            order: 9,
        },
    },

    //墟马超
    zshy_tieji: {//铁骑
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCardToPlayered' },
        filter(event, player) {
            return player != event.target && get.tag(event.card, 'damage') && event.target.isIn();
        },
        check(event, player) {
            return get.attitude(player, event.target) <= 0;
        },
        prompt2(event, player) {
            return '是否令' + get.translation(event.target) + '不能响应此牌且所有非状态技失效直到本回合结束，然后获得其一张牌（其无牌则你摸一张牌）'
        },
        async content(event, trigger, player) {
            await trigger.target.addTempSkill('baiban');
            await trigger.directHit.add(trigger.target);
            if (trigger.target.countGainableCards(player, 'hes') > 0) {
                await player.gainPlayerCard(trigger.target, 'hes', true);
            }
            else {
                await player.draw();
            }
        },
        shaRelated: true,
        ai: {
            presha: true,
            ignoreSkill: true,
            directHit_ai: true,
        },
        group: ['zshy_tieji_Sha'],
        subSkill: {
            Sha: {
                trigger: {
                    source: 'damageBegin4',
                },
                direct: true,
                silent: true,
                popup: false,
                lastDo: true,
                async content(event, trigger, player) {
                    const num = 1 + player.getDamagedHp() + trigger.player.getDamagedHp();
                    trigger.num += num;
                },
                ai: {
                    skillTagFilter(player, tag, arg) {
                        return get.tag(arg.card, 'damage');
                    },
                },
            },
        },
    },
    zshy_MCmashu: {//马术
        mod: {
            globalFrom(from, to, distance) {
                let num = 1 + game.countPlayer(function (current) {
                    return current.isDamaged();
                });
                return distance - num;
            },
            globalTo(from, to, distance) {
                let num = 1 + game.countPlayer(function (current) {
                    return current.isDamaged();
                });
                return distance + num;
            },
        }
    },

};
const 贤君明主 = {
    //墟刘备
    zshy_rende: {//仁德
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        lose: false,
        delay: false,
        discard: false,
        position: 'hes',
        filterCard: true,
        selectCard: [1, Infinity],
        allowChooseAll: true,
        filter(event, player) {
            return player.countCards('hes');
        },
        filterTarget(card, player, target) {
            return player != target;
        },
        check(card) {
            var player = get.owner(card);
            if (ui.selected.cards.length > 0) return 0;
            if (player.needsToDiscard()) {
                return 10 - get.value(card);
            }
            return 7 - get.value(card);
        },
        async content(event, trigger, player) {
            const { cards, target } = event;
            await player.give(cards, target);
            if (cards.length > 0) player.addMark('zshy_renyi', cards.length);
            if (target.group == player.group) player.addMark('zshy_renyi', cards.length);
        },
        ai: {
            order: 1,
            result: {
                target(player, target) {
                    if (target.hasSkillTag('nogain')) return 0;
                    var nh = target.countCards('h');
                    return Math.max(1, 5 - nh);
                },
            },
        },
    },
    zshy_renyi: {//仁义
        audio: 'zshy_rende',
        trigger: {
            global: 'phaseBegin',
        },
        direct: true,
        lastDo: true,
        filter(event, player) {
            return game.countPlayer(current => current.group == 'shu') > 0;
        },
        async content(event, trigger, player) {
            const num = game.countPlayer(current => current.group == 'shu');
            player.logSkill('zshy_renyi');
            player.addMark('zshy_renyi', num);
        },
        marktext: '仁',
        intro: {
            name2: '仁',
            content: 'mark',
        },
        group: 'zshy_renyi_Basic',
        subSkill: {
            Basic: {
                audio: 'zshy_renyi',
                sub: true,
                enable: ['chooseToUse', 'chooseToRespond'],
                hiddenCard(player, name) {
                    return get.type(name) == 'basic' && player.countMark('zshy_renyi') > 1;
                },
                filter(event, player) {
                    if (event.type == 'wuxie' || player.countMark('zshy_renyi') < 2) return false;
                    for (var i of lib.inpile) {
                        if (get.type(i) != 'basic') continue;
                        var card = { name: i, isCard: true };
                        if (event.filterCard(card, player, event)) return true;
                        if (i == 'sha') {
                            for (var j of lib.inpile_nature) {
                                card.nature = j;
                                if (event.filterCard(card, player, event)) return true;
                            }
                        }
                    }
                    return false;
                },
                chooseButton: {
                    dialog(event, player) {
                        var list = [];
                        for (var i of lib.inpile) {
                            if (get.type(i) != 'basic') continue;
                            var card = { name: i, isCard: true };
                            if (event.filterCard(card, player, event)) list.push(['基本', '', i]);
                            if (i == 'sha') {
                                for (var j of lib.inpile_nature) {
                                    card.nature = j;
                                    if (event.filterCard(card, player, event)) list.push(['基本', '', i, j]);
                                }
                            }
                        }
                        return ui.create.dialog('仁义', [list, 'vcard']);
                    },
                    filter(button, player) {
                        var card = { name: button.link[2], nature: button.link[3] };
                        var evt = _status.event.getParent();
                        return evt.filterCard(card, player, evt);
                    },
                    check(button, player) {
                        if (typeof button.link == 'string') return -1;
                        if (_status.event.getParent().type != 'phase') return 1;
                        return _status.event.player.getUseValue({ name: button.link[2], nature: button.link[3] });
                    },
                    backup(links, player) {
                        return {
                            popname: true,
                            selectCard: -1,
                            filterCard() { return false },
                            viewAs: {
                                name: links[0][2],
                                nature: links[0][3],
                                isCard: true,
                            },
                            async precontent(event, trigger, player) {
                                player.logSkill('zshy_renyi');
                                player.removeMark('zshy_renyi', 2);
                            },
                        }
                    },
                    prompt(links, player) {
                        return '视为使用或打出' + (get.translation(links[0][3]) || '') + get.translation(links[0][2]);
                    },
                },
                ai: {
                    respondSha: true,
                    respondShan: true,
                    skillTagFilter(player) {
                        if (player.countMark('zshy_renyi') < 2) return false;
                    },
                    order: 1,
                    result: {
                        player(player) {
                            if (_status.event.dying) {
                                return get.attitude(player, _status.event.dying);
                            }
                            return _status.event.type == 'phase' && player.countMark('zshy_renyi') < 2 ? 0 : 1;
                        },
                    },
                },
            },
        },
    },
    zshy_jijiang: {//激将
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZliushanSHZL: 'zshy_jijiang_zshy_AAZZliushanSHZL'
        },
        trigger: {
            player: ['useCard', 'respond'],
        },
        forced: true,
        filter(event, player) {
            return get.tag(event.card, 'damage') > 0.5;
        },
        async content(event, trigger, player) {
            await player.draw();
            const result = await player
                .chooseTarget('激将：令一名其他角色摸一张牌并使用一张牌', (card, player, target) => target != player)
                .set('ai', target => {
                    if (get.attitude(player, target) <= 0) return -1;
                    return target.countCards('h') > 0 ? 1 : -1;
                })
                .forResult();
            const target = result?.targets?.[0];
            if (!target) return;
            await target.draw();
            // 先确认目标有能主动使用且有合法目标的牌，再强制其使用一张，避免无可选牌导致结算卡住
            const canUse = target.getCards('h').some(card => lib.filter.cardEnabled(card, target) && target.hasUseTarget(card));
            if (canUse) await target.chooseToUse({ forced: true, prompt: '激将：请使用一张牌' });
        },
        subSkill: {
            zshy_AAZZliushanSHZL: { audio: 'ext:诸神寰宇/audio/character:2' },
        },
    },

    //墟孙权
    zshy_zhiheng: {//制衡
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZshensimayiSHZL: 'zshy_zhiheng_zshy_AAZZshensimayiSHZL',
        },
        enable: 'phaseUse',
        // 引擎以 (skill, player) 调用 usable；get.skillCount 按本回合统计，故口径为「本回合限X次」
        usable(skill, player) {
            return player.getHistory('sourceDamage').length + 1;
        },
        position: 'he',
        filterCard: lib.filter.cardDiscardable,
        discard: false,
        lose: false,
        delay: false,
        selectCard: [1, Infinity],
        allowChooseAll: true,
        check(card) {
            var player = _status.event.player;
            if (!player.countCards('h', 'tao') && get.position(card) == 'h' && !player.countCards('h', 'du')) return 1;
            else return 7 - get.value(card);
        },
        async content(event, trigger, player) {
            const cards = event.cards;
            // 记录支付时的牌类型；延时锦囊也属于锦囊。
            const types = new Set(cards.map(card => get.type2(card, player)));
            await player.discard(cards);
            await player.draw(cards.length);
            let num = 0;
            if (types.has('basic')) {
                await player.draw();
                num++;
            }
            if (types.has('trick')) {
                player.addMark('zshy_zhiheng_attack', 1, false);
                num++;
            }
            if (types.has('equip')) {
                await player.changeHujia();
                num++;
            }
            if (num == 3) {
                await player.recover();
                player.addMark('zshy_zhiheng', 1);
            }
            if (num > 0) await player.draw(num);
        },
        mod: {
            maxHandcard(player, num) {
                return num + player.countMark('zshy_zhiheng');
            },
        },
        ai: {
            order: 13,
            result: {
                player: 10,
            },
            nokeep: true,
            skillTagFilter(player, tag, arg) {
                if (tag == 'nokeep') return (!arg || arg && arg.card && get.name(arg.card) === 'tao') && player.isPhaseUsing() && !player.getStat().skill.zshy_zhiheng && player.hasCard((card) => get.name(card) !== 'tao', 'h');
            },
            threaten: 2,
        },
        group: ['zshy_zhiheng_attack'],
        subSkill: {
            zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:2' },
            attack: {
                audio: 'zshy_zhiheng',
                marktext: '衡',
                intro: {
                    name: '衡',
                    name2: '衡',
                    content: '下次造成的伤害可+#',
                },
                trigger: {
                    source: 'damageBegin4',
                },
                onremove: true,
                lastDo: true,
                filter(event, player) {
                    return player.hasMark('zshy_zhiheng_attack');
                },
                check(event, player) {
                    return get.attitude(player, event.player) < 0;
                },
                logTarget: 'player',
                'prompt2'(event, player) {
                    return '弃置' + player.countMark('zshy_zhiheng_attack') + '枚「衡」并令' + get.translation(event.player) + '即将受到的伤害增加' + player.countMark('zshy_zhiheng_attack') + '点';
                },
                async content(event, trigger, player) {
                    const num = player.countMark('zshy_zhiheng_attack');
                    player.removeMark('zshy_zhiheng_attack', num);
                    trigger.num += num;
                },
            },
        },
    },
    zshy_jiuyuan: {//救援
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'recoverBefore' },
        forced: true,
        // 描述写明「若你为吴势力」，故通过 filter 限定持有者势力
        filter(event, player) {
            return player.group == 'wu';
        },
        async content(event, trigger, player) {
            await player.changeHujia(trigger.num);
        },
    },

    //墟曹操
    zshy_jianxiong: {//奸雄
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZcaoyingJMGX: 'zshy_jianxiong_zshy_AAZZcaoyingJMGX',
            zshy_AAZZcaoyingJMGX_shadow: 'zshy_jianxiong_zshy_AAZZcaoyingJMGX_shadow',
        },
        trigger: {
            player: 'damageAfter',
        },
        frequent: true,
        async content(event, trigger, player) {
            if (get.itemtype(trigger.cards) == 'cards' && get.position(trigger.cards[0], true) == 'o') {
                await player.gain(trigger.cards, 'gain2');
            };
            if (trigger.source != undefined && trigger.source.isIn()) {
                await player.draw(trigger.source.hp + 1);
            }
            else {
                await player.draw();
            };
        },
        getIndex(event, player) {
            return event.num;
        },
        ai: {
            maixie: true,
            maixie_hp: true,
            effect: {
                target(card, player, target) {
                    if (player.hasSkillTag('jueqing', false, target)) return [1, -1];
                    if (get.tag(card, 'damage') && player != target) {
                        var cards = card.cards, evt = _status.event;
                        if (evt.player == target && card.name == 'damage' && evt.getParent().type == 'card') cards = evt.getParent().cards.filterInD();
                        if (target.hp <= 1) return;
                        if (get.itemtype(cards) != 'cards') return;
                        for (var i of cards) {
                            if (get.name(i, target) == 'tao') return [1, 5];
                        }
                        if (get.value(cards, target) >= (7 + target.getDamagedHp())) return [1, 3];
                        return [1, 0.6];
                    }
                },
            },
        },
        group: ['zshy_jianxiong_sha'],
        subSkill: {
            sha: {
                // 注：gainAfter 与 loseAsyncAfter 同时挂载，同一次获得若两个事件都触发可能结算两次（2026-12-11 静态存疑，待实机验证）
                trigger: {
                    player: 'gainAfter',
                    global: 'loseAsyncAfter',
                },
                filter(event, player) {
                    const hs = player.getCards('h'), cards = event.getg(player);
                    return cards.length > 1 && cards.filter(function (card) {
                        return hs.includes(card) && game.checkMod(card, player, 'unchanged', 'cardEnabled2', player) !== false;
                    }).length == cards.length && player.hasUseTarget({
                        name: 'sha',
                        nature: 'stab',
                        cards: event.cards,
                    }, false);
                },
                async cost(event, trigger, player) {
                    event.result = await player.chooseTarget('是否对一名其他角色使用一张无距离与次数限制的刺【杀】？', lib.filter.notMe)
                        .set('ai', function (target) {
                            var evt = _status.event;
                            return get.effect(target, { name: 'sha', nature: 'stab' }, evt.source, evt.player);
                        }).forResult();
                },
                async content(event, trigger, player) {
                    player.useCard({ name: 'sha', nature: 'stab', isCard: true }, event.targets[0], false);
                },
            },
        },
    },
    zshy_hujia: {//护驾
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['chooseToRespondBefore', 'chooseToUseBefore'],
        },
        forced: true,
        filter(event, player) {
            if (event.responded) return false;
            if (!event.filterCard({ name: 'shan', isCard: true }, player, event)) return false;
            return player.group == 'wei' && player.isDamaged();
        },
        async content(event, trigger, player) {
            await player.recover();
        },
    },

    //墟袁术
    zshy_wangzun: {//妄尊
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'phaseBegin',
        },
        check(event, player) {
            if (get.attitude(player, event.player) > 0) {
                return false;
            }
            return true;
        },
        filter(event, player) {
            if (event.player == player) return false;
            return event.player.isIn();
        },
        logTarget: 'player',
        prompt2(event, player) {
            return '回复1点体力或摸一张牌，然后令' + get.translation(event.player) + '手牌上限-1';
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(true);
            lib.skill.chenliuwushi.change(trigger.player, -1);
        },
        ai: {
            expose: 1,
            threaten: 2,
        },
    },
    zshy_tongji: {//同疾
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'useCardToTarget' },
        filter(event, player) {
            return get.name(event.card) == 'sha' && event.player != player && !event.targets.includes(player);
        },
        check(event, player, target) {
            return get.attitude(player, event.target) > 0;
        },
        prompt2: '摸两张牌，然后将此【杀】转移给你，并令此【杀】的使用者手牌上限-1',
        async content(event, trigger, player) {
            await player.draw(2);
            const evt = trigger.getParent();
            evt.triggeredTargets2.remove(trigger.target);
            evt.targets.remove(trigger.target);
            evt.targets.push(player);
            lib.skill.chenliuwushi.change(trigger.player, -1);
        },
        ai: {
            neg: true,
        },
    },

};
const 勇冠三军 = {
    //墟甘宁
    zshy_qixi: {//奇袭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCardToPlayered' },
        logTarget: 'target',
        filter(event, player) {
            return event.target != player && event.target.countCards('he') > 0 && (get.color(event.card) == 'black' || get.name(event.card) == 'guohe');
        },
        check(event, player) {
            return get.attitude(player, event.target) < 0;
        },
        prompt2(event, player) {
            return '弃置' + get.translation(event.target) + '一张牌，若弃置的牌与使用的牌颜色相同，则此牌不可响应并对其造成1点伤害，否则你回复1点体力或摸一张牌';
        },
        async content(event, trigger, player) {
            const result = await player.discardPlayerCard('hes', trigger.target, true).forResult();
            if (result.bool && result.cards?.length && get.color(result.cards[0], trigger.target) == get.color(trigger.card)) {
                game.log(trigger.target, '不能响应', trigger.card);
                trigger.directHit.push(trigger.target);
                await trigger.target.damage(1, player);
            }
            else await player.chooseDrawRecover(true);
        },
        ai: {
            effect: {
                player(card, player, target) {
                    if (player !== target && get.itemtype(target) === 'player' && (card.name === 'sha' || get.type(card, false) === 'trick') &&
                        target.countCards('he') && !target.hasSkillTag('noh')) return [1, 0, 1, -1];
                },
            },
        },
        group: ['zshy_qixi_guohe'],
        subSkill: {
            guohe: {
                audio: 'zshy_qixi',
                enable: 'chooseToUse',
                filterCard(card) {
                    return true;
                },
                position: 'hes',
                viewAs: { name: 'guohe' },
                viewAsFilter(player) {
                    if (!player.countCards('hes')) return false;
                },
                prompt: '将一张牌当过河拆桥使用',
                check(card) {
                    return 4 - get.value(card);
                },
            },
        },
    },
    zshy_fenwei: {//奋威
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'useCardToPlayered' },
        filter(event, player) {
            return get.type(event.card) == 'trick' && event.targets.length > 1 && event.target.isIn() && event.player != player;
        },
        async cost(event, trigger, player) {
            event.result = await player.chooseTarget(get.prompt('zshy_fenwei'), [1, trigger.targets.length], function (card, player, target) {
                return _status.event.targets.includes(target);
            }).set('ai', function (target) {
                var trigger = _status.event.getTrigger();
                if (game.phaseNumber > game.players.length * 2 && trigger.targets.length >= game.players.length - 1 && !trigger.excluded.includes(target)) {
                    return -get.effect(target, trigger.card, trigger.player, _status.event.player);
                }
                return -1;
            }).set('targets', trigger.targets).set('prompt2', '令此牌对其中任意名角色无效').forResult();
        },
        async content(event, trigger, player) {
            trigger.getParent().excluded.addArray(event.targets);
        },
    },

    //墟吕蒙
    zshy_keji: {//克己
        audio: 'ext:诸神寰宇/audio/character:2',
        forced: true,
        trigger: {
            player: ['phaseDiscardBefore'],
        },
        async content(event, trigger, player) {
            trigger.cancel();
            await player.chooseDrawRecover(true);
        },
    },
    zshy_qinxue: {//勤学
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        lose: false,
        delay: false,
        position: 'h',
        discard: false,
        filterCard(card, player, event) {
            return !card.hasGaintag('zshy_qinxue');
        },
        filter(event, player) {
            var num = 0, cards = player.getCards('h');
            for (var i of cards) {
                if (!i.hasGaintag('zshy_qinxue')) num++;
            }
            return num > 0;
        },
        check(card) {
            if (get.type(card) != 'basic' && get.type(card) != 'trick') return 0;
            return get.value(card) - 6;
        },
        prompt: '出牌阶段限1次，你可以复制一张手牌，称为「勤学」牌',
        async content(event, trigger, player) {
            const card = event.cards[0];
            const cardx = game.createCard2(card.name, card.suit, card.number, card.nature);
            const next = player.gain(cardx);
            next.gaintag.add('zshy_qinxue');
            await next;
        },
        ai: {
            order: 9,
            result: {
                player: 9,
            },
        },
        marktext: '勤学',
        // 「勤学」牌在手牌中（gaintag），不在扩展区；标记数量与移除清理都按手牌口径
        intro: {
            content: 'mark',
            markcount(storage, player) {
                return player.getCards('h').filter(card => card.hasGaintag('zshy_qinxue')).length;
            },
        },
        onremove(player, skill) {
            const cards = player.getCards('h').filter(card => card.hasGaintag('zshy_qinxue'));
            if (cards.length) player.loseToDiscardpile(cards);
        },
        mod: {
            ignoredHandcard(card, player) {
                if (card.hasGaintag('zshy_qinxue')) return true;
            },
            cardDiscardable(card, player, name) {
                if (name == 'phaseDiscard' && card.hasGaintag('zshy_qinxue')) return false;
            },
        },
    },
    zshy_botu: {//博图
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseAfter' },
        forced: true,
        filter(event, player) {
            return event.player != player;
        },
        async content(event, trigger, player) {
            player.insertPhase();
        },
    },
    zshy_gongxin: {//攻心
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCardToPlayered',
        },
        shaRelated: true,
        check(event, player) {
            var target = lib.skill.zshy_gongxin.logTarget(event, player);
            return get.attitude(player, target) < 0;
        },
        filter(event, player) {
            var target = lib.skill.zshy_gongxin.logTarget(event, player);
            if (player == target) return false;
            return target.isAlive() && target.countCards('h');
        },
        logTarget(event, player) {
            return player == event.player ? event.target : event.player;
        },
        prompt2(event, player) {
            var target = lib.skill.zshy_gongxin.logTarget(event, player);
            return '观看' + get.translation(target) + '的手牌并选择一项：';
        },
        async content(event, trigger, player) {
            const target = lib.skill.zshy_gongxin.logTarget(trigger, player);
            event.target = target;
            const result = await player.chooseButton(2, ['攻心', target.getCards('h'), [['获得此牌', '置于牌顶'], 'tdnodes']]).set('filterButton', function (button) {
                const type = typeof button.link;
                if (ui.selected.buttons.length && type == typeof ui.selected.buttons[0].link) return false;
                return true;
            }).set('ai', function (button) {
                const target = _status.event.target;
                if (typeof button.link == 'object') return get.value(button.link, target);
            }).forResult();
            if (!result.bool) return;
            if (typeof result.links[0] != 'string') result.links.reverse();
            const card = result.links[1], choice = result.links[0];
            if (choice == '获得此牌') {
                await player.gain(target, card, 'giveAuto');
                if (get.suit(card) == 'heart' && target.isIn()) {
                    await target.damage(1, player);
                }
            }
            else {
                await target.lose(card, ui.cardPile, 'visible', 'insert');
                game.log(target, '的', card, '被置于牌堆顶');
                if (get.suit(card) == 'spade') {
                    await player.recover();
                }
            }
        },
        ai: {
            expose: 0.2,
        },
    },

    //墟黄盖
    zshy_kurou: {//苦肉
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        locked: true,
        prompt: '出牌阶段，你可失去1点体力，然后重铸任意张牌',
        async content(event, trigger, player) {
            await player.loseHp();
            var str = '苦肉：选择任意张牌重铸';
            const result = await player.chooseCard('he', str, [1, Infinity]).set('ai', function (card) {
                if (card.name == 'tao' || card.name == 'jiu') return false;
                if (card.name == 'sha' && get.color(card) == 'red') return false;
                return 7 - get.value(card);
            }).forResult();
            if (result?.bool) {
                await player.recast(result.cards);
            };
        },
        mod: {
            maxHandcard(player, num) {
                return num + (player.getDamagedHp() * 2);
            },
        },
        ai: {
            order: 9,
            result: {
                player(player) {
                    if (player.hp < 2 && !player.canSave(player)) return -1;
                    return 1;
                },
            },
        },
        group: ['zshy_kurou_damage'],
        subSkill: {
            damage: {
                trigger: {
                    player: 'damageBegin4',
                },
                forced: true,
                filter(event) {
                    return event.hasNature('fire');
                },
                async content(event, trigger, player) {
                    trigger.cancel();
                    await player.loseHp(trigger.num);
                },
                ai: {
                    effect: {
                        target(card, player, target) {
                            if (get.tag(card, 'fireDamage')) return player.hasSkillTag('jueqing', false, target);
                        },
                    },
                },
            },
        },
    },
    zshy_zhaxiang: {//诈降
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: { zshy_AAZZjiangweiSBFM: 'zshy_zhaxiang_zshy_AAZZjiangweiSBFM' },
        trigger: { player: 'loseHpEnd' },
        forced: true,
        async content(event, trigger, player) {
            await player.draw(2);
            await player.changeHujia();
            if (player.isPhaseUsing()) {
                player.addTempSkill('zshy_zhaxiang_gain');
                player.addMark('zshy_zhaxiang_gain', 1, false);
            };
        },
        getIndex(event) {
            return event.num;
        },
        ai: {
            maihp: true,
            effect(card, player, target) {
                if (get.tag(card, 'damage')) {
                    if (player.hasSkillTag('jueqing', false, target)) return [1, 1];
                    return 1.2;
                }
                if (get.tag(card, 'loseHp')) {
                    if (target.hp <= 0) return;
                    var using = target.isPhaseUsing();
                    if (target.hp <= 1) return [1, player.countCards('h') <= 0 && using ? 3 : 0];
                    if (using && target.countCards('h', { name: 'sha', color: 'red' })) return [1, 3];
                    return [1, (target.countCards('h') <= target.hp || using && game.hasPlayer(function (current) {
                        return current != player && get.attitude(player, current) < 0 && player.inRange(current);
                    })) ? 3 : 2]
                }
            }
        },
        subSkill: {
            gain: {
                audio: 'zshy_zhaxiang',
                sub: true,
                mod: {
                    targetInRange(card, player, target, now) {
                        if (card.name == 'sha' && get.color(card) == 'red') return true;
                    },
                    cardUsable(card, player, num) {
                        if (card.name == 'sha') return num + player.storage.zshy_zhaxiang_gain;
                    },
                },
                charlotte: true,
                onremove: true,
                trigger: { player: 'useCard' },
                filter(event, player) {
                    return event.card && get.name(event.card) == 'sha' && get.color(event.card) == 'red';
                },
                forced: true,
                async content(event, trigger, player) {
                    trigger.directHit.addArray(game.players);
                    await player.recover();
                },
                intro: { content: '使用【杀】的次数上限+#<br>使用红色【杀】无距离限制且不能被【闪】响应' },
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        return arg.card.name == 'sha' && get.color(arg.card) == 'red';
                    },
                },

            },
        },
    },

    //墟夏侯惇
    zshy_ganglie: {//刚烈
        audio: 'ext:诸神寰宇/audio/character:4',
        trigger: { player: 'damageEnd' },
        filter(event, player) {
            return event.source?.isIn() && event.num > 0;
        },
        check(event, player) {
            return get.attitude(player, event.source) <= 0;
        },
        logTarget: 'source',
        preHidden: true,
        async content(event, trigger, player) {
            const { source } = trigger;
            const result = await player.judge(card => {
                if (get.color(card) == 'red') return 1;
                return 0;
            }).forResult();
            switch (result?.color) {
                case 'black':
                    if (source.isIn()) await source.loseHp();
                    if (source.isIn() && source.countDiscardableCards(player, 'he')) await player.discardPlayerCard(source, 'he', true);
                    break;
                case 'red':
                    if (source.isIn()) await source.damage(1, player);
                    if (source.isIn() && source.countGainableCards(player, 'he')) await player.gainPlayerCard(source, 'he', true);
                    break;
                default:
                    break;
            }
        },
        getIndex(event, player, triggername) {
            return event.num;
        },
        ai: {
            maixie: true,
            maixie_defend: true,
            expose: 0.4,
        },
    },
    zshy_qingjian: {//清俭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'gainAfter',
            global: 'loseAsyncAfter',
        },
        filter(event, player) {
            return event.getg(player).length > 0;
        },
        async cost(event, trigger, player) {
            event.result = await player.chooseCardTarget({
                position: 'he',
                filterCard: true,
                selectCard: [1, Infinity],
                filterTarget: lib.filter.notMe,
                ai1(card) {
                    const player = get.player();
                    if (card.name != 'du' && get.attitude(player, _status.currentPhase) < 0 && _status.currentPhase?.needsToDiscard()) return -1;
                    for (var i = 0; i < ui.selected.cards.length; i++) {
                        if (get.type(ui.selected.cards[i]) == get.type(card) || (ui.selected.cards[i].name == 'du' && card.name != 'du')) return -1;
                    }
                    if (card.name == 'du') return 20;
                    return player.countCards('h') - player.hp;
                },
                ai2(target) {
                    const player = get.player();
                    if (get.attitude(player, _status.currentPhase) < 0) return -1;
                    const att = get.attitude(player, target);
                    if (ui.selected.cards.length && ui.selected.cards[0].name == 'du') {
                        if (target.hasSkillTag('nodu')) return 0;
                        return 1 - att;
                    }
                    if (target.countCards('h') > player.countCards('h')) return 0;
                    return att - 4;
                },
                prompt: get.prompt2(event.name.slice(0, -5)),
            }).forResult();
        },
        async content(event, trigger, player) {
            const {
                targets: [target],
                cards,
            } = event;
            await player.give(cards, target);
            await player.changeHujia(cards.map(card => get.type2(card)).toUniqued().length);
        },
        ai: {
            expose: 0.3,
        },
    },

    //墟张辽
    zshy_tuxi: {//突袭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'gainAfter',
        },
        filter(event, player) {
            return event.player != player && event.player.countGainableCards(player, 'he') > 0 && event.cards.length > 1;
        },
        check(event, player) {
            return get.attitude(player, event.player) < 0;
        },
        prompt2(event, player) {
            return '获得' + get.translation(event.player) + '的一张牌并根据获得牌的类别执行对应效果：1.基本，你摸一张牌，然后你可使用一张牌；2.锦囊，你回复1点体力并摸一张牌；3.装备，你对其造成1点伤害。'
        },
        logTarget(event, player) {
            return event.player;
        },
        async content(event, trigger, player) {
            const result = await player.gainPlayerCard(trigger.player, 'he', true).forResult();
            if (result.bool && result.cards) {
                // 描述写「锦囊」含延时锦囊，故用 get.type2（返回 basic/trick/equip）
                switch (get.type2(result.cards[0])) {
                    case 'basic':
                        await player.draw();
                        await player.chooseToUse('突袭：可选择使用一张牌');
                        break;
                    case 'trick':
                        await player.recover();
                        await player.draw();
                        break;
                    case 'equip':
                        await trigger.player.damage(1, player);
                        await player.changeHujia();
                        break;
                    default:
                        break;
                }
            }
        },
        ai: {
            threaten: 1.6,
            expose: 0.2,
        },
        group: ['zshy_tuxi_Draw'],
        subSkill: {
            Draw: {
                audio: 'zshy_tuxi',
                trigger: {
                    player: 'phaseDrawBegin2',
                },
                direct: true,
                preHidden: true,
                filter(event, player) {
                    return (event.num > 0 && !event.numFixed
                        && game.hasPlayer(function (target) {
                            return target.countCards('he') > 0 && player != target;
                        }));
                },
                async content(event, trigger, player) {
                    const num = trigger.num;
                    const result = await player.chooseTarget(get.prompt('zshy_tuxi'),
                        '获得至多' + get.translation(num) + '名角色的各一张手牌，然后少摸等量的牌',
                        [1, num], function (card, player, target) {
                            return target.countCards('he') > 0 && player != target;
                        }, function (target) {
                            var att = get.attitude(_status.event.player, target);
                            if (target.hasSkill('tuntian')) {
                                return att / 10;
                            }
                            return 1 - att;
                        }).setHiddenSkill('zshy_tuxi').forResult();
                    if (!result.bool) return;
                    result.targets.sortBySeat();
                    player.logSkill('zshy_tuxi', result.targets);
                    await player.gainMultiple(result.targets);
                    trigger.num -= result.targets.length;
                    if (trigger.num <= 0) {
                        game.delay();
                    }
                },
                ai: {
                    threaten: 1.6,
                    expose: 0.2,
                },
            },
        },
    },

    //墟许褚
    zshy_luoyi: {//裸衣
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'phaseZhunbeiBegin',
        },
        forced: true,
        async content(event, trigger, player) {
            await player.draw(3);
        },
        group: ['zshy_luoyi_sourcedamage'],
        subSkill: {
            sourcedamage: {
                audio: 'zshy_luoyi',
                sub: true,
                trigger: { source: 'damageBegin1' },
                filter(event) {
                    return event.card && (get.name(event.card) == 'sha' || get.name(event.card) == 'juedou');
                },
                forced: true,
                async content(event, trigger, player) {
                    trigger.num += player.getDamagedHp() + 1;
                },
                ai: {
                    damageBonus: true,
                    skillTagFilter(player, tag, arg) {
                        if (tag === 'damageBonus') return arg && arg.card && (arg.card.name === 'sha' || arg.card.name === 'juedou');
                    }
                },
            },
        },
    },
    zshy_huwei: {//虎威
        audio: 'zshy_luoyi',
        init(player) {
            if (player.getHistory('useCard', evt => get.name(evt.card) == 'sha').length) player.addTempSkill('zshy_huwei_used');
        },
        mod: {
            targetInRange(card, player, target) {
                if (get.name(card) == 'sha') return true;
            },
        },
        trigger: {
            player: 'useCard',
            source: 'damageSource',
        },
        filter(event, player) {
            if (event.name == 'damage') return player.getHistory('sourceDamage').indexOf(event) === 0;
            if (get.name(event.card) == 'sha' && !player.hasSkill('zshy_huwei_used')) return true;
            return get.type(event.card) == 'basic' && player.getHistory('useCard', evt => get.type(evt.card) == 'basic').indexOf(event) === 0;
        },
        forced: true,
        async content(event, trigger, player) {
            if (trigger.name == 'damage') await player.chooseDrawRecover(true);
            else {
                if (get.name(trigger.card) == 'sha') {
                    game.log(trigger.card, '无距离限制');
                    player.addTempSkill('zshy_huwei_used');
                }
                if (get.type(trigger.card) == 'basic' && player.getHistory('useCard', evt => get.type(evt.card) == 'basic').indexOf(trigger) === 0) {
                    game.log(trigger.card, '不计入次数上限');
                    // addCount=false 已令引擎不累计本张牌的使用次数（content.js:9180），无需再改 stat
                    trigger.addCount = false;
                }
            }
        },
        group: ['zshy_huwei_damage'],
        subSkill: {
            damage: {
                audio: 'zshy_huwei',
                trigger: {
                    player: 'damageAfter',
                },
                filter(event, player) {
                    return event.source && event.source != player && event.source.isIn();
                },
                prompt2(event, player) {
                    return '是否对' + get.translation(event.source) + '使用一张【决斗】';
                },
                check(event, player) {
                    return get.attitude(player, event.source) < 0 && (player.countCards('h', { name: 'sha' }) > 0 || player.hp > 1);
                },
                async content(event, trigger, player) {
                    var card = { name: 'juedou', isCard: true };
                    await player.useCard(card, trigger.source, false);
                },
            },
        },
    },

    //墟吕布
    zshy_wushuang: {//无双
        audio: 'ext:诸神寰宇/audio/character:2',
        shaRelated: true,
        forced: true,
        locked: true,
        group: ['zshy_wushuang_sha', 'zshy_wushuang_juedou', 'zshy_wushuang_draw'],
        preHidden: ['zshy_wushuang_sha', 'zshy_wushuang_juedou', 'zshy_wushuang_draw'],
        subSkill: {
            sha: {
                audio: 'zshy_wushuang',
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
                    player.logSkill('zshy_wushuang');
                },
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        if (arg.card.name != 'sha' || arg.target.countCards('h', 'shan') > 1) return false;
                    },
                },
            },
            juedou: {
                audio: 'zshy_wushuang',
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
                    player.logSkill('zshy_wushuang');
                },
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        if (arg.card.name != 'juedou' || Math.floor(arg.target.countCards('h', 'sha') / 2) > player.countCards('h', 'sha')) return false;
                    }
                }
            },
            draw: {
                audio: 'zshy_wushuang',
                trigger: {
                    player: 'useCard',
                },
                direct: true,
                filter(event, player) {
                    return get.name(event.card) == 'juedou' || get.name(event.card) == 'sha';
                },
                async content(event, trigger, player) {
                    var name = get.name(trigger.card);
                    player.markAuto('zshy_wushuang', [name]);
                    trigger.effectCount++;
                },
            },
        },
    },
    zshy_liqu: {//利驱
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            source: 'damageSource',
        },
        filter(event, player) {
            if (event._notrigger.includes(event.player)) return false;
            return event.card && get.name(event.card) == 'sha' && event.player != player && event.player.isIn() && event.player.countGainableCards(player, 'hes') > 0;
        },
        check(event, player) {
            return get.attitude(player, event.target) < 0;
        },
        direct: true,
        async content(event, trigger, player) {
            const result = await player.gainPlayerCard(get.prompt('zshy_liqu', trigger.player), trigger.player, 'hes', 'visibleMove').set('ai', function (button) {
                var player = _status.event.player, target = _status.event.target;
                if (get.attitude(player, target) > 0) return false;
                return _status.event.juedou;
            }).set('juedou', (() => {
                if (get.attitude(player, trigger.player) > 0 && game.hasPlayer(function (current) {
                    return (player.canUse({ name: 'juedou' }, current) && current != trigger.player && current != player && get.effect(current, { name: 'juedou' }, player, _status.event.player) > 2);
                })) return 5;
                if (game.hasPlayer(function (current) {
                    return (player.canUse({ name: 'juedou' }, current) && current != trigger.player && current != player && get.effect(current, { name: 'juedou' }, player, _status.event.player) < 0);
                })) return 1;
                return 4;
            })()).set('logSkill', ['zshy_liqu', trigger.player]).forResult();
            if (!result.bool) return;
            const next = player.useCard({ name: 'juedou', isCard: true }, trigger.player);
            next.nowuxie = true;
        },
        ai: {
            halfneg: true,
        },
        group: ['zshy_liqu_sub1'],
        subSkill: {
            sub1: {
                sub: true,
                trigger: {
                    source: 'damageBegin3',
                },
                forced: true,
                silent: true,
                popup: false,
                firstDo: true,
                filter(event, player) {
                    return event.card && (get.name(event.card) == 'sha' || get.name(event.card) == 'juedou') && player.isDamaged();
                },
                async content(event, trigger, player) {
                    //trigger.num++;
                    trigger.num += player.getDamagedHp();
                },
                ai: {
                    skillTagFilter(player, tag, arg) {
                        return arg.card.name == 'juedou';
                    },
                },
            },
        },
    },

    //墟华雄
    zshy_yaowu: {//耀武
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'damageAfter',
        },
        filter(event) {
            return event.card && (event.source && event.source.isIn());
        },
        forced: true,
        async content(event, trigger, player) {
            if (get.color(trigger.card) != 'red') {
                await player.chooseDrawRecover(2, true);
            }
            else {
                await trigger.source.chooseDrawRecover(true);
            }
        },
        ai: {
            effect: {
                target: (card, player, target, current) => {
                    if (get.color(card) == 'red') {
                        var num = player.isDamaged() ? 2 : 1;
                        if (get.attitude(player, target) > 0 && player.hp < 2) return [1, 0, 1, num];
                        return [1, 0, 1, num / 2];
                    }
                    return [1, 0];
                },
            },
        },
    },
    zshy_shizhan: {//势斩
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filterTarget(card, player, target) {
            return target != player && target.canUse('juedou', player) && target.hp <= player.hp;
        },
        async content(event, trigger, player) {
            if (!event.target?.isIn()) return;
            await event.target.useCard({ name: 'juedou', isCard: true }, player, 'noai');
        },
        ai: {
            order: 6,
            result: {
                player(player, target) {
                    if (!target) return 0;
                    // 实际是目标对自己使用决斗；交给本体评估响应、免伤和卖血收益。
                    const score = get.effect(player, { name: 'juedou', isCard: true }, target, player);
                    // 将净收益转换成发动意愿，不把带态度的总分再次作为基础收益加权。
                    return score > 0 ? 1 : score < 0 ? -1 : 0;
                },
            },
        },
    },

};
const 帷幄千里 = {
    //墟诸葛亮
    zshy_guanxing: {//观星
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZjiangweiSHZL: 'zshy_guanxing_zshy_AAZZjiangweiSHZL',
        },
        trigger: {
            global: 'phaseZhunbeiBegin',
        },
        forced: true,
        async content(event, trigger, player) {
            await player.chooseToGuanxing(7);
            await player.chooseDrawRecover(true);
        },
        group: ['zshy_guanxing_Usecard'],
        subSkill: {
            Usecard: {
                audio: 'zshy_guanxing',
                enable: ['chooseToUse', 'chooseToRespond'],
                delay: false,
                direct: true,
                forced: true,
                charlotte: true,
                mark: true,
                hiddenCard(player, name) {
                    if (['wuxie'].includes(name)) return false;
                    if (lib.inpile.includes(name)) return true;
                },
                filter(event, player, card) {
                    if (event.responded || event.zshy_guanxing_Usecard) return false;
                    for (var i of lib.inpile) {
                        if (event.filterCard(get.autoViewAs({ name: i }, 'unsure'), player, event)) return true;
                    }
                    return false;
                },
                async content(event, trigger, player) {
                    var evt = event.getParent(2);
                    evt.set('zshy_guanxing_Usecard', true);
                    var cards = get.cards(7);
                    for (var i = cards.length - 1; i >= 0; i--) {
                        ui.cardPile.insertBefore(cards[i].fix(), ui.cardPile.firstChild);
                    }
                    const result = await player.chooseButton(['观星：请选择要' + (evt.name == 'chooseToUse' ? '使用' : '打出') + '的牌', cards]).set('filterButton', function (button) {
                        return _status.event.cards.includes(button.link);
                    }).set('cards', cards.filter(function (card) {
                        return evt.filterCard(card, evt.player, evt);
                    })).set('ai', function (button) {
                        var evt = _status.event.getParent(3);
                        if (evt && evt.ai) {
                            var tmp = _status.event;
                            _status.event = evt;
                            var result = (evt.ai || event.ai1)(button.link, _status.event.player, evt);
                            _status.event = tmp;
                            return result;
                        }
                        return 1;
                    }).forResult();
                    if (result.bool && result.links && result.links.length) {
                        var card = result.links[0], name = card.name;
                        if (evt.name == 'chooseToUse') {
                            game.broadcastAll(function (result, name) {
                                lib.skill.zshy_guanxing_backup.viewAs = { name: name, cards: [result], isCard: true };
                            }, card, name);
                            evt.set('_backupevent', 'zshy_guanxing_backup');
                            evt.set('openskilldialog', '观星：请选择' + get.translation(card) + '的目标');
                            evt.backup('zshy_guanxing_backup');
                            player.logSkill('zshy_guanxing_Usecard');
                        }
                        else {
                            delete evt.result.skill;
                            delete evt.result.used;
                            evt.result.card = get.autoViewAs(result.links[0]);
                            evt.result.cards = [result.links[0]];
                            evt.redo();
                            return;
                        }
                    }
                    evt.goto(0);
                },
                ai: {
                    order: 9,
                    respondSha: true,
                    respondShan: true,
                    skillTagFilter(player) {
                        return true;
                    },
                    result: {
                        player(player) {
                            if (_status.event.type == 'dying') {
                                return get.attitude(player, _status.event.dying);
                            }
                            return 1;
                        },
                    },
                },
            },
            backup: {
                sub: true,
                selectCard: -1,
                filterCard() {
                    return false;
                },
                async precontent(event, trigger, player) {
                    delete event.result.skill;
                    var name = event.result.card.name, cards = event.result.card.cards.slice(0);
                    event.result.cards = cards;
                    var rcard = cards[0], card;
                    if (rcard.name == name) card = get.autoViewAs(rcard);
                    else card = get.autoViewAs({ name, isCard: true });
                    event.result.card = card;
                },
            },
        },
    },
    zshy_kongcheng: {//空城
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        locked: true,
        filter(event, player) {
            return game.hasPlayer(function (current) {
                return player.inRange(current) && player.countCards('he') > 0;
            });
        },
        filterCard(card) {
            return true;
        },
        position: 'he',
        selectCard(event, player, target) {
            return [1, Infinity];
        },
        complexCard: true,
        complexSelect: true,
        filterTarget(card, player, target) {
            return player.inRange(target);
        },
        prompt2() {
            return '弃置任意张牌并对攻击范围内的一名其他角色造成等量点伤害';
        },
        check(card) {
            let player = _status.event.player;
            if (game.hasPlayer(function (current) {
                return player.inRange(current) && get.damageEffect(current, player, player) > 0;
            })) return 0;
            switch (ui.selected.cards.length) {
                case 0: return 7.5 - get.value(card);
                case 1: return 6 - get.value(card);
                case 2: return 5 - get.value(card);
                default: return 0;
            }
        },
        async content(event, trigger, player) {
            await event.target.damage(event.cards.length, 'nocard');
        },
        mod: {
            targetEnabled(card, player, target) {
                if (get.name(card) == 'sha' || get.name(card) == 'juedou') return false;
            },
            targetEnabled2(card, player, target) {
                if (get.name(card) == 'sha' || get.name(card) == 'juedou') return false;
            },
        },
        ai: {
            damage: true,
            order() {
                return [1, 2, 3].randomGet();
            },
            result: {
                target(player, target) {
                    return get.damageEffect(target, player);
                },
            },
            tag: {
                damage: 1,
            },
        },
    },

    //墟周瑜
    zshy_yingzi: {//英姿
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZsunceSHZL: 'zshy_yingzi_zshy_AAZZsunceSHZL',
            zshy_AAZZsunyiJMGX: 'zshy_yingzi_zshy_AAZZsunyiJMGX',
        },
        trigger: {
            global: ['phaseZhunbeiBegin'],
        },
        forced: true,
        preHidden: true,
        async content(event, trigger, player) {
            await player.changeHujia();
            if (trigger.player == player) {
                await player.chooseDrawRecover(player.maxHp, true);
            };
        },
        mod: {
            maxHandcard(player, num) {
                return num + player.maxHp;
            },
        },
        ai: {
            threaten: 1.5,
        },
        subSkill: {
            zshy_AAZZsunyiJMGX: { audio: 'ext:诸神寰宇/audio/character:2' },
        },
    },
    zshy_fanjian: {//反间
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['phaseUse'],
        filterTarget(card, player, target) {
            return player != target && target.countCards('he') > 0;
        },
        async content(event, trigger, player) {
            await Promise.all(event.next);
            event.videoId = lib.status.videoId++;
            if (player.isUnderControl()) game.swapPlayerAuto(player);
            function chooseOneSuitCard(player, target, force = false, limit, str = '请选择一个花色的牌', ai = { bool: false }) {
                const { promise, resolve } = Promise.withResolvers();
                const event = _status.event;
                event.selectedCards = [];
                event.selectedButtons = [];
                //对手牌按花色分类
                let suitCards = Object.groupBy(target.getCards('he'), c => get.suit(c, target));
                suitCards.heart ??= [];
                suitCards.diamond ??= [];
                suitCards.spade ??= [];
                suitCards.club ??= [];
                let dialog = (event.dialog = ui.create.dialog());
                dialog.classList.add('fullheight');
                event.control_ok = ui.create.control('ok', link => {
                    _status.imchoosing = false;
                    event.dialog.close();
                    event.control_ok?.close();
                    event.control_cancel?.close();
                    event._result = {
                        bool: true,
                        cards: event.selectedCards,
                    };
                    resolve(event._result);
                    game.resume();
                });
                event.control_ok.classList.add('disabled');
                //如果是非强制的，才创建取消按钮
                if (!force) {
                    event.control_cancel = ui.create.control('cancel', link => {
                        _status.imchoosing = false;
                        event.dialog.close();
                        event.control_ok?.close();
                        event.control_cancel?.close();
                        event._result = {
                            bool: false,
                        };
                        resolve(event._result);
                        game.resume();
                    });
                }
                event.switchToAuto = function () {
                    _status.imchoosing = false;
                    event.dialog?.close();
                    event.control_ok?.close();
                    event.control_cancel?.close();
                    event._result = ai();
                    resolve(event._result);
                    game.resume();
                };
                dialog.addNewRow(str);
                let keys = Object.keys(suitCards).sort((a, b) => {
                    let arr = ['spade', 'heart', 'club', 'diamond', 'none'];
                    return arr.indexOf(a) - arr.indexOf(b);
                });
                //添加框
                while (keys.length) {
                    let key1 = keys.shift();
                    let cards1 = suitCards[key1];
                    let key2 = keys.shift();
                    let cards2 = suitCards[key2];
                    //点击容器的回调
                    /**@type {Row_Item_Option['clickItemContainer']} */
                    const clickItemContainer = function (container, item, allContainer) {
                        if (!item?.length || item.some(card => !lib.filter.cardDiscardable(card, player, event.name))) return;
                        if (event.selectedButtons.includes(container)) {
                            container.classList.remove('selected');
                            event.selectedButtons.remove(container);
                            event.selectedCards.removeArray(item);
                        } else {
                            if (event.selectedButtons.length >= limit) {
                                let precontainer = event.selectedButtons[0];
                                precontainer.classList.remove('selected');
                                event.selectedButtons.remove(precontainer);
                                let suit = get.suit(event.selectedCards[0], target),
                                    cards = target.getCards('he', { suit: suit });
                                event.selectedCards.removeArray(cards);
                            }
                            container.classList.add('selected');
                            event.selectedButtons.add(container);
                            event.selectedCards.addArray(item);
                        }
                        event.control_ok.classList[event.selectedButtons.length === limit ? 'remove' : 'add']('disabled');
                    };
                    //给框加封条，显示xxx牌多少张
                    function createCustom(suit, count) {
                        return function (itemContainer) {
                            function formatStr(str) {
                                return str.replace(/[♥︎♦︎]/g, '<span style="color: red; ">$&</span>');
                            }
                            let div = ui.create.div(itemContainer);
                            if (count) {
                                div.innerHTML = formatStr(`${get.translation(suit)}牌${count}张`);
                            } else {
                                div.innerHTML = formatStr(`没有${get.translation(suit)}牌`);
                            }
                            div.css({
                                position: 'absolute',
                                width: '100%',
                                bottom: '1%',
                                height: '35%',
                                background: '#352929bf',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontSize: '1.2em',
                                zIndex: '2',
                            });
                        };
                    }
                    //框的样式，不要太宽，高度最小也要100px，防止空框没有高度
                    /**@type {Row_Item_Option['itemContainerCss']} */
                    let itemContainerCss = {
                        border: 'solid #c6b3b3 2px',
                        minHeight: '100px',
                    };
                    if (key2) {
                        dialog.addNewRow(
                            {
                                item: cards1,
                                ItemNoclick: true, //卡牌不需要被点击
                                clickItemContainer,
                                custom: createCustom(key1, cards1.length), //添加封条
                                itemContainerCss,
                            },
                            {
                                item: cards2,
                                ItemNoclick: true, //卡牌不需要被点击
                                clickItemContainer,
                                custom: createCustom(key2, cards2.length),
                                itemContainerCss,
                            }
                        );
                    } else {
                        dialog.addNewRow({
                            item: cards1,
                            ItemNoclick: true, //卡牌不需要被点击
                            clickItemContainer,
                            custom: createCustom(key1, cards1.length),
                            itemContainerCss,
                        });
                    }
                }
                game.pause();
                dialog.open();
                _status.imchoosing = true;
                return promise;
            };
            let next2;
            let ai2 = function () {
                let list = lib.suits.slice().filter(i => event.target.hasCard({ suit: i }, 'he'));
                let getv = cards => cards.map(i => get.value(i)).reduce((p, c) => p + c, 0);
                return {
                    bool: true,
                    cards: event.target.getCards('he', {
                        suit: list.sort((a, b) => {
                            return getv(event.target.getCards('he', { suit: b })) - getv(event.target.getCards('he', { suit: a }));
                        })[0],
                    }),
                };
            };
            const str1 = `请选择获得的花色牌，然后对${get.translation(event.target)}造成1点火焰伤害`;
            if (event.isMine()) {
                next2 = chooseOneSuitCard(player, event.target, true, 1, str1, ai2);
            } else if (player.isOnline()) {
                let { promise, resolve } = Promise.withResolvers();
                player.send(chooseOneSuitCard, player, event.target, true, 1, str1, ai2);
                player.wait(result => {
                    if (result == 'ai') result = ai2();
                    resolve(result);
                });
                next2 = promise;
            } else next2 = Promise.resolve(ai2());
            const result = await next2;
            if (!result) {
                return;
            };
            let cards = result.cards.slice().filter(card => lib.filter.canBeGained(card, player, event.target));
            if (cards.length) {
                await player.gain(cards, 'notBySelf');
            }
            game.delay();
            let list = [];
            for (const i of event.target.getCards('he')) {
                if (!list.includes(get.suit(i))) {
                    list.add(get.suit(i));
                }
            };
            if (list.length < 2) {
                player.tempBanSkill('zshy_fanjian');
            };
            await event.target.damage(cards.length, 'fire');
        },
        ai: {
            order: 10,
            threaten: 2,
            result: {
                target(player, target) {
                    return -target.countCards('he');
                }
            },
        },
    },

    //墟陆逊
    zshy_qianxun: {//谦逊
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            target: 'useCardToTarget',
            player: ['addJudgeBefore'],
        },
        forced: true,
        priority: 15,
        check(event, player) {
            return event.name == 'addJudge' || get.effect(event.target, event.card, event.player, player) < 0;
        },
        filter(event, player) {
            return get.name(event.card) == 'shunshou' || get.type(event.card) == 'delay';
        },
        async content(event, trigger, player) {
            if (trigger.name == 'addJudge') {
                trigger.cancel();
            }
            else trigger.getParent().targets.remove(player);
            if (!player.countCards('hes')) return;
            const result = await player.chooseCard('hes', '是否重铸任意张牌？', [1, Infinity]).set('ai', card => {
                if (card.name == 'tao' || card.name == 'jiu') return false;
                return 7 - get.value(card);
            }).forResult();
            if (result.bool) await player.recast(result.cards);
        },
        ai: {
            effect: {
                target(card, player, target, current) {
                    if (card.name == 'shunshou' || get.type(card) == 'delay') return 'zeroplayertarget';
                },
            },
        },
        group: ['zshy_qianxun_sub1', 'zshy_qianxun_linked'],
        subSkill: {
            sub1: {
                audio: 'zshy_qianxun',
                init(player) {
                    if (!player.storage.zshy_qianxun_sub2) player.storage.zshy_qianxun_sub2 = [];
                },
                trigger: {
                    target: 'useCardToBegin',
                    player: 'judgeEnd',
                },
                prompt(event, player) {
                    return '你可以将所有手牌置于你的武将牌上，若如此做，此回合结束时，你获得你武将牌上的所有牌';
                },
                filter(event, player) {
                    if (player.countCards('h') == 0) return false;
                    if (event.name == 'judge') {
                        // 延时类锦囊：判定阶段结束、判定生效（judge != 0）时触发
                        if (event.parent?.name != 'phaseJudge') return false;
                        return event.result && event.result.judge != 0;
                    }
                    return !!(event.card && get.type(event.card) == 'trick' && event.player != player);
                },
                async content(event, trigger, player) {
                    player.storage.zshy_qianxun_sub2 = player.storage.zshy_qianxun_sub2.concat(player.getCards('h'));
                    game.addVideo('storage', player, ['zshy_qianxun_sub2', get.cardsInfo(player.storage.zshy_qianxun_sub2), 'cards']);
                    await player.lose(player.getCards('h'), ui.special, 'toStorage');
                    player.addSkill('zshy_qianxun_sub2');
                },
                ai: {
                    effect(card, player, target) {
                        if (!target.hasFriend()) return;
                        if (player == target) return;
                        var type = get.type(card);
                        var nh = target.countCards();
                        if (type == 'trick') {
                            if (!get.tag(card, 'multitarget') || get.info(card).singleCard) {
                                if (get.tag(card, 'damage')) {
                                    if (nh < 3 || target.hp <= 2) return 0.8;
                                }
                                return [1, nh];
                            }
                        }
                        else if (type == 'delay') {
                            return [0.5, 0.5];
                        }
                    },
                },
            },
            sub2: {
                audio: 'zshy_qianxun',
                trigger: { global: 'phaseEnd' },
                forced: true,
                audio: false,
                filter(event, player) {
                    return !!(player.storage.zshy_qianxun_sub2 && player.storage.zshy_qianxun_sub2.length);
                },
                async content(event, trigger, player) {
                    await player.gain(player.storage.zshy_qianxun_sub2, 'fromStorage', 'draw');
                    player.storage.zshy_qianxun_sub2.length = 0;
                    player.removeSkill('zshy_qianxun_sub2');
                    game.addVideo('storage', player, ['zshy_qianxun_sub2', get.cardsInfo(player.storage.zshy_qianxun_sub2), 'cards']);
                },
                mark: true,
                intro: {
                    content: 'cardCount',
                    onunmark(storage, player) {
                        if (storage && storage.length) {
                            player.$throw(storage, 1000);
                            game.cardsDiscard(storage);
                            game.log(storage, '被置入了弃牌堆');
                            player.storage.zshy_qianxun_sub2.length = 0;
                        }
                    },
                }
            },
            linked: {
                audio: 'zshy_qianxun',
                trigger: {
                    player: 'linkBegin',
                },
                direct: true,
                filter(event, player) {
                    return !player.isLinked();
                },
                async content(event, trigger, player) {
                    trigger.cancel();
                    if (!player.countCards('hes')) return;
                    const result = await player.chooseCard('hes', '是否重铸任意张牌？', [1, Infinity]).set('ai', card => {
                        if (card.name == 'tao' || card.name == 'jiu') return false;
                        return 7 - get.value(card);
                    }).forResult();
                    if (result.bool) {
                        player.logSkill('zshy_qianxun');
                        await player.recast(result.cards);
                    }
                },
            },
        },
    },
    zshy_lianying: {//连营
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'loseAfter',
            global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
        },
        direct: true,
        filter(event, player) {
            return player.countCards('h') == 0;
        },
        prompt2(player) {
            return '请选择任意名角色，令其摸同等其体力上限张牌。';
        },
        async content(event, trigger, player) {
            const result = await player.chooseTarget(get.prompt('zshy_lianying'), '令至多' + player.maxHp + '名角色摸同等其体力上限张牌', [1, player.maxHp]).set('ai', target => {
                if (player == target) return get.attitude(player, target) + 10;
                return get.attitude(player, target);
            }).forResult();
            if (!result.bool) return;
            player.logSkill('zshy_lianying', result.targets);
            for (const target of result.targets.slice().sortBySeat()) {
                await target.draw(target.maxHp);
            }
        },
        mod: {
            cardUsableTarget(card, player, target) {
                if (target.isLinked()) return true;
            },
            targetInRange(card, player, target) {
                if (target.isLinked()) return true;
            },
        },
        ai: {
            threaten: 0.8,
            effect: {
                target(card) {
                    if (card.name == 'guohe' || card.name == 'liuxinghuoyu') return 0.5;
                },
            },
            noh: true,
        },
        group: ['zshy_lianying_sub1', 'zshy_lianying_sub2'],
        subSkill: {
            sub1: {
                audio: 'zshy_lianying',
                trigger: {
                    player: 'phaseUseBegin',
                },
                direct: true,
                sourceSkill: 'zshy_lianying',
                async content(event, trigger, player) {
                    const result = await player.chooseTarget(get.prompt('zshy_lianying'), '请选择至多' + player.maxHp + '名角色横置', [1, player.maxHp])
                        .set('ai', function (target) {
                            var player = _status.event.player, att = get.attitude(player, target);
                            if (!target.isLinked()) return get.damageEffect(target, player, player);
                            return att > 0;
                        }).forResult();
                    if (!result.bool || !result.targets) return;
                    player.logSkill('zshy_lianying');
                    const targets = result.targets.slice().sortBySeat();
                    player.line(targets);
                    for (const target of targets) await target.link();
                },
            },
            sub2: {
                sub: true,
                audio: 'zshy_lianying',
                trigger: {
                    source: 'damageBegin',
                },
                forced: true,
                popup: false,
                direct: true,
                filter(event, player) {
                    return event.nature && event.player.isLinked();
                },
                async content(event, trigger, player) {
                    player.logSkill('zshy_lianying_sub2', trigger.player);
                    trigger.num++;
                },
            },
        }
    },

    //墟华佗
    zshy_jijiu: {//急救
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'chooseToUse',
        locked: false,
        viewAsFilter(player) {
            return player.countCards('hes') > 0;
        },
        filterCard(card) {
            return true;
        },
        position: 'hes',
        viewAs: { name: 'tao' },
        prompt: '将一张牌当桃使用',
        check(card) {
            return 15 - get.value(card);
        },
        mod: {
            aiValue(player, card, num) {
                if (get.name(card) != 'tao') return;
                const cards = player.getCards('hs', card => get.name(card) == 'tao');
                cards.sort((a, b) => (get.name(a) == 'tao' ? 1 : 2) - (get.name(b) == 'tao' ? 1 : 2));
                var geti = () => {
                    if (cards.includes(card)) cards.indexOf(card);
                    return cards.length;
                };
                return Math.max(num, [6.5, 4, 3, 2][Math.min(geti(), 2)]);
            },
            aiUseful() {
                return lib.skill.kanpo.mod.aiValue.apply(this, arguments);
            },
        },
        ai: {
            threaten: 6,
        },
        group: ['zshy_jijiu_nodie'],
        subSkill: {
            nodie: {
                audio: 'zshy_jijiu',
                trigger: {
                    global: ['dieBefore'],
                },
                prompt2(event, player) {
                    return '是否令' + get.translation(event.player) + '减少1点体力上限，然后回复至1点体力';
                },
                check(event, player) {
                    return get.attitude(player, event.player) > 0;
                },
                filter(event, player) {
                    return event.player.maxHp > 1;
                },
                async content(event, trigger, player) {
                    trigger.cancel();
                    await trigger.player.loseMaxHp();
                    await trigger.player.recoverTo(1);
                },
            },
        },
    },
    zshy_qingnang: {//青囊
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filterCard: true,
        position: 'hes',
        check(card) {
            var player = _status.event.player;
            if (
                game.countPlayer(function (current) {
                    return get.recoverEffect(current, player, player) > 0 && get.attitude(player, current) > 2;
                }) > 1 &&
                get.color(card) == 'black' &&
                player.countCards('he', { color: 'red' }) > 0
            )
                return 3 - get.value(card);
            return 9 - get.value(card);
        },
        filterTarget(card, player, target) {
            if (target.hp >= target.maxHp || target.hasSkill('zshy_qingnang_off')) return false;
            return true;
        },
        async content(event, trigger, player) {
            const { cards, target } = event;
            target.addTempSkill('zshy_qingnang_off');
            if (get.color(cards[0]) == 'black') player.tempBanSkill('zshy_qingnang');
            await target.recover(target.maxHp - target.hp);
        },
        ai: {
            order: 11,
            result: {
                target(player, target) {
                    if (target.hp == 1) return 11;
                    if (player == target && player.countCards('h') > player.hp) return 11;
                    return 2;
                },
            },
            threaten: 6,
        },
        group: ['zshy_qingnang_recover'],
        subSkill: {
            off: {
                sub: true,
            },
            recover: {
                audio: 'zshy_qingnang',
                trigger: {
                    player: 'useCard',
                },
                forced: true,
                silent: true,
                popup: false,
                firstDo: true,
                filter(event, player, card) {
                    return event.card && get.name(event.card) == 'tao';
                },
                async content(event, trigger, player) {
                    trigger.baseDamage++;
                },
                ai: {
                    skillTagFilter(player, arg, card) {
                        return arg.card.name == 'tao';
                    },
                },
            },
        },
    },

    //墟司马懿
    zshy_guicai: {//鬼才
        audio: 'ext:诸神寰宇/audio/character:4',
        audioname2: {
            zshy_AAZZshensimayiSHZL: 'zshy_guicai_zshy_AAZZshensimayiSHZL',
        },
        trigger: {
            global: 'judge',
        },
        filter(event, player) {
            return player.countCards('hes') > 0;
        },
        async content(event, trigger, player) {
            await player.draw();
            const result = await player.chooseCard(get.translation(trigger.player) + '的' + (trigger.judgestr || '') + '判定为' +
                get.translation(trigger.player.judging[0]) + '，' + get.prompt('zshy_guicai'), 'he').set('ai', function (card) {
                    var trigger = _status.event.getTrigger();
                    var player = _status.event.player;
                    var judging = _status.event.judging;
                    var result = trigger.judge(card) - trigger.judge(judging);
                    var attitude = ai.get.attitude(player, trigger.player);
                    if (attitude == 0 || result == 0) return 0;
                    if (attitude > 0) {
                        return result - ai.get.value(card) / 2;
                    }
                    else {
                        return -result - ai.get.value(card) / 2;
                    }
                }).set('judging', trigger.player.judging[0]).forResult();
            if (result && result.bool) {
                await player.respond(result.cards, 'highlight');
                await player.logSkill('zshy_guicai');
                if (trigger.player.judging[0].clone) {
                    await trigger.player.judging[0].clone.classList.remove('thrownhighlight');
                    game.broadcast(function (card) {
                        if (card.clone) {
                            card.clone.classList.remove('thrownhighlight');
                        }
                    }, trigger.player.judging[0]);
                    game.addVideo('deletenode', player, get.cardsInfo([trigger.player.judging[0].clone]));
                }
                ui.discardPile.appendChild(trigger.player.judging[0]);
                trigger.player.judging[0] = result.cards[0];
                if (!get.owner(result.cards[0], 'judge')) {
                    trigger.position.appendChild(result.cards[0]);
                }
                game.log(trigger.player, '的判定牌改为', result.cards[0]);
                game.delay(2);
            };
        },
        ai: {
            tag: {
                rejudge: 1,
            },
        },
        subSkill: {
            zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:2' },
        }
    },
    zshy_fankui: {//反馈
        audio: 'ext:诸神寰宇/audio/character:4',
        trigger: {
            player: 'damageEnd',
        },
        frequent: true,
        async content(event, trigger, player) {
            if (trigger.source && trigger.source != player && trigger.source.countGainableCards(player, 'hej') > 0) {
                let num = 0;
                if (trigger.source.countCards('h')) num++;
                if (trigger.source.countCards('e')) num++;
                if (trigger.source.countCards('j')) num++;
                if (num) {
                    await player.gainPlayerCard(trigger.source, [1, num], 'hej', true).set('filterButton', function (button) {
                        for (var i = 0; i < ui.selected.buttons.length; i++) {
                            if (get.position(button.link) == get.position(ui.selected.buttons[i].link)) return false;
                        }
                        return true;
                    }).set('prompt', `反馈：每个区域至多选择一张牌`);
                }
            }
            const result = await player.judge(function (card) {
                if (get.color(card) != 'red') return 1;
                return -1;
            }).forResult();
            if (result && result.color != 'red') {
                await player.recover();
            };
        },
        getIndex(event, player) {
            return event.num;
        },
        ai: {
            effect: {
                target(card, player, target) {
                    if (player.countCards('he') > 1 && get.tag(card, 'damage')) {
                        if (player.hasSkill('jueqing')) return [1, -1.5];
                        if (ai.get.attitude(target, player) < 0) return [1, 1];
                    }
                },
            },
        },
    },

    //墟郭嘉
    zshy_tiandu: {//天妒
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZxizhicaiJMGX: 'zshy_tiandu_zshy_AAZZxizhicaiJMGX',
        },
        trigger: {
            player: 'phaseJudgeBefore',
        },
        forced: true,
        async content(event, trigger, player) {
            await player.damage(1, 'thunder', 'nosource');
        },
        group: 'zshy_tiandu_sub1',
        subSkill: {
            sub1: {
                audio: 'zshy_tiandu',
                trigger: {
                    player: 'judgeEnd',
                },
                filter(event, player) {
                    if (get.owner(event.result.card)) {
                        return false;
                    }
                    if (event.nogain && event.nogain(event.result.card)) {
                        return false;
                    }
                    return true;
                },
                forced: true,
                async content(event, trigger, player) {
                    await player.gain(trigger.result.card, 'gain2');
                    if (get.color(trigger.result.card) == 'red') {
                        await player.recover();
                    }
                    if (get.suit(trigger.result.card) == 'heart' && game.hasPlayer(current => current != player && current.isAlive())) {
                        // 点数分档：2~9 打 2 点，A/10/J/Q/K 仍打 1 点（用户定稿）
                        const judgeNumber = get.number(trigger.result.card);
                        const thunderNum = judgeNumber >= 2 && judgeNumber <= 9 ? 2 : 1;
                        const chooseResult = await player.chooseTarget('〖天妒〗：令一名其他角色受到' + thunderNum + '点无来源的雷电伤害', true, (card, player2, target) => target != player2 && target.isAlive())
                            .set('ai', target => {
                                let effect = get.damageEffect(target, player, player, 'thunder');
                                // 〖先辅〗对象受伤会让墟戏志才同步受伤，评分时扣掉
                                if ((player.storage.zshy_xianfu_hp || []).includes(target)) effect -= 5;
                                return effect * thunderNum;
                            })
                            .forResult();
                        if (chooseResult?.bool && chooseResult?.targets?.length) {
                            const target = chooseResult.targets[0];
                            player.line(target, 'thunder');
                            await target.damage(thunderNum, 'thunder', 'nosource');
                        }
                    }
                },
            },
        },
    },
    zshy_yiji: {//遗计
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'damageAfter',
        },
        frequent: true,
        filter(event, player) {
            return (event.num > 0)
        },
        prompt2: '是否摸两张牌，然后将任意张手牌交给其他角色',
        async content(event, trigger, player) {
            let result;
            event.count = 1;
            while (player.isIn()) {
                await player.draw(2);
                event.given = 0;
                while (player.isIn()) {
                    result = await player.chooseCardTarget({
                        filterCard: true,
                        selectCard: [1, Infinity],
                        filterTarget(card, player, target) {
                            return player != target;
                        },
                        ai1(card) {
                            if (ui.selected.cards.length > 0) return -1;
                            if (card.name == 'du') return 20;
                            return (_status.event.player.countCards('h') - _status.event.player.hp);
                        },
                        ai2(target) {
                            var att = get.attitude(_status.event.player, target);
                            if (ui.selected.cards.length && ui.selected.cards[0].name == 'du') {
                                if (target.hasSkillTag('nodu')) return 0;
                                return 1 - att;
                            }
                            return att - 4;
                        },
                        prompt: '请选择要交给其他角色的牌'
                    }).forResult();
                    if (!result.bool || !result.cards?.length || !result.targets?.length) break;
                    player.line(result.targets, 'green');
                    await result.targets[0].gain(result.cards, player, 'giveAuto');
                    event.given += result.cards.length;
                    if (event.given >= 2) break;
                    event.temp = result.targets[0];
                }
                if (event.count >= (trigger.num || 1) || !player.isIn()) return;
                delete event.temp;
                event.count++;
                result = await player.chooseBool(get.prompt2(event.name)).set('frequentSkill', event.name).forResult();
                if (!result.bool) return;
                player.logSkill(event.name);
            }
        },
        ai: {
            maixie: true,
            maixie_hp: true,
            result: {
                effect(card, player, target) {
                    if (get.tag(card, 'damage')) {
                        if (player.hasSkillTag('jueqing', false, target)) return [1, -2];
                        if (!target.hasFriend()) return;
                        var num = 1;
                        if (get.attitude(player, target) > 0) {
                            if (player.needsToDiscard()) {
                                num = 0.7;
                            }
                            else {
                                num = 0.5;
                            }
                        }
                        if (player.hp >= 4) return [1, num * 2];
                        if (target.hp == 3) return [1, num * 1.5];
                        if (target.hp == 2) return [1, num * 0.5];
                    }
                },
            },
            threaten: 0.6,
        },
        group: ['zshy_yiji_yice'],
        subSkill: {
            yice: {
                audio: 'zshy_yiji',
                trigger: {
                    player: 'damageAfter',
                },
                lastDo: true,
                direct: true,
                filter(event, player) {
                    return event.num > 0;
                },
                async content(event, trigger, player) {
                    const result = await player
                        .judge(function (card) {
                            if (get.color(card) != 'black') return 1;
                            return -1;
                        })
                        .set('judge2', function (result) {
                            return result.bool == true ? true : false;
                        }).forResult();
                    if (result?.color != 'black') {
                        await player.recover();
                    };
                },
                getIndex(event, player) {
                    return event.num;
                },
                ai: {
                    threaten: 0.8,
                },
            },
        },
    },

};
const 巾帼红颜 = {
    zshy_jizhi: {//集智
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZshensimayiSHZL: 'zshy_jizhi_zshy_AAZZshensimayiSHZL',
            zshy_AAZZlukangSHZL: 'zshy_jizhi_zshy_AAZZlukangSHZL',
        },
        trigger: {
            player: ['useCard', 'respond'],
        },
        locked: true,
        forced: true,
        filter(event, player) {
            return get.type(event.card, 'trick') == 'trick' || get.type(event.card, 'delay') == 'delay';
        },
        async content(event, trigger, player) {
            await player.draw();
            await player.recover();
        },
        ai: {
            threaten: 1.4,
            noautowuxie: true,
        },
        group: ['zshy_jizhi_sub1', 'zshy_jizhi_sub2', 'zshy_jizhi_sub3'],
        subSkill: {
            zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:2' },
            zshy_AAZZlukangSHZL: { audio: 'ext:诸神寰宇/audio/character:2' },
            sub1: {
                audio: 'zshy_jizhi',
                trigger: {
                    global: 'useCardAfter',
                },
                locked: true,
                forced: true,
                filter(event, player) {
                    return get.name(event.card) == 'wuxie' && event.player != player && get.itemtype(event.cards) == 'cards' && get.position(event.cards[0]) == 'd';
                },
                check(event, player) {
                    return get.attitude(player, event.player) > 2;
                },
                async content(event, trigger, player) {
                    await player.gain(trigger.cards, 'gain2');
                },
            },
            sub2: {
                audio: 'zshy_jizhi',
                trigger: {
                    player: 'judgeEnd',
                },
                locked: true,
                forced: true,
                filter(event, player) {
                    return get.type(event.result.card, 'trick') == 'trick' || get.type(event.result.card, 'delay') == 'delay';
                },
                async content(event, trigger, player) {
                    await player.gain(trigger.result.card, 'gain2');
                },
            },
            sub3: {
                audio: 'zshy_jizhi',
                trigger: {
                    player: 'phaseBegin',
                },
                locked: true,
                forced: true,
                async content(event, trigger, player) {
                    const cardx = get.cardPile(card => get.type2(card) == 'trick');
                    await player.gain(cardx || get.cards()[0], 'gain2');
                },
            },
        }
    },
    zshy_qicai: {//奇才
        audio: 'zshy_jizhi',
        enable: 'phaseUse',
        filter(event, player) {
            return player.countCards('he', { type: 'equip' });
        },
        position: 'hes',
        filterCard(card) {
            return (get.type(card) == 'equip');
        },
        check(card) {
            return 7 - get.value(card);
        },
        prompt2: '重铸一张装备牌，然后从牌堆或弃牌堆中获得一张锦囊牌，最后回复1点体力',
        async content(event, trigger, player) {
            await player.recast(event.cards);
            const cardx = get.cardPile(card => get.type2(card) == 'trick');
            if (cardx) {
                await player.gain(cardx, 'gain2');
            }
            await player.recover();
        },
        mod: {
            targetInRange(card, player, target, now) {
                var type = get.type(card);
                if (type == 'trick' || type == 'delay') return true;
            },
            wuxieRespondable() {
                return false;
            },
        },
        ai: {
            forceYingbian: true,
            order: 4,
        },
        group: 'zshy_qicai_sub1',
        subSkill: {
            sub1: {
                trigger: {
                    player: 'phaseDiscardBegin',
                },
                forced: true,
                async content(event, trigger, player) {
                    player.logSkill('zshy_qicai');
                },
                mod: {
                    ignoredHandcard(card, player) {
                        if (get.type(card) != 'basic') {
                            return true;
                        }
                    },
                    cardDiscardable(card, player, name) {
                        if (name == 'phaseDiscard' && get.type(card) != 'basic') return false;
                    },
                },
            },
        }
    },

    zshy_guose: {//国色
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        discard: false,
        lose: false,
        filter(event, player) {
            return player.countCards('hes') > 0;
        },
        position: 'hes',
        filterCard: true,
        filterTarget(card, player, target) {
            if (target.hasJudge('lebu')) return true;
            return lib.filter.targetEnabled({ name: 'lebu' }, player, target);
        },
        check(card) {
            return 7 - get.value(card);
        },
        prompt: '出牌阶段，你可选择1项并在选择完成后回复1点体力或摸一张牌：①将一张牌当做【乐不思蜀】使用；②弃置一张牌并弃置场上的一张【乐不思蜀】',
        async content(event, trigger, player) {
            const { cards, target } = event;
            if (target.hasJudge('lebu')) {
                await player.discard(cards);
                const lebu = target.getJudge('lebu');
                if (lebu) await target.discard(lebu);
            } else {
                const next = player.useCard({ name: 'lebu' }, target, cards);
                next.audio = false;
                await next;
            }
            await player.chooseDrawRecover(true);
        },
        ai: {
            result: {
                target(player, target) {
                    if (target.hasJudge('lebu')) return -get.effect(target, { name: 'lebu' }, player, target);
                    return get.effect(target, { name: 'lebu' }, player, target);
                },
            },
            order: 9,
        },
        group: 'zshy_guose_sub1',
        subSkill: {
            sub1: {
                audio: 'zshy_guose',
                trigger: {
                    global: ['phaseUseSkipped', 'phaseUseCancelled'],
                },
                forced: true,
                locked: false,
                filter(event, player) {
                    return event.player != player;
                },
                async content(event, trigger, player) {
                    await player.chooseDrawRecover(true);
                },
            },
        }
    },
    zshy_liuli: {//流离
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            target: 'useCardToTarget',
        },
        filter(event, player) {
            if (get.name(event.card) != 'sha') return false;
            if (!player.countCards('hes')) return false;
            return game.hasPlayer(current => current != event.player && current != player && player.inRange(current) && lib.filter.targetEnabled({ name: 'sha' }, event.player, current));
        },
        async cost(event, trigger, player) {
            event.result = await player.chooseTarget(get.prompt('zshy_liuli'), '将此【杀】转移给攻击范围内的一名其他角色', (card, player, target) => {
                return target != player && target != trigger.player && player.inRange(target) && lib.filter.targetEnabled({ name: 'sha' }, trigger.player, target);
            }).set('ai', target => (target ? -get.attitude(player, target) : 0)).forResult();
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            const evt = trigger.getParent();
            evt.triggeredTargets2.remove(player);
            evt.targets.remove(player);
            evt.targets.push(target);
            if (!player.countCards('hes')) return;
            const result = await player.chooseCard('hes', '是否重铸一张牌？').set('ai', card => {
                if (card.name == 'tao' || card.name == 'jiu') return false;
                return 7 - get.value(card);
            }).forResult();
            if (result.bool) await player.recast(result.cards);
        },
        ai: {
            effect: {
                target(card, player, target) {
                    if (card.name != 'sha') return;
                    var min = 1;
                    var friend = ai.get.attitude(player, target) > 0;
                    var vcard = { name: 'shacopy', nature: card.nature, suit: card.suit };
                    var players = game.filterPlayer();
                    for (var i = 0; i < players.length; i++) {
                        if (player != players[i] &&
                            ai.get.attitude(target, players[i]) < 0 &&
                            target.canUse(card, players[i])) {
                            if (!friend) return 0;
                            if (ai.get.effect(players[i], vcard, player, player) > 0) {
                                if (!player.canUse(card, players[0])) {
                                    return [0, 0.1];
                                }
                                min = 0;
                            };
                        };
                    };
                    return min;
                },
            },
        },
    },

    zshy_luoshen: {//洛神
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['phaseZhunbeiBegin', 'damageEnd'],
        },
        locked: false,
        frequent: true,
        check() {
            return true;
        },
        prompt2: '进行判定并获得判定牌，若结果为黑色则你可以继续判定',
        async content(event, trigger, player) {
            while (true) {
                const result = await player.judge(card => (get.color(card) == 'black' ? 1 : -1)).forResult();
                if (!result?.card) return;
                const next = player.gain(result.card, 'gain2');
                next.gaintag.add('zshy_luoshen');
                await next;
                if (result.color != 'black') return;
                const again = await player.chooseBool('是否再次发动【洛神】？').set('frequentSkill', 'zshy_luoshen').set('ai', () => player.countCards('h') < player.getHandcardLimit() + 2).forResult();
                if (!again?.bool) return;
                player.logSkill('zshy_luoshen');
            }
        },
        mod: {
            ignoredHandcard(card, player) {
                if (card.hasGaintag('zshy_luoshen')) return true;
            },
            cardDiscardable(card, player, name) {
                if (name == 'phaseDiscard' && card.hasGaintag('zshy_luoshen')) return false;
            },
        },
        getIndex(event) {
            return event.num || 1;
        },
    },
    zshy_qingguo: {//倾国
        audio: 'ext:诸神寰宇/audio/character:4',
        enable: ['chooseToRespond', 'chooseToUse'],
        filterCard(card) {
            return true;
        },
        position: 'hes',
        viewAs: {
            name: 'shan',
        },
        viewAsFilter(player) {
            return player.countCards('hes') > 0;
        },
        prompt: '将一张牌当闪打出',
        check() { return 1 },
        mod: {
            targetInRange(card, player, target, now) {
                if (get.color(card) == 'black') return true;
            },
            cardUsable(card) {
                if (get.color(card) == 'black') return Infinity;
            },
        },
        ai: {
            respondShan: true,
            skillTagFilter(player) {
                if (!player.countCards('hes')) return false;
            },
            effect: {
                target(card, player, target, current) {
                    if (get.tag(card, 'respondShan') && current < 0) return 0.6
                },
            },
            order(card, player) {
                if (_status.event && _status.event.name == 'chooseToUse') return 0;
                return 3;
            },
            basic: {
                useful: [7, 2],
                value: [7, 2],
            },
        },
        group: ['zshy_qingguo_shan'],
        subSkill: {
            shan: {
                audio: 'zshy_qingguo',
                trigger: {
                    player: ['useCard', 'respond'],
                },
                forced: true,
                locked: false,
                filter(event, player) {
                    return get.name(event.card) == 'shan' && player.isDamaged();
                },
                async content(event, trigger, player) {
                    await player.recover();
                },
            },
        },
    },

    //墟貂蝉
    zshy_lijian: {//离间
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filterTarget(card, player, target) {
            return target != player && !target.hasSkill('zshy_lijian_After');
        },
        selectTarget: [1, 2],
        multitarget: true,
        multiline: true,
        prompt: '出牌阶段，你可指定一到两名本回合未指定过的其他角色，选择一名角色则其失去1点体力并弃置两张牌，否则两名角色进行拼点（无牌则其摸一张牌），最后你回复1点体力或摸一张牌',
        async content(event, trigger, player) {
            const targets = event.targets.slice();
            targets[0].addTempSkill('zshy_lijian_After');
            if (targets.length == 1) {
                if (targets[0].isIn()) await targets[0].loseHp();
                if (targets[0].isIn() && targets[0].countDiscardableCards(targets[0], 'he')) await targets[0].chooseToDiscard('he', 2, true);
                await player.chooseDrawRecover(true);
                return;
            }
            targets[1].addTempSkill('zshy_lijian_After');
            if (!targets[0].countCards('h')) await targets[0].draw();
            if (!targets[1].countCards('h')) await targets[1].draw();
            const result = await targets[0].chooseToCompare(targets[1]).forResult();
            if (result.bool) {
                if (targets[1].isIn()) await targets[1].damage(targets[0]);
                if (targets[0].isIn() && targets[0].countDiscardableCards(targets[0], 'he')) await targets[0].chooseToDiscard('he', 2, true);
            }
            else if (!result.tie) {
                if (targets[0].isIn()) await targets[0].damage(targets[1]);
                if (targets[1].isIn() && targets[1].countDiscardableCards(targets[1], 'he')) await targets[1].chooseToDiscard('he', 2, true);
            }
            await player.chooseDrawRecover(true);
        },
        ai: {
            order: 9,
            expose: 0.6,
            threaten: 2.5,
            result: {
                target: -1,
            },
        },
        group: ['zshy_lijian_PhaseUse'],
        subSkill: {
            After: {
                charlotte: true,
                onremove: true,
            },
            PhaseUse: {
                trigger: {
                    global: 'phaseUseBegin',
                },
                direct: true,
                filter(event, player) {
                    return event.player != player;
                },
                async content(event, trigger, player) {
                    const str = `选择一名其他角色，令${get.translation(trigger.player)}本回合对其使用牌无距离与次数限制`;
                    const result = await player.chooseTarget(get.prompt(event.name), str, function (card, player, target) {
                        return target != trigger.player && target != player;
                    }).set('ai', function (target) {
                        return get.attitude(_status.event.player, target) < 0;
                    }).forResult();
                    const target = result?.targets?.[0];
                    if (target) {
                        player.logSkill('zshy_lijian', [trigger.player, target]);
                        trigger.player.addTempSkill('zshy_lijian_Usecard');
                        trigger.player.markAuto(['zshy_lijian_Usecard'], target);
                    }
                },
            },
            Usecard: {
                charlotte: true,
                onremove: true,
                mod: {
                    targetInRange(card, player, target) {
                        if (player.getStorage('zshy_lijian_Usecard').includes(target)) {
                            return true;
                        }
                    },
                    cardUsableTarget(card, player, target) {
                        if (player.getStorage('zshy_lijian_Usecard').includes(target)) {
                            return true;
                        }
                    },
                },
            },
        },
    },
    zshy_biyue: {//闭月
        audio: 'ext:诸神寰宇/audio/character:4',
        trigger: {
            player: ['phaseZhunbeiBegin', 'phaseJieshuBegin'],
        },
        frequent: true,
        check() {
            return true;
        },
        async content(event, trigger, player) {
            await player.recover();
            await player.draw(1 + player.countCards('e'));
        },
    },
    //墟孙尚香
    zshy_xiaoji: {//枭姬
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZsunshangxiangSP: 'zshy_xiaoji_zshy_AAZZsunshangxiangSP',
        },
        trigger: {
            player: 'loseEnd',
        },
        filter(event, player) {
            const parent = event.getParent();
            if (parent.name == 'useCard' || parent.name == 'replaceEquip') return false;
            for (var i = 0; i < event.cards.length; i++) {
                if (get.type(event.cards[i]) == 'equip') return true;
            }
            return false;
        },
        forced: true,
        prompt2(event, player) {
            return '回复1点体力或摸两张牌';
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(2, true);
        },
        getIndex(event, player) {
            var num = 0;
            for (var i = 0; i < event.cards.length; i++) {
                if (get.type(event.cards[i]) == 'equip') num++;
            };
            return num;
        },
        ai: {
            noe: true,
            reverseEquip: true,
            effect: {
                target(card, player, target, current) {
                    if (get.type(card) == 'equip') return [1, 3];
                },
            },
        },
        group: ['zshy_xiaoji_Equip'],
        subSkill: {
            zshy_AAZZsunshangxiangSP: { audio: 'ext:诸神寰宇/audio/character:2' },
            Equip: {
                audio: 'zshy_xiaoji',
                audioname2: {
                    zshy_AAZZsunshangxiangSP: 'zshy_xiaoji_zshy_AAZZsunshangxiangSP',
                },
                trigger: {
                    global: ['phaseZhunbeiBegin'],
                },
                forced: true,
                async content(event, trigger, player) {
                    const card = get.cardPile(function (card) {
                        return get.type(card) == 'equip' && player.canUse(card, player);
                    });
                    if (card) {
                        await player.gain(card, 'gain2');
                        await player.chooseToUse('枭姬：请使用一张牌');
                    }
                },
            },
        },
    },
    zshy_jieyin: {//结姻
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        lose: false,
        delay: false,
        discard: false,
        position: 'he',
        filterCard: true,
        filterTarget: true,
        filter(event, player) {
            return player.countCards('he');
        },
        check(card) {
            var player = _status.event.player;
            if (get.position(card) == 'e') {
                if (player.countCards('h', { type: 'equip' })) return 15 - get.value(card);
                return 10 - get.value(card);
            }
            return 7 - get.value(card);
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            const cards = event.cards[0];
            if (target != player) {
                await player.give(cards, target);
            }
            else {
                await player.recast(cards);
                await player.chooseDrawRecover(2, true);
            }
            await player.gainMaxHp();
            await target.gainMaxHp();
            await player.chooseDrawRecover(2, true);
            await target.chooseDrawRecover(2, true);
            await target.chooseToUse('结姻：请使用一张手牌');
        },
        ai: {
            order() {
                return [2, 4, 6, 8].randomGet();
            },
            result: {
                target(player, target) {
                    if (target != player) {
                        if (target.isDamaged()) return 3;
                        return 2;
                    }
                    return 0.5;
                },
            },
        },
    },

};
const SP系列 = {
    //墟SP关羽
    zshy_danji: {//单骑
        audio: 'ext:诸神寰宇/audio/character:2',
        skillAnimation: true,
        animationColor: 'water',
        trigger: {
            player: ['loseAfter', 'damageAfter', 'loseHpAfter', 'loseMaxHpAfter'],
            global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
        },
        forced: true,
        unique: true,
        juexingji: true,
        derivation: ['zshy_GYmashu', 'zshy_nuzhan'],
        filter(event, player) {
            var zhu = get.zhu(player);
            if (zhu && zhu.isZhu) {
                var name = zhu.name;
                while (name.indexOf('_') !== -1) {
                    name = name.slice(name.indexOf('_') + 1);
                }
                if (name.indexOf('liubei') === 0) return false;
            }
            return !player.storage.zshy_danji && player.countCards('h') > player.hp;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.chooseDrawRecover(2, true);
            player.addSkills(['zshy_GYmashu', 'zshy_nuzhan']);
        },
        ai: {
            maixie: true,
            skillTagFilter: (player, tag, arg) => {
                if (tag === 'maixie') {
                    if (player.hp < 2 || player.storage.zshy_danji || player.hasSkill('zshy_nuzhan') || player.countCards('h') !== player.hp) return false;
                    let zhu = get.zhu(player);
                    if (zhu && zhu.isZhu) {
                        let name = zhu.name;
                        while (name.indexOf('_') !== -1) {
                            name = name.slice(name.indexOf('_') + 1);
                        }
                        if (name.indexOf('liubei') === 0) return false;
                    }
                    return true;
                }
            },
            effect: {
                target: (card, player, target) => {
                    let hs = target.countCards('h');
                    if (target.hp < 3 || target.storage.zshy_danji || target.hasSkill('zshy_nuzhan') || hs > target.hp + 1) return;
                    let zhu = get.zhu(target);
                    if (zhu && zhu.isZhu) {
                        let name = zhu.name;
                        while (name.indexOf('_') !== -1) {
                            name = name.slice(name.indexOf('_') + 1);
                        }
                        if (name.indexOf('liubei') === 0) return;
                    }
                    if (get.tag(card, 'draw')) return 1.6;
                    if (get.tag(card, 'lose') || get.tag(card, 'discard')) return [1, -0.8];
                    if (hs === target.hp && get.tag(card, 'damage')) return [1, target.hp / 3];
                    if (hs > target.hp && target.hp > 3 && (card.name === 'shan' || card.name === 'wuxie')) return 'zeroplayertarget';
                },
            },
            combo: 'zshy_wusheng',
        },
    },
    zshy_GYmashu: {//马术
        mod: {
            globalFrom(from, to, distance) {
                return distance - Infinity;
            }
        }
    },
    zshy_nuzhan: {//怒斩
        audio: 'ext:诸神寰宇/audio/character:2',
        popup: false,
        silent: true,
        firstDo: true,
        trigger: { player: 'useCard1' },
        filter(event, player) {
            return event.card && get.name(event.card) == 'sha' && event.addCount !== false && event.cards && event.cards.length == 1 && get.type(event.cards[0], 'trick') == 'trick';
        },
        forced: true,
        async content(event, trigger, player) {
            trigger.addCount = false;
            if (player.stat[player.stat.length - 1].card.sha > 0) {
                player.stat[player.stat.length - 1].card.sha--;
            }
        },
        ai: {
            combo: 'zshy_wusheng',
        },
        group: ['zshy_nuzhan_sub', 'zshy_nuzhan_sub1'],
        subSkill: {
            sub: {
                audio: 'zshy_nuzhan',
                trigger: { player: 'useCard1' },
                forced: true,
                popup: false,
                silent: true,
                firstDo: true,
                sourceSkill: 'zshy_nuzhan',
                filter(event, player) {
                    return event.card && get.name(event.card) == 'sha' && event.cards && event.cards.length == 1 && get.type(event.cards[0]) == 'equip';
                },
                async content(event, trigger, player) {
                    trigger.baseDamage++;
                },
            },
            sub1: {
                audio: 'zshy_nuzhan',
                trigger: { source: 'damageAfter' },
                forced: true,
                popup: false,
                silent: true,
                firstDo: true,
                filter(event, player) {
                    return event.card && get.name(event.card) == 'sha';
                },
                async content(event, trigger, player) {
                    await player.draw();
                },
            },
        },
    },

    //墟SP姜维
    zshy_kunfen: {//困奋
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: { zshy_AAZZjiangweiSBFM: 'zshy_kunfen_zshy_AAZZjiangweiSBFM' },
        trigger: { global: 'phaseJieshuBegin' },
        forced: true,
        async content(event, trigger, player) {
            if (!player.storage.zshy_kunfen) await player.loseHp(), player.draw(2);
            else await player.recover(), player.draw();
        },
        ai: { threaten: 1.5 },
    },
    zshy_fengliang: {//逢亮
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'dying' },
        juexingji: true,
        skillAnimation: true,
        animationColor: 'thunder',
        derivation: 'zshy_tiaoxin',
        forced: true,
        async content(event, trigger, player) {
            await player.awakenSkill(event.name);
            await player.recoverTo(3);
            player.storage.zshy_kunfen = true;
            await player.addSkills('zshy_tiaoxin');
            player.changeGroup('shu');
        },
    },

    //墟SP贾诩
    zshy_zhenlve: {//缜略
        trigger: {
            player: 'useCard',
        },
        forced: true,
        filter(event) {
            return get.type(event.card) == 'trick';
        },
        async content(event, trigger, player) {
            trigger.nowuxie = true;
        },
        mod: {
            targetEnabled(card, player, target) {
                if (get.type(card) == 'delay') {
                    return false;
                }
            },
        },
        group: ['zshy_zhenlve_round'],
        subSkill: {
            round: {
                trigger: {
                    player: 'phaseUseEnd',
                },
                forced: true,
                async content(event, trigger, player) {
                    player.addTempSkill('qianxing', { player: 'phaseUseBegin' });
                },
            },
        },
    },
    zshy_jianshu: {//间书
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        animationColor: 'thunder',
        skillAnimation: 'epic',
        usable: 1,
        filterTarget(card, player, target) {
            if (target == player) return false;
            if (ui.selected.targets.length) {
                return ui.selected.targets[0] != target && !ui.selected.targets[0].hasSkillTag('noCompareSource') && !target.hasSkillTag('noCompareTarget');
            }
            return true;
        },
        selectTarget: 2,
        multitarget: true,
        async content(event, trigger, player) {
            let result;
            if (event.targets[0].countCards('h') == 0) await event.targets[0].draw();
            if (event.targets[1].countCards('h') == 0) await event.targets[1].draw();
            if (event.targets[0].canCompare(event.targets[1])) result = await event.targets[0].chooseToCompare(event.targets[1]).forResult();
            else return;
            if (result.bool) {
                await event.targets[0].chooseToDiscard('he', 2, true);
                await event.targets[1].loseHp();
            } else if (result.tie) {
                await event.targets[0].loseHp();
                await event.targets[1].loseHp();
            } else {
                await event.targets[1].chooseToDiscard('he', 2, true);
                await event.targets[0].loseHp();
            }
        },
        ai: {
            expose: 0.4,
            order: 4,
            result: {
                target(player, target) {
                    if (player.hasUnknown()) return 0;
                    if (ui.selected.targets.length) return -1;
                    return -0.5;
                },
            },
        },
    },
    zshy_yongdi: {//拥嫡
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        limited: true,
        filterTarget: true,
        skillAnimation: 'legend',
        animationColor: 'thunder',
        derivation: ['zshy_dizun'],
        mark: true,
        marktext: '拥嫡',
        intro: {
            content: 'limited',
        },
        init(player, skill) {
            player.storage[skill] = false;
        },
        async content(event, trigger, player) {
            await player.awakenSkill(`zshy_yongdi`);
            const target = event.target;
            target.gainMaxHp();
            target.chooseDrawRecover(2, true);
            target.addSkill('zshy_dizun');
            const mode = get.mode();
            if (mode == 'identity' || (mode == 'versus' && _status.mode == 'four') || mode == 'doudizhu') {
                if (target.name && lib.character[target.name]) {
                    const skills = get.character(target.name)[3] || [];
                    target.storage.zhuSkill_zshy_yongdi = [];
                    for (let i = 0; i < skills.length; i++) {
                        const info = lib.skill[skills[i]];
                        if (info.zhuSkill) {
                            target.storage.zhuSkill_zshy_yongdi.push(skills[i]);
                            if (info.init) info.init(target);
                            if (info.init2) info.init2(target);
                        }
                    }
                }
            };
            const list = [];
            const group = target.group;
            for (const i in lib.character) {
                const cinfo = get.character(i);
                if (cinfo[1] != group) continue;
                if (cinfo[4].includes('boss')) continue;
                if (cinfo[4].includes('minskin')) continue;
                if (cinfo[4].includes('hiddenboss')) continue;
                if (cinfo[4].includes('Unaffected')) continue;
                if (cinfo[4].includes('stonehidden')) continue;
                for (const j of (cinfo[3] || [])) {
                    if (j && !j.silent) list.add(j);
                }
            };
            const link = list.randomGet();
            target.addSkillLog(link);
            player.group = target.group;
            if (get.mode() == 'guozhan') {
                player.identity = target.identity;
                player.setIdentity();
            }
        },
        ai: {
            order: 7,
            result: {
                target(player, target) {
                    var mode = get.mode();
                    if (get.attitude(player, target) < 4) return 0;
                    if (player.maxHp < 4 && target == player) return 5;
                    if (mode == 'identity' || (mode == 'versus' && (_status.mode == 'four' || _status.mode == 'guandu'))) {
                        if (target.name && lib.character[target.name]) {
                            const tskills = get.character(target.name)[3] || [];
                            for (var i = 0; i < tskills.length; i++) {
                                if (lib.skill[tskills[i]].zhuSkill) return 3;
                            }
                        }
                    }
                    if (target.maxHp < 4) return 2;
                    return 1;
                },
            },
        },
    },
    zshy_dizun: {//嫡尊
        audio: 'zshy_yongdi',
        trigger: {
            global: 'roundStart',
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
            await player.chooseDrawRecover(2, true);
            var list = [];
            var group = player.group;
            for (var i in lib.character) {
                var cinfo = get.character(i);
                if (cinfo[1] != group) continue;
                if (cinfo[4].includes('boss')) continue;
                if (cinfo[4].includes('minskin')) continue;
                if (cinfo[4].includes('hiddenboss')) continue;
                if (cinfo[4].includes('Unaffected')) continue;
                if (cinfo[4].includes('stonehidden')) continue;
                for (var j = 0; j < (cinfo[3] || []).length; j++) {
                    var info = lib.skill[cinfo[3][j]];
                    if (info && !info.silent) list.add(cinfo[3][j]);
                }
            }
            var link = list.randomGet();
            player.addSkillLog(link);
        },
    },

    //墟SP马超
    zshy_zhuiji: {//追击
        audio: 'zshy_shichou',
        trigger: { player: 'useCardToPlayered' },
        shaRelated: true,
        logTarget: 'target',
        filter(event, player) {
            return get.name(event.card) == 'sha' && event.target.countCards('he') > 0 && get.distance(player, event.target) == 1;
        },
        prompt2(event, player) {
            var num = 1 + player.getDamagedHp();
            return '是否随机弃置' + get.translation(event.target) + '手牌与装备区各' + num + '张牌？';
        },
        check(event, player) {
            return get.effect(event.target, { name: 'guohe_copy2' }, player, player) > 0;
        },
        async content(event, trigger, player) {
            var target = trigger.target;
            event.target = target;
            var num = 1 + player.getDamagedHp();
            await target.randomDiscard(num, 'h', true);
            await target.randomDiscard(num, 'e', true);
        },
        mod: {
            globalFrom() {
                return -Infinity;
            },
        },
    },
    zshy_shichou: {//誓仇
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCard2',
        },
        direct: true,
        filter(event, player, target) {
            return event.card && get.name(event.card) == 'sha' && game.countPlayer() > 2;
        },
        async content(event, trigger, player) {
            var num = player.getDamagedHp() + 1;
            const result = await player.chooseTarget('是否发动【誓仇】，令' + num + '名其他角色也成为此【杀】的目标？', [1, num], function (card, player, target) {
                return target != player && !trigger.targets.includes(target) && player.canUse({ name: 'sha' }, target);
            }).set('ai', function (target) {
                return get.effect(target, { name: 'sha' }, _status.event.player);
            }).forResult();
            if (result.bool && result.targets && result.targets.length) {
                var targets = result.targets;
                player.logSkill('zshy_shichou', targets);
                player.line(targets, trigger.card.nature);
                trigger.targets.addArray(targets);
            }
        },
        group: ['zshy_shichou_damage'],
        subSkill: {
            damage: {
                audio: 'zshy_shichou',
                trigger: {
                    source: 'damageBegin4',
                },
                filter(event, player) {
                    return event.player.isDamaged();
                },
                prompt2() {
                    return '是否令此次伤害+1';
                },
                check(event, player) {
                    return get.attitude(player, event.player) < 0;
                },
                async content(event, trigger, player) {
                    //var num = player.hp - event.player.hp;
                    trigger.num++;
                },
            },
        },
    },

    //墟SP庞统
    zshy_guolun: {//过论：出牌阶段每名角色限1次，你可以展示一名其他角色的一张手牌，然后展示你的一张牌，你与其交换这两张牌，然后你选择回复1点体力或摸一张牌。
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filter(event, player) {
            return player.countCards('h') > 0 && game.countPlayer(function (current) {
                return current != player && !current.hasSkill('zshy_guolun_used');
            });
        },
        filterTarget(card, player, target) {
            return target != player && target.countCards('h') > 0 && !target.hasSkill('zshy_guolun_used');
        },
        async content(event, trigger, player) {
            let result;
            event.target.addTempSkill('zshy_guolun_used');
            result = await player.choosePlayerCard(event.target, true, 'h').forResult();
            if (!result?.cards?.length) return;
            event.cardt = result.cards[0];
            await event.target.showCards(event.cardt);
            result = await player.chooseCard('he').set('ai', function (card) {
                var event = _status.event.getParent(),
                    player = event.player;
                var numt = get.number(event.cardt);
                var att = get.attitude(player, event.target);
                var value = get.value(event.cardt);
                var num = get.number(card);
                if (num < numt || att > 2) return value + 6 - get.value(card);
                else if (num == numt) return value - get.value(card);
                return -1;
            }).forResult();
            if (!result.bool) return;
            else {
                await player.showCards(result.cards);
                event.cardp = result.cards[0];
            }
            await player.swapHandcards(event.target, [event.cardp], [event.cardt]);
            await player.chooseDrawRecover(true);
        },
        ai: {
            threaten: 1.5,
            order: 8,
            result: {
                player(player, target) {
                    return 1.5;
                },
            },
        },
        subSkill: {
            used: {
                charlotte: true,
            },
        },
    },
    zshy_songsang: {//送丧：【锁定技】<li>当场上有角色死亡时，你增加1点体力上限并获得〖展骥〗，然后选择回复1点体力或摸一张牌。
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'dieAfter' },
        forced: true,
        derivation: 'zshy_zhanji',
        async content(event, trigger, player) {
            await player.gainMaxHp();
            await player.addSkills('zshy_zhanji');
            await player.draw();
        },
    },
    zshy_zhanji: {//展骥：【锁定技】<li>当你不因〖展骥〗获得牌后，你摸两张牌并弃置一张牌，若弃置牌为本回合。
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'gainAfter',
        },
        forced: true,
        filter(event, player) {
            return event.getParent(2).name != 'zshy_zhanji';
        },
        async content(event, trigger, player) {
            await player.draw();
            await player.recover();
        },
    },

    //墟SP孙尚香
    zshy_liangzhu: {//良助
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'recoverEnd' },
        frequent: true,
        prompt2(event, player) {
            return `回复1点体力或摸一张牌，然后选择是否令${get.translation(event.player)}摸两张牌`
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(true);
            const result = await player
                .chooseControl('摸牌', 'cancel2')
                .set('prompt', '【良助】')
                .set('prompt2', `是否令${get.translation(trigger.player)}摸两张牌`)
                .set('ai', function () {
                    const player2 = get.player();
                    if (get.effect(trigger.player, { name: 'draw' }, player2, player2) > 0) return '摸牌';
                    return 'cancel2';
                })
                .forResult();
            if (result?.control == '摸牌') {
                await trigger.player.draw(2);
            }
        },
        getIndex(event, player) {
            return event.num;
        },
        ai: {
            expose: 0.1,
        },
    },
    zshy_fanxiang: {//返乡
        audio: 'ext:诸神寰宇/audio/character:2',
        skillAnimation: true,
        animationColor: 'fire',
        unique: true,
        juexingji: true,
        derivation: 'zshy_xiaoji',
        trigger: { player: 'dying' },
        filter(event, player) {
            return !player.storage.zshy_fanxiang;
        },
        forced: true,
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            await player.gainMaxHp();
            await player.recoverTo(1);
            await player.draw(4);
            await player.changeSkills(['zshy_xiaoji'], ['zshy_liangzhu']);
            await player.changeGroup('wu');
            if (get.mode() == 'guozhan') player.identity = 'wu';
        },
        ai: {
            combo: 'zshy_liangzhu',
        },
    },

    zshy_zhouxuan: {//周旋
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['roundStart', 'phaseUseAfter'],
        },
        direct: true,
        filter(event, player) {
            return player.countCards('he') > 0 && player.getExpansions('zshy_zhouxuan').length < player.maxHp;
        },
        async content(event, trigger, player) {
            player.logSkill('zshy_zhouxuan');
            var num = player.maxHp - player.getExpansions('zshy_zhouxuan').length;
            const result = await player.chooseCard('he', get.prompt('zshy_zhouxuan'), [1, num], `将至多${num}张牌置于武将牌上`)
                .set('ai', card => {
                    const player = get.player();
                    if (ui.selected.cards.length >= player.needsToDiscard()) return 6 - get.value(card);
                    return 100 - get.useful(card);
                }).forResult();
            if (result.bool) {
                const gainEvent = player.addToExpansion(result.cards, player, 'give');
                gainEvent.gaintag.add('zshy_zhouxuan');
                await gainEvent;
            }
            await player.draw(Math.ceil(player.getExpansions('zshy_zhouxuan').length / 2));
        },
        marktext: '旋',
        intro: {
            name2: '旋',
            content: 'expansion',
            markcount: 'expansion',
        },
        group: ['zshy_zhouxuan_use'],
        subSkill: {
            use: {
                audio: 'zshy_zhouxuan',
                trigger: {
                    player: ['useCard', 'respond'],
                },
                direct: true,
                filter(event, player) {
                    return player.getExpansions('zshy_zhouxuan').length > 0;
                },
                async content(event, trigger, player) {
                    player.logSkill('zshy_zhouxuan');
                    await player.gain(player.getExpansions('zshy_zhouxuan').randomGet());
                    if (player.getExpansions('zshy_zhouxuan').length > 0) {
                        if (!player.isMaxHandcard(true)) await player.draw(player.getExpansions('zshy_zhouxuan').length);
                        else await player.draw();
                        const result = await player.chooseTarget(get.prompt('zshy_zhouxuan'), '选择一名本回合未以此法选择的其他角色，对其造成1点伤害',
                            function (event, player, target) {
                                return target != player && !target.hasSkill('zshy_zhouxuan_damage');
                            }).set('ai', function (target) {
                                return get.damageEffect(target, player, player);
                            }).forResult();
                        if (result.bool && result.targets) {
                            await result.targets[0].damage();
                            result.targets[0].addTempSkill('zshy_zhouxuan_damage');
                        }
                    }
                },
            },
            damage: {
                charlotte: true,
                forced: true,
            },
        },
    },

    zshy_chongzhen: {//冲阵
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: ['useCard', 'respond'] },
        filter(event, player) {
            if (get.name(event.card) != 'sha' && get.name(event.card) != 'shan') return false;
            return true;
        },
        logTarget(event, player) {
            if (event.name == 'respond') return event.source;
            if (get.name(event.card) == 'sha') return event.targets[0];
            return event.respondTo[0];
        },
        prompt2(event, player) {
            var target = lib.skill.chongzhen.logTarget(event, player);
            return '对' + get.translation(target) + '造成1点伤害并摸一张牌';
        },
        check(event, player) {
            var target = lib.skill.chongzhen.logTarget(event, player);
            return get.attitude(player, target) < 0;
        },
        async content(event, trigger, player) {
            var target = lib.skill.chongzhen.logTarget(trigger, player);
            await target.damage();
            await player.draw();
        },
        ai: {
            expose: 0.8,
            threaten: 0.3,
            effect: {
                target(card, player, target, current) {
                    if (get.tag(card, 'respondShan') || get.tag(card, 'respondSha')) {
                        if (get.attitude(target, player) <= 0) {
                            if (current > 0) return;
                            if (target.countCards('h') == 0) return 1.6;
                            if (target.countCards('h') == 1) return 1.2;
                            if (target.countCards('h') == 2) return [0.8, 0.2, 0, -0.2];
                            return [0.4, 0.7, 0, -0.7];
                        }
                    }
                },
            },
        },
    },
};
const 魔乱九州 = {
    //墟魔吕布
    zshy_duoqi: {//夺炁
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseBefore' },
        forced: true,
        cardslist(player, target, killGain = false) {
            const filterCard = card => card.hasGaintag('eternal_zshy_duoqi_tag') && target._start_cards?.includes(card);
            let cards = [...ui.cardPile.childNodes, ...ui.discardPile.childNodes].filter(filterCard);
            const lose_list = [];
            const targets = game.filterPlayer();
            targets.forEach(targetx => {
                const pos = 'ej' + (targetx !== player ? 'h' : '');
                const cardsx = targetx.getCards(pos, filterCard);
                if (cardsx.length) {
                    cards = cards.concat(cardsx);
                    if (killGain) {
                        targetx.$throw(cards, 1000);
                        lose_list.push([targetx, cards]);
                    }
                }
            });
            return killGain ? [cards, lose_list] : cards;
        },
        async content(event, trigger, player) {
            var next = player.phaseUse();
            event.next.remove(next);
            trigger.next.push(next);
        },
        group: ['zshy_duoqi_gain', 'zshy_duoqi_mark'],
        subSkill: {
            gain: {
                audio: 'zshy_duoqi',
                trigger: { source: 'damageSource' },
                forced: true,
                getIndex(event, player) {
                    return event.num;
                },
                filter(event, player) {
                    const cards = get.info('zshy_duoqi').cardslist(player, event.player);
                    return event.player?._start_cards?.some(card => cards.includes(card));
                },
                async content(event, trigger, player) {
                    const cards = get.info('zshy_duoqi').cardslist(player, trigger.player);
                    if (cards.length) {
                        const card = cards.randomGet();
                        if (get.owner(card)) {
                            await player.gain(card, 'give', get.owner(card));
                        } else {
                            await player.gain(card, 'gain2');
                        }
                    };
                    player.recover();
                },
            },
            mark: {
                trigger: {
                    global: 'phaseBefore',
                    player: 'enterGame',
                },
                forced: true,
                popup: false,
                filter(event, player) {
                    return (event.name != 'phase' || game.phaseNumber == 0) && game.hasPlayer(target => target._start_cards?.length);
                },
                async content(event, trigger, player) {
                    game.filterPlayer().forEach(target => target.addGaintag(target._start_cards, 'eternal_zshy_duoqi_tag'));
                },
            },
            tag: {},
        },
    },
    zshy_kuangmo: {//狂魔
        audio: 'ext:诸神寰宇/audio/character:3',
        enable: 'phaseUse',
        skillAnimation: 'epic',
        animationColor: 'metal',
        filter(event, player) {
            return game.hasPlayer(current => player !== current) && !player.hasSkill('olrumo');
        },
        filterTarget: lib.filter.notMe,
        async content(event, trigger, player) {
            player.addSkill('olrumo');
            const target = event.targets[0];
            const name = event.name + '_effect';
            player.markAuto(name, target);
            target.markAuto(name, player);
            player.addTip(name, '狂 ' + player.getStorage(name).map(targetx => get.translation(targetx)));
            target.addTip(name, '狂 ' + target.getStorage(name).map(targetx => get.translation(targetx)));
            target.addSkill(name);
            player.addSkill(name);
        },
        ai: {
            order: 8,
            result: {
                player: 8,
                target(player, target) {
                    return get.damageEffect(target, player, target);
                },
            },
        },
        group: 'zshy_kuangmo_point',
        subSkill: {
            point: {
                audio: 'zshy_kuangmo',
                trigger: {
                    global: 'dieAfter',
                },
                forced: true,
                lastDo: true,
                skillAnimation: 'epic',
                animationColor: 'metal',
                filter(event, player) {
                    return player.getStorage('zshy_kuangmo_effect').includes(event.player) && game.hasPlayer(current => player !== current && !player.getStorage('zshy_kuangmo_effect').includes(current));
                },
                async content(event, trigger, player) {
                    const result = await player
                        .chooseTarget(get.prompt('zshy_kuangmo'), '重新指定一名角色，你与其成为「狂」角色', lib.filter.notMe, true)
                        .set('ai', target => {
                            const player = get.player();
                            return get.damageEffect(target, player, player);
                        })
                        .forResult();
                    if (!result?.targets?.[0]?.isIn()) {
                        return;
                    }
                    const target = result.targets[0];
                    player.line(target, 'fire');
                    const name = 'zshy_kuangmo_effect';
                    player.unmarkAuto(name, trigger.player);
                    player.markAuto(name, target);
                    target.markAuto(name, player);
                    player.addTip(name, '狂 ' + player.getStorage(name).map(targetx => get.translation(targetx)));
                    target.addTip(name, '狂 ' + target.getStorage(name).map(targetx => get.translation(targetx)));
                    target.addSkill(name);
                    player.addSkill(name);
                },
            },
            effect: {
                audio: 'zshy_kuangmo',
                mark: true,
                marktext: '狂',
                intro: {
                    content: '跟$魔怔上了',
                },
                trigger: {
                    source: ['damageBegin1', 'dieAfter'],
                },
                charlotte: true,
                popup: false,
                forced: true,
                filter(event, player) {
                    return player.getStorage('zshy_kuangmo_effect').includes(event.player);
                },
                async content(event, trigger, player) {
                    if (trigger.name == 'damage') {
                        trigger.num++;
                    } else {
                        const target = trigger.player;
                        const list = get.info('zshy_duoqi').cardslist(player, target, true);
                        const cards = list[0];
                        const lose_list = list[1];
                        await game.loseAsync({ lose_list: lose_list }).setContent('chooseToCompareLose');
                        await game.delayx();
                        await player.gain(cards, 'gain2');
                    }
                },
                ai: {
                    presha: true,
                },
            },
        },
    },
    zshy_gangquan: {//罡拳
        audio: 'ext:诸神寰宇/audio/character:2',
        init(player, skill) {
            player.addSkill(skill + '_mark');
        },
        onremove(player, skill) {
            player.removeSkill(skill + '_mark');
        },
        enable: 'chooseToUse',
        filter(event, player) {
            const bool = event.zshy_gangquan,
                viewAs = bool ? { name: 'sha', nature: 'fire' } : { name: 'juedou' },
                card = get.autoViewAs(viewAs, 'unsure');
            return event.filterCard(card, player, event) && player.countCards('hes') > 0;
        },
        hiddenCard(player, name) {
            return ((name == 'juedou' || name == 'sha') && player.countCards('hes') > 0);
        },
        onChooseToUse(event) {
            if (game.online || event?.zshy_gangquan) {
                return;
            }
            const evt = get.info('dcjianying').getLastUsed(event.player);
            event.set(
                'zshy_gangquan',
                evt.cards?.some(card => card.hasGaintag('eternal_zshy_duoqi_tag'))
            );
        },
        chooseButton: {
            dialog(event, player) {
                const list = get.inpileVCardList(info => {
                    return event.zshy_gangquan ? info[2] == 'sha' && info[3] === 'fire' : info[2] == 'juedou';
                });
                const dialog = ui.create.dialog('罡拳', [list, 'vcard']);
                dialog.direct = true;
                return dialog;
            },
            check(button) {
                return get.player().getUseValue({
                    name: button.link[2],
                    nature: button?.link[3],
                });
            },
            backup(links, player) {
                return {
                    audio: 'zshy_gangquan',
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        storage: {
                            zshy_gangquan: true,
                        },
                    },
                    choice: links[0][2],
                    filterCard: true,
                    position: 'hes',
                    selectCard: 1,
                    filterTarget(card, player, target) {
                        if (get.info('zshy_gangquan_backup').choice == 'sha') {
                            if (![player.getPrevious(), player.getNext()].includes(target)) {
                                return false;
                            }
                            return lib.filter.targetEnabled.apply(this, arguments);
                        }
                        return lib.filter.filterTarget.apply(this, arguments);
                    },
                    selectTarget() {
                        return get.info('zshy_gangquan_backup').choice != 'sha' ? 1 : -1;
                    },
                    filterOk() {
                        return ui.selected.targets?.length > 0;
                    },
                    popname: true,
                };
            },
            prompt(links, player) {
                const card = `${get.translation(links[0][3]) || ''}${get.translation(links[0][2])}`;
                return `###罡拳###将一张牌当做${card}使用`;
            },
        },
        ai: {
            order: 9,
            result: {
                player: 8,
            },
        },
        subSkill: {
            backup: {},
            mark: {
                charlotte: true,
                silent: true,
                markColor: ['rgba(72, 118, 255, 1)', 'rgba(255, 69, 0, 1)'],
                init(player, skill) {
                    const evt = get.info('dcjianying').getLastUsed(player);
                    const bool = evt.cards?.some(card => card.hasGaintag('eternal_zshy_duoqi_tag'));
                    player.markSkill(skill);
                    game.broadcastAll(
                        function (index, player) {
                            const name = 'zshy_gangquan_mark';
                            const bgColor = get.info(name).markColor[index],
                                text = `<span style = 'color:#000000;font-weight:bold'>${index ? '杀' : '斗'}</span>`;
                            if (player.marks[name]) {
                                player.marks[name].firstChild.style.backgroundColor = bgColor;
                                player.marks[name].firstChild.innerHTML = text;
                            }
                            player.update();
                        },
                        Number(!!bool),
                        player
                    );
                },
                trigger: {
                    player: 'useCard1',
                },
                async content(event, trigger, player) {
                    get.info(event.name).init(player, event.name);
                },
                intro: {
                    content: '图标的文字就是【罡拳】能印的牌',
                },
            },
        },
    },

};

const skill_AB = {
    ...蜀汉虎将, ...贤君明主, ...勇冠三军, ...帷幄千里, ...巾帼红颜,
    ...SP系列,
    ...魔乱九州,
};


// 语音载体：仅供 audioname2 引用播放（charlotte 不可获得；audio 句数按扩展音频文件实际数量）
const 语音载体 = {
    zshy_wusheng_zshy_AAZZguanyuSP: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_wusheng_zshy_AAZZguansuoJMGX: { audio: 'ext:诸神寰宇/audio/character:1', charlotte: true },
    zshy_paoxiao_zshy_AAZZxiahoubaJMGX: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_longdan_zshy_AAZZzhaoyunSP: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_zhiheng_zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:1', charlotte: true },
    zshy_yingzi_zshy_AAZZsunyiJMGX: { audio: 'ext:诸神寰宇/audio/character:1', charlotte: true },
    zshy_guicai_zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:1', charlotte: true },
    zshy_jizhi_zshy_AAZZshensimayiSHZL: { audio: 'ext:诸神寰宇/audio/character:1', charlotte: true },
    zshy_xiaoji_zshy_AAZZsunshangxiangSP: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
};
Object.assign(skill_AB, 语音载体);
export default skill_AB;
