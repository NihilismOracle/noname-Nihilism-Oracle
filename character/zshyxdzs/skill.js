import { lib, game, ui, get, ai, _status } from '../../../../noname.js'
const 百战虎贲 = {
    //墟文鸯
    zshy_lvli: {//膂力
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['damageEnd', 'recoverEnd'],
            source: 'damageSource'
        },
        forced: true,
        filter(event, player, name) {
            if (name == 'recoverEnd' && !player.storage.zshy_WYchoujue) {
                return false;
            }
            if (player.countCards('h') >= player.maxHp && (player.isHealthy() || player.hp >= player.countCards('h'))) {
                return false;
            }
            return true;
        },
        async content(event, trigger, player) {
            await player.drawTo(player.maxHp);
            const num = player.countCards('h') - player.hp;
            if (num > 0) {
                await player.recover(num);
            };
        },
        subSkill: {
            Infinity: {
                mod: {
                    cardUsable(player) {
                        return Infinity;
                    },
                },
            },
        },
    },
    zshy_WYchoujue: {//仇决
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['loseAfter', 'damageAfter'] },
        derivation: ['zshy_beishui', 'zshy_qingjiao'],
        skillAnimation: true,
        animationColor: 'water',
        juexingji: true,
        forced: true,
        init(player, skill) {
            if (!player.storage[skill]) {
                player.storage[skill] = false;
            }
        },
        filter(event, player) {
            if (player.storage.zshy_WYchoujue) {
                return false;
            }
            return Math.abs(player.hp - player.countCards('h')) > 1;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.storage.zshy_WYchoujue = true;
            await player.addSkills('zshy_beishui');
        },
    },
    zshy_beishui: {//背水
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['loseAfter', 'damageAfter'] },
        skillAnimation: 'epic',
        animationColor: 'thunder',
        juexingji: true,
        forced: true,
        init(player, skill) {
            if (!player.storage[skill]) {
                player.storage[skill] = false;
            }
        },
        filter(event, player) {
            if (player.storage.zshy_beishui) {
                return false;
            }
            return Math.min(player.hp, player.countCards('h')) < 3;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.storage.zshy_beishui = true;
            await player.addSkills(['zshy_lvli_Infinity', 'zshy_qingjiao']);
        },
    },
    zshy_qingjiao: {//清剿
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'phaseUseBegin' },
        async content(event, trigger, player) {
            await player.chooseToDiscard('h', player.countCards('h'), true);
            var list = [];
            var typelist = [];
            var getType = function (card) {
                var sub = get.subtype(card);
                if (sub) {
                    return sub;
                }
                return card.name;
            };
            for (var i = 0; i < ui.cardPile.childElementCount; i++) {
                var node = ui.cardPile.childNodes[i];
                var typex = getType(node);
                if (!typelist.includes(typex)) {
                    list.push(node);
                    typelist.push(typex);
                    if (list.length >= 8) {
                        break;
                    }
                }
            }
            if (list.length < 8) {
                for (var i = 0; i < ui.discardPile.childElementCount; i++) {
                    var node = ui.discardPile.childNodes[i];
                    var typex = getType(node);
                    if (!typelist.includes(typex)) {
                        list.push(node);
                        typelist.push(typex);
                        if (list.length >= 8) {
                            break;
                        }
                    }
                }
            }
            await player.gain(list, 'gain2');
        },
        group: ['zshy_qingjiao_buff'],
        subSkill: {
            buff: {
                audio: 'zshy_qingjiao',
                trigger: { player: 'useCardToPlayered' },
                logTarget: 'target',
                filter(event, player) {
                    return event.target != player && event.target.countDiscardableCards(player, 'hes') > 0 && event.targets.length > 0;
                },
                check(event, player) {
                    return get.attitude(player, event.target) < 0;
                },
                prompt2(event, player, card) {
                    let num = event.targets.length;
                    if (event.targets.length > event.target.getCards('hes').length) {
                        num = event.target.countCards('hes');
                    };
                    return '弃置' + get.translation(event.target) + '的' + num + '张牌';
                },
                async content(event, trigger, player) {
                    await player.discardPlayerCard('hes', trigger.target, trigger.targets.length, true);
                },
            }
        }
    },

};
const 武庙 = {
    //墟武皇甫嵩
    zshy_chaozhen: {//朝镇
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['phaseZhunbeiBegin', 'dying'] },
        forced: true,
        async content(event, trigger, player) {
            var num = 1, num1 = 1, card, card1;
            let cards = game.filterPlayer().reduce((arr, current) => {
                if (current.countCards('ej')) {
                    arr.addArray(current.getCards('ej'));
                }
                return arr;
            }, [])
                .sort((a, b) => get.number(a, false) - get.number(b, false));
            if (cards.length) {
                num = get.number(cards[0], false);
                card = cards.filter(card => get.number(card, false) == num).randomGet();
            };
            while (num1 < 14) {
                let cardx = get.cardPile(card => get.number(card, false) == num1);
                if (cardx) {
                    card1 = cardx;
                    break;
                } else {
                    num1++;
                }
            }
            if (cards.length && card) {
                await player.gain(card, get.owner(card) ? 'give' : 'gain2');
                if (num == 1) {
                    if (player.hp < 1) {
                        await player.recoverTo(1);
                    } else {
                        await player.loseHp(Math.abs(1 - player.hp));
                    }
                }
            }
            if (card1) {
                await player.gain(card1, get.owner(card1) ? 'give' : 'gain2');
                if (num1 == 1) {
                    if (player.hp < 1) {
                        await player.recoverTo(1);
                    } else {
                        await player.loseHp(Math.abs(1 - player.hp));
                    }
                }
            }
        },
    },
    zshy_lianjie: {//连捷
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCardToPlayered',
        },
        locked: false,
        filter(event, player) {
            if (
                !game.hasPlayer(current => {
                    return current.countCards('h');
                }) ||
                !player.hasHistory('lose', evt => {
                    if ((evt.relatedEvent || evt.getParent()) != event.getParent()) {
                        return false;
                    }
                    return event.cards?.some(card => (evt.hs || []).includes(card));
                }) ||
                !player.countCards('h')
            ) {
                return false;
            }
            const num = get.number(event.card, player);
            if (typeof num !== 'number' || player.hasCard(card => get.number(card, player) < num, 'h')) {
                return false;
            }
            return event.isFirstTarget;
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseTarget(get.prompt2(event.name.slice(0, -5)), (card, player, target) => {
                    return target.countCards('h');
                })
                //.set("drawed", player.getStorage("zshy_lianjie_used").includes(get.number(trigger.card, player) || 0))
                .set('ai', target => {
                    const player = get.player();
                    const eff1 = get.effect(target, { name: 'guohe_copy2' }, player, player);
                    const eff2 = get.effect(target, { name: 'draw' }, player, player);
                    if (player == target) {
                        return eff2 * (1 + player.maxHp - player.countCards('h'));
                    } // && !get.event().drawed
                    return eff1;
                })
                .forResult();
        },
        async content(event, trigger, player) {
            const num = get.number(trigger.card, player) || 0;
            const target = event.targets[0];
            const cards = target.getCards('h'),
                minNumber = cards.map(card => get.number(card)).sort((a, b) => a - b)[0];
            const toLose = cards.filter(card => get.number(card) === minNumber);
            if (target != player || toLose.length <= 1) {
                await target.lose(toLose.randomGet(), ui.cardPile);
            } else {
                const result = await player
                    .chooseCard('h', card => get.event().toLose?.includes(card), true)
                    .set('toLose', toLose)
                    .set('ai', card => 10 - get.value(card))
                    .forResult();
                if (result.bool) {
                    await player.lose(result.cards[0], ui.cardPile);
                }
            }
            game.broadcastAll(function (player) {
                var cardx = ui.create.card();
                cardx.classList.add('infohidden');
                cardx.classList.add('infoflip');
                player.$throw(cardx, 1000, 'nobroadcast');
            }, target);
            await game.delayx();
            const result = (await player.draw(player.getDamagedHp() + 1).forResult()).cards;
            if (result) {
                player.addGaintag(result, 'zshy_lianjie');
            }
        },
        mod: {
            aiOrder(player, card, num) {
                var number = get.number(card, player);
                if (player.countCards('h') < player.maxHp) {
                    return num + number / 10;
                }
            },
        },
        init(player) {
            player.addSkill('zshy_lianjie_effect');
        },
        subSkill: {
            effect: {
                charlotte: true,
                onremove(player) {
                    player.removeGaintag('zshy_lianjie');
                },
                trigger: {
                    player: 'useCard1',
                },
                filter(event, player) {
                    return (
                        event.addCount !== false &&
                        player.hasHistory('lose', evt => {
                            if (evt.getParent() != event) {
                                return false;
                            }
                            return Object.values(evt.gaintag_map).flat().includes('zshy_lianjie');
                        })
                    );
                },
                async cost(event, trigger, player) {
                    trigger.addCount = false;
                    const stat = player.getStat().card,
                        name = trigger.card.name;
                    if (typeof stat[name] === 'number') {
                        stat[name]--;
                    }
                },
                mod: {
                    targetInRange(card, player, target) {
                        if (get.suit(card) == 'unsure') {
                            return true;
                        }
                        if (!card.cards) {
                            return;
                        }
                        for (var i of card.cards) {
                            if (i.hasGaintag('zshy_lianjie')) {
                                return true;
                            }
                        }
                    },
                    cardUsable(card, player, num) {
                        if (get.suit(card) == 'unsure') {
                            return Infinity;
                        }
                        if (!card.cards) {
                            return;
                        }
                        for (var i of card.cards) {
                            if (i.hasGaintag('zshy_lianjie')) {
                                return Infinity;
                            }
                        }
                    },
                },
            },
        },
    },
    zshy_jiangxian: {//将贤
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            source: 'damageBegin1',
        },
        filter(event, player) {
            if (!player.hasHistory('lose', evt => {
                let gaintag = false;
                if ((evt.relatedEvent || evt.getParent()) != event.getParent('useCard')) {
                    return false;
                }
                for (var i in evt.gaintag_map) {
                    if (evt.gaintag_map[i].includes('zshy_lianjie')) {
                        gaintag = true;
                    }
                }
                return gaintag && event.cards.some(card => (evt.hs || []).includes(card));
            })
            ) {
                return false;
            }
            return player.getHistory('sourceDamage').length > 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
            trigger.num += player.getHistory('sourceDamage').length;
        },
    },

    //墟武陆逊
    zshy_xiongmu: {//雄幕
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseBegin' },
        prompt2(event, player) {
            return (player.countCards('h') < player.maxHp ? '将手牌摸至' + get.cnNumber(player.maxHp) + '张，然后' : '') + '将任意张牌随机置入牌堆并从牌堆或弃牌堆中获得等量点数为8的牌。';
        },
        async content(event, trigger, player) {
            await player.drawTo(player.maxHp);
            if (!player.countCards('he')) return;
            // 任意张允许选0张；单张牌也进入选择，避免将唯一的8点牌强制置入牌堆。
            const next = player.chooseCard('雄幕：将任意张牌置入牌堆的随机位置', 'he', [0, Infinity], true)
                .set('prompt2', '可不选牌；点击“AI代选”选中所有点数不为8的可选牌，确认前仍可手动调整。')
                .set('ai', card => get.number(card, player) === 8 ? -1 : 1)
                .set('processAI', function () {
                    const cards = player.getCards('he').filter(card => !card.classList.contains('uncheck') &&
                        lib.filter.cardAiIncluded(card) && next.filterCard(card, player, next) && get.number(card, player) !== 8);
                    return { bool: true, cards: cards };
                });
            let aiControl;
            if (next.isMine()) {
                aiControl = ui.create.control('AI代选', function () {
                    if (get.event() !== next) return;
                    // 与本体选牌按钮一样只调整勾选，不自动确认；先清除已有选择。
                    game.uncheck('card');
                    game.check();
                    const cards = get.selectableCards().filter(card => get.number(card, player) !== 8);
                    ui.selected.cards.addArray(cards);
                    for (const card of cards) {
                        card.classList.add('selected');
                        card.updateTransform(true);
                    }
                    game.check();
                    if (typeof next.custom?.add?.card === 'function') next.custom.add.card();
                });
            }
            let result;
            try {
                result = await next.forResult();
            } finally {
                if (aiControl) aiControl.close();
            }
            if (!result?.bool || !result.cards?.length) return;
            const cards = result.cards;
            game.log(player, `将${get.cnNumber(cards.length)}张牌置入了牌堆`);
            await player.loseToDiscardpile(cards, ui.cardPile, 'blank').set('log', false).set('insert_index', function () {
                return ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)];
            });
            const list = [], shown = [];
            for (const pile of ['cardPile', 'discardPile']) {
                for (const card of ui[pile].childNodes) {
                    const number = get.number(card, false);
                    if (!list.includes(card) && number == 8) {
                        list.push(card);
                        if (pile == 'discardPile') shown.push(card);
                        if (list.length >= cards.length) break;
                    }
                }
                if (list.length >= cards.length) break;
            }
            if (list.length) {
                await player.gain(list).set('shown_cards', shown).set('animate', function (event) {
                    var player = event.player,
                        cards = event.cards,
                        shown = event.shown_cards;
                    if (shown.length < cards.length) {
                        var num = cards.length - shown.length;
                        player.$draw(num);
                        game.log(player, '从牌堆获得了', get.cnNumber(num), '张点数为8的牌');
                    }
                    if (shown.length > 0) {
                        player.$gain2(shown, false);
                        game.log(player, '从弃牌堆获得了', shown);
                    }
                    return 500;
                });
            }
        },
        ai: {
            effect: {
                target(card, player, target) {
                    if (target.countCards('h') > target.getHp() || player.hasSkillTag('jueqing', false, target)) return;
                    if (player._zshy_xiongmu_temp) return;
                    if (_status.event.getParent('useCard', true) || _status.event.getParent('_wuxie', true)) return;
                    if (get.tag(card, 'damage')) {
                        if (target.getHistory('damage').length > 0) {
                            return [1, -2];
                        } else {
                            if (get.attitude(player, target) > 0 && target.hp > 1) {
                                return 'zeroplayertarget';
                            }
                            if (get.attitude(player, target) < 0 && !player.hasSkillTag('damageBonus')) {
                                if (card.name == 'sha') return;
                                var sha = false;
                                player._zshy_xiongmu_temp = true;
                                var num = player.countCards('h', function (card) {
                                    if (card.name == 'sha') {
                                        if (sha) {
                                            return false;
                                        } else {
                                            sha = true;
                                        }
                                    }
                                    return get.tag(card, 'damage') && player.canUse(card, target) && get.effect(target, card, player, player) > 0;
                                });
                                delete player._zshy_xiongmu_temp;
                                if (player.hasSkillTag('damage')) {
                                    num++;
                                }
                                if (num < 2) {
                                    var enemies = player.getEnemies();
                                    if (enemies.length == 1 && enemies[0] == target && player.needsToDiscard()) {
                                        return;
                                    }
                                    return 'zeroplayertarget';
                                }
                            }
                        }
                    }
                },
            },
        },
        group: ['zshy_xiongmu_minus'],
        subSkill: {
            minus: {//当你受到伤害时，此伤害-1。
                audio: 'zshy_xiongmu',
                trigger: { player: 'damageBegin4' },
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    // 只对实际存在的伤害减1：0点伤害再减会变成-1，反向回血。
                    if (trigger.num > 0) trigger.num--;
                },
            },
        },
    },
    zshy_zhangcai: {//彰才
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCard', 'respond'],
        },
        filter(event, player) {
            return get.number(event.card) == 8;
        },
        prompt2(event, player) {
            return '你可以摸' + get.cnNumber(player.countCards('h', card => get.number(card) == 8) + 1) + '张牌。';
        },
        check: (event, player) => {
            return ui.cardPile.childNodes.length + ui.discardPile.childNodes.length >= player.countCards('h', card => get.number(card) == 8) + 1;
        },
        frequent: true,
        locked: false,
        async content(event, trigger, player) {
            await player.draw(player.countCards('h', card => get.number(card) == 8) + 1);
        },
        mod: {
            aiOrder: (player, card, num) => {
                if (num > 0 && get.tag(card, 'draw') && ui.cardPile.childNodes.length + ui.discardPile.childNodes.length < 20) return 0;
            },
            aiValue: (player, card, num) => {
                if (num > 0 && card.name === 'zhuge') return 20;
            },
            aiUseful: (player, card, num) => {
                if (num > 0 && card.name === 'zhuge') return 10;
            },
        },
        ai: {
            threaten: 4,
            combo: 'dcxiongmu',
        },
        group: ['zshy_zhangcai_damage'],
        subSkill: {
            damage: {//你手中点数为8的牌无距离限制且不计入手牌上限，不可响应且基础数值+1。
                trigger: { player: 'useCard' },
                firstDo: true,
                forced: true,
                locked: false,
                filter(event, player) {
                    return get.number(event.card) == 8;
                },
                async content(event, trigger, player) {
                    trigger.baseDamage++;
                    trigger.directHit.addArray(game.players);
                },
                mod: {
                    cardUsable(card, player, target, now) {
                        if (get.number(card) == 8) return true;
                    },
                    targetInRange(card, player, target, now) {
                        if (get.number(card) == 8) return true;
                    },
                    ignoredHandcard(card, player) {
                        if (get.number(card) == 8) return true;
                    },
                    cardDiscardable(card, player, name) {
                        if (name == 'phaseDiscard' && get.number(card) == 8) return false;
                    },
                },
            },
        },
    },
    zshy_ruxian: {//儒贤
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCard', 'respond'],
        },
        filter(event, player) {
            return get.number(event.card) != 8;
        },
        prompt2(event, player) {
            const count = player.countCards('h', card => get.number(card) == get.number(event.card)) + 1;
            return '你可以摸' + get.cnNumber(count) + '张牌，或回复1点体力。';
        },
        check: (event, player) => {
            const count = player.countCards('h', card => get.number(card) == get.number(event.card)) + 1;
            return ui.cardPile.childNodes.length + ui.discardPile.childNodes.length >= count;
        },
        frequent: true,
        locked: false,
        async content(event, trigger, player) {
            await player.chooseDrawRecover(player.countCards('h', card => get.number(card) == get.number(trigger.card)) + 1, true);
        },
        mod: {
            aiOrder: (player, card, num) => {
                if (num > 0 && get.tag(card, 'draw') && ui.cardPile.childNodes.length + ui.discardPile.childNodes.length < 20) return 0;
            },
            aiValue: (player, card, num) => {
                if (num > 0 && card.name === 'zhuge') return 20;
            },
            aiUseful: (player, card, num) => {
                if (num > 0 && card.name === 'zhuge') return 10;
            },
        },
        ai: {
            threaten: 4,
            combo: 'zshy_xiongmu',
        },
    },

    //墟武诸葛亮
    zshy_jincui: {//尽瘁
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseZhunbeiBegin' },
        filter(event, player) {
            return true;
        },
        forced: true,
        group: 'zshy_jincui_advent',
        async content(event, trigger, player) {
            let num = 0;
            for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
                let card = ui.cardPile.childNodes[i];
                if (get.number(card) == 7) {
                    num++;
                    if (num >= player.getDamagedHp()) {
                        break;
                    }
                }
            }
            if (num < 1) {
                num = 1;
            }
            if (player.isDamaged()) player.recover(num);
            const result = await player.chooseToGuanxing(7)
                .set('prompt', '尽瘁：点击或拖动将牌移动到牌堆顶或牌堆底')
                .set('processAI', list => {
                    let cards = list[0][1],
                        player = _status.event.player,
                        target = _status.currentPhase || player,
                        name = _status.event.getTrigger().name,
                        countWuxie = current => {
                            let num = current.getKnownCards(player, card => {
                                return get.name(card, current) === 'wuxie';
                            });
                            if (num && current !== player) {
                                return num;
                            }
                            let skills = current.getSkills('invisible').concat(lib.skill.global);
                            game.expandSkills(skills);
                            for (let i = 0; i < skills.length; i++) {
                                let ifo = get.info(skills[i]);
                                if (!ifo) {
                                    continue;
                                }
                                if (ifo.viewAs && typeof ifo.viewAs != 'function' && ifo.viewAs.name == 'wuxie') {
                                    if (!ifo.viewAsFilter || ifo.viewAsFilter(current)) {
                                        num++;
                                        break;
                                    }
                                } else {
                                    let hiddenCard = ifo.hiddenCard;
                                    if (typeof hiddenCard == 'function' && hiddenCard(current, 'wuxie')) {
                                        num++;
                                        break;
                                    }
                                }
                            }
                            return num;
                        },
                        top = [],
                        bottom = [];
                    for (let i = 0; i < cards.length; i++) {
                        if (get.number(cards[i]) == 7) {
                            bottom.addArray(cards.splice(i--, 1));
                        }
                    }
                    switch (name) {
                        case 'phaseJieshu':
                            target = target.next;
                        // [falls through]
                        case 'phaseZhunbei': {
                            let att = get.sgn(get.attitude(player, target)),
                                judges = target.getCards('j'),
                                needs = 0,
                                wuxie = countWuxie(target);
                            for (let i = Math.min(cards.length, judges.length) - 1; i >= 0; i--) {
                                let j = judges[i],
                                    cardj = j.viewAs ? { name: j.viewAs, cards: j.cards || [j] } : j;
                                if (wuxie > 0 && get.effect(target, j, target, target) < 0) {
                                    wuxie--;
                                    continue;
                                }
                                let judge = get.judge(j);
                                cards.sort((a, b) => {
                                    return (judge(b) - judge(a)) * att;
                                });
                                if (judge(cards[0]) * att < 0) {
                                    needs++;
                                    continue;
                                } else {
                                    top.unshift(cards.shift());
                                }
                            }
                            if (needs > 0 && needs >= judges.length) {
                                bottom.addArray(cards);
                                return [top, bottom];
                            }
                            cards.sort((a, b) => {
                                return (get.value(b, target) - get.value(a, target)) * att;
                            });
                            while (needs--) {
                                top.unshift(cards.shift());
                            }
                            while (cards.length) {
                                if (get.value(cards[0], target) > 6 == att > 0) {
                                    top.unshift(cards.shift());
                                } else {
                                    break;
                                }
                            }
                            bottom.addArray(cards);
                            return [top, bottom];
                        }
                        default:
                            cards.sort((a, b) => {
                                return get.value(b, target) - get.value(a, target);
                            });
                            while (cards.length) {
                                if (get.value(cards[0], target) > 6) {
                                    top.unshift(cards.shift());
                                } else {
                                    break;
                                }
                            }
                            bottom.addArray(cards);
                            return [top, bottom];
                    }
                })
                .forResult();
            if (!result.bool || !result.moved[0].length) {
                player.addTempSkill('guanxing_fail');
            }
        },
        ai: {
            guanxing: true,
            effect: {
                target(card, player, target) {
                    if (!get.tag(card, 'damage')) {
                        return;
                    }
                    var num = 0,
                        bool = false;
                    for (var i = 0; i < ui.cardPile.childNodes.length; i++) {
                        var card = ui.cardPile.childNodes[i];
                        if (get.number(card) == 7) {
                            num++;
                            if (num >= target.hp) {
                                bool = true;
                                break;
                            }
                        }
                    }
                    if (bool) {
                        return 0.2;
                    }
                },
            },
            threaten: 0.6,
        },
        subSkill: {
            advent: {
                audio: 'zshy_jincui',
                trigger: { global: 'phaseBegin' },
                forced: true,
                filter(event, player) {
                    return player.countCards('h') < 7;
                },
                async content(event, trigger, player) {
                    await player.drawTo(7);
                },
            },
        },
    },
    zshy_qingshi: {//情势
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCard' },
        filter(event, player) {
            if (player.getStorage('zshy_qingshi_clear').includes(event.card.name)) {
                return false;
            } return true;
        },
        direct: true,
        async content(event, trigger, player) {
            var choices = [];
            var choiceList = ['令' + get.translation(trigger.card) + '对其中一个目标角色造成的伤害+1', '令任意名其他角色各摸一张牌', '摸两张牌并回复1点体力'];
            if (trigger.targets && trigger.targets.length && get.tag(trigger.card, 'damage') == true) {
                choices.push('选项一');
            } else if (trigger.targets && trigger.targets.length) {
                choiceList[0] = '<span style="opacity: 0.5">' + choiceList[0] + '对其中一个目标角色造成的伤害+1（PS:此非伤害牌）</span>';
                choices.push('选项一');
            } else {
                choiceList[0] = '<span style="opacity: 0.5">' + choiceList[0] + '(无目标角色)</span>';
            }
            if (game.countPlayer(i => i != player)) {
                choices.push('选项二');
            } else {
                choiceList[1] = '<span style="opacity: 0.5">' + choiceList[1] + '</span>';
            }
            choices.push('选项三');
            const result = await player.chooseControl(choices, 'cancel2')
                .set('choiceList', choiceList)
                .set('prompt', get.prompt('zshy_qingshi'))
                .set('ai', () => {
                    return _status.event.choice;
                }).set('choice', (() => {
                    var choicesx = choices.slice();
                    var cards = player.getCards('hs');
                    var bool1 =
                        get.tag(trigger.card, 'damage') &&
                        choicesx.includes('选项一') &&
                        trigger.targets.some(current => {
                            return get.attitude(player, current) < 0;
                        }),
                        bool2 = choicesx.includes('选项二');
                    if (bool2) {
                        bool2 = game.countPlayer(function (current) {
                            return player != current && get.attitude(player, current) > 0;
                        });
                    } else {
                        bool2 = 0;
                    }
                    if (bool1 || bool2) {
                        for (var i = 0; i < cards.length; i++) {
                            var name = get.name(cards[i]);
                            if (player.getStorage('zshy_qingshi_clear').includes(name)) {
                                continue;
                            }
                            for (var j = i + 1; j < cards.length; j++) {
                                if (name === get.name(cards[j]) && get.position(cards[i]) + get.position(cards[j]) !== 'ss' && player.hasValueTarget(cards[i])) {
                                    choicesx.remove('选项三');
                                    break;
                                }
                            }
                        }
                    }
                    if (bool2 > 2) {
                        return '选项二';
                    }
                    if (choicesx.includes('选项三')) {
                        return '选项三';
                    }
                    if (bool2 === 2) {
                        return '选项二';
                    }
                    if (bool1) {
                        return '选项一';
                    }
                    if (bool2) {
                        return '选项二';
                    }
                    return 'cancel2';
                })()
                ).forResult();
            if (result.control != 'cancel2') {
                player.logSkill('zshy_qingshi');
                game.log(player, '选择了', '#y' + result.control);
                var index = ['选项一', '选项二', '选项三'].indexOf(result.control) + 1;
                player.addTempSkill('zshy_qingshi_clear');
                player.markAuto('zshy_qingshi_clear', [trigger.card.name]);
                var next = game.createEvent('zshy_qingshi_after');
                next.player = player;
                next.card = trigger.card;
                next.setContent(lib.skill.zshy_qingshi['content' + index]);
                await next;
            }
        },
        content1() {
            'step 0';
            player.chooseTarget('令' + get.translation(card) + '对其中一个目标造成的伤害+1', true, (card, player, target) => {
                return _status.event.targets.includes(target);
            }).set('ai', target => {
                return 2 - get.attitude(_status.event.player, target);
            }).set('targets', event.getParent().getTrigger().targets);
            'step 1';
            if (result.bool) {
                var target = result.targets[0];
                player.line(target);
                player.addTempSkill('zshy_qingshi_ex');
                if (!player.storage.zshy_qingshi_ex) {
                    player.storage.zshy_qingshi_ex = [];
                }
                player.storage.zshy_qingshi_ex.push([target, card]);
            }
        },
        content2() {
            'step 0';
            player.chooseTarget('令任意名角色各摸一张牌', [1, Infinity], true).set('ai', target => {
                return get.attitude(_status.event.player, target);
            });
            'step 1';
            if (result.bool) {
                var targets = result.targets;
                targets.sortBySeat();
                player.line(targets);
                game.asyncDraw(targets);
                game.delayex();
            }
        },
        content3() {
            'step 0';
            player.draw(2);
            player.recover();
        },
        subSkill: {
            ex: {
                trigger: { source: 'damageBegin1' },
                filter(event, player) {
                    return (
                        player.storage.zshy_qingshi_ex &&
                        player.storage.zshy_qingshi_ex.some(info => {
                            return info[0] == event.player && info[1] == event.card;
                        })
                    );
                },
                forced: true,
                charlotte: true,
                popup: false,
                onremove: true,
                async content(event, trigger, player) {
                    trigger.num++;
                    for (var i = 0; i < player.storage.zshy_qingshi_ex.length; i++) {
                        if (player.storage.zshy_qingshi_ex[i][1] == trigger.card) {
                            player.storage.zshy_qingshi_ex.splice(i--, 1);
                        }
                    }
                },
            },
            clear: {
                onremove: true,
                charlotte: true,
            },
        },
        ai: {
            threaten: 6,
        },
    },
    zshy_zhizhe: {//智哲
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        filterCard: true,
        position: 'h',
        discard: false,
        lose: false,
        delay: false,
        skillAnimation: true,
        animationColor: 'metal',
        check(card) {
            return get.value(card) - 6.5;
        },
        prompt: '出牌阶段限1次，你可以选择一张基本牌或普通锦囊牌并复制之。当复制牌A离开原区域区后，你复制之且本回合不能再使用或打出复制牌B。',
        async content(event, trigger, player) {
            var card = event.cards[0];
            var cardx = game.createCard2(card.name, card.suit, card.number, card.nature);
            const gainEvent = player.gain(cardx);
            gainEvent.gaintag.add('zshy_zhizhe');
            await gainEvent;
            player.addSkill('zshy_zhizhe_effect');
        },
        ai: {
            order: 15,
            result: {
                player: 1,
            },
        },
        subSkill: {
            effect: {
                mod: {
                    ignoredHandcard(card, player) {
                        if (card.hasGaintag('zshy_zhizhe')) return true;
                    },
                    cardDiscardable(card, player, name) {
                        if (name == 'phaseDiscard' && card.hasGaintag('zshy_zhizhe')) return false;
                    },
                    aiOrder(player, card, num) {
                        if (num > 0 && get.itemtype(card) === 'card' && card.hasGaintag('zshy_zhizhe')) {
                            return num + 0.16;
                        }
                    },
                    aiValue(player, card, num) {
                        if (num > 0 && get.itemtype(card) === 'card' && card.hasGaintag('zshy_zhizhe')) {
                            return 2 * num;
                        }
                    },
                    aiUseful(player, card, num) {
                        if (num > 0 && !player._zshy_zhizhe_mod && get.itemtype(card) === 'card' && card.hasGaintag('zshy_zhizhe')) {
                            if (player.canIgnoreHandcard(card)) {
                                return Infinity;
                            }
                            player._zshy_zhizhe_mod = true;
                            if (
                                player.hp < 3 &&
                                player.needsToDiscard(0, (i, player) => {
                                    return !player.canIgnoreHandcard(i) && get.useful(i) > 6;
                                })
                            ) {
                                return num * 1.5;
                            }
                            return num * 10;
                        }
                    },
                },
                audio: 'zshy_zhizhe',
                trigger: {
                    global: ['loseAfter', 'loseAsyncAfter'],
                },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    return player.hasHistory('lose', function (evt) {
                        for (var i in evt.gaintag_map) {
                            if (evt.gaintag_map[i].includes('zshy_zhizhe')) {
                                if (event.cards.some(card => {
                                    return get.position(card, true) == 'o' && card.cardid == i;
                                })) {
                                    return true;
                                }
                            }
                        }
                        return false;
                    });
                },
                async content(event, trigger, player) {
                    var cards = [];
                    player.getHistory('lose', function (evt) {
                        for (var i in evt.gaintag_map) {
                            if (evt.gaintag_map[i].includes('zshy_zhizhe')) {
                                var cardsx = trigger.cards.filter(card => {
                                    return get.position(card, true) == 'o' && card.cardid == i;
                                });
                                if (cardsx.length) {
                                    cards.addArray(cardsx);
                                }
                            }
                        }
                    });
                    if (cards.length) {
                        for (let i = 0; i < cards.length; i++) {
                            var card = cards[i];
                            var recardx = game.createCard2(card.name, card.suit, card.number, card.nature);
                            const gainEvent = player.gain(recardx);
                            gainEvent.gaintag.addArray(['zshy_zhizhe', 'zshy_zhizhe_clear']);
                            await gainEvent;
                            player.addTempSkill('zshy_zhizhe_clear');
                        }
                    }
                },
            },
            clear: {
                charlotte: true,
                onremove(player) {
                    player.removeGaintag('zshy_zhizhe_clear');
                },
                mod: {
                    cardEnabled2(card, player) {
                        var cards = [];
                        if (card.cards) {
                            cards.addArray(cards);
                        }
                        if (get.itemtype(card) == 'card') {
                            cards.push(card);
                        }
                        for (var cardx of cards) {
                            if (cardx.hasGaintag('zshy_zhizhe_clear')) {
                                return false;
                            }
                        }
                    },
                    cardRespondable(card, player) {
                        var cards = [];
                        if (card.cards) {
                            cards.addArray(cards);
                        }
                        if (get.itemtype(card) == 'card') {
                            cards.push(card);
                        }
                        for (var cardx of cards) {
                            if (cardx.hasGaintag('zshy_zhizhe_clear')) {
                                return false;
                            }
                        }
                    },
                    cardSavable(card, player) {
                        var cards = [];
                        if (card.cards) {
                            cards.addArray(cards);
                        }
                        if (get.itemtype(card) == 'card') {
                            cards.push(card);
                        }
                        for (var cardx of cards) {
                            if (cardx.hasGaintag('zshy_zhizhe_clear')) {
                                return false;
                            }
                        }
                    },
                },
            },
        },
    },

};

const 奇人异士 = {

    // 墟张裕
    zshy_xiangchen: {//相谶
        audio: 'ext:诸神寰宇/audio/character:2',
        init(player, skill) {
            _status.characterlist = Object.keys(lib.character);
        },
        enable: 'phaseUse',
        usable: 1,
        filterTarget: true,
        async content(event, trigger, player) {
            const {
                targets: [target],
            } = event;
            player.setStorage(event.name, target);
            player.markSkillCharacter(event.name, target, '相谶', '上次〖相谶〗的目标');
            const groupx = target.group;
            const hps = [get.character(target.name).hp, get.character(target.name2).hp];
            const skillsx = player.getSkills(null, false, false).filter(skill => !get.info(skill).charlotte);
            const skills = _status.characterlist.reduce((list, name) => {
                const { group, hp, skills } = get.character(name);
                if (groupx != group || !hps.includes(hp)) {
                    return list;
                }
                return [
                    ...skills.filter(skill => {
                        const info = get.info(skill);
                        if (!info) {
                            return false;
                        }
                        if (typeof info.groupSkill == 'string' && info.groupSkill != player.group) {
                            return false;
                        }
                        if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                            return false;
                        }
                        return !skillsx.includes(skill);
                    }),
                    ...list,
                ];
            }, []);
            if (skills.length) {
                const result = await player
                    .chooseButton({
                        createDialog: [`相谶：请选择至多2个技能获得`, [skills.randomGets(player.maxHp), 'skill']],
                        selectButton: [1, 2],
                        forced: true,
                        ai(button) {
                            return get.skillRank(button.link, 'inout');
                        },
                    })
                    .forResult();
                if (result.links?.length) {
                    await player.addAdditionalSkills(event.name, result.links, true);
                }
            } else {
                player.chat('天有不测风云啊');
            };
            await player.chooseDrawRecover(true);
        },
        ai: {
            order: 8,
            result: {
                target(player, target) {
                    if (target == player) {
                        return Math.random() - 0.5;
                    }
                    const sgn = get.sgnAttitude(player, target);
                    const name = target.name;
                    const hp = get.character(name).hp;
                    if (hp >= 3 && hp <= 5) {
                        return sgn * (Math.random() + 1);
                    }
                    return sgn * Math.random();
                },
            },
        },
        group: ['zshy_xiangchen_changeHp', 'zshy_xiangchen_clear'],
        subSkill: {
            changeHp: {
                audio: 'zshy_xiangchen',
                trigger: { global: 'changeHpAfter' },
                filter(event, player) {
                    if (event.changedHp == 0 || !event.player.isIn()) {
                        return false;
                    }
                    return event.player == player || player.getStorage('zshy_xiangchen', null) == event.player;
                },
                direct: true,
                async content(event, trigger, player) {
                    const skill = 'zshy_xiangchen';
                    const next = player.chooseToUse({
                        prompt: get.translation(skill),
                        prompt2: get.skillInfoTranslation(skill, player),
                    });
                    next.set('norestore', true);
                    next.set('_backupevent', skill);
                    next.set('custom', {
                        add: {},
                        replace: { window() { } },
                    });
                    next.backup(skill);
                    next.set('ai1', () => 1);
                    next.set('ai2', target => {
                        const eff = get.effect(target, 'zshy_xiangchen', get.player(), get.player());
                        return eff;
                    });
                    next.set('addSkillCount', false);
                    await next;
                },
            },
            clear: {
                audio: 'zshy_xiangchen',
                forced: true,
                locked: false,
                trigger: { player: 'phaseUseBegin' },
                async content(event, trigger, player) {
                    await player.removeAdditionalSkills('zshy_xiangchen');
                    //await player.recover();
                },
            },
        },
    },

    zshy_mingding: {//命定
        audio: 'ext:诸神寰宇/audio/character:2',
        limited: true,
        skillAnimation: true,
        animationColor: 'orange',
        trigger: { player: 'dying' },
        check(event, player) {
            if (
                player.countCards('h', function (card) {
                    var mod2 = game.checkMod(card, player, 'unchanged', 'cardEnabled2', player);
                    if (mod2 != 'unchanged') {
                        return mod2;
                    }
                    var mod = game.checkMod(card, player, event.player, 'unchanged', 'cardSavable', player);
                    if (mod != 'unchanged') {
                        return mod;
                    }
                    var savable = get.info(card).savable;
                    if (typeof savable == 'function') {
                        savable = savable(card, player, event.player);
                    }
                    return savable;
                }) >=
                1 - event.player.hp
            ) {
                return false;
            }
            return true;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            const toRemove = player.getSkills(null, false, false).filter(skill => skill != event.name && !get.info(skill).charlotte);
            if (toRemove.length) {
                await player.removeSkills(toRemove);
            }
            await player.recoverTo(player.maxHp);
            player.addTempSkill(`${event.name}_effect`, { player: 'dieAfter' });
            player.when({ player: 'phaseAfter' })
                .filter(evt => evt != trigger.getParent('phase', true))
                .then(async (event, trigger, player) => {
                    player.removeSkill('zshy_mingding_effect');
                });
            const toAdd = [];
            game.checkAllGlobalHistory('everything', evt => {
                if (evt.name != 'changeSkills' || evt.player != player || evt.getParent()?.name != 'zshy_xiangchen') {
                    return false;
                }
                toAdd.addArray(evt.addSkill);
                return true;
            });
            await player.draw(toAdd.length);
            await player.addSkills(toAdd);
        },
        subSkill: {
            effect: {
                audio: 'zshy_mingding',
                charlotte: true,
                forced: true,
                intro: {
                    content: '防止你受到的伤害',
                },
                mark: true,
                trigger: {
                    player: 'damageBegin4',
                },
                async content(event, trigger, player) {
                    trigger.cancel();
                },
                ai: {
                    nodamage: true,
                    effect: {
                        target(card, player, target, current) {
                            if (get.tag(card, 'damage')) {
                                return 'zeroplayertarget';
                            }
                        },
                    },
                },
            },
        },
    },
};

const 皇家贵胄 = {
    //墟曹芳
    zshy_zhimin: {//置民：【锁定技】<li>每轮开始或当你受到伤害后，你选择至多X名其他角色（X为你的体力上限），获得这些角色各自手牌中随机一张点数最小的牌。<li>当你于回合外得到牌后，你将这些牌标记为「民」。<li>当你失去「民」后，你摸X张牌。
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'roundStart',
            player: 'damageEnd',
        },
        filter(event, player) {
            return game.hasPlayer(current => current != player && current.countCards('h')) && player.getHp() > 0;
        },
        forced: true,
        async content(event, trigger, player) {
            const { targets } = await player.chooseTarget(`置民：请选择任意名其他角色`,
                '你获得这些角色各自手牌中的随机一张点数最小的牌',
                (card, player, target) => {
                    return target !== player && target.countCards('h');
                },
                [1, player.maxHp],
                true
            ).set('ai', target => {
                const player = get.player();
                return get.effect(target, { name: 'shunshou_copy', position: 'h' }, player, player) + 0.1;
            }).forResult();
            if (!targets || !targets.length) return;
            targets.sortBySeat(trigger.player);
            player.line(targets, 'thunder');
            const toGain = [];
            for (const target of targets) {
                const cards = target.getCards('h'),
                    minNumber = cards.map(card => get.number(card)).sort((a, b) => a - b)[0];
                const gainableCards = cards
                    .filter(card => {
                        return get.number(card) === minNumber && lib.filter.canBeGained(card, player, target);
                    })
                    .randomSort();
                toGain.push(gainableCards[0]);
            }
            if (toGain.length) await player.gain(toGain, 'giveAuto');
            await game.delayx();
        },
        ai: {
            threaten: 5.8,
        },
        mod: {
            aiOrder(player, card, num) {
                if (
                    num > 0 &&
                    get.itemtype(card) === 'card' &&
                    card.hasGaintag('zshy_zhimin_tag') &&
                    player.countCards('h', cardx => {
                        return cardx.hasGaintag('zshy_zhimin_tag') && cardx !== card;
                    }) < player.maxHp
                )
                    return num / 10;
            },
        },
        group: ['zshy_zhimin_mark', 'zshy_zhimin_draw'],
        subSkill: {
            mark: {
                audio: 'zshy_zhimin',
                trigger: {
                    player: 'gainAfter',
                    global: 'loseAsyncAfter',
                },
                forced: true,
                filter(event, player) {
                    if (_status.currentPhase === player || !event.getg(player).some(card => get.position(card) === 'h' && get.owner(card) === player)) return false;
                    return true;
                },
                async content(event, trigger, player) {
                    player.addGaintag(
                        trigger.getg(player).filter(card => get.position(card) === 'h' && get.owner(card) === player),
                        'zshy_zhimin_tag'
                    );
                },
            },
            draw: {
                audio: 'zshy_zhimin',
                trigger: {
                    player: 'loseAfter',
                    global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
                },
                forced: true,
                filter(event, player) {
                    const evt = event.getl(player);
                    if (!evt.hs.length) return false;
                    return Object.values(evt.gaintag_map).flat().includes('zshy_zhimin_tag');
                },
                async content(event, trigger, player) {
                    await player.draw();
                },
            },
        },
    },
    zshy_CFjujian: {//拒谏：【主公技】<li>出牌阶段限X次（X为你的体力上限），你可以令一名其他魏势力角色于本轮内使用的普通锦囊牌对你无效，然后你选择回复1点体力或摸一张牌。
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable(event, player) {
            return player.maxHp;
        },
        zhuSkill: true,
        filter(event, player) {
            return game.hasPlayer(current => {
                return player.hasZhuSkill('zshy_CFjujian', current) && current.group === 'wei' && current !== player && !current.hasSkill('zshy_CFjujian_forbid');
            });
        },
        filterTarget(_, player, target) {
            return player.hasZhuSkill('zshy_CFjujian', target) && target.group === 'wei' && target !== player && !target.hasSkill('zshy_CFjujian_forbid');
        },
        selectTarget: [1, Infinity],
        async content(event, trigger, player) {
            event.target.addTempSkill('zshy_CFjujian_forbid', 'roundStart');
            event.target.markAuto('zshy_CFjujian_forbid', player);
        },
        contentAfter() {
            player.chooseDrawRecover(true);
        },
        ai: {
            result: {
                target(player, target) {
                    const num = target.countCards('hs', card => {
                        return get.type(card) == 'trick' && target.canUse(card, player) && get.effect(player, card, target, player) < -2;
                    }),
                        att = get.attitude(player, target);
                    if (att < 0) return -0.74 * num;
                    return 1.5;
                },
            },
        },
        subSkill: {
            forbid: {
                audio: 'zshy_CFjujian',
                trigger: {
                    player: 'useCardToBefore',
                },
                filter(event, player) {
                    if (get.type(event.card) !== 'trick') return false;
                    return player.getStorage('zshy_CFjujian_forbid').includes(event.target);
                },
                forced: true,
                charlotte: true,
                onremove: true,
                direct: true,
                async content(event, trigger, player) {
                    await trigger.target.logSkill('zshy_CFjujian_forbid', player);
                    trigger.cancel();
                },
                intro: {
                    content: '使用普通锦囊牌对$无效',
                },
                ai: {
                    effect: {
                        player(card, player, target, current) {
                            if (get.type(card) == 'trick' && player.getStorage('zshy_CFjujian_forbid').includes(target)) return 'zeroplayertarget';
                        },
                    },
                },
            },
        },
    },
};

const 锦瑟良缘 = {
    //墟曹金玉
    zshy_yuqi: {//隅泣
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'damageEnd' },
        getInfo(player) {
            if (!player.storage.zshy_yuqi) {
                player.storage.zshy_yuqi = [0, 3, 1, 1];
            }
            return player.storage.zshy_yuqi;
        },
        filter(event, player) {
            var list = lib.skill.zshy_yuqi.getInfo(player);
            return event.player.isIn() && get.distance(player, event.player) <= list[0];
        },
        logTarget: 'player',
        async content(event, trigger, player) {
            event.list = lib.skill.zshy_yuqi.getInfo(player);
            var cards = get.cards(event.list[1]);
            event.cards = cards;
            await game.cardsGotoOrdering(cards);
            var next = player.chooseToMove_new(true, '隅泣');
            next.set('list', [
                ['牌堆顶的牌', cards],
                [['交给' + get.translation(trigger.player) + '<div class="text center">至少一张' + (event.list[2] > 1 ? '<br>至多' + get.cnNumber(event.list[2]) + '张' : '') + '</div>'], ['交给自己<div class="text center">至多' + get.cnNumber(event.list[3]) + '张</div>']],
            ]);
            next.set('filterMove', function (from, to, moved) {
                var info = lib.skill.zshy_yuqi.getInfo(_status.event.player);
                if (to == 1) {
                    return moved[1].length < info[2];
                }
                if (to == 2) {
                    return moved[2].length < info[3];
                }
                return true;
            });
            next.set('processAI', function (list) {
                var cards = list[0][1].slice(0).sort(function (a, b) {
                    return get.value(b, 'raw') - get.value(a, 'raw');
                }),
                    player = _status.event.player,
                    target = _status.event.getTrigger().player;
                var info = lib.skill.zshy_yuqi.getInfo(_status.event.player);
                var cards1 = cards.splice(0, Math.min(info[3], cards.length - 1));
                var card2;
                if (get.attitude(player, target) > 0) {
                    card2 = cards.shift();
                } else {
                    card2 = cards.pop();
                }
                return [cards, [card2], cards1];
            });
            next.set('filterOk', function (moved) {
                return moved[1].length > 0;
            });
            const result = await next.forResult();
            if (result.bool) {
                var moved = result.moved;
                event.cards.removeArray(moved[1]);
                event.cards.removeArray(moved[2]);
                while (event.cards.length) {
                    ui.cardPile.insertBefore(event.cards.pop().fix(), ui.cardPile.firstChild);
                }
                var list = [[trigger.player, moved[1]]];
                if (moved[2].length) {
                    list.push([player, moved[2]]);
                }
                await game.loseAsync({
                    gain_list: list,
                    giver: player,
                    animate: 'draw',
                }).setContent('gaincardMultiple');
            }
        },
        mark: true,
        intro: {
            content(storage, player) {
                var info = lib.skill.zshy_yuqi.getInfo(player);
                return '<div class="text center"><span class=thundertext>蓝色：' + info[0] + '</span>　<span class=firetext>红色：' + info[1] + '</span><br><span class=greentext>绿色：' + info[2] + '</span>　<span class=yellowtext>黄色：' + info[3] + '</span></div>';
            },
        },
        ai: {
            threaten: 8.8,
        },
        init(player, skill) {
            const list = lib.skill.zshy_yuqi.getInfo(player);
            player.addTip(skill, get.translation(skill) + ' ' + list.slice().join(' '));
        },
        onremove: (player, skill) => player.removeTip(skill),
    },
    zshy_shanshen: {//善身
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['die', 'roundStart'], },
        direct: true,
        async content(event, trigger, player) {
            var list = lib.skill.zshy_yuqi.getInfo(player);
            const result = await player
                .chooseControl('<span class=thundertext>蓝色(' + list[0] + ')</span>', '<span class=firetext>红色(' + list[1] + ')</span>', '<span class=greentext>绿色(' + list[2] + ')</span>', '<span class=yellowtext>黄色(' + list[3] + ')</span>', 'cancel2')
                .set('prompt', get.prompt('zshy_shanshen'))
                .set('prompt2', '令〖隅泣〗中的一个数字+2并回复1点体力')
                .set('ai', function () {
                    var player = _status.event.player,
                        info = lib.skill.zshy_yuqi.getInfo(player);
                    if (
                        info[0] < info[3] &&
                        game.countPlayer(function (current) {
                            return get.distance(player, current) <= info[0];
                        }) < Math.min(3, game.countPlayer())
                    ) {
                        return 0;
                    }
                    if (info[3] < info[1] - 1) {
                        return 3;
                    }
                    if (info[1] < 5) {
                        return 1;
                    }
                    if (
                        info[0] < 5 &&
                        game.hasPlayer(function (current) {
                            return current != player && get.distance(player, current) > info[0];
                        })
                    ) {
                        return 0;
                    }
                    return [0, 1, 2, 3].randomGet();
                }).forResult();
            if (result.control != 'cancel2') {
                player.logSkill('zshy_shanshen', trigger.player);
                var list = lib.skill.zshy_yuqi.getInfo(player);
                list[result.index] = list[result.index] + 2;
                game.log(player, '将', result.control, '数字改为', '#y' + list[result.index]);
                player.markSkill('zshy_yuqi');
                lib.skill.zshy_yuqi.init(player, 'zshy_yuqi');
                await player.recover();
            }
        },
        ai: {
            combo: 'zshy_yuqi',
        },
    },
    zshy_xianjing: {//娴静
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseZhunbeiBegin' },
        direct: true,
        async content(event, trigger, player) {
            var list = lib.skill.zshy_yuqi.getInfo(player);
            const result = await player.chooseControl('<span class=thundertext>蓝色(' + list[0] + ')</span>', '<span class=firetext>红色(' + list[1] + ')</span>', '<span class=greentext>绿色(' + list[2] + ')</span>', '<span class=yellowtext>黄色(' + list[3] + ')</span>', 'cancel2')
                .set('prompt', get.prompt('zshy_xianjing'))
                .set('prompt2', '令〖隅泣〗中的一个数字+1')
                .set('ai', function () {
                    var player = _status.event.player,
                        info = lib.skill.zshy_yuqi.getInfo(player);
                    if (info[0] < info[3] && game.countPlayer(function (current) {
                        return get.distance(player, current) <= info[0];
                    }) < Math.min(3, game.countPlayer())) {
                        return 0;
                    }
                    if (info[3] < info[1] - 1) {
                        return 3;
                    }
                    if (info[1] < 5) {
                        return 1;
                    }
                    if (info[0] < 5 && game.hasPlayer(function (current) {
                        return current != player && get.distance(player, current) > info[0];
                    })) {
                        return 0;
                    }
                    return [0, 1, 2, 3].randomGet();
                }).forResult();
            if (result.control != 'cancel2') {
                player.logSkill('zshy_xianjing');
                var list = lib.skill.zshy_yuqi.getInfo(player);
                list[result.index] = list[result.index] + 1;
                game.log(player, '将', result.control, '数字改为', '#y' + list[result.index]);
                player.markSkill('zshy_yuqi');
                lib.skill.zshy_yuqi.init(player, 'zshy_yuqi');
                await player.recover();
            }
        },
        ai: {
            combo: 'zshy_yuqi',
        },
    },
    //墟文鸳
    zshy_kengqiang: {//铿锵
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCard' },
        filter(event, player) {
            if (player.storage.zshy_kunli && (get.type(event.card) == 'basic' || get.type(event.card) == 'trick')) {
                return true;
            }
            else if (player.storage.zshy_shangjue && get.tag(event.card, 'damage') > 0.5) {
                return true;
            }
            else {
                return player.getStorage('zshy_kengqiang_used').length < 2 && get.tag(event.card, 'damage') > 0.5;
            };
        },
        async cost(event, trigger, player) {
            const result = await player.chooseButton([get.prompt(event.skill, trigger.player),
            [[['draw', '回复1点体力或摸三张牌'], ['damage', `令${get.translation(trigger.card)}的基础数值+1` + (trigger.cards?.length ? `并获得${get.translation(trigger.cards)}` : '')],
            ], 'textbutton',],]).set('filterButton', button => {
                const player = get.player();
                if (!player.storage.zshy_shangjue) return !player.getStorage('zshy_kengqiang_used').includes(button.link);
                return true;
            }).set('ai', button => {
                return get.event().value[button.link] || 0;
            }).set('value', (function () {
                let draw = 3 * get.effect(player, { name: 'draw' }, player, player),
                    damage = trigger.targets.reduce((sum, target) => {
                        return sum + get.damageEffect(target, player, player);
                    }, 0) || 0;
                if (trigger.cards) {
                    damage += trigger.cards.reduce((acc, card) => {
                        return acc + get.value(card, player);
                    }, 0);
                }
                return { damage, draw };
            })()).forResult();
            event.result = {
                bool: result.bool,
                cost_data: result.links,
            };
        },
        async content(event, trigger, player) {
            const result = event.cost_data[0];
            player.addTempSkill('zshy_kengqiang_used');
            player.markAuto('zshy_kengqiang_used', result);
            if (result == 'draw') {
                await player.chooseDrawRecover(3, true);
            } else {
                trigger.baseDamage++;
                const cards = trigger.cards?.filterInD('od');
                if (cards.length) {
                    await player.gain(cards, 'gain2');
                } else {
                    await game.delay();
                }
            }
        },
        subSkill: {
            used: {
                charlotte: true,
                onremove: true,
            },
        },
    },
    zshy_kuichi: {//匮饬
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'phaseEnd',
        },
        filter(event, player) {
            if (player.getHistory('gain', evt => {
                return evt.getParent().name == 'draw' && evt.cards.length;
            }).reduce((sum, evt) => sum + evt.cards.length, 0) < player.maxHp
            ) {
                return false;
            }
            if (player.getHistory('sourceDamage', evt => {
                return evt.num > 0;
            }).reduce((sum, evt) => sum + evt.num, 0) < player.maxHp
            ) {
                return false;
            }
            return true;
        },
        forced: true,
        async content(event, trigger, player) {
            await player.loseHp();
        },
    },
    zshy_shangjue: {//殇决
        audio: 'ext:诸神寰宇/audio/character:2',
        skillAnimation: true,
        animationColor: 'fire',
        juexingji: true,
        derivation: 'zshy_kunli',
        trigger: { player: 'dying' },
        forced: true,
        filter(event, player) {
            return player.hp < 1;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.storage[event.name] = true;
            await player.gainMaxHp();
            await player.recoverTo(player.maxHp);
            await player.drawTo(player.maxHp);
            await player.addSkills('zshy_kunli');
        },
    },
    zshy_kunli: {//困励
        audio: 'ext:诸神寰宇/audio/character:2',
        skillAnimation: true,
        animationColor: 'fire',
        juexingji: true,
        trigger: { player: 'dying' },
        forced: true,
        filter(event, player) {
            return player.hp < 2;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.storage[event.name] = true;
            await player.gainMaxHp();
            await player.recoverTo(player.maxHp);
            await player.drawTo(player.maxHp);
            await player.removeSkills('zshy_kuichi');
        },
    },
    //墟孙翊
    zshy_jiqiao: {//激峭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'phaseBegin',
            player: ['useCardAfter', 'respondAfter'],
        },
        forced: true,
        filter(event, player) {
            return player.getExpansions('zshy_jiqiao').length == 0;
        },
        async content(event, trigger, player) {
            var cards = get.cards(player.maxHp);
            cards.sort(function (a, b) {
                return get.color(b).length - get.color(a).length;
            });
            const gainEvent = player.addToExpansion(cards, 'gain2');
            gainEvent.gaintag.add('zshy_jiqiao');
            await gainEvent;
        },
        onremove(player, skill) {
            var cards = player.getExpansions(skill);
            if (cards.length) player.loseToDiscardpile(cards);
        },
        intro: {
            content: 'expansion',
            markcount: 'expansion',
        },
        group: ['zshy_jiqiao_gain'],
        subSkill: {
            gain: {
                audio: 'zshy_jiqiao',
                trigger: { player: ['useCard', 'respond'] },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    return player.hasCard(card => card.hasGaintag('zshy_jiqiao'), 'x');
                },
                async content(event, trigger, player) {
                    var cards = player.getExpansions('zshy_jiqiao');
                    var dialog = ['激峭：选择获得一张牌'];
                    var reds = [],
                        blacks = [];
                    for (var i of cards) (get.color(i) == 'red' ? reds : blacks).push(i);
                    if (reds.length > 0) {
                        dialog.push('<div class="text center">红色牌</div>');
                        dialog.push(reds);
                    }
                    if (blacks.length > 0) {
                        dialog.push('<div class="text center">黑色牌</div>');
                        dialog.push(blacks);
                    }
                    const result = await player.chooseButton(dialog, true).set('ai', function (button) {
                        var player = _status.event.player;
                        var color = get.color(button.link),
                            cards = player.getExpansions('zshy_jiqiao');
                        if (color == 'red') return get.recoverEffect(player, player, player);
                        if (color == 'black') return get.effect(player, { name: 'losehp' }, player, player);
                        return 0;
                    }).forResult();
                    if (result.bool) {
                        await player.gain(result.links, 'gain2');
                        if (get.color(result.links) == 'red') await player.recover();
                        if (get.color(result.links) == 'black') await player.draw();
                        else return;
                    } else return;
                },
                onremove(player) {
                    var cards = player.getExpansions('zshy_jiqiao');
                    if (cards.length) player.loseToDiscardpile(cards);
                },
            },
        },
    },
    zshy_xiongyi: {//凶疑
        audio: 'ext:诸神寰宇/audio/character:2',
        skillAnimation: true,
        animationColor: 'wood',
        limited: true,
        enable: 'chooseToUse',
        derivation: ['zshy_hunzi', 'zshy_yingzi', 'zshy_yinghun'],
        filter(event, player) {
            if (event.type != 'dying') return false;
            if (player != event.dying) return false;
            return true;
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            if (game.countPlayer(function (current) {
                return current.name1 == 'zshy_AAZZxushiYJCM' || current.name2 == 'zshy_AAZZxushiYJCM';
            }) == 0) {
                if (player.name2 && get.character(player.name2)[3].includes('zshy_xiongyi')) {
                    await player.reinitCharacter(player.name2, 'zshy_AAZZxushiYJCM');
                } else {
                    await player.reinitCharacter(player.name1, 'zshy_AAZZxushiYJCM');
                }
                if (player.hp < player.maxHp) await player.recoverTo(player.maxHp);
            } else {
                await player.addSkills('zshy_hunzi');
                if (player.hp < 1) await player.recoverTo(1);
            }
        },
        ai: {
            order: 1,
            save: true,
            skillTagFilter(player, arg, target) {
                return player == target;
            },
            result: {
                player: 10,
            },
        },
    },
};

const 豆蔻梢头 = {
};

const 祈福 = {
    //墟徐荣
    zshy_xionghuo: {//凶镬
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        filter(event, player) {
            return player.countMark('zshy_xionghuo') > 0;
        },
        filterTarget(card, player, target) {
            return player != target;
        },
        prompt: '出牌阶段，你可交给一名其他角色1枚「戾」',
        async content(event, trigger, player) {
            player.removeMark('zshy_xionghuo', 1);
            event.target.addMark('zshy_xionghuo', 1);
        },
        ai: {
            order: 11,
            result: {
                target(player, target) {
                    if (
                        (player.countMark('zshy_xionghuo') >= 2 ||
                            !game.hasPlayer(function (current) {
                                return current != player && get.attitude(player, current) < 0 && current.hasMark('zshy_xionghuo');
                            })) &&
                        player.countCards('h', function (card) {
                            return (
                                get.tag(card, 'damage') &&
                                player.canUse(card, target, null, true) &&
                                player.getUseValue(card) > 0 &&
                                get.effect_use(target, card, player) > 0 &&
                                target.hasSkillTag('filterDamage', null, {
                                    player: player,
                                    card: card,
                                })
                            );
                        })
                    )
                        return 3 / Math.max(1, target.hp);
                    if (
                        (!player.hasUnknown() &&
                            game.countPlayer(function (current) {
                                return get.attitude(player, current) < 0;
                            }) <= 1) ||
                        player.countMark('zshy_xionghuo') >= 2
                    ) {
                        return -1;
                    }
                    return 0;
                },
            },
            effect: {
                player(card, player, target) {
                    if (player != target && get.tag(card, 'damage') &&
                        target && target.hasMark('zshy_xionghuo') &&
                        !target.hasSkillTag('filterDamage', null, {
                            player: player,
                            card: card,
                        })) return [1, 0, 1, -2];
                },
            },
            threaten: 1.6,
        },
        marktext: '戾',
        intro: {
            name: '戾',
            content: 'mark',
        },
        group: ['zshy_xionghuo_init', 'zshy_xionghuo_damage', 'zshy_xionghuo_effect'],
        subSkill: {
            init: {
                audio: 'zshy_xionghuo',
                trigger: {
                    global: 'roundStart',
                },
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    for (const current of game.players) {
                        current.addMark('zshy_xionghuo', 1, false);
                    }
                },
            },
            damage: {
                audio: 'zshy_xionghuo',
                trigger: {
                    source: 'damageBegin1',
                },
                filter(event, player) {
                    return event.player.countMark('zshy_xionghuo') > 0 && event.player != player;
                },
                forced: true,
                locked: false,
                logTarget: 'player',
                sourceSkill: 'zshy_xionghuo',
                async content(event, trigger, player) {
                    trigger.num += trigger.player.countMark('zshy_xionghuo');
                },
            },
            effect: {
                audio: 'zshy_xionghuo',
                trigger: {
                    global: 'phaseUseBegin',
                },
                filter(event, player) {
                    return event.player.countMark('zshy_xionghuo') > 0 && event.player != player;
                },
                line: false,
                forced: true,
                locked: false,
                logTarget: 'player',
                sourceSkill: 'zshy_xionghuo',
                async content(event, trigger, player) {
                    const target = trigger.player;
                    const result = await player.chooseBool()
                        .set('prompt', get.prompt('zshy_xionghuo'))
                        .set('prompt2', '你获得' + get.translation(target) + '所有的「戾」')
                        .set('ai', () => get.attitude(player, target) > 0)
                        .forResult();
                    const num = target.countMark('zshy_xionghuo');
                    if (!num) return;
                    target.removeMark('zshy_xionghuo', num);
                    if (result?.bool) {
                        player.addMark('zshy_xionghuo', num);
                        return;
                    }
                    switch (get.rand(0, 2)) {
                        case 0:
                            player.line(target, 'fire');
                            await target.damage(num, 'fire', player);
                            if (!target.isIn()) return;
                            target.addSkill('zshy_xionghuo_disable');
                            target.markAuto('zshy_xionghuo_disable', [player]);
                            break;
                        case 1:
                            player.line(target, 'water');
                            await target.loseHp(num);
                            if (!target.isIn()) return;
                            target.addMark('zshy_xionghuo_low', num, false);
                            target.addSkill('zshy_xionghuo_low');
                            break;
                        case 2: {
                            player.line(target, 'green');
                            const cards = target.getGainableCards(player, 'he');
                            if (cards.length) await player.gain(cards.randomGets(2 * num), target, 'giveAuto', 'bySelf');
                            if (target.isIn()) await target.loseMaxHp(num);
                            break;
                        }
                    }
                    await game.delay();
                },
            },
            disable: {
                mod: {
                    playerEnabled(card, player, target) {
                        if (card.name == 'sha' && player.getStorage('zshy_xionghuo_disable').includes(target)) return false;
                    },
                },
                charlotte: true,
                onremove: true,
                mark: true,
                marktext: '禁',
                sourceSkill: 'zshy_xionghuo',
                intro: {
                    content: '不能对$使用【杀】',
                },
            },
            low: {
                mod: {
                    maxHandcard(player, num) {
                        return num - player.countMark('zshy_xionghuo_low');
                    },
                },
                charlotte: true,
                onremove: true,
                mark: true,
                marktext: '牌',
                sourceSkill: 'zshy_xionghuo',
                intro: {
                    content: '手牌上限-#',
                },
            },
        },
    },
    zshy_shajue: {//杀绝
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'dying',
        },
        filter(event, player) {
            if (event.player == player) return false;
            const bool1 = player.hasSkill('zshy_xionghuo') == true;
            const bool2 = get.itemtype(event.parent.cards) == 'cards' && event.parent.cards.some(card => get.position(card, true) == 'o');
            return bool1 || bool2;
        },
        forced: true,
        async content(event, trigger, player) {
            if (player.hasSkill('zshy_xionghuo') == true) player.addMark('zshy_xionghuo', 1);
            var num = 1;
            if (trigger.player.hasMark('zshy_xionghuo')) num += trigger.player.countMark('zshy_xionghuo');
            await player.chooseDrawRecover(num, true);
            if (get.itemtype(trigger.parent.cards) == 'cards' && trigger.parent.cards.some(card => get.position(card, true) == 'o')) {
                await player.gain(trigger.parent.cards.filter(card => get.position(card, true) == 'o'), 'gain2');
            }
        },
        ai: {
            combo: 'zshy_xionghuo',
        },
    },
};

const 笔舌如椽 = {
    //墟钟毓
    zshy_zhidui: {//智对
        audio: 'ext:诸神寰宇/audio/character:2',
        init(player) {
            player.addSkill('zshy_zhidui_mark');
        },
        onremove(player) {
            player.removeSkill('zshy_zhidui_mark');
        },
        trigger: { player: ['useCard', 'respond'] },
        filter(event, player) {
            const history = game.getAllGlobalHistory('useCard'),
                index = history.indexOf(event);
            return index >= 1;
        },
        async cost(event, trigger, player) {
            const history = game.getAllGlobalHistory('useCard'),
                index = history.indexOf(trigger);
            if (index < 1) {
                return;
            }
            const bool1 = get.cardNameLength(trigger.card) === get.cardNameLength(history[index - 1].card);
            const bool2 = get.type2(trigger.card) === get.type2(history[index - 1].card);
            if (bool1 || bool2) {
                const result = await player
                    .chooseButton([
                        get.prompt2(event.skill),
                        [
                            [
                                ['draw', `回复1点体力或摸两张牌`],
                                ['noCount', `令${get.translation(trigger.card)}不计入次数`],
                            ],
                            'textbutton',
                        ],
                    ])
                    .set('ai', button => {
                        if (button.link == 'draw') {
                            return 2;
                        }
                        if (button.link == 'noCount') {
                            const usable = get.player().getCardUsable(get.event().getTrigger().card);
                            if (usable > 0) {
                                return 1.5;
                            }
                            return 2.5;
                        }
                    })
                    .forResult();
                if (result?.links?.length) {
                    event.result = {
                        bool: true,
                        cost_data: result.links[0],
                    };
                }
            } else {
                return;
            };
        },
        async content(event, trigger, player) {
            const link = event.cost_data;
            if (link == 'draw') {
                await player.chooseDrawRecover(2, true);
            }
            if (link == 'noCount') {
                if (trigger.addCount !== false) {
                    trigger.addCount = false;
                    const stat = player.getStat().card,
                        name = trigger.card.name;
                    if (typeof stat[name] === 'number') {
                        stat[name]--;
                    }
                }
            }
        },
        locked: false,
        mod: {
            aiOrder(player, card, num) {
                if (typeof card == 'object') {
                    var history = game.getAllGlobalHistory('useCard');
                    if (!history.length) {
                        return;
                    }
                    var evt = history[history.length - 1];
                    if (evt?.card && get.cardNameLength(evt.card) == get.cardNameLength(card) && get.type(evt.card) == get.type2(card)) {
                        return num + 4;
                    }
                }
            },
        },
        subSkill: {
            mark: {
                charlotte: true,
                init(player, skill) {
                    const history = game.getAllGlobalHistory('useCard'),
                        length = history.length;
                    if (!length) {
                        return;
                    }
                    const card = history[length - 1].card;
                    player.storage[skill] = card;
                    player.markSkill(skill);
                    game.broadcastAll(
                        function (player, type) {
                            if (player.marks.zshy_zhidui_mark) {
                                player.marks.zshy_zhidui_mark.firstChild.innerHTML = get.translation(type).slice(0, 1);
                            }
                        },
                        player,
                        get.type2(card)
                    );
                    //player.addTip(skill,get.translation(skill)+`  ${get.translation(get.type2(card))}${get.cardNameLength(card)}`);
                },
                onremove(player, skill) {
                    delete player.storage[skill];
                    //player.removeTip(skill);
                },
                intro: {
                    markcount(storage, player) {
                        return get.cardNameLength(storage);
                    },
                    content(storage, player) {
                        let str = '';
                        str += `<li>类型：${get.translation(get.type2(storage))}`;
                        str += `<br><li>牌名字数：${get.cardNameLength(storage)}`;
                        return str;
                    },
                },
                silent: true,
                trigger: { global: 'useCard1' },
                async content(event, trigger, player) {
                    lib.skill[event.name].init(player, event.name);
                },
            },
        },
    },
    zshy_jiesi: {//捷思
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        onChooseToUse(event) {
            if (!game.online && !event.zshy_jiesi) {
                event.set(
                    'zshy_jiesi',
                    ['cardPile', 'discardPile']
                        .map(pos => Array.from(ui[pos].childNodes))
                        .flat()
                        .map(card => get.cardNameLength(card))
                        .unique()
                        .sort()
                );
            }
        },
        chooseButton: {
            dialog(event, player) {
                return ui.create.dialog('###捷思###', get.translation('zshy_jiesi_info'));
            },
            chooseControl(event, player) {
                const list = event.zshy_jiesi.slice();
                list.push('cancel2');
                return list;
            },
            check(event, player) {
                const sortlist = [4, 1, 2, 3, 5];
                const list = event.zshy_jiesi.slice();
                return (
                    list.sort((a, b) => {
                        return sortlist.indexOf(a) - sortlist.indexOf(b);
                    })[0] - 1
                );
            },
            backup(result, player) {
                return {
                    audio: 'zshy_jiesi',
                    len: result.control,
                    async content(event, trigger, player) {
                        const len = get.info(event.name).len;
                        const card = get.cardPile(cardx => get.cardNameLength(cardx) == len);
                        if (!card) {
                            player.chat(`一张${len}字牌都没有？！`);
                            return;
                        }
                        await player.gain(card, 'gain2');
                        const skill = 'zshy_jiesi_used';
                        player.addTempSkill(skill, { player: ['phaseUseAfter', 'phaseChange'] });
                        const bool = !player.getStorage(skill).some(cardx => cardx.name == card.name);
                        player.markAuto(skill, card);
                        if (bool) {
                            delete player.getStat().skill.zshy_jiesi;
                            player.chooseDrawRecover(true);
                        }
                    },
                };
            },
        },
        locked: false,
        mod: {
            aiOrder(player, card, num) {
                if (typeof card == 'object') {
                    if (get.type(card) == 'equip') {
                        return num - 3;
                    }
                }
            },
        },
        subSkill: {
            backup: {},
            used: {
                charlotte: true,
                onremove: true,
                intro: {
                    content: storage => '获得过的牌名：' + storage.map(card => get.translation(card.name)).unique(),
                },
            },
        },
        ai: {
            order: 7,
            result: {
                player: 1,
            },
        },
    },
};

const 神·武 = {
    //墟神邓艾
    zshy_tuoyu: {//拓域
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: ['gainAfter'] },
        charlotte: true,
        forced: true,
        filter(event, player) {
            return player.countCards('h') > 0 && player.getStorage('zshy_tuoyu').length > 0;
        },
        async content(event, trigger, player) {
            let hs = player.getCards('h'),
                tags = ['zshy_tuoyu_fengtian', 'zshy_tuoyu_qingqu', 'zshy_tuoyu_junshan'];
            let storage = player.getStorage('zshy_tuoyu');
            for (let i = 0; i < hs.length; i++) {
                for (let card of hs) {
                    for (let j = 0; j < tags.length; j++) {
                        const tag = `${tags[j]}_tag`;
                        if (storage.includes(tags[j])) {
                            if (!card.hasGaintag(tag)) {
                                card.addGaintag(tag);
                            }
                        }
                    }
                }
            };
        },
        intro: {
            content: '已激活的副区域：$',
        },
        group: 'zshy_tuoyu_effect',
        subSkill: {
            effect: {
                mod: {
                    targetInRange(card, player, target) {
                        if (get.suit(card) == 'unsure') {
                            return true;
                        }
                        if (!card.cards) {
                            return;
                        }
                        for (var i of card.cards) {
                            if (i.hasGaintag('zshy_tuoyu_qingqu_tag')) {
                                return true;
                            }
                        }
                    },
                    cardUsable(card, player, num) {
                        if (get.suit(card) == 'unsure') {
                            return Infinity;
                        }
                        if (!card.cards) {
                            return;
                        }
                        for (var i of card.cards) {
                            if (i.hasGaintag('zshy_tuoyu_qingqu_tag')) {
                                return Infinity;
                            }
                        }
                    },
                },
                audio: 'zshy_tuoyu',
                trigger: { player: 'useCard' },
                forced: true,
                filter(event, player) {
                    const tags = ['zshy_tuoyu_fengtian_tag', 'zshy_tuoyu_qingqu_tag', 'zshy_tuoyu_junshan_tag'],
                        card = event.card;
                    return player.hasHistory('lose', function (evt) {
                        const evtx = evt.relatedEvent || evt.getParent();
                        if (evtx != event) {
                            return false;
                        }
                        for (const i in evt.gaintag_map) {
                            for (const tag of evt.gaintag_map[i]) {
                                if (tags.includes(tag)) {
                                    return true;
                                }
                            }
                        }
                        return false;
                    });
                },
                async content(event, trigger, player) {
                    const tags = ['zshy_tuoyu_fengtian_tag', 'zshy_tuoyu_qingqu_tag', 'zshy_tuoyu_junshan_tag'],
                        card = trigger.card;
                    player.hasHistory('lose', function (evt) {
                        const evtx = evt.relatedEvent || evt.getParent();
                        if (evtx != trigger) {
                            return false;
                        }
                        for (const i in evt.gaintag_map) {
                            tags.removeArray(evt.gaintag_map[i]);
                        }
                        return tags.length == 0;
                    });
                    if (!tags.includes('zshy_tuoyu_fengtian_tag')) {
                        if (get.tag(card, 'damage') > 0 || get.tag(card, 'recover') > 0) {
                            trigger.baseDamage++;
                            game.log(card, '的伤害值/回复值+1');
                        }
                    }
                    if (!tags.includes('zshy_tuoyu_qingqu_tag')) {
                        if (trigger.addCount !== false) {
                            trigger.addCount = false;
                            let stat = player.getStat('card');
                            if (stat[card.name] && stat[card.name] > 0) {
                                stat[card.name]--;
                            }
                            game.log(card, '不计入次数限制');
                        }
                    }
                    if (!tags.includes('zshy_tuoyu_junshan_tag')) {
                        game.log(card, '不可被响应');
                        trigger.directHit.addArray(game.filterPlayer());
                    }
                },
            },
        },
        ai: {
            combo: 'zshy_xianjin',
        },
    },
    zshy_xianjin: {//险进
        init(player) {
            var num = game.getAllGlobalHistory('changeHp', evt => {
                return evt.getParent().name == 'damage' && (evt.getParent().player == player || (evt.getParent().source && evt.getParent().source == player));
            }).concat(
                game.getAllGlobalHistory('changeHp', evt => {
                    return evt.getParent().name == 'damage' && evt.getParent().player == player && evt.getParent().source && evt.getParent().source == player;
                })
            ).length;
            if (num) {
                player.addMark('zshy_xianjin', num, false);
            }
        },
        onremove: true,
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'damageEnd',
            source: 'damageSource',
        },
        filter(event, player) {
            return player.countMark('zshy_xianjin') % 1 == 0;
        },
        charlotte: true,
        forced: true,
        async content(event, trigger, player) {
            let result;
            var tags = ['zshy_tuoyu_fengtian', 'zshy_tuoyu_qingqu', 'zshy_tuoyu_junshan'];
            tags.removeArray(player.getStorage('zshy_tuoyu'));
            if (!tags.length) {
                await player.draw(3);
                return;
            } else if (tags.length == 1) {
                result = { control: tags[0] };
            } else {
                result = await player.chooseControl(tags).set('prompt', '险峻：选择激活一个副区域标签').forResult();
            }
            var control = result.control;
            game.log(player, '激活了副区域', '#y' + get.translation(control));
            player.markAuto('zshy_tuoyu', [control]);
            player.popup(get.translation(control + '_tag'));
            await player.draw();
        },
        group: 'zshy_xianjin_mark',
        intro: { content: '已造成或受到#次伤害' },
        subSkill: {
            mark: {
                charlotte: true,
                trigger: {
                    player: 'damageEnd',
                    source: 'damageSource',
                },
                forced: true,
                popup: false,
                firstDo: true,
                async content(event, trigger, player) {
                    player.addMark('zshy_xianjin', 1, false);
                },
            },
        },
        ai: {
            effect: {
                player(card, player, target) {
                    if (!get.tag(card, 'damage') || player.countMark('zshy_xianjin') % 2 || player.hasSkillTag('jueqing', false, target)) {
                        return;
                    }
                    if (player.isMaxHandcard()) {
                        return [1, 1];
                    }
                    return [1, Math.min(3, 1 + player.getStorage('zshy_tuoyu').length)];
                },
            },
        },
    },
    zshy_qijing: {//奇径
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseEnd' },
        filter(event, player) {
            return player.getStorage('zshy_tuoyu').length == 3;
        },
        forced: true,
        charlotte: true,
        juexingji: true,
        derivation: 'zshy_cuixin',
        skillAnimation: true,
        animationColor: 'orange',
        seatRelated: 'changeSeat',
        async content(event, trigger, player) {
            let result;
            player.awakenSkill(event.name);
            await player.addSkills('zshy_cuixin');
            if (game.countPlayer() > 2) {
                if (player == trigger.player && !trigger.skill) {
                    var evt = trigger.getParent();
                    if (evt.name == 'phaseLoop' && evt._isStandardLoop) {
                        evt.player = player.previous;
                        _status.lastPhasedPlayer = player.next;
                    }
                }
                result = await player
                    .chooseTarget(
                        '请选择一名要更换座次的角色，将自己移动到该角色的上家位置',
                        function (card, player, target) {
                            return target != player && target != player.next;
                        },
                        true
                    )
                    .set('ai', function (target) {
                        var player = _status.event.player;
                        var current = _status.currentPhase?.next;
                        var max = 20,
                            att = 0;
                        while (max > 0) {
                            max--;
                            if (current == target) {
                                return att;
                            }
                            att -= get.attitude(player, current);
                            current = current.next;
                        }
                        return att;
                    }).forResult();
            } else {
                return;
            }
            if (result.bool) {
                var target = result.targets[0];
                game.broadcastAll(
                    function (target1, target2) {
                        game.swapSeat(target1, target2, null, true);
                    },
                    player,
                    target
                );
            } else {
                return;
            }
            player.insertPhase();
        },
        ai: {
            combo: 'zshy_tuoyu',
        },
    },
    zshy_cuixin: {//摧心
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCardAfter' },
        filter(event, player) {
            if (!event._zshy_cuixin || get.type(event.card, null, false) == 'delay' || get.type(event.card, null, false) == 'equip') {
                return false;
            }
            var card = {
                name: event.card.name,
                nature: event.card.nature,
                isCard: true,
            },
                list = event._zshy_cuixin;
            for (var target of list) {
                var targetx = player[target]();
                if (lib.filter.targetEnabled2(card, targetx, player)) {
                    return true;
                }
            }
            return false;
        },
        charlotte: true,
        direct: true,
        async content(event, trigger, player) {
            let result;
            var card = {
                name: trigger.card.name,
                nature: trigger.card.nature,
                isCard: true,
            };
            event.card = card;
            var list = [];
            trigger._zshy_cuixin.forEach(target => {
                var targetx = player[target]();
                if (lib.filter.targetEnabled2(card, targetx, player)) {
                    list.add(targetx);
                }
            });
            if (list.length == 1) {
                event.target = list[0];
                result = await player
                    .chooseBool('摧心：是否视为对' + get.translation(list[0]) + '使用' + get.translation(card) + '？')
                    .set('goon', get.effect(list[0], card, player, player) > 0)
                    .set('ai', () => _status.event.goon).forResult();
            } else {
                result = await player
                    .chooseTarget('摧心：是否视为对上家或下家使用' + get.translation(card) + '？', '操作提示：从上家或下家中选择一名角色作为使用目标', function (card, player, target) {
                        return (target == player.getNext() || target == player.getPrevious()) && lib.filter.targetEnabled2(_status.event.getParent().card, target, player);
                    })
                    .set('ai', function (target) {
                        var player = _status.event.player;
                        return get.effect(target, _status.event.getParent().card, player, player);
                    }).forResult();
            }
            if (result.bool) {
                var target = event.target || result.targets[0];
                await player.useCard(event.card, target, false, 'zshy_cuixin');
            }
        },
        group: 'zshy_cuixin_silent',
        subSkill: {
            silent: {
                trigger: { player: 'useCardToPlayered' },
                silent: true,
                forced: true,
                popup: false,
                firstDo: true,
                charlotte: true,
                filter(event, player) {
                    if (!event.isFirstTarget || event.getParent().skill == 'zshy_cuixin') {
                        return false;
                    }
                    if (event.targets.length == 0) {
                        return false;
                    }
                    return event.targets.includes(player.getNext()) || event.targets.includes(player.getPrevious());
                },
                async content(event, trigger, player) {
                    var list = [];
                    if (trigger.targets.includes(player.getNext())) {
                        list.push('getPrevious');
                    }
                    if (trigger.targets.includes(player.getPrevious())) {
                        list.push('getNext');
                    }
                    trigger.getParent()._zshy_cuixin = list;
                },
            },
        },
    },
    //墟神黄忠
    zshy_lieqiong: {//裂穹
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'damageBefore',
        },
        charlotte: true,
        filter(event, player) {
            return event.player != player && event.player.isIn();
        },
        check(event, player) {
            return get.attitude(player, event.player) < 0;
        },
        prompt2(event, player) {
            return '令' + get.translation(event.player) + '立即结算濒死';
        },
        async content(event, trigger, player) {
            let target = trigger.player;
            target.hp = 0;
            await target.update();
            event._dyinged = true;
            await target.dying(event);
            await player.gainMaxHp();
            player.chooseDrawRecover(3, true);
            //if (!trigger.player.isIn()) { }
        },
        ai: {
            expose: 0.3,
        },
    },
    zshy_SHZzhanjue: {//斩决
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['phaseZhunbeiBegin', 'phaseJieshuBegin'],
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
            if (event.name == 'phaseJieshu') {
                return player.isDamaged();
            }
            return true;
        },
        async content(event, trigger, player) {
            if (trigger.name == 'phaseZhunbei') {
                player.draw(player.getHp());
            } else {
                player.draw(player.getDamagedHp());
            };
        },
        mod: {
            targetInRange(card) {
                if (get.tag(card, 'damage') == true) return true;
            },
        },
        group: ['zshy_SHZzhanjue_directHit', 'zshy_SHZzhanjue_recover'],
        subSkill: {
            directHit: {
                audio: 'zshy_SHZzhanjue',
                trigger: {
                    player: 'useCard',
                },
                charlotte: true,
                forced: true,
                firstDo: true,
                filter(event, player) {
                    return get.tag(event.card, 'damage') == true;
                },
                async content(event, trigger, player) {
                    trigger.directHit.addArray(game.players);
                    game.log(trigger.card, '不可被响应');
                },
            },
            recover: {
                audio: 'zshy_SHZzhanjue',
                trigger: {
                    source: 'damageAfter',
                },
                charlotte: true,
                forced: true,
                firstDo: true,
                filter(event, player) {
                    return player.isDamaged();
                },
                async content(event, trigger, player) {
                    player.recover(trigger.num);
                },
            },
        },
    },
    //墟神姜维
    zshy_jiufa: {//九伐
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['useCardAfter', 'respondAfter'] },
        charlotte: true,
        frequent: true,
        filter(event, player) {
            return event.zshy_jiufa_counted && player.getStorage('zshy_jiufa').length >= 9;
        },
        async content(event, trigger, player) {
            player.unmarkSkill(event.name);
            event.cards = get.cards(9);
            event.cards.sort(function (a, b) {
                return get.number(b) - get.number(a);
            });
            await game.cardsGotoOrdering(event.cards);
            event.videoId = lib.status.videoId++;
            game.broadcastAll(
                function (player, id, cards) {
                    var str;
                    if (player == game.me && !_status.auto) {
                        str = '九伐：选择任意张点数满足条件的牌';
                    } else {
                        str = '九伐';
                    }
                    var dialog = ui.create.dialog(str, cards);
                    dialog.videoId = id;
                },
                player,
                event.videoId,
                event.cards
            );
            event.time = get.utc();
            game.addVideo('showCards', player, ['九伐', get.cardsInfo(event.cards)]);
            game.addVideo('delay', null, 2);
            var next = player.chooseButton([0, 9], true);
            next.set('dialog', event.videoId);
            next.set('filterButton', function (button) {
                var num = get.number(button.link),
                    cards = _status.event.getParent().cards;
                for (var i of ui.selected.buttons) {
                    if (get.number(i.link) == num) return false;
                }
                return true;
            });
            next.set('ai', function (button) {
                return get.value(button.link, _status.event.player);
            });
            const result = await next.forResult();
            if (result.bool && result.links && result.links.length) {
                event.cards2 = result.links;
            }
            var time = 1000 - (get.utc() - event.time);
            if (time > 0) {
                await game.delay(0, time);
            }
            game.broadcastAll('closeDialog', event.videoId);
            var cards2 = event.cards2;
            if (cards2 && cards2.length) {
                await player.gain(cards2, 'log', 'gain2');
                await player.gainMaxHp(9 - cards2.length);
                await player.recover(9 - cards2.length);
            }
            else {
                await player.gainMaxHp(9);
                await player.recover(9);
            }
        },
        marktext: '九伐',
        intro: {
            content: '已记录牌名：$',
            onunmark: true,
        },
        group: 'zshy_jiufa_count',
        subSkill: {
            count: {
                trigger: { global: ['useCard1', 'respond'] },
                forced: true,
                charlotte: true,
                popup: false,
                firstDo: true,
                filter(event, player) {
                    return !player.getStorage('zshy_jiufa').includes(event.card.name);
                },
                async content(event, trigger, player) {
                    trigger.zshy_jiufa_counted = true;
                    player.markAuto('zshy_jiufa', [trigger.card.name]);
                },
            },
        },
    },
    zshy_tianren: {//天任
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['loseAfter', 'cardsDiscardAfter', 'loseAsyncAfter'] },
        charlotte: true,
        forced: true,
        filter(event, player) {
            if (event.name.indexOf('lose') === 0) {
                if (event.getlx === false || event.position != ui.discardPile) return false;
            } else {
                var evt = event.getParent();
                if (evt.relatedEvent && evt.relatedEvent.name == 'useCard') return false;
            }
            for (var i of event.cards) {
                var owner = false;
                if (event.hs && event.hs.includes(i)) owner = event.player;
                var type = get.type(i, null, owner);
                if (type == 'basic' || type == 'trick') return true;
            }
            return false;
        },
        async content(event, trigger, player) {
            var num = 0;
            for (var i of trigger.cards) {
                var owner = false;
                if (trigger.hs && trigger.hs.includes(i)) owner = trigger.player;
                var type = get.type(i, null, owner);
                if (type == 'basic' || type == 'trick') num++;
            }
            player.addMark('zshy_tianren', num);
        },
        group: 'zshy_tianren_maxHp',
        intro: { content: 'mark' },
        subSkill: {
            maxHp: {
                trigger: { player: ['zshy_tianrenAfter', 'gainMaxHpAfter', 'loseMaxHpAfter'] },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    return player.countMark('zshy_tianren') >= player.maxHp;
                },
                async content(event, trigger, player) {
                    player.removeMark('zshy_tianren', player.maxHp);
                    await player.gainMaxHp();
                    await player.recover();
                    await player.draw(2);
                },
            },
        },
    },
    zshy_pingxiang: {//平襄
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        charlotte: true,
        skillAnimation: true,
        animationColor: 'ice',
        filter(event, player) {
            return player.maxHp > 9;
        },
        async content(event, trigger, player) {
            let result;
            await player.loseMaxHp(9);
            event.num = 0;
            do {
                event.num++;
                result = await player.chooseUseTarget({ name: 'sha', nature: 'fire', isCard: true, },
                    '请选择火【杀】的目标（' + (event.num == 9 ? '⑨' : event.num) + '/9）', false).forResult();
            } while (result.bool && event.num < 9 && player.isIn());
        },
        mod: {
            maxHandcardBase(player) {
                return player.maxHp;
            },
        },
        ai: {
            order() {
                return get.order({
                    name: 'sha',
                    nature: 'fire',
                    isCard: true,
                });
            },
            result: {
                player(player) {
                    if (
                        player.hasValueTarget({
                            name: 'sha',
                            nature: 'fire',
                            isCard: true,
                        })
                    )
                        return 1;
                    return 0;
                },
            },
            combo: 'zshy_tianren',
        },
    },
    //墟神马超
    zshy_shouli: {//狩骊
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['chooseToUse', 'chooseToRespond'],
        charlotte: true,
        hiddenCard(player, name) {
            if (player != _status.currentPhase && (name == 'sha' || name == 'shan')) return true;
        },
        filter(event, player) {
            if (event.responded || event.zshy_shouli || event.type == 'wuxie') return false;
            if (game.hasPlayer(function (current) {
                return current.getCards('e', card => get.type(card) == 'equip' && get.color(card) == 'black').length > 0;
            }) && event.filterCard({
                name: 'sha',
                storage: { zshy_shouli: true },
            }, player, event)) return true;
            if (game.hasPlayer(function (current) {
                return current.getCards('e', card => get.type(card) == 'equip' && get.color(card) != 'black').length > 0;
            }) && event.filterCard({
                name: 'shan',
                storage: { zshy_shouli: true },
            }, player, event)) return true;
            return false;
        },
        delay: false,
        filterTarget(card, player, target) {
            var event = _status.event, evt = event;
            if (event._backup) evt = event._backup;
            var eqshan = target.getCards('e', card => get.type(card, false) == 'equip' && get.color(card) != 'black');
            var eqsha = target.getCards('e', card => get.type(card, false) == 'equip' && get.color(card) == 'black');
            if (eqshan.length && eqshan.some(card => evt.filterCard(get.autoViewAs({
                name: 'shan',
                storage: { zshy_shouli: true },
            }, [card]), player, event))) return true;
            return eqsha.some(card => {
                var sha = get.autoViewAs({
                    name: 'sha',
                    storage: { zshy_shouli: true },
                }, [card]);
                if (evt.filterCard(sha, player, event)) {
                    if (!evt.filterTarget) return true;
                    return game.hasPlayer(function (current) {
                        return evt.filterTarget(sha, player, current);
                    })
                };
            })
        },
        prompt: '将场上一张黑/非黑色装备牌当作【杀】/【闪】使用或打出',
        async content(event, trigger, player) {
            let result;
            var evt = event.getParent(2);
            evt.set('zshy_shouli', true);
            var list = [];
            var eqshan = event.target.getCards('e', card => get.type(card, false) == 'equip' && get.color(card) != 'black');
            var eqsha = event.target.getCards('e', card => get.type(card, false) == 'equip' && get.color(card) == 'black');
            var backupx = _status.event;
            _status.event = evt;
            try {
                if (eqshan.length && eqshan.some(card => {
                    var shan = get.autoViewAs({
                        name: 'shan',
                        storage: { zshy_shouli: true },
                    }, [card]);
                    if (evt.filterCard(shan, player, event)) return true;
                    return false;
                })) list.push('shan');
                if (eqsha.length && eqsha.some(card => {
                    var sha = get.autoViewAs({
                        name: 'sha',
                        storage: { zshy_shouli: true },
                    }, [card]);
                    if (evt.filterCard(sha, player, evt) && (!evt.filterTarget || game.hasPlayer(function (current) {
                        return evt.filterTarget(sha, player, current);
                    }))) return true;
                    return false;
                })) list.push('sha');
            } catch (e) { game.print(e) };
            _status.event = backupx;
            if (list.length == 1) {
                event.cardName = list[0];
                var cards = list[0] == 'shan' ? eqshan : eqsha;
                if (cards.length == 1) result = {
                    bool: true,
                    links: [cards[0]],
                }
                else result = await player.choosePlayerCard(true, event.target, 'e').set('filterButton', function (button) {
                    return _status.event.cards.includes(button.link);
                }).set('cards', cards).forResult()
            }
            else result = await player.choosePlayerCard(true, event.target, 'e').forResult();
            var evt = event.getParent(2);
            if (result.bool && result.links && result.links.length) {
                var name = (event.cardName || get.type(result.links[0]) == 'equip' && (get.color(result.links[0]) == 'black' ? 'sha' : 'shan'));
                if (evt.name == 'chooseToUse') {
                    game.broadcastAll(function (result, name) {
                        lib.skill.zshy_shouli_backup.viewAs = {
                            name: name,
                            cards: [result],
                            storage: { zshy_shouli: true },
                        };
                        lib.skill.zshy_shouli_backup.prompt = ('选择' + get.translation(name) + '（' + get.translation(result) + '）的目标');
                    }, result.links[0], name);
                    evt.set('_backupevent', 'zshy_shouli_backup');
                    evt.backup('zshy_shouli_backup');
                    evt.set('openskilldialog', '选择' + get.translation(name) + '（' + get.translation(result.links[0]) + '）的目标');
                    evt.set('norestore', true);
                    evt.set('custom', {
                        add: {},
                        replace: { window() { } }
                    });
                }
                else {
                    delete evt.result.skill;
                    delete evt.result.used;
                    evt.result.card = get.autoViewAs({
                        name: name,
                        cards: [result.links[0]],
                        storage: { zshy_shouli: true },
                    }, result.links);
                    evt.result.cards = [result.links[0]];
                    event.target.$give(result.links[0], player, false);
                    evt.redo();
                    return;
                }
            }
            evt.goto(0);
        },
        ai: {
            respondSha: true,
            respondShan: true,
            skillTagFilter(player, tag) {
                if (tag == 'respondSha') return game.hasPlayer(function (current) {
                    return current.hasCard(card => get.type(card, false) == 'equip' && get.color(card, false) == 'black', 'e');
                });
                return game.hasPlayer(function (current) {
                    return current.hasCard(card => get.type(card, false) == 'equip' && get.color(card, false) != 'black', 'e');
                });
            },
            order() {
                return [2, 4, 6].randomGet();
            },
            result: {
                player(player, target) {
                    var att = Math.max(8, get.attitude(player, target));
                    if (_status.event.type != 'phase') return 9 - att;
                    if (!player.hasValueTarget({ name: 'sha' })) return 0;
                    return 9 - att;
                },
            },
        },
        mod: {
            cardUsable(card) {
                if (card.storage && card.storage.zshy_shouli) return Infinity;
            },
            targetInRange(card) {
                if (card.storage && card.storage.zshy_shouli) return true;
            },
            globalFrom(from, to, distance) {
                var num = game.countPlayer(function (current) {
                    return current.countCards('ej') > 0;
                });
                if (num > 0) return distance - num;
            },
        },
        group: 'zshy_shouli_Equip',
        subSkill: {
            Equip: {
                audio: 'ext:诸神寰宇/audio/character:2',
                trigger: {
                    global: 'phaseZhunbeiBegin',
                },
                charlotte: true,
                'prompt2'(event, player) {
                    return '你可以令所有角色依次执行一项：①使用一张装备牌并摸一张牌；②随机使用牌堆或弃牌堆中一张装备牌。';
                },
                async content(event, trigger, player) {
                    let result;
                    event.targets = game.filterPlayer().sortBySeat(player);
                    event.target = event.targets.shift();
                    await game.delayx();
                    while (event.target && player.isIn()) {
                        var str = '狩骊：使用一张装备牌并摸一张牌，或随机使用牌堆或弃牌堆中一张装备牌';
                        player.line(event.target, 'green');
                        if (!event.target.countCards('hs', { type: 'equip' })) result = { bool: false };
                        else result = await event.target.chooseToUse(str, function (card, player, event) {
                            if (get.type(card) != 'equip') return false;
                            return lib.filter.filterCard.apply(this, arguments);
                        }).set('ai', () => 1).forResult();
                        if (result.bool) await event.target.draw();
                        else {
                            var card = get.cardPile(function (card) {
                                var type = get.subtype(card);
                                if (get.type(card) != 'equip') return false;
                                return event.target.canUse(card, event.target);
                            });
                            if (card) await event.target.chooseUseTarget(card, 'nopopup', 'noanimate', true);
                        }
                        event.target = event.targets.shift();
                    }
                },
            },
            backup: {
                async precontent(event, trigger, player) {
                    const result = event.result;
                    if (!result?.card?.cards) return;
                    var cards = result.card.cards;
                    event.result.cards = cards;
                    event.result._apply_args = { addSkillCount: false };
                    var owner = get.owner(cards[0]);
                    event.target = owner;
                    if (owner && player) {
                        owner.$give(cards[0], player, false);
                        player.popup(event.result.card.name, 'metal');
                        await game.delayx();
                    }
                    event.getParent().addCount = false;
                },
                filterCard() {
                    return false;
                },
                prompt: '请选择【杀】的目标',
                selectCard: -1,
                log: false,
            }
        },
    },
    zshy_hengwu: {//横骛
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCard', 'respond'],
        },
        charlotte: true,
        direct: true,
        locked: true,
        firstDo: true,
        filter(event, player) {
            var suit = get.suit(event.card);
            var type = get.type(event.card);
            if (!player.hasCard(function (card) {
                return get.suit(card, player) == suit;
            }, 'h')) return true;
            if (type == 'basic') {
                return game.hasPlayer(function (current) {
                    return current != player && !current.hasSkill('baiban');
                });
            }
            return false;
        },
        async content(event, trigger, player) {
            let result;
            var suit = get.suit(trigger.card);
            if (!player.hasCard(function (card) {
                return get.suit(card, player) == suit;
            }, 'h')) {
                var num = game.countPlayer(function (current) {
                    return current.countCards('ej', function (card) {
                        return get.suit(card, current) == suit;
                    });
                });
                player.logSkill('zshy_hengwu');
                await player.chooseDrawRecover(Math.max(1, num), true);
            }
            var type = get.type(trigger.card);
            if ((type == 'basic') && game.hasPlayer(function (current) {
                return current != player && !current.hasSkill('baiban');
            })) {
                var str = '令任意名其他角色本回合非状态技失效';
                result = await player.chooseTarget(get.prompt('zshy_hengwu'), str, [1, Infinity], function (card, player, target) {
                    return target != player && !target.hasSkill('baiban');
                }).set('ai', function (target) {
                    var att = get.attitude(_status.event.player, target);
                    if (target == _status.currentPhase) return -att * 2;
                    return -att * Math.min(4, target.hp);
                }).forResult();
            }
            else return;
            if (result.bool) {
                player.logSkill('zshy_hengwu', result.targets);
                let targets = result.targets.sortBySeat();
                for (const target of targets) {
                    target.addTempSkill('baiban', { player: 'phaseBegin' });
                }
            }
        },
        group: 'zshy_hengwu_Damage',
        subSkill: {
            Damage: {
                audio: 'zshy_hengwu',
                trigger: {
                    global: 'damageBefore',
                },
                charlotte: true,
                direct: true,
                filter(event, player) {
                    var target = event.player;
                    return target.isIn() && (target.hasSkill('fengyin') || target.hasSkill('baiban'));
                },
                async content(event, trigger, player) {
                    var list = [
                        '令' + get.translation(trigger.player) + '摸两张牌并恢复非锁定或状态技',
                        '令' + get.translation(trigger.player) + '受到的伤害翻倍并改为雷属性',
                    ];
                    const result = await player.chooseControl('cancel2').set('choiceList', list).set('ai', function () {
                        var target = trigger.player, att = get.attitude(player, target);
                        var eff = get.damageEffect(target, player, player, 'thunder');
                        if (att > 0) return 0;
                        if (att < 0 && eff > 0) return 1;
                        return 'cancel2';
                    }).forResult();
                    if (result.control != 'cancel2') {
                        var target = trigger.player;
                        player.logSkill('zshy_hengwu', target);
                        if (result.index == 0) {
                            await target.draw(2);
                            target.removeSkill('fengyin');
                            target.removeSkill('baiban');
                        }
                        else {
                            trigger.num += trigger.num;
                            game.setNature(trigger, 'thunder');
                        }
                    }
                },
            },
        },
    },
    //墟神庞统
    zshy_luansuo: {//鸾锁
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'phaseBegin' },
        filter(event, player) {
            return game.hasPlayer(target => target.countCards('h'));
        },
        charlotte: true,
        forced: true,
        logTarget(event, player) {
            return game.filterPlayer(target => target.countCards('h'));
        },
        async content(event, trigger, player) {
            for (const i of event.targets) {
                if (event.target != player) i.addTempSkill('zshy_luansuo_debuff');
                if (event.target != player) i.addGaintag(i.getCards('h'), 'zshy_luansuo_debuff');
            }
        },
        global: 'zshy_luansuo_discard',
        subSkill: {
            discard: {
                charlotte: true,
                mod: {
                    cardDiscardable(card) {
                        if (_status.currentPhase?.hasSkill('zshy_luansuo') && get.position(card) === 'h') return false;
                    },
                    canBeDiscarded(card) {
                        if (_status.currentPhase?.hasSkill('zshy_luansuo') && get.position(card) === 'h') return false;
                    },
                },
            },
            debuff: {
                mod: {
                    cardname(card) {
                        if (get.itemtype(card) !== 'card' || get.position(card) !== 'h') return;
                        if (card.hasGaintag('zshy_luansuo_debuff')) return 'tiesuo';
                    },
                    cardnature(card) {
                        if (get.itemtype(card) !== 'card' || get.position(card) !== 'h') return;
                        if (card.hasGaintag('zshy_luansuo_debuff')) return false;
                    },
                    aiOrder(player, card, num) {
                        if (num > 0 && get.name(card, player) === 'huogong') return 0;
                    },
                    aiValue(player, card, num) {
                        if (num > 0 && get.name(card, player) === 'huogong') return 0.01;
                    },
                    aiUseful(player, card, num) {
                        if (num > 0 && get.name(card, player) === 'huogong') return 0;
                    },
                },
                charlotte: true,
                onremove(player, skill) {
                    player.removeGaintag(skill);
                },
            },
        },
    },
    zshy_fengliao: {//凤燎
        audio: 'ext:诸神寰宇/audio/character:2',
        zhuanhuanji: true,
        mark: true,
        marktext: '☯',
        intro: {
            content(storage) {
                if (storage) return '你使用牌指定目标后，你对其造成1点火焰伤害。';
                return '你使用牌指定目标后，你摸一张牌。';
            },
        },
        trigger: { player: 'useCardToPlayered' },
        charlotte: true,
        forced: true,
        logTarget: 'target',
        async content(event, trigger, player) {
            player.changeZhuanhuanji('zshy_fengliao');
            const { target } = trigger;
            if (player.storage.zshy_fengliao) {
                await player.draw();
            } else {
                await target.damage('fire', player);
            }
        },
        mod: {
            aiOrder(player, card, num) {
                if (num <= 0 || _status._zshy_fengliao_check) return;
                const info = get.info(card);
                if (!info || info.notarget) return;
                const select = info.selectTarget;
                const range = get.select(typeof select == 'function' ? select(card, player) : select).slice();
                game.checkMod(card, player, range, 'selectTarget', player);
                if (range[1] > 1 || range[1] === 0) return;
                const targets = game.filterPlayer(current => player.canUse(card, current));
                if (!targets.length || (range[1] === -1 && targets.length !== 1)) return;
                _status._zshy_fengliao_check = true;
                try {
                    targets.sort((a, b) => get.effect(b, card, player, player) - get.effect(a, card, player, player));
                    const benefit = player.storage.zshy_fengliao
                        ? get.damageEffect(targets[0], player, player, 'fire')
                        : get.effect(player, { name: 'draw' }, player, player);
                    if (benefit > 0) return num + 15;
                } finally {
                    delete _status._zshy_fengliao_check;
                }
            },
        },
        ai: {
            fireAttack: true,
            effect: {
                player(card, player, target) {
                    if (_status._zshy_fengliao_check || !card || typeof card !== 'object' || !player || !target) return;
                    const info = get.info(card);
                    if (!info || info.notarget) return;
                    const select = info.selectTarget;
                    const range = get.select(typeof select == 'function' ? select(card, player) : select).slice();
                    game.checkMod(card, player, range, 'selectTarget', player);
                    if (range[1] === 0) return;
                    if (range[1] === -1 ? game.hasPlayer(i => i !== target && player.canUse(card, i)) : ui.selected.targets.length) return;
                    _status._zshy_fengliao_check = true;
                    try {
                        const benefit = player.storage.zshy_fengliao
                            ? get.damageEffect(target, player, player, 'fire')
                            : get.effect(player, { name: 'draw' }, player, player);
                        return [1, benefit];
                    } finally {
                        delete _status._zshy_fengliao_check;
                    }
                },
            },
        },
    },
    zshy_kunyu: {//鹍浴
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'dieBegin' },
        filter(event, player) {
            if (!(event.getParent().name !== 'giveup' && player.maxHp > 0)) return false;
            return get.cardPile(c => get.tag(c, 'fireDamage'));
        },
        charlotte: true,
        forced: true,
        async content(event, trigger, player) {
            const card = get.cardPile(c => get.tag(c, 'fireDamage'));
            if (!card) return;
            await game.cardsGotoSpecial(card);
            game.log(player, '将', card, '移出游戏');
            trigger.cancel();
            await player.recoverTo(1);
            Promise.all(game.filterPlayer(function (current) {
                return current != player;
            }).map(function (target) {
                target.damage('fire');
            }))
        },
        group: 'zshy_kunyu_debuff',
        subSkill: {
            debuff: {
                trigger: {
                    global: 'phaseBefore',
                    player: ['gainMaxHpBegin', 'loseMaxHpBegin', 'enterGame'],
                },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    let bool = player.maxHp !== 1;
                    if (event.name === 'phase') return bool && game.phaseNumber === 0;
                    return true;
                },
                async content(event, trigger, player) {
                    if (['gainMaxHp', 'loseMaxHp'].includes(trigger.name)) {
                        trigger.cancel();
                    } else {
                        player.maxHp = 1;
                        player.update();
                    }
                },
            },
        },
    },
    //墟神许褚
    zshy_zhengqing: {//争擎
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseEnd' },
        charlotte: true,
        forced: true,
        filter() {
            return (
                game.hasPlayer(current => {
                    return current.countMark('zshy_zhengqing');
                }) || lib.skill.zshy_zhengqing.getMostInfoLastRound()[0] > 0
            );
        },
        getMostInfoLastRound() {
            let max = -1,
                players = [];
            const history = game.getAllGlobalHistory();
            if (history.length <= 1) {
                return [max, players];
            }
            for (let i = history.length - 1; i >= 0; i--) {
                const evts = history[i]['everything'].filter(evt => {
                    if (evt.name !== 'damage') {
                        return false;
                    }
                    const source = evt.source;
                    return source && source.isIn();
                });
                if (evts.length) {
                    let curMax = -1,
                        curPlayers = [];
                    const map = {};
                    for (const evt of evts) {
                        const source = evt.source;
                        const id = source.playerid;
                        if (typeof map[id] !== 'number') {
                            map[id] = 0;
                        }
                        map[id] += evt.num;
                        if (map[id] > curMax) {
                            curMax = map[id];
                            curPlayers = [source];
                        } else if (map[id] == curMax) {
                            curPlayers.add(source);
                        }
                    }
                    if (curMax > max) {
                        max = curMax;
                        players = curPlayers.slice();
                    } else if (curMax === max) {
                        players.addArray(curPlayers);
                    }
                }
                if (history[i].isRound) {
                    break;
                }
            }
            return [max, players];
        },
        async content(event, trigger, player) {
            game.countPlayer(current => {
                if (current.hasMark('zshy_zhengqing')) {
                    current.clearMark('zshy_zhengqing');
                }
            });
            const [num, players] = lib.skill.zshy_zhengqing.getMostInfoLastRound();
            let target;
            if (!players.length) {
                return;
            } else if (players.length === 1) {
                target = players[0];
            } else if (players.includes(player)) {
                target = player;
            } else {
                target = players.randomGet();
            }
            player.line(target, 'thunder');
            const isMax =
                (player
                    .getAllHistory('custom', evt => evt && evt.zhengqing_count)
                    .map(evt => evt.zhengqing_count)
                    .sort((a, b) => b - a)[0] || 0) <= num;
            target.addMark('zshy_zhengqing', num);
            if (target === player) {
                player.chooseDrawRecover(Math.ceil(num / 2), true);
                player.getHistory('custom').push({ zshy_zhengqing_count: num });
            } else {
                await game.asyncDraw([player, target].sortBySeat(trigger.player));
            }
        },
        marktext: '擎',
        intro: {
            name: '争擎',
            name2: '擎',
            content: 'mark',
        },
    },
    zshy_zhuangpo: {//壮魄
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'chooseToUse',
        charlotte: true,
        onChooseToUse(event) {
            if (!game.online && !event.zshy_zhuangpo_cards) {
                event.set(
                    'zshy_zhuangpo_cards',
                    event.player.getCards('hes', card => {
                        if (get.name(card, event.player) == 'sha') {
                            return true;
                        }
                        const str = get.cardDescription(card, event.player);
                        return str.includes('【杀】');
                    })
                );
            }
        },
        viewAs: {
            name: 'juedou',
            storage: { zshy_zhuangpo: true },
        },
        viewAsFilter() {
            return get.event().zshy_zhuangpo_cards?.length;
        },
        prompt: '将一张牌面信息包含“【杀】”的牌当【决斗】使用',
        filterCard(card, player) {
            return get.event().zshy_zhuangpo_cards.includes(card);
        },
        position: 'hes',
        ai: {
            order: 4,
            result: {
                player: 1,
                target(player, target) {
                    return get.effect(target, { name: 'juedou' }, player, player);
                },
            },
            effect: {
                target(card, player, target) {
                    return get.effect(target, { name: 'juedou' }, player, player);
                },
            },
        },
        async precontent(event, trigger, player) {
            player.addTempSkill('zshy_zhuangpo_effect');
        },
        subSkill: {
            effect: {
                trigger: {
                    player: 'useCardToPlayered',
                },
                filter(event, player) {
                    const card = event.card;
                    if (!card || !card.storage || !card.storage.zshy_zhuangpo) {
                        return false;
                    }
                    return true;
                },
                forced: true,
                charlotte: true,
                group: 'zshy_zhuangpo_damage',
                async content(event, trigger, player) {
                    let num = 1 + player.getDamagedHp();
                    player.draw(num);
                    if (player.hasMark('zshy_zhengqing')) {
                        const target = trigger.target;
                        num = player.countMark('zshy_zhengqing');
                        target.chooseToDiscard('he', num, true);
                    };
                },
            },
            damage: {
                audio: 'zshy_zhuangpo',
                trigger: { source: 'damageBegin1' },
                filter(event, player) {
                    const card = event.card;
                    if (!card || !card.storage || !card.storage.zshy_zhuangpo) {
                        return false;
                    }
                    const evt = event.getParent(2);
                    return evt.targets;
                },
                charlotte: true,
                forced: true,
                async content(event, trigger, player) {
                    const evt = trigger.getParent(2), num = 1 + player.getDamagedHp();
                    trigger.num += num;
                },
            },
        },
    },
    //墟神张飞
    zshy_shencai: {//神裁
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'phaseZhunbeiBegin',
        },
        charlotte: true,
        check(event, player) {
            return get.attitude(player, event.player) < 0;
        },
        filter(event, player) {
            return event.player != player && event.player.isAlive();
        },
        logTarget: 'player',
        prompt2(event, player) {
            return '你可以判定并获得判定牌，然后根据判定牌花色对' + get.translation(event.player) + '进行断罪';
        },
        async content(event, trigger, player) {
            const result = await player.judge(function (card) {
                if (get.suit(card) == 'none') return 2;
                if (get.suit(card) == 'diamond') return 1.5;
                return 1;
            }).forResult();
            event.suit = result.suit;
            await player.gain(result.card, 'gain2');
            if (trigger.player.countGainableCards(player, 'he') > 0) {
                await player.gainPlayerCard(trigger.player, 'he', true);
            } else {
                await player.recover();
            }
            var target = trigger.player;
            if (event.suit == 'spade') {
                if (!target.hasSkill('zshy_shencai_spade')) {
                    target.addSkill('zshy_shencai_spade');
                    return;
                }
            }
            else if (event.suit == 'club') {
                if (!target.hasSkill('zshy_shencai_club')) {
                    target.addSkill('zshy_shencai_club');
                    return;
                }
            }
            else if (event.suit == 'diamond') {
                if (!target.hasSkill('zshy_shencai_diamond')) {
                    target.addSkill('zshy_shencai_diamond');
                    return;
                }
            }
            else if (event.suit == 'heart') {
                if (!target.hasSkill('zshy_shencai_heart')) {
                    target.addSkill('zshy_shencai_heart');
                    return;
                }
            }
            else {
                if (!target.hasSkill('zshy_shencai_none')) {
                    target.addSkill('zshy_shencai_none');
                    return;
                }
            }
            trigger.player.addMark('zshy_shencai_die', 1);
            trigger.player.addSkill('zshy_shencai_die');
        },
        ai: {
            expose: 0.3,
            threaten: 5,
        },
        global: 'zshy_shencai_AI',
        group: 'zshy_shencai_Use',
        subSkill: {
            Use: {
                audio: 'zshy_shencai',
                enable: 'phaseUse',
                usable: 1,
                charlotte: true,
                filterTarget(card, player, target) {
                    return target != player;
                },
                selectTarget: [1, Infinity],
                prompt(event, player) {
                    return '你可以审判任意名其他角色';
                },
                async content(event, trigger, player) {
                    const result = await player.judge(function (card) {
                        if (get.suit(card) == 'none') return 2;
                        if (get.suit(card) == 'diamond') return 1.5;
                        return 1;
                    }).forResult();
                    event.suit = result.suit;
                    await player.gain(result.card, 'gain2');
                    if (event.target.countGainableCards(player, 'he') > 0) {
                        await player.gainPlayerCard(event.target, 'he', true);
                    } else {
                        await player.recover();
                    }
                    if (event.suit == 'spade') {
                        if (!event.target.hasSkill('zshy_shencai_spade')) {
                            event.target.addSkill('zshy_shencai_spade');
                            return;
                        }
                    }
                    else if (event.suit == 'club') {
                        if (!event.target.hasSkill('zshy_shencai_club')) {
                            event.target.addSkill('zshy_shencai_club');
                            return;
                        }
                    }
                    else if (event.suit == 'diamond') {
                        if (!event.target.hasSkill('zshy_shencai_diamond')) {
                            event.target.addSkill('zshy_shencai_diamond');
                            return;
                        }
                    }
                    else if (event.suit == 'heart') {
                        if (!event.target.hasSkill('zshy_shencai_heart')) {
                            event.target.addSkill('zshy_shencai_heart');
                            return;
                        }
                    }
                    else {
                        if (!event.target.hasSkill('zshy_shencai_none')) {
                            event.target.addSkill('zshy_shencai_none');
                            return;
                        }
                    }
                    event.target.addMark('zshy_shencai_die', 1);
                    event.target.addSkill('zshy_shencai_die');
                },
                ai: {
                    order() {
                        return [3, 5, 7, 9].randomGet();
                    },
                    result: {
                        target: -1,
                    },
                },
            },
            AI: {
                ai: {
                    directHit_ai: true,
                    skillTagFilter(player, tag, arg) {
                        if (!arg || !arg.card || !['basic', 'trick'].includes(get.type(arg.card)) || get.tag(arg.card, 'damage')) return false;
                        if (!arg.target || !arg.target.hasSkill('zshy_shencai_club')) return false;
                        return true;
                    },
                },
            },
            spade: {
                mark: true,
                marktext: '笞',
                intro: {
                    name: '神裁',
                    content: '受到1点伤害后，失去1点体力上限',
                    onunmark: true,
                },
                trigger: {
                    player: 'damageEnd',
                },
                forced: true,
                charlotte: true,
                async content(event, trigger, player) {
                    event.count = trigger.num;
                    do {
                        event.count--;
                        await player.loseMaxHp();
                    } while (event.count > 0 && player.isIn());
                },
                ai: {
                    effect: {
                        target(card, player, target, current) {
                            if (get.tag(card, 'damage') && current < 0) return 1.6;
                        },
                    },
                },
            },
            club: {
                sub: true,
                mark: true,
                marktext: '杖',
                intro: {
                    name: '神裁',
                    content: '不能响应『伤害』类的基本牌和普通锦囊牌',
                    onunmark: true,
                },
                trigger: {
                    target: 'useCardToTargeted',
                },
                forced: true,
                charlotte: true,
                filter(event, player) {
                    if (!['basic', 'trick'].includes(get.type(event.card))) return false;
                    if (get.tag(event.card, 'damage')) return true;
                    return false;
                },
                async content(event, trigger, player) {
                    trigger.directHit.add(player);
                    game.log(player, '不能响应', trigger.card);
                },
            },
            heart: {
                sub: true,
                audio: 'zshy_shencai',
                mark: true,
                marktext: '流',
                intro: {
                    name: '神裁',
                    content: '回合结束时，将武将牌翻至背面',
                    onunmark: true,
                },
                trigger: {
                    player: 'phaseEnd',
                },
                forced: true,
                charlotte: true,
                async content(event, trigger, player) {
                    await player.turnOver(true);
                },
            },
            diamond: {
                sub: true,
                mark: true,
                marktext: '徒',
                intro: {
                    name: '神裁',
                    content: '以此法外失去牌后，随机弃置一张牌',
                    onunmark: true,
                },
                trigger: {
                    player: 'loseAfter',
                    global: ['equipAfter', 'addJudgeAfter', 'gainAfter', 'loseAsyncAfter', 'addToExpansionAfter'],
                },
                forced: true,
                charlotte: true,
                filter(event, player) {
                    if (!player.hasCard(function (card) {
                        return lib.filter.cardDiscardable(card, player, 'zshy_shencai_diamond');
                    }, 'he')) return false;
                    var evt = event.getParent('zshy_shencai_diamond');
                    if (evt && evt.player == player) return false;
                    var evt = event.getl(player);
                    return evt && evt.cards2 && evt.cards2.length > 0;
                },
                async content(event, trigger, player) {
                    event.cards = player.getCards('he', function (card) {
                        return lib.filter.cardDiscardable(card, player, 'zshy_shencai_diamond');
                    });
                    if (event.cards.length) await player.discard(event.cards.randomGet());
                },
            },
            none: {
                sub: true,
                audio: 'zshy_shencai',
                mark: true,
                marktext: '裁',
                intro: {
                    name: '神裁',
                    content: '回复体力时，摸一张牌并取消之',
                    onunmark: true,
                },
                trigger: {
                    player: 'recoverBegin',
                },
                forced: true,
                charlotte: true,
                async content(event, trigger, player) {
                    await player.draw();
                    trigger.cancel();
                },
                ai: {
                    effect: {
                        target(card, player, target) {
                            if (get.tag(card, 'recover')) return 'zeroplayertarget';
                        },
                    },
                },
            },
            die: {
                sub: true,
                audio: 'zshy_shencai',
                mark: true,
                marktext: '死',
                intro: {
                    name: '神裁',
                    content: '一名角色回合结束后，若你的体力值或存活角色数小于#，则你死亡',
                    onunmark: true,
                },
                trigger: {
                    global: 'phaseAfter',
                },
                forced: true,
                charlotte: true,
                filter(event, player) {
                    var num = player.countMark('zshy_shencai_die');
                    return (num > player.hp) || (num > game.countPlayer());
                },
                async content(event, trigger, player) {
                    await player.die();
                },
            },
        },
    },
    zshy_xunshi: {//巡使
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['chooseToUse', 'chooseToRespond'],
        charlotte: true,
        hiddenCard(player, name) {
            if (!player.countCards('hes', { color: 'none' })) return false;
            if (!lib.inpile.includes(name)) return false;
            var type = get.type(name);
            return (type == 'basic' || type == 'delay');
        },
        filter(event, player) {
            if (!player.countCards('hes', { color: 'none' })) return false;
            for (var i of lib.inpile) {
                var type = get.type(i);
                if ((type == 'basic' || type == 'delay') && event.filterCard({ name: i }, player, event)) return true;
            }
            return false;
        },
        prompt: '你可将一张无色牌当做任意基本牌或延时锦囊牌使用或打出。',
        chooseButton: {
            dialog(event, player) {
                var list = [];
                for (var i = 0; i < lib.inpile.length; i++) {
                    var name = lib.inpile[i];
                    if (name == 'sha') {
                        if (event.filterCard({ name: name }, player, event)) list.push(['基本', '', 'sha']);
                        for (var j of lib.inpile_nature) {
                            if (event.filterCard({ name: name, nature: j }, player, event)) list.push(['基本', '', 'sha', j]);
                        }
                    }
                    else if (get.type(name) == 'delay' && event.filterCard({ name: name }, player, event)) list.push(['锦囊', '', name]);
                    else if (get.type(name) == 'basic' && event.filterCard({ name: name }, player, event)) list.push(['基本', '', name]);
                }
                return ui.create.dialog('巡使', [list, 'vcard']);
            },
            filter(button, player) {
                return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
            },
            check(button) {
                if (_status.event.getParent().type != 'phase') return 1;
                var player = _status.event.player;
                return player.getUseValue({ name: button.link[2], nature: button.link[3] });
            },
            backup(links, player) {
                return {
                    filterCard(card) {
                        return get.color(card) == 'none';
                    },
                    popname: true,
                    position: 'hes',
                    check(card) {
                        return 7 - get.value(card);
                    },
                    viewAs: {
                        color: 'none',
                        name: links[0][2],
                        nature: links[0][3],
                    },
                    async precontent(event, trigger, player) {
                        player.logSkill('zshy_xunshi');
                    },
                }
            },
            prompt(links, player) {
                return '将一张无色牌当做' + (get.translation(links[0][3]) || '') + get.translation(links[0][2]) + '使用或打出';
            }
        },
        ai: {
            save: true,
            fireAttack: true,
            respondSha: true,
            respondShan: true,
            skillTagFilter(player) {
                if (!player.countCards('hes', { color: 'none' })) return false;
            },
            order: 1,
            result: {
                player(player) {
                    if (_status.event.dying) return get.attitude(player, _status.event.dying);
                    return 1;
                },
            },
        },
        isXunshi(card) {
            var info = lib.card[card.name];
            if (!info || (info.type != 'trick' && info.type != 'delay')) return false;
            if (info.notarget) return false;
            if (info.selectTarget != undefined) {
                if (Array.isArray(info.selectTarget)) {
                    if (info.selectTarget[0] < 0) return !info.toself;
                    return info.selectTarget[0] != 1 || info.selectTarget[1] != 1;
                }
                else {
                    if (info.selectTarget < 0) return !info.toself;
                    return info.selectTarget != 1;
                }
            }
            return false;
        },
        mod: {
            suit(card, suit) {
                if (lib.skill.zshy_xunshi.isXunshi(card)) return 'none';
            },
            targetInRange(card) {
                const suit = get.color(card);
                const name = get.name(card);
                if (suit == 'none' || suit == 'unsure' || name == 'sha') return true;
            },
            cardUsable(card) {
                const suit = get.color(card);
                const name = get.name(card);
                if (suit == 'none' || suit == 'unsure' || name == 'sha') return Infinity;
            },
            ignoredHandcard(card, player) {
                if (get.color(card) == 'none' || get.name(card) == 'sha') return true;
            },
            cardDiscardable(card, player, name) {
                if (name == 'phaseDiscard' && (get.color(card) == 'none' || get.name(card) == 'sha')) return false;
            },
            aiValue(player, card, num) {
                if (lib.skill.zshy_xunshi.isXunshi(card)) return 15;
            },
        },
        group: 'zshy_xunshi_Deputy',
        subSkill: {
            Deputy: {
                trigger: {
                    player: 'useCard2',
                },
                charlotte: true,
                direct: true,
                filter(event, player) {
                    if (get.color(event.card) != 'none') return false;
                    if (!['basic', 'trick'].includes(get.type(event.card))) return false;
                    if (event.targets && event.targets.length > 0) return true;
                    var info = get.info(event.card);
                    if (info.allowMultiple == false) return false;
                    if (event.targets && !info.multitarget) {
                        if (game.hasPlayer(function (current) {
                            return !event.targets.includes(current) &&
                                lib.filter.targetEnabled2(event.card, player, current);
                        })) return true;
                    }
                    return false;
                },
                async content(event, trigger, player) {
                    var str = '为' + get.translation(trigger.card) + '增加或减少任意个目标';
                    const result = await player.chooseTarget(get.prompt('zshy_xunshi'), str, [1, Infinity], function (card, player, target) {
                        var player = _status.event.player;
                        if (_status.event.targets.includes(target)) return true;
                        return lib.filter.targetEnabled2(_status.event.card, player, target);
                    }).set('ai', function (target) {
                        var trigger = _status.event.getTrigger();
                        var player = _status.event.player;
                        return get.effect(target, trigger.card, player, player) * (_status.event.targets.includes(target) ? -1 : 1);
                    }).set('targets', trigger.targets).set('card', trigger.card).forResult();
                    if (result.bool) {
                        var targets = result.targets.sortBySeat();
                        player.logSkill('zshy_xunshi', targets);
                        if (trigger.targets.includes(targets[0])) trigger.targets.removeArray(targets);
                        else trigger.targets.addArray(targets);
                    }
                },
            },
        },
    },
    //墟神张角
    zshy_yizhao: {//异兆
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: ['useCard', 'respond'],
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
            const number = get.number(event.card);
            return typeof number == 'number' && number > 0;
        },
        marktext: '黄',
        intro: {
            name: '黄(异兆/肆军)',
            name2: '黄',
            content: 'mark',
            markcount(storage, player) {
                return (storage || 0).toString().slice(-2);
            },
        },
        async content(event, trigger, player) {
            event.num = player.countMark('zshy_yizhao');
            player.addMark('zshy_yizhao', get.number(trigger.card));
            var num = Math.floor(event.num / 10) % 10,
                num2 = Math.floor(player.countMark('zshy_yizhao') / 10) % 10;
            if (num != num2) {
                var card = get.cardPile(card => {
                    return get.number(card, false) == num2;
                });
                if (card) {
                    await player.gain(card, 'gain2');
                }
            }
        },
        mod: {
            targetInRange(card, player, target) {
                if (player.countMark('zshy_yizhao') > 36) {
                    return true;
                }
            },
            cardUsableTarget(card, player, target) {
                if (player.countMark('zshy_yizhao') > 36) {
                    return true;
                }
            },
            aiOrder(player, card, num) {
                if (Math.floor((get.number(card) + (player.countMark('zshy_yizhao') % 10)) / 10) == 1) {
                    return num + 10;
                }
            },
        },
        ai: {
            threaten: 1.5,
            effect: {
                target_use(card, player, target, current) {
                    if (get.type(card) == 'equip' && !get.cardtag(card, 'gifts')) {
                        return [1, 0.1];
                    }
                },
            },
        },
    },
    zshy_sanshou: {//三首
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'damageBegin4' },
        charlotte: true,
        check(event, player) {
            return get.damageEffect(player, event.source, player, event.nature) <= 0;
        },
        async content(event, trigger, player) {
            let types = [];
            types.addArray(game.getGlobalHistory('useCard').map(evt => get.type2(evt.card)));
            if (types.length < 3) {
                trigger.cancel();
                player.chooseDrawRecover(types.length, true);
            };
            game.delayx();
        },
        ai: {
            effect: {
                target(card, player, target) {
                    if (card.name == 'shandian' || card.name == 'fulei') {
                        return [0, 0.1];
                    }
                    if (!get.tag(card, 'damage')) {
                        return;
                    }
                    var types = [],
                        bool = 0;
                    types.addArray(game.getGlobalHistory('useCard').map(evt => get.type2(evt.card)));
                    if (!types.includes(get.type2(card))) {
                        bool = 1;
                    }
                    if (types.length < 2) {
                        return Math.min(1, 0.4 + (types.length + bool) * 0.2);
                    }
                },
            },
        },
    },
    zshy_sijun: {//肆军
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'zshy_yizhaoAfter' },
        charlotte: true,
        filter(event, player) {
            return player.countMark('zshy_yizhao') > 183;
        },
        check(event, player) {
            return 183;
        },
        async content(event, trigger, player) {
            player.removeMark('zshy_yizhao', player.countMark('zshy_yizhao'));
            await game.washCard();
            const pile = Array.from(ui.cardPile.childNodes);
            if (pile.length < 3) return;
            // 与原先从牌堆底部枚举的优先级一致，每个点数和只保留最先找到的组合。
            const sums = Array(37);
            sums[0] = [];
            for (let i = pile.length - 1; i >= Math.max(0, pile.length - 100); i--) {
                const value = get.number(pile[i]);
                if (!Number.isInteger(value) || value <= 0 || value > 36) continue;
                for (let sum = 36; sum >= value; sum--) {
                    if (!sums[sum] && sums[sum - value]) {
                        sums[sum] = [pile[i], ...sums[sum - value]];
                    }
                }
                if (sums[36]) {
                    await player.gain(sums[36], 'gain2');
                    return;
                }
            }
        },
        ai: {
            combo: 'zshy_yizhao',
        },
    },
    zshy_tianjie: {//天劫
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'phaseEnd' },
        charlotte: true,
        direct: true,
        filter(event, player) {
            return game.hasGlobalHistory('cardMove', evt => evt.washCard) && game.hasPlayer(current => current != player);
        },
        skillAnimation: true,
        animationColor: 'metal',
        async content(event, trigger, player) {
            const result = await player.chooseTarget(get.prompt('zshy_tianjie'), '选择至多三名其他角色，依次对这些角色造成X点雷电伤害（X为其手牌中【闪】的数量+1）', [1, 3], lib.filter.notMe).set('ai', target => {
                var player = _status.event.player;
                return get.damageEffect(target, player, player, 'thunder') * Math.sqrt(Math.max(1, target.countCards('h', 'shan')));
            }).forResult();
            if (result.bool) {
                var targets = result.targets;
                targets.sortBySeat();
                player.logSkill('zshy_tianjie', targets);
                for (var target of targets) {
                    var num = target.countCards('h', 'shan') + 3;
                    await target.damage(num, 'thunder');
                }
            }
        },
    },
    //墟神钟会
    zshy_linjie: {//凛界
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'phaseBegin',
        },
        charlotte: true,
        async cost(event, trigger, player) {
            event.result = await player.chooseTarget(`###${get.prompt(event.skill)}###对任意名角色依次造成1点冰冻伤害然后令其获得1枚「凛」`, [1, Infinity])
                .set('ai', target => {
                    return get.damageEffect(target, get.player(), get.player(), 'ice');
                }).forResult();
        },
        async content(event, trigger, player) {
            let targets = event.targets.sortBySeat();
            Promise.all(targets.map(async (target) => {
                await target.damage('ice');
                target.addMark(event.name, 1);
            }));
        },
        marktext: '凛',
        intro: {
            name: '凛界（凛）',
            name2: '凛',
            content: 'mark',
        },
        group: 'zshy_linjie_effect',
        subSkill: {
            effect: {
                audio: 'zshy_linjie',
                trigger: {
                    global: 'damageEnd',
                },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    const target = event.player;
                    return target !== player && target.hasMark('zshy_linjie') && target.countDiscardableCards(target, 'h');
                },
                logTarget: 'player',
                async content(event, trigger, player) {
                    let target = trigger.player;
                    let hs = target.getDiscardableCards(target, 'he');
                    if (hs.length) {
                        const damage = target.countCards('he') == 1;
                        await target.discard(hs.randomGet());
                        if (damage) {
                            await target.damage('ice');
                        }
                    }
                },
                getIndex(event, player) {
                    return event.num;
                },
            },
        },
    },
    zshy_duzhang: {//独仗
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCardToPlayered',
            target: 'useCardToTargeted',
        },
        filter(event, player) {
            if (get.color(event.card) !== 'black') return false;
            return (player === event.player || event.targets.includes(player));
        },
        charlotte: true,
        locked: false,
        frequent: true,
        check() {
            return true;
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover(true);
            player.addMark('zshy_linjie', 1);
        },
        mod: {
            maxHandcard(player, num) {
                return (num += player.countMark('zshy_linjie'));
            },
        },
    },
    zshy_jianghuo: {//降祸
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: 'damageEnd' },
        derivation: ['zshy_lishi'],
        skillAnimation: true,
        animationColor: 'fire',
        charlotte: true,
        juexingji: true,
        forced: true,
        lastDo: true,
        filter(event, player) {
            return !game.hasPlayer(current => !current.hasAllHistory('damage', evt => evt.num));
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            const num = game.filterPlayer(target => target !== player && target.hasMark('zshy_linjie'))
                .map(target => target.countMark('zshy_linjie'))
                .reduce((sum, cur) => sum + cur, 0);
            game.filterPlayer(target => target !== player).forEach(target => target.clearMark('zshy_linjie'));
            if (num > 0) player.addMark('zshy_linjie', num);
            await player.draw(player.countMark('zshy_linjie'));
            await player.gainMaxHp(), player.recover();
            await player.removeSkills('zshy_linjie');
            await player.addSkills('zshy_lishi');
            player.markSkill('zshy_linjie'), player.insertPhase();
        },
    },
    zshy_lishi: {//立世
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'phaseJieshuBegin',
        },
        charlotte: true,
        locked: true,
        async cost(event, trigger, player) {
            if (!player.hasMark('zshy_linjie')) {
                event.result = {
                    bool: true,
                    cost_data: 'chooseDrawRecover',
                };
            } else {
                const num = player.countMark('zshy_linjie');
                const result = await player.chooseButton([
                    '立世：你需移除任意「凛」标记然后执行等量个选项',
                    [[
                        ['baiban', '令所有其他角色于下个准备和结束阶段期间非状态技失效'],
                        ['judge', '令所有其他角色于下个判定阶段开始时在【闪电】.【乐不思蜀】和【兵粮寸断】中选择两个个并依次进行判定。'],
                        ['discard', '令所有其他角色于下个摸牌阶段期间内摸到的牌若颜色相同，则全部弃置。'],
                        ['use', '令所有其他角色于下个出牌阶段每种类型的牌仅能使用一张'],
                        ['gain', '令所有其他角色于下个弃牌阶段期间内弃置牌后你获得之'],
                    ], 'textbutton',],]).set('ai', button => {
                        const player = get.player();
                        if (button.link === 'baiban') {
                            return 1.5;
                        } else if (button.link === 'judge') {
                            return 1;
                        } else if (button.link === 'discard') {
                            return 3;
                        } else if (button.link === 'use') {
                            return 4;
                        } else if (button.link === 'gain') {
                            return 8;
                        }
                    }).set('forced', true).set('selectButton', [1, num]).forResult();
                event.result = {
                    bool: result.bool,
                    cost_data: result.links,
                };
            }
        },
        async content(event, trigger, player) {
            const choices = event.cost_data;
            if (choices === 'chooseDrawRecover') {
                await player.chooseDrawRecover(true);
                return;
            }
            player.removeMark('zshy_linjie', choices.length);
            const targets = game.filterPlayer(target => target != player);
            player.line(targets);
            if (choices.includes('baiban')) {
                for (const target of targets) {
                    target.when({ player: 'phaseJieshuBefore' }).then(() => player.addTempSkill('baiban', ['phaseBefore', 'phaseChange', 'phaseAfter']));
                    target.when({ player: 'phaseZhunbeiBefore' }).then(() => player.addTempSkill('baiban', ['phaseBefore', 'phaseChange', 'phaseAfter']));
                }
            }
            if (choices.includes('judge')) {
                for (const target of targets) {
                    target.when({ player: 'phaseJudgeBegin' }).step(async (event, trigger, player) => {
                        const result = await player
                            .chooseVCardButton(['lebu', 'bingliang', 'shandian'], '立世：请选择两个延时锦囊并依次进行判定', 2, true)
                            .set('ai', button => {
                                const player = get.player();
                                return get.info({ name: button.link[2] }).ai.result.target(player, player);
                            })
                            .forResult();
                        if (result?.links.length) {
                            const links = result.links;
                            for (let i = 0; i < links.length; i++) await target.executeDelayCardEffect(links[i][2]);
                        }
                    });
                }
            }
            if (choices.includes('discard')) {
                game.addGlobalSkill('zshy_lishi_discard');
                for (const target of targets) {
                    target.when({ player: 'phaseDrawBegin' }).then(() => trigger.set('zshy_lishi', player.playerid));
                }
            }
            if (choices.includes('use')) {
                for (const target of targets) {
                    target.when({ player: 'phaseUseBegin' }).then(() => player.addTempSkill('zshy_lishi_limit', ['phaseBefore', 'phaseChange', 'phaseAfter']));
                }
            }
            if (choices.includes('gain')) {
                player.addSkill('zshy_lishi_gain');
                for (const target of targets) {
                    target.when({ player: 'phaseDiscardBegin' }).then(() => trigger.set('zshy_lishi', player.playerid));
                }
            }
        },
        subSkill: {
            gain: {
                trigger: {
                    global: ['loseAsyncAfter', 'loseAfter'],
                },
                charlotte: true,
                forced: true,
                popup: false,
                filter(event, player) {
                    if (event.type !== 'discard') return false;
                    const evt = event.getParent('phaseDiscard');
                    if (evt?.zshy_lishi !== event.player.playerid) return false;
                    const evt2 = event.getl(event.player);
                    return evt?.name === 'phaseDiscard' && evt?.player === event.player && evt2?.cards2?.filterInD('d');
                },
                async content(event, trigger, player) {
                    await player.gain(trigger.getl(trigger.player).cards2.filterInD('d'), 'gain2');
                },
            },
            limit: {
                charlotte: true,
                onremove: true,
                trigger: { player: 'useCard1' },
                silent: true,
                filter(event, player) {
                    return player.isPhaseUsing();
                },
                async content(event, trigger, player) {
                    player.markAuto(event.name, get.type2(trigger.card));
                },
                mod: {
                    cardEnabled(card, player) {
                        const type = get.type2(card);
                        if (player.getStorage('zshy_lishi_limit').includes(type)) return false;
                    },
                    cardSavable(card, player) {
                        const type = get.type2(card);
                        if (player.getStorage('zshy_lishi_limit').includes(type)) return false;
                    },
                },
            },
            discard: {
                charlotte: true,
                forced: true,
                popup: false,
                trigger: {
                    global: ['gainAfter', 'loseAsyncAfter'],
                },
                filter(event, player) {
                    const evt = event.getParent('phaseDraw');
                    const cards = event?.getg?.(player);
                    return event.getParent()?.name == 'draw' && evt?.name === 'phaseDraw' && evt?.zshy_lishi === player.playerid && cards.map(card => get.color(card)).unique().length == 1;
                },
                async content(event, trigger, player) {
                    let cards = trigger.getg(player);
                    await player.modedDiscard(cards);
                },
            },
        },
    },
    //墟神曹丕
    zshy_yinzhi: {//阴鸷
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        charlotte: true,
        init(player, skill) {
            player.storage[skill] = {};
        },
        intro: {
            content(storage, player, skill) {
                let str = '';
                for (const id in storage) {
                    const target = game.playerMap[id] || lib.playerOL[id];
                    if (target) {
                        if (str.length) {
                            str += '<br>';
                        }
                        str += `${get.translation(target)}：${storage[id]}`;
                    }
                }
                return str;
            },
        },
        filterTarget: lib.filter.notMe,
        selectTarget: [1, Infinity],
        async content(event, trigger, player) {
            const { target, name } = event;
            player.addTempSkill(`${name}_clear`, { player: 'dieAfter' });
            const storage = player.getStorage(name, {});
            storage[target.playerid] ??= 0;
            storage[target.playerid] = ++storage[target.playerid];
            player.setStorage(name, storage, true);
            target.markAuto(`${name}_debuff`, player);
            target.addAdditionalSkill(`${name}_debuff_${player.playerid}`, `${name}_debuff`);
            target.addTempSkill(`${name}_reset`, { player: 'dieAfter' });
            target.markAuto(`${name}_reset`, player);
        },
        async contentAfter(event, trigger, player) {
            await player.draw(event.targets.length);
        },
        ai: {
            order: 10,
            result: {
                target(player, target) {
                    if (target.hasSkill('zshy_yinzhi_debuff')) {
                        return -1;
                    }
                    return -2;
                },
            },
        },
        subSkill: {
            clear: {
                charlotte: true,
                silent: true,
                onremove(player, skill) {
                    game.filterPlayer2(() => true, void 0, true).forEach(target => {
                        target.removeAdditionalSkill(`zshy_yinzhi_debuff_${player.playerid}`);
                        const storage = target.getStorage('zshy_yinzhi_reset');
                        if (storage.length == 1 && storage[0] == player) {
                            target.removeSkill('zshy_yinzhi_reset');
                        }
                    });
                },
                trigger: {
                    global: 'phaseBegin',
                },
                async content(event, trigger, player) {
                    trigger.player.removeAdditionalSkill(`zshy_yinzhi_debuff_${player.playerid}`);
                },
            },
            debuff: {
                charlotte: true,
                init(player, skill) {
                    player.addSkill('baiban');
                },
                onremove(player, skill) {
                    delete player.storage[skill];
                    player.removeSkill('baiban');
                },
                trigger: {
                    player: ['useCardAfter', 'respondAfter'],
                },
                getIndex(event, player) {
                    return player
                        .getStorage('zshy_yinzhi_debuff')
                        .filter(i => i.isIn())
                        .sortBySeat();
                },
                filter(event, player, name, target) {
                    return target.isIn() && target.getStorage('zshy_yinzhi', {})[player.playerid] > 0;
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    const source = event.indexedData;
                    source.logSkill('zshy_yinzhi', player);
                    await source.draw(source.getStorage('zshy_yinzhi', {})[player.playerid]);
                    source.recover();
                },
            },
            reset: {
                charlotte: true,
                silent: true,
                onremove(player, skill) {
                    delete player.storage[skill];
                    player.removeGaintag(skill);
                },
                intro: {
                    content: '<li>回合内只能使用或打出本回合获得的牌',
                },
                mod: {
                    cardEnabled(card, player) {
                        if (_status.currentPhase != player) {
                            return;
                        }
                        let cards = [];
                        if (get.itemtype(card) == 'card') {
                            cards = [card];
                        } else {
                            cards = card.cards || [];
                        }
                        if (!cards.length) {
                            return;
                        }
                        if (cards.some(card => !card.hasGaintag('zshy_yinzhi_reset'))) {
                            return false;
                        }
                    },
                    cardRespondable(card, player) {
                        if (_status.currentPhase != player) {
                            return;
                        }
                        let cards = [];
                        if (get.itemtype(card) == 'card') {
                            cards = [card];
                        } else {
                            cards = card.cards || [];
                        }
                        if (!cards.length) {
                            return;
                        }
                        if (cards.some(card => !card.hasGaintag('zshy_yinzhi_reset'))) {
                            return false;
                        }
                    },
                    cardSavable(card, player) {
                        if (_status.currentPhase != player) {
                            return;
                        }
                        let cards = [];
                        if (get.itemtype(card) == 'card') {
                            cards = [card];
                        } else {
                            cards = card.cards || [];
                        }
                        if (!cards.length) {
                            return;
                        }
                        if (cards.some(card => !card.hasGaintag('zshy_yinzhi_reset'))) {
                            return false;
                        }
                    },
                },
                trigger: {
                    player: ['gainBegin', 'phaseBeforeStart', 'phaseAfter'],
                },
                filter(event, player) {
                    if (event.name == 'phase') {
                        return true;
                    }
                    if (event.name != 'damage') {
                        return _status.currentPhase == player && !event.gaintag.includes('zshy_yinzhi_reset');
                    }
                    return false;
                },
                async content(event, trigger, player) {
                    if (trigger.name == 'phase') {
                        player.removeGaintag(event.name);
                        return;
                    }
                    if (trigger.name != 'damage') {
                        trigger.gaintag.add(event.name);
                    }
                },
            },
        },
    },
    zshy_keming: {//刻名
        audio: 'ext:诸神寰宇/audio/character:2',
        charlotte: true,
        trigger: {
            player: 'damageEnd',
            source: 'damageSource',
        },
        filter(event, player, name) {
            return name == 'damageEnd' ? event.source?.isIn() && event.source != player : event.player?.isIn() && event.player != player && !player.getStorage('zshy_keming_effect').includes(event.player);
        },
        async cost(event, trigger, player) {
            if (event.triggername == 'damageSource') {
                event.result = { bool: true };
            } else {
                event.result = await player
                    .chooseBool({
                        prompt: get.prompt2(event.skill, trigger.source),
                        choice: true,
                    })
                    .forResult();
            }
        },
        logTarget(event, player, name) {
            return name == 'damageEnd' ? event.source : event.player;
        },
        async content(event, trigger, player) {
            const {
                targets: [target],
            } = event;
            if (event.triggername == 'damageSource') {
                player.addTempSkill(`${event.name}_effect`, { player: 'dieAfter' });
                player.markAuto(`${event.name}_effect`, target);
            } else {
                const checkTrigger = skill => {
                    if (player.hasSkill(skill, null, false, false)) {
                        return false;
                    }
                    const info = get.info(skill);
                    if (!info || info.charlotte) {
                        return false;
                    }
                    const list = [skill];
                    game.expandSkills(list);
                    const name = 'damageEnd';
                    for (const i of list) {
                        const info = get.info(i);
                        if (!info || !info.trigger || info.silent) {
                            return false;
                        }
                        const toArray = arr => {
                            return Array.isArray(arr) ? arr : !arr ? [] : [arr];
                        };
                        const triggers = [...toArray(info.trigger?.player), ...toArray(info.trigger?.global)];
                        if (triggers.includes(name)) {
                            if (info.ai && (info.ai.combo || info.ai.notemp || info.ai.neg)) {
                                return false;
                            }
                            if (info.init) {
                                return false;
                            }
                            if (typeof info.getIndex == 'function') {
                                try {
                                    const indexedResult = info.getIndex(trigger, player, name);
                                    if (Array.isArray(indexedResult)) {
                                        if (!info.filter || indexedResult.some(indexedData => info.filter(trigger, player, name, indexedData))) {
                                            return true;
                                        }
                                    }
                                    if (typeof indexedResult == 'number' && indexedResult > 0) {
                                        if (!info.filter || info.filter(trigger, player, name)) {
                                            return true;
                                        }
                                    }
                                    return false;
                                } catch (e) {
                                    return false;
                                }
                            } else if (info.filter) {
                                try {
                                    const bool = info.filter(trigger, player, name);
                                    if (!bool) {
                                        return false;
                                    }
                                } catch (e) {
                                    return false;
                                }
                            }
                            return true;
                        }
                    }
                };
                let skills = target.getStockSkills(true, true).filter(skill => checkTrigger(skill));
                if (!skills.length) {
                    if (!_status.characterlist) {
                        game.initCharacterList();
                    }
                    const list = _status.characterlist.filter(name => get.characterSurname(name).some(j => j[0] == '曹') && get.character(name).skills.some(skill => checkTrigger(skill)));
                    if (!list.length) {
                        player.chat('无将可用');
                        return;
                    }
                    skills = get
                        .character(list.randomGet())
                        .skills.filter(i => checkTrigger(i))
                        .randomGets(1);
                }
                player.addSkills(skills);
                player.recover();
            };
        },
        subSkill: {
            effect: {
                charlotte: true,
                onremove: true,
                trigger: { global: ['logSkill', 'useSkillAfter'] },
                intro: { content: 'players' },
                forced: true,
                filter(event, player) {
                    if (['global', 'equip'].includes(event.type) || !player.getStorage('zshy_keming_effect').includes(event.player)) {
                        return false;
                    }
                    let info = get.info(event.skill);
                    if (info && info.charlotte) {
                        return false;
                    }
                    const skill = get.sourceSkillFor(event);
                    info = get.info(skill);
                    const list = [skill];
                    game.expandSkills(list);
                    for (const i of list) {
                        const info = get.info(i);
                        if (!info || (!info.trigger && !info.enable) || info.silent) {
                            return false;
                        }
                        const toArray = arr => {
                            return Array.isArray(arr) ? arr : !arr ? [] : [arr];
                        };
                        const triggers = [...toArray(info.trigger?.player), ...toArray(info.trigger?.global), ...toArray(info.enable)];
                        if (triggers.some(i => ['phaseZhunbei', 'phaseJieshu', 'phaseUse', 'chooseToUse'].some(j => i.startsWith(j)))) {
                            const evtx = event.log_event || event;
                            const history = _status.globalHistory[_status.globalHistory.length - 1]['everything'].slice().reverse();
                            for (const evt of history) {
                                if (evt.player != event.player) {
                                    continue;
                                }
                                if (evt.name == 'useCard') {
                                    if (evt == evtx) {
                                        return true;
                                    } else if (evt.getParent(evtx.name) == evtx) {
                                        return true;
                                    }
                                }
                                if (evt.name == 'gain' && evt.getParent().name == 'draw') {
                                    if (evt.getParent(evtx.name) == evtx) {
                                        return true;
                                    }
                                }
                                if (evt == evtx) {
                                    break;
                                }
                            }
                        }
                    }
                    return false;
                },
                logTarget: 'player',
                async content(event, trigger, player) {
                    const {
                        targets: [target],
                    } = event;
                    player.unmarkAuto(event.name, target);
                    if (!player.getStorage(event.name).length) {
                        player.removeSkill(event.name);
                    }
                    const evtx = trigger.log_event || trigger;
                    const cards = [];
                    const skill = get.sourceSkillFor(trigger);
                    const history = _status.globalHistory[_status.globalHistory.length - 1]['everything'].slice().reverse();
                    for (const evt of history) {
                        if (evt.player != target) {
                            continue;
                        }
                        if (evt.name == 'useCard') {
                            if (evt == evtx || (game.findSkill(evt) == skill && evt.getParent(evtx.name) == evtx)) {
                                cards.push(evt.card);
                            }
                        }
                        if (evt.name == 'gain' && evt.getParent().name == 'draw') {
                            if (game.findSkill(evt) == skill && evt.getParent(evtx.name) == evtx) {
                                cards.push(...evt.cards);
                            }
                        }
                        if (evt == evtx) {
                            break;
                        }
                    }
                    const gain = [];
                    const names = cards.map(card => get.name(card, false)).unique();
                    for (let i = 0; i < cards.length; i++) {
                        const card = get.cardPile2(card => {
                            return names.includes(get.name(card)) && !gain.includes(card);
                        });
                        if (card) {
                            gain.push(card);
                        } else {
                            break;
                        }
                    }
                    if (gain.length) {
                        await player.gain({ cards: gain, animate: 'gain2' });
                    };
                    player.recover();
                },
            },
        },
        ai: {
            maixie: true,
        },
    },
};


const skill_xdzs = {
    ...百战虎贲, ...武庙, ...皇家贵胄, ...锦瑟良缘, ...豆蔻梢头, ...祈福, ...笔舌如椽, ...神·武, ...奇人异士,
};

export default skill_xdzs;
