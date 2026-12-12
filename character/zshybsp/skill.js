import { lib, game, ui, get, ai, _status } from '../../../../noname.js'
const 兵势篇奇 = {
    //墟势于吉
    zshy_SYJfuji: {//符济
        audio: 'potfuji',
        enable: 'phaseUse',
        filter(event, player) {
            return player.countCards('he') > 0 && game.hasPlayer(current => current !== player && !current.getCards('he', card => card.hasGaintag('zshy_SYJfuji')).length);
        },
        filterCard: true,
        position: 'he',
        selectCard: () => {
            const player = get.player() || _status.event?.player || game.me;
            const num = player ? game.countPlayer(current => current !== player && !current.getCards('he', card => card.hasGaintag('zshy_SYJfuji')).length) : 0;
            return [1, Math.max(1, num)];
        },
        filterTarget(card, player, target) {
            if (target === player) return false;
            return !target.getCards('he', card2 => card2.hasGaintag('zshy_SYJfuji')).length;
        },
        selectTarget: () => ui.selected.cards.length,
        multitarget: true,
        complexSelect: true,
        multiline: true,
        lose: false,
        discard: false,
        delay: false,
        targetprompt() {
            const links = ui.selected.cards;
            return ['获得', get.translation(links[ui.selected.targets.length - 1])].join('<br>');
        },
        check(card) {
            const player = get.player();
            const num = game.countPlayer(current => current !== player && !current.getCards('he', card2 => card2.hasGaintag('zshy_SYJfuji')).length && get.attitude(player, current) > 0);
            if (ui.selected.cards.length >= num) return 0;
            return 8 - get.value(card);
        },
        async content(event, trigger, player) {
            const { targets, cards: links } = event;
            await player.showCards(links, get.translation(player) + '发动了【' + get.translation(event.name) + '】');
            const gain_list = targets.map((target, index) => [target, [links[index]]]);
            await game
                .loseAsync({
                    gain_list,
                    player,
                    cards: links,
                    giver: player,
                    animate: 'give',
                    gaintag: ['zshy_SYJfuji'],
                })
                .setContent('gaincardMultiple');
            for (const list of gain_list) list[0].addSkill('zshy_SYJfuji_effect');
        },
        ai: {
            order: 10,
            result: {
                target(player, target) {
                    const card = ui.selected.cards[ui.selected.targets.length];
                    if (!card) return 0;
                    if (get.value(card) < 0) return -1;
                    return Math.sqrt(5 - Math.min(4, target.countCards('h')));
                },
            },
        },
        group: ['zshy_SYJfuji_watch', 'zshy_SYJfuji_shou'],
        subSkill: {
            effect: {
                charlotte: true,
                audio: 'potfuji',
                trigger: {
                    player: ['useCard', 'useCardAfter'],
                    source: 'damageBegin1',
                },
                mark: true,
                marktext: '符',
                intro: {
                    mark(dialog, content, player) {
                        const cards = player.getCards('h', card => card.hasGaintag('zshy_SYJfuji'));
                        if (cards.length) dialog.addAuto(cards);
                        else dialog.addText('无「符」牌');
                    },
                },
                filter(event, player) {
                    const ori = event.name === 'damage' ? event.getParent('useCard') : event;
                    if (!ori || ori.name !== 'useCard') return false;
                    return player.hasHistory('lose', evt => {
                        const evtx = evt.relatedEvent || evt.getParent();
                        if (evtx !== ori) return false;
                        return Object.values(evt.gaintag_map).flat().includes('zshy_SYJfuji');
                    });
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    if (trigger.name === 'damage') {
                        trigger.num++;
                        return;
                    }
                    const damageCard = !!get.tag(trigger.card, 'damage');
                    if (event.triggername === 'useCardAfter') {
                        if (!damageCard) await player.draw();
                        return;
                    }
                    if (damageCard) trigger.directHit.addArray(game.players);
                    const history = player.getHistory('lose', evt => {
                        if ((evt.relatedEvent || evt.getParent()) !== trigger) return false;
                        return Object.values(evt.gaintag_map).flat().includes('zshy_SYJfuji');
                    })[0];
                    if (!history) return;
                    const cards2 = history.getl(player).cards2.filter(card => history.gaintag_map[card.cardid]?.includes('zshy_SYJfuji'));
                    const gains = [];
                    for (const card of cards2) {
                        const gain = get.cardPile2(gain2 => !gains.includes(gain2) && get.suit(gain2) === get.suit(card, false));
                        if (gain) gains.push(gain);
                    }
                    if (gains.length) await player.gain({ cards: gains, animate: 'draw' });
                },
            },
            shou: {
                charlotte: true,
                audio: 'potfuji',
                forced: true,
                trigger: { player: 'loseAfter' },
                filter(event, player) {
                    const hs = event.hs || [];
                    if (!hs.length) return false;
                    return player.isMinHandcard();
                },
                async content(event, trigger, player) {
                    await player.draw(2);
                    await player.recover();
                    await player.changeHujia(1);
                },
            },
            watch: {
                charlotte: true,
                audio: 'potfuji',
                trigger: { global: 'useCardAfter' },
                filter(event, player) {
                    if (event.player === player) return false;
                    return event.player.hasHistory('lose', evt => {
                        if ((evt.relatedEvent || evt.getParent()) !== event) return false;
                        return Object.values(evt.gaintag_map || {}).flat().includes('zshy_SYJfuji');
                    });
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    const user = trigger.player;
                    const history = user.getHistory('lose', evt => {
                        if ((evt.relatedEvent || evt.getParent()) !== trigger) return false;
                        return Object.values(evt.gaintag_map || {}).flat().includes('zshy_SYJfuji');
                    })[0];
                    const links = history ? history.getl(user).cards2.filter(card => history.gaintag_map[card.cardid]?.includes('zshy_SYJfuji')) : [];
                    const list = ['回复1点体力', '摸一张牌'];
                    if (links.length) list.push('收回此「符」牌');
                    const buttons = list.map((text, index) => [String(index), '<div class="popup text" style="width:calc(100%-10px);display:inline-block"><div>' + text + '</div></div>']);
                    const result = await player
                        .chooseButton(['【符济】：请选择一项', [buttons, 'textbutton']], [1, 1], true)
                        .set('ai', button => {
                            const choice = list[Number(button.link)];
                            if (choice === '收回此「符」牌' && links.some(card => get.value(card, player) >= 5)) return 100;
                            if (choice === '回复1点体力') return player.hp < player.maxHp ? 60 : 10;
                            return 20;
                        })
                        .forResult();
                    const choice = list[Number(result?.links?.[0])];
                    if (choice === '收回此「符」牌' && links.length) {
                        await player.gain(links, 'gain2');
                    } else if (choice === '回复1点体力') {
                        await player.recover();
                    } else {
                        await player.draw();
                    }
                },
            },
            fuhu: {
                charlotte: true,
                audio: 'potfuji',
                trigger: { player: 'damageBegin2' },
                filter(event, player) {
                    if (event.num <= 0) return false;
                    return game.hasPlayer(current => current !== player && current.getCards('he', card => card.hasGaintag('zshy_SYJfuji')).length > 0);
                },
                async cost(event, trigger, player) {
                    const result = await player
                        .chooseTarget('【符济】：你可以弃置其他角色手牌中的一张「符」牌，令此伤害-1', (card, player2, target) => target !== player2 && target.getCards('he', card2 => card2.hasGaintag('zshy_SYJfuji')).length > 0, 1)
                        .set('ai', target => {
                            const player2 = get.player();
                            return get.attitude(player2, target) < 0 ? 6 : 3;
                        })
                        .forResult();
                    event.result = { bool: !!result?.bool, targets: result?.targets || [], cost_data: null };
                },
                async content(event, trigger, player) {
                    const target = event.targets?.[0];
                    if (!target) return;
                    const cards = target.getCards('he', card => card.hasGaintag('zshy_SYJfuji'));
                    if (!cards.length) return;
                    await target.discard(cards.randomGet());
                    trigger.num = Math.max(0, trigger.num - 1);
                },
            },
        },
    },
    zshy_SYJdaozhuan: {//道转
        audio: 'potdaozhuan',
        enable: 'chooseToUse',
        filter(event, player) {
            if (event.zshy_SYJdaozhuan) return false;
            if (player.isTempBanned('zshy_SYJdaozhuan')) return false;
            if (!game.hasPlayer(current => current.countCards('he') > 0)) return false;
            return get.inpileVCardList(info => get.type(info[2]) === 'basic').some(card => {
                const vcard = new lib.element.VCard({ name: card[2], nature: card[3], isCard: true });
                return event.filterCard(vcard, player, event);
            });
        },
        chooseButton: {
            dialog(event, player) {
                return ui.create.dialog('道转', [get.inpileVCardList(info => get.type(info[2]) === 'basic'), 'vcard']);
            },
            filter(button, player) {
                const event = get.event().getParent();
                return event.filterCard(new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true }), player, event);
            },
            check(button) {
                const event = get.event().getParent();
                if (event.type !== 'phase') return 1;
                return get.player().getUseValue(new lib.element.VCard({ name: button.link[2], nature: button.link[3], isCard: true }));
            },
            prompt(links) {
                return `将一名角色的一张牌置入弃牌堆，视为使用${get.translation(links[0][3]) || ''}【${get.translation(links[0][2])}】`;
            },
            backup(links) {
                return {
                    filterCard: () => false,
                    selectCard: -1,
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        isCard: true,
                    },
                    log: false,
                    async precontent(event, trigger, player) {
                        const targetResult = await player
                            .chooseTarget('【道转】：选择一名角色，将其一张牌置入弃牌堆', (card, player2, target) => target.countCards('he') > 0, 1)
                            .set('ai', target => {
                                const player2 = get.player();
                                let value = -get.attitude(player2, target);
                                if (target === _status.currentPhase) value += 2;
                                return value;
                            })
                            .forResult();
                        if (!targetResult?.bool) {
                            const evt = event.getParent();
                            evt.set('zshy_SYJdaozhuan', true);
                            evt.goto(0);
                            return;
                        }
                        const target = targetResult.targets[0];
                        const dialog = [`【道转】：将${get.translation(target)}的一张牌置入弃牌堆`];
                        if (target.countCards('h')) {
                            dialog.push('<div class="text center">其手牌</div>');
                            const cards = target.getCards('h');
                            if (target === player || player.hasSkillTag('viewHandcard', null, target, true)) dialog.push(cards);
                            else dialog.push([cards.slice().randomSort(), 'blank']);
                        }
                        if (target.countCards('e')) {
                            dialog.push('<div class="text center">其装备牌</div>');
                            dialog.push(target.getCards('e'));
                        }
                        const result = await player
                            .chooseButton(dialog)
                            .set('filterButton', button => {
                                const card = button.link,
                                    { player: player2, useCard, targets } = get.event();
                                if (!targets?.length) return true;
                                ui.selected.cards.add(card);
                                const bool = targets.some(target2 => {
                                    if (!lib.filter.cardEnabled(useCard, player2, 'forceEnable')) return false;
                                    return lib.filter.targetEnabled2(useCard, player2, target2) && lib.filter.targetInRange(useCard, player2, target2);
                                });
                                ui.selected.cards.remove(card);
                                return bool;
                            })
                            .set('useCard', event.result.card)
                            .set('targets', event.result.targets)
                            .set('ai', button => {
                                const player2 = get.player(),
                                    owner = get.owner(button.link);
                                return get.value(button.link, owner) * Math.sign(-get.attitude(player2, owner));
                            })
                            .forResult();
                        if (!result?.bool) {
                            const evt = event.getParent();
                            evt.set('zshy_SYJdaozhuan', true);
                            evt.goto(0);
                            return;
                        }
                        const cards = result.links;
                        const owner = get.owner(cards[0]);
                        // log:false 关闭了自动战报与语音，这里手动记录并播放〖道转〗语音
                        player.logSkill('zshy_SYJdaozhuan', target);
                        const isBasic = get.type(cards[0]) === 'basic';
                        await owner.loseToDiscardpile(cards);
                        await player.chooseDrawRecover({ num1: 1, num2: 1, prompt: '【道转】：请选择一项', forced: true });
                        if (!isBasic) player.tempBanSkill('zshy_SYJdaozhuan', { global: ['phaseJieshuAfter'] });
                        const applyArgs = event.result._apply_args || (event.result._apply_args = {});
                        applyArgs.zshySYJdaozhuan = true;
                        if (event.result.card.name === 'sha') applyArgs.directHit = game.players.slice();
                    },
                };
            },
        },
        hiddenCard(player, name) {
            if (player.isTempBanned('zshy_SYJdaozhuan')) return false;
            return get.type(name) === 'basic';
        },
        ai: {
            fireAttack: true,
            respondSha: true,
            respondShan: true,
            skillTagFilter(player, tag, arg) {
                if (arg === 'respond') return false;
                return lib.skill.zshy_SYJdaozhuan.hiddenCard(
                    player,
                    (() => {
                        switch (tag) {
                            case 'fireAttack':
                                return 'sha';
                            default:
                                return tag.slice('respond'.length).toLowerCase();
                        }
                    })()
                );
            },
            order(item, player) {
                if (player && _status.event.type === 'phase') {
                    let max = 0;
                    const names = get.inpileVCardList(info => get.type(info[2]) === 'basic');
                    names.forEach(namex => {
                        const card = new lib.element.VCard({ name: namex[2], nature: namex[3] });
                        if (player.getUseValue(card) > 0) {
                            const temp = get.order(card);
                            if (temp > max) max = temp;
                        }
                    });
                    return max + (max > 0 ? 0.2 : 0);
                }
                return 10;
            },
            result: {
                player(player) {
                    if (_status.event.dying) return get.attitude(player, _status.event.dying);
                    return 1;
                },
            },
        },
        group: ['zshy_SYJdaozhuan_shan'],
        subSkill: {
            backup: {},
            shan: {
                charlotte: true,
                trigger: { player: 'useCardAfter' },
                filter(event) {
                    return event.zshySYJdaozhuan && event.card?.name === 'shan';
                },
                forced: true,
                popup: false,
                async content(event, trigger, player) {
                    await player.draw();
                },
            },
        },
    },

};
const 兵势篇正 = {
};
const 兵势篇势 = {
    //墟势周瑜
    zshy_chiyun: {//炽沄
        audio: 'potchiyun',
        trigger: { player: 'gainAfter', global: 'loseAsyncAfter' },
        filter(event, player) {
            //不在本技能结算时获得牌后触发
            if (player.storage.zshy_chiyun_ignore) return false;
            const cards = event.getg?.(player);
            return !!(cards && cards.length);
        },
        check() {
            return true;
        },
        async content(event, trigger, player) {
            //本技能结算期间获得的牌不再触发炽沄
            player.storage.zshy_chiyun_ignore = true;
            try {
                //雄姿后：两个选项依次执行
                const both = !!player.storage.zshy_xiongzi;
                //X = 本次获得牌数，两个选项的目标数都受限
                const gainNum = Math.max(1, (trigger.getg?.(player) || []).length);
                //选项一：对至多X名其他角色依次造成1点火焰伤害
                const doDamage = async () => {
                    const result = await player.chooseTarget(`【炽沄】：请选择至多${gainNum}名其他角色，依次造成1点火焰伤害`, [1, gainNum], (card, player2, target) => {
                        return target !== player2 && target.isIn();
                    }).set('ai', target => (target ? get.damageEffect(target, player, player, 'fire') : 0)).forResult();
                    if (!result?.bool) return;
                    for (const target of result.targets.slice(0).sortBySeat()) {
                        if (target.isIn()) await target.damage({ num: 1, nature: 'fire', source: player });
                    }
                };
                //选项二：回复1点体力或摸两张牌，然后令至多X名其他角色横置
                const doDraw = async () => {
                    await player.chooseDrawRecover({ num1: 2, num2: 1, prompt: '【炽沄】：请选择一项', forced: true });
                    const result = await player.chooseTarget(`【炽沄】：请选择至多${gainNum}名其他角色，令其横置`, [1, gainNum], (card, player2, target) => {
                        return target !== player2 && target.isIn();
                    }).set('ai', target => (target ? -get.attitude(player, target) : 0)).forResult();
                    if (!result?.bool) return;
                    for (const target of result.targets.slice(0).sortBySeat()) {
                        if (target.isIn()) await target.link(true);
                    }
                };
                if (both) {
                    const pick = await player.chooseControl(['选项一', '选项二']).set('choiceList', [`对至多${gainNum}名其他角色依次造成1点火焰伤害`, `你回复1点体力或摸两张牌，然后令至多${gainNum}名其他角色横置`]).set('prompt', '【炽沄】：请选择先执行的选项').set('ai', () => {
                        const enemies = game.filterPlayer(current => current !== player && current.isIn() && get.attitude(player, current) < 0);
                        return enemies.length ? '选项一' : '选项二';
                    }).forResult();
                    if (pick?.control === '选项二') {
                        await doDraw();
                        await doDamage();
                    }
                    else {
                        await doDamage();
                        await doDraw();
                    }
                    return;
                }
                const choice = await player.chooseControl(['选项一', '选项二']).set('choiceList', [`对至多${gainNum}名其他角色依次造成1点火焰伤害`, `你回复1点体力或摸两张牌，然后令至多${gainNum}名其他角色横置`]).set('prompt', '【炽沄】：请选择一项').set('ai', () => {
                    const enemies = game.filterPlayer(current => current !== player && current.isIn() && get.attitude(player, current) < 0);
                    return enemies.length ? '选项一' : '选项二';
                }).forResult();
                if (choice?.control === '选项二') await doDraw();
                else await doDamage();
            }
            finally {
                delete player.storage.zshy_chiyun_ignore;
            }
        },
        ai: { order: 3, result: { player: 2 } },
    },
    zshy_yanhui: {//焰洄
        audio: 'potyanhui',
        trigger: { player: 'useCardToPlayered' },
        filter(event, player) {
            if (!event.isFirstTarget) return false;
            return event.targets?.some(target => target.isIn() && target.hasCards('h'));
        },
        async cost(event, trigger, player) {
            event.result = await player.chooseTarget({
                prompt: get.prompt(event.skill),
                prompt2: '焰洄：展示一名目标角色的一张手牌',
                filterTarget(card, player2, target) {
                    return get.event().targets2.includes(target);
                },
                ai(target) {
                    return -get.attitude(get.player(), target);
                },
            }).set('targets2', trigger.targets.filter(target => target.isIn() && target.hasCards('h'))).forResult();
        },
        async content(event, trigger, player) {
            const target = event.targets[0];
            if (!target || !target.isIn() || !target.hasCards('h')) return;
            const result = await player.choosePlayerCard({
                forced: true,
                position: 'h',
                target,
                prompt: `展示${get.translation(target)}的一张手牌`,
                ai(card) {
                    //优先展示价值高的牌
                    return get.value(card);
                },
            }).forResult();
            if (!result?.bool) return;
            const card = result.links?.[0];
            if (!card) return;
            await target.showCards([card], `${get.translation(player)}发动了【${get.translation('zshy_yanhui')}】`);
            if (target.isIn()) {
                await target.modedDiscard({ cards: [card], discarder: player });
            }
            const damageTargets = game.filterPlayer(current => current.hasHistory('lose', evt => evt.type == 'discard' && evt.getParent(2)?.name == 'zshy_yanhui'));
            const num = game.countPlayer2(current => game.hasGlobalHistory('everything', evt => evt.name == 'showCards' && evt.cards?.length > 0 && evt.player == current));
            const doDamage = async () => {
                if (!damageTargets.length) return;
                const result2 = await player.chooseTarget({
                    prompt: '焰洄：选择任意名因此技能弃置过牌的角色，各造成1点火焰伤害',
                    filterTarget(card, player2, target2) {
                        return get.event().targets2.includes(target2);
                    },
                    selectTarget: [1, damageTargets.length],
                    ai(target2) {
                        return -get.attitude(get.player(), target2);
                    },
                }).set('targets2', damageTargets).forResult();
                if (result2?.bool) {
                    for (const target2 of result2.targets) {
                        if (target2.isIn()) await target2.damage({ num: 1, nature: 'fire', source: player });
                    }
                }
            };
            const doDraw = async () => {
                await player.chooseDrawRecover({ num1: Math.max(num, 1), num2: 1, prompt: '焰洄：请选择一项', forced: true });
            };
            if (player.storage.zshy_xiongzi) {
                const pick = await player.chooseControl(['选项一', '选项二']).set('choiceList', ['对因此技能弃置过牌的角色造成1点火焰伤害', '你回复1点体力或摸X张牌']).set('prompt', '【焰洄】：请选择先执行的选项').set('ai', () => (player.isDamaged() || num >= 2 ? '选项二' : '选项一')).forResult();
                if (pick?.control === '选项二') {
                    await doDraw();
                    await doDamage();
                }
                else {
                    await doDamage();
                    await doDraw();
                }
                return;
            }
            //未获得雄姿：二选一，只结算所选的一项（用户 2026-12-06 定，方案A）
            if (damageTargets.length) {
                const choice = await player.chooseControl(['选项一', '选项二']).set('choiceList', ['对因此技能弃置过牌的角色造成1点火焰伤害', '你回复1点体力或摸X张牌']).set('prompt', '【焰洄】：请选择一项').set('ai', () => (player.isDamaged() || num >= 2 ? '选项二' : '选项一')).forResult();
                if (choice?.control === '选项一') {
                    await doDamage();
                    return;
                }
            }
            await doDraw();
        },
        ai: { order: 4 },
    },
    zshy_fentao: {//焚涛
        audio: 'potfentao',
        forced: true,
        trigger: { global: 'damageBegin4' },
        filter(event, player) {
            if (event.player == player) return false;
            return event.hasNature('fire');
        },
        logTarget: 'player',
        async content(event, trigger, player) {
            const target = trigger.player;
            if (!target?.isIn()) return;
            const needed = Math.ceil(target.countCards('he') / 2);
            const linkAfter = () => target.when({ player: 'damageAfter' }).filter(evt => evt === trigger).step(async (event2, trigger2, player2) => {
                if (player2.isIn()) await player2.link(true);
            });
            //雄姿后：两个选项都执行，先执行哪个由受伤角色选
            if (player.storage.zshy_xiongzi) {
                const pick = await target.chooseControl(['选项一', '选项二']).set('choiceList', ['令本次火焰伤害+1', `弃置${needed}张牌，此伤害结算完毕后横置`]).set('prompt', '【焚涛】：请选择先执行的选项').set('ai', () => '选项一').forResult();
                const opt1First = pick?.control !== '选项二';
                const opt1 = () => {
                    trigger.num += 1;
                };
                const opt2 = async () => {
                    if (needed > 0) {
                        await target.chooseToDiscard({
                            position: 'he',
                            selectCard: needed,
                            forced: true,
                            prompt: `【焚涛】：弃置${needed}张牌`,
                        }).forResult();
                    }
                };
                if (opt1First) {
                    opt1();
                    await opt2();
                }
                else {
                    await opt2();
                    opt1();
                }
                linkAfter();
                return;
            }
            if (needed < 1) {
                trigger.num += 1;
                return;
            }
            const result = await target.chooseToDiscard({
                position: 'he',
                selectCard: needed,
                prompt: `【焚涛】：弃置${needed}张牌，或点击“取消”令本次火焰伤害+1`,
                ai(card) {
                    return 1 + get.value(card) / 20;
                },
            }).forResult();
            if (result?.bool && result.cards?.length) linkAfter();
            else trigger.num += 1;
        },
    },
    zshy_xiongzi: {//雄姿
        audio: 'potxiongzi',
        limited: true,
        skillAnimation: true,
        animationColor: 'fire',
        trigger: { player: 'phaseZhunbeiBegin' },
        filter(event, player) {
            if (!['zshy_chiyun', 'zshy_yanhui', 'zshy_fentao'].some(skill => player.hasSkill(skill))) return false;
            return (Number(player.storage.zshy_xiongzi_fire) || 0) >= 4;
        },
        group: 'zshy_xiongzi_count',
        subSkill: {
            count: {
                charlotte: true,
                forced: true,
                trigger: { source: 'damageAfter' },
                filter(event) {
                    return event.hasNature('fire');
                },
                async content(event, trigger, player) {
                    player.storage.zshy_xiongzi_fire = (Number(player.storage.zshy_xiongzi_fire) || 0) + (Number(trigger.num) || 0);
                },
            },
        },
        async cost(event, trigger, player) {
            const result = await player.chooseBool(get.prompt(event.skill)).set('prompt2', '令本局游戏中你的〖炽沄〗〖焰洄〗〖焚涛〗先后选择执行两个选项，然后选择获得〖燎〗或〖涤〗。最后你回复1点体力并摸四张牌。').forResult();
            if (result?.bool) event.result = { bool: true };
        },
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            player.setStorage('zshy_xiongzi', true, true);
            const pick = await player.chooseControl(['燎', '涤']).set('choiceList', ['燎：当你造成火焰伤害后，你回复1点体力或摸一张牌', '涤：你造成的火焰伤害+1']).set('prompt', '【雄姿】：选择获得一项').set('ai', () => (player.hp <= 2 ? '燎' : '涤')).forResult();
            await player.addSkills(pick?.control === '燎' ? 'zshy_xiongzi_liao' : 'zshy_xiongzi_di');
            await player.recover(1);
            await player.draw({ num: 4 });
        },
    },
    zshy_xiongzi_liao: {//燎
        audio: `ext:诸神寰宇/audio/character:2`,
        forced: true,
        trigger: { source: 'damageAfter' },
        filter(event, player) {
            return event.hasNature('fire') && event.player != player;
        },
        async content(event, trigger, player) {
            await player.chooseDrawRecover({ num1: 1, num2: 1, prompt: '【燎】：请选择一项', forced: true });
        },
    },
    zshy_xiongzi_di: {//涤
        audio: `ext:诸神寰宇/audio/character:2`,
        forced: true,
        trigger: { source: 'damageBegin1' },
        filter(event) {
            return event.hasNature('fire');
        },
        async content(event, trigger, player) {
            trigger.num += 1;
        },
    },

    //墟势钟会
    zshy_sizi: {//肆恣
        audio: 'ext:诸神寰宇/audio/character:7',
        logAudio(event) {
            if (typeof event == 'number') {
                return `ext:诸神寰宇/audio/character/zshy_sizi${event}.mp3`;
            }
            return 2;
        },
        enable: 'phaseUse',
        usable: 1,
        beginMarkCount: 4,
        chargeSkill: Infinity,
        filter(event, player) {
            return player.countCharge() > 0;
        },
        chooseButton: {
            dialog(event, player) {
                return ui.create.dialog(get.prompt2('zshy_sizi'), 'hidden');
            },
            chooseControl(event, player) {
                const chargeCount = player.countCharge();
                const maxChoices = 4;
                const actualCount = Math.min(chargeCount, maxChoices);
                const choices = Array.from(Array(actualCount)).map((v, i) => i + 1);
                return [...choices, 'cancel2'];
            },
            check(event, player) {
                return get.rand(1, player.countCharge());
            },
            backup(result, player) {
                return {
                    audio: 'zshy_sizi',
                    logAudio: () => [
                        'ext:诸神寰宇/audio/character/zshy_sizi1.mp3',
                        'ext:诸神寰宇/audio/character/zshy_sizi2.mp3'
                    ],
                    control: result.control,
                    async content(event, trigger, player) {
                        const { control: num } = get.info(event.name),
                            skill = 'zshy_sizi_effect';
                        player.removeCharge(num);
                        player.addTempSkill(skill, { player: 'phaseBegin' });
                        player.addMark(skill, num, false);
                        if (num > player.getHp()) {
                            player.addTempSkill('zshy_sizi_extra', { player: 'phaseBegin' });
                        }
                    },
                };
            },
            prompt(result, player) {
                let prompt = `直到你的回合开始，接下来${get.cnNumber(result.control)}个回合：`;
                let list = ['所有角色使用【杀】造成的伤害+1', '每个回合结束时，本回合内使用过【杀】的角色失去一点体力，你摸两张牌', '每个回合结束时，若本回合未有角色使用过【杀】，你与当前回合角色各失去1点体力'];
                if (result.control <= player.hp) {
                    list = list.slice(0, 2);
                }
                return `###${prompt}###${list.join('<br>')}`;
            },
        },
        group: 'zshy_sizi_init',
        subSkill: {
            backup: {},
            init: {
                audio: 'zshy_sizi',
                logAudio: () => 'ext:诸神寰宇/audio/character/zshy_sizi3.mp3',
                trigger: {
                    player: 'enterGame',
                    global: 'phaseBefore',
                },
                filter(event, player) {
                    if (!player.countCharge(true)) {
                        return false;
                    }
                    return event.name != 'phase' || game.phaseNumber == 0;
                },
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    const num = lib.skill.zshy_sizi.beginMarkCount;
                    player.addCharge(num);
                    await game.delayx();
                },
            },
            extra: {
                charlotte: true,
            },
            effect: {
                charlotte: true,
                onremove(player, skill) {
                    player.clearMark(skill, false);
                    player.removeSkill('zshy_sizi_extra');
                },
                intro: {
                    content(storage, player) {
                        if (!storage) {
                            return '已无效果';
                        }
                        let list = ['所有角色使用【杀】造成的伤害+1', '每个回合结束时，本回合内使用过【杀】的角色失去一点体力，你摸两张牌', '每个回合结束时，若本回合未有角色使用过【杀】，你与当前回合角色各失去1点体力'];
                        if (!player.hasSkill('zshy_sizi_extra')) {
                            list = list.slice(0, 2);
                        }
                        return `剩余可用${storage || '0'}个回合<br>${list.map(i => `<li>${i}`).join('<br>')}`;
                    },
                },
                trigger: {
                    global: ['phaseEnd', 'damageBegin1'],
                },
                filter(event, player) {
                    if (!player.countMark('zshy_sizi_effect')) {
                        return false;
                    }
                    return event.name == 'phase' || (event.card?.name == 'sha' && event.notLink());
                },
                async cost(event, trigger, player) {
                    if (trigger.name == 'phase') {
                        player.removeMark(event.skill, 1, false);
                        event.result = {
                            bool: true,
                            skill_popup: false,
                        };
                    } else {
                        trigger.num++;
                    }
                },
                async content(event, trigger, player) {
                    const targets = game.filterPlayer2(
                        current => {
                            return current.hasHistory('useCard', evt => evt.card?.name == 'sha');
                        },
                        undefined,
                        true
                    );
                    const func = async target => {
                        if (!target?.isIn()) {
                            return;
                        }
                        await target.loseHp();
                    };
                    player.logSkill('zshy_sizi', null, null, null, [get.rand(4, 5)]);
                    if (targets.length) {
                        await game.doAsyncInOrder(targets, func);
                    }
                    await player.draw(2);
                    if (player.hasSkill('zshy_sizi_extra') && !targets?.length) {
                        player.logSkill('zshy_sizi', null, null, null, [get.rand(6, 7)]);
                        await game.doAsyncInOrder([_status.currentPhase, player], func);
                    }
                },
            },
        },
        ai: {
            order: 10,
            result: {
                player: 1,
            },
        },
    },
    zshy_xiezhi: {//挟志
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'changeHpAfter',
            source: 'damageAfter',
        },
        filter(event, player) {
            return event.num != 0;
        },
        forced: true,
        async content(event, trigger, player) {
            const max = Math.max(player.countCharge(true), 0);
            const num = Math.min(Math.abs(trigger.num), max);
            if (num > 0) {
                player.addCharge(num);
                player.draw(num);
            }
            const num2 = player.countCharge();
            if (num2 > 4) {
                const buff = `${event.name}_effect`;
                player.addSkill(buff);
                player.addMark(buff, 1, false);
                game.log(player, '的手牌上限和出杀次数', '#y+1');
                await game.delayx();
            }
        },
        subSkill: {
            effect: {
                charlotte: true,
                onremove: true,
                mark: true,
                intro: {
                    content: '手牌上限和出杀次数+#',
                },
                mod: {
                    maxHandcard(player, num) {
                        return num + player.countMark('zshy_xiezhi_effect');
                    },
                    cardUsable(card, player, num) {
                        if (card.name == 'sha') {
                            return num + player.countMark('zshy_xiezhi_effect');
                        }
                    },
                },
            },
        },
    },
    zshy_yunan: {//迂难
        audio: 'ext:诸神寰宇/audio/character:4',
        trigger: {
            source: 'dying',
        },
        juexingji: true,
        forced: true,
        skillAnimation: true,
        animationColor: 'purple',
        async content(event, trigger, player) {
            player.awakenSkill(event.name);
            const skill = 'zshy_kechang';
            if (!player.hasSkill(skill, null, null, false)) {
                await player.addSkills(skill);
            } else {
                player.setStorage(skill, true);
                player.popup(skill, 'purple');
                game.log(player, '升级了技能', `#g【${get.translation(skill)}】`);
                await game.delayx();
            }
        },
        derivation: ['zshy_kechang', 'zshy_kechang_rewrite'],
    },
    zshy_kechang: {//克昌
        audio: 'ext:诸神寰宇/audio/character:2',
        onremove: true,
        zhuSkill: true,
        forced: true,
        trigger: {
            player: 'useCard1',
        },
        filter(event, player) {
            if (event.card.name != 'sha') {
                return false;
            }
            return player.getStorage('zshy_kechang', false) === true;
        },
        async content(event, trigger, player) {
            trigger.directHit.addArray(game.players);
        },
        ai: {
            directHit_ai: true,
            skillTagFilter(player, tag, arg) {
                return player.getStorage('zshy_kechang', false) && arg?.card?.name == 'sha';
            },
        },
        global: 'zshy_kechang_global',
        subSkill: {
            global: {
                charlotte: true,
                mod: {
                    targetInRange(card, player) {
                        if (player.group != 'qun' || card.name != 'sha') {
                            return;
                        }
                        if (game.hasPlayer(current => current.hasSkill('zshy_kechang'))) {
                            return true;
                        }
                    },
                },
            },
        },
    },
    zshy_kechang_rewrite: {//克昌
        audio: 'zshy_kechang',
    },

    //墟势魏延
    zshy_zhuangshi: {//壮誓
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZweiyanBSP_1: 'zshy_zhuangshi_zshy_AAZZweiyanBSP_1',
        },
        trigger: {
            player: 'phaseUseBegin',
        },
        async cost(event, trigger, player) {
            const { bool: bool1, cards } = await player
                .chooseToDiscard(get.prompt(event.skill), [1, Infinity], 'h')
                .set('prompt2', '重铸任意张手牌，令你此阶段使用的前等量张牌无距离限制且不可被响应')
                .set('ai', card => {
                    const player = get.player();
                    let num = Math.floor(player.countCards('h') / 2);
                    if (!game.hasPlayer(current => get.attitude(player, current) < 0)) {
                        num = 1;
                    }
                    if (ui.selected.cards.length < num && card.name != 'du') {
                        if (get.tag(card, 'damage')) {
                            return 0.1 - ui.selected.cards.length;
                        }
                        return 7 - get.value(card);
                    }
                    return 7 - get.value(card);
                })
                .set('chooseonly', true)
                .forResult();
            if (bool1 && cards.length) {
                game.broadcastAll(cards => {
                    cards.forEach(card => card.addGaintag('zshy_zhuangshi_tag'));
                }, cards);
            }
            const { bool: bool2, numbers } = await player
                .chooseNumbers(get.prompt(event.skill), [
                    {
                        prompt: '失去任意点体力值并获得等量护甲，令你此阶段使用的前等量张牌不计入次数限制',
                        min: 1,
                        max: player.getHp(),
                    },
                ])
                .set('processAI', () => {
                    const player = get.player();
                    if (player.hp < 2 || !game.hasPlayer(current => get.attitude(player, current) < 0)) {
                        return false;
                    }
                    let num = Math.min(Math.floor(player.countCards('h') / 2), player.hp - 1);
                    return [num];
                })
                .forResult();
            event.result = {
                bool: bool1 || bool2,
                cards: cards,
                cost_data: numbers,
            };
            player.removeGaintag('zshy_zhuangshi_tag');
        },
        async content(event, trigger, player) {
            trigger.set('usedZhuangshi', true);
            const { cards, cost_data: numbers } = event;
            if (cards) {
                await player.recast(cards);
                const number = cards.length;
                player.addTempSkill('zshy_zhuangshi_directHit', 'phaseChange');
                player.addMark('zshy_zhuangshi_directHit', number, false);
                player.addTip('zshy_zhuangshi_directHit', `不可响应 ${number}`);
            }
            if (numbers) {
                const number = numbers[0];
                await player.loseHp(number), player.changeHujia(number);
                player.addTempSkill('zshy_zhuangshi_limit', 'phaseChange');
                player.addMark('zshy_zhuangshi_limit', number, false);
                player.addTip('zshy_zhuangshi_limit', `不计次数 ${number}`);
            }
        },
        subSkill: {
            zshy_AAZZweiyanBSP_1: { audio: 'ext:诸神寰宇/audio/character:2' },
            limit: {
                trigger: {
                    player: 'useCard0',
                },
                charlotte: true,
                filter(event, player) {
                    return player.hasMark('zshy_zhuangshi_limit');
                },
                forced: true,
                popup: false,
                firstDo: true,
                async content(event, trigger, player) {
                    if (trigger.addCount !== false) {
                        trigger.addCount = false;
                        player.getStat('card')[trigger.card.name]--;
                    }
                    player.removeMark('zshy_zhuangshi_limit', 1, false);
                    const num = player.countMark('zshy_zhuangshi_limit');
                    if (num > 0) {
                        player.addTip('zshy_zhuangshi_limit', `不计次数 ${num}`);
                    } else {
                        player.removeTip('zshy_zhuangshi_limit');
                    }
                },
                onremove(player, skill) {
                    player.clearMark(skill, false);
                    player.removeTip(skill);
                },
                ai: {
                    presha: true,
                    skillTagFilter(player, tag, arg) {
                        if (!player.hasMark('zshy_zhuangshi_limit')) {
                            return false;
                        }
                    },
                },
            },
            directHit: {
                trigger: {
                    player: 'useCard0',
                },
                charlotte: true,
                filter(event, player) {
                    return player.hasMark('zshy_zhuangshi_directHit');
                },
                forced: true,
                popup: false,
                firstDo: true,
                async content(event, trigger, player) {
                    trigger.directHit.addArray(game.players);
                    player.removeMark('zshy_zhuangshi_directHit', 1, false);
                    const num = player.countMark('zshy_zhuangshi_directHit');
                    if (num > 0) {
                        player.addTip('zshy_zhuangshi_directHit', `不可响应 ${num}`);
                    } else {
                        player.removeTip('zshy_zhuangshi_directHit');
                    }
                },
                onremove(player, skill) {
                    player.clearMark(skill, false);
                    player.removeTip(skill);
                },
                mod: {
                    targetInRange(card, player) {
                        if (player.hasMark('zshy_zhuangshi_directHit')) {
                            return true;
                        }
                    },
                },
            },
        },
    },
    zshy_yinzhan: {//饮战
        audio: 'ext:诸神寰宇/audio/character:3',
        audioname: ['zshy_AAZZweiyanBSP_1', 'zshy_AAZZweiyanBSP_2'],
        audioname2: {
            zshy_AAZZweiyanBSP_1: 'zshy_yinzhan_zshy_AAZZweiyanBSP_1',
            zshy_AAZZweiyanBSP_2: 'zshy_yinzhan_zshy_AAZZweiyanBSP_2',
        },
        trigger: {
            source: 'damageBegin1',
        },
        forced: true,
        filter(event, player) {
            const target = event.player;
            if (player.hp <= target.hp || player.countCards('he') <= target.countCards('he')) {
                return true;
            }
            return false;
        },
        logTarget: 'player',
        popup: false,
        logAudio: (player, indexedData) => 'zshy_yinzhan' + (lib.skill.zshy_yinzhan.audioname.includes(player.skin.name) ? '_' + player.skin.name : '') + (indexedData ? indexedData : get.rand(1, 2)) + '.mp3',
        async content(event, trigger, player) {
            const target = trigger.player,
                bool1 = target.hp >= player.hp,
                bool2 = target.countCards('he') >= player.countCards('he');
            player.logSkill('zshy_yinzhan', null, null, null, [player, bool1 && bool2 ? 3 : get.rand(1, 2)]);
            if (bool1) {
                trigger.num++;
            }
            if (bool2) {
                if (bool1) {
                    player.popup('乘势', 'fire');
                }
                player
                    .when('useCardAfter')
                    .filter(evt => evt == trigger.getParent(2))
                    .step(async (event, trigger, player) => {
                        if (target.isIn() && target.countDiscardableCards(player, 'he')) {
                            const result = await player.discardPlayerCard(target, 'he', true).forResult();
                            if (bool1 && result?.cards?.length) {
                                await player.gain(result.cards.filterInD('od'), 'gain2');
                            }
                        }
                        if (bool1) {
                            await player.recover();
                        }
                    });
            }
        },
        subSkill: {
            zshy_AAZZweiyanBSP_1: { audio: 'ext:诸神寰宇/audio/character:2' },
            zshy_AAZZweiyanBSP_2: { audio: 'ext:诸神寰宇/audio/character:2' },
        }
    },
    zshy_zhongao: {//忠傲
        audio: 'ext:诸神寰宇/audio/character:5',
        dutySkill: true,
        derivation: ['zshy_SWYkuanggu_skill1', 'zshy_SWYkuanggu_skill2', 'zshy_SWYkunfen'],
        group: ['zshy_zhongao_start', 'zshy_zhongao_achieve', 'zshy_zhongao_fail'],
        subSkill: {
            start: {
                audio: 'ext:诸神寰宇/audio/character:1',
                trigger: {
                    global: 'phaseBefore',
                    player: 'enterGame',
                },
                filter(event, player) {
                    return event.name != 'phase' || game.phaseNumber == 0;
                },
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    await player.addSkills(['zshy_SWYkuanggu', 'zshy_SWYkuanggu_skill1']);
                },
            },
            achieve: {
                audio: 'ext:诸神寰宇/audio/character:2',
                trigger: {
                    source: 'dieAfter',
                },
                forced: true,
                locked: false,
                skillAnimation: true,
                animationColor: 'fire',
                async content(event, trigger, player) {
                    player.awakenSkill(event.name.slice(0, -8));
                    game.log(player, '成功完成使命');
                    player.changeSkin('zshy_zhongao', 'zshy_AAZZweiyanBSP_1');
                    game.broadcastAll(() => {
                        _status.tempMusic = 'effect_yinzhanBGM';
                        game.playBackgroundMusic();
                    });
                    player.setStorage('zshy_SWYkuanggu', 1);
                    player.removeSkill('zshy_SWYkuanggu_skill1');
                    player.addSkill('zshy_SWYkuanggu_skill2');
                    const num1 = player.countMark('zshy_zhuangshi_limit'),
                        num2 = player.countMark('zshy_zhuangshi_directHit');
                    if (num1 > 0) {
                        await player.draw();
                    }
                    if (num2 > 0) {
                        if (!player.isDamaged()) {
                            await player.draw();
                        } else {
                            await player.recover();
                        }
                    }
                },
            },
            fail: {
                audio: 'ext:诸神寰宇/audio/character:2',
                trigger: {
                    player: ['dying', 'phaseUseBegin'],
                },
                filter(event, player) {
                    return event.name == 'dying' || !event.usedZhuangshi;
                },
                lastDo: true,
                forced: true,
                locked: false,
                async content(event, trigger, player) {
                    player.awakenSkill(event.name.slice(0, -5));
                    game.log(player, '使命失败');
                    player.changeSkin('zshy_zhongao', 'zshy_AAZZweiyanBSP_2');
                    game.broadcastAll(() => {
                        _status.tempMusic = 'effect_tuishouBGM';
                        game.playBackgroundMusic();
                    });
                    await player.changeSkills(['zshy_SWYkunfen'], ['zshy_zhuangshi']);
                },
            },
        },
    },
    zshy_SWYkuanggu: {//狂骨
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZweiyanBSP_2: 'zshy_SWYkuanggu_zshy_AAZZweiyanBSP_2',
        },
        subSkill: {
            zshy_AAZZweiyanBSP_2: { audio: 'ext:诸神寰宇/audio/character:2' },
            skill1: {
                audio: 'zshy_SWYkuanggu',
                trigger: {
                    source: 'damageSource',
                },
                filter(event, player) {
                    return event.num > 0;
                },
                frequent: true,
                popup: false,
                async cost(event, trigger, player) {
                    let choice,
                        list = ['draw_card'],
                        choiceList = ['选项一：回复1点体力', '选项二：摸一张牌'];
                    if (player.getStorage('zshy_SWYkuanggu', 0) && player.countCards('he')) {
                        list.push('背水！');
                        choiceList.push('背水：令你本阶段使用【杀】的次数+1');
                    }
                    if (player.isDamaged()) {
                        list.unshift('recover_hp');
                    } else {
                        choiceList[0] = `<span class = 'transparent'>${choiceList[0]}</span>`;
                    }
                    if (list.length == 1) {
                        event.result = await player.chooseBool(get.prompt('zshy_SWYkuanggu'), '摸一张牌').set('frequentSkill', event.skill).forResult();
                        event.result.cost_data = 'draw_card';
                    } else {
                        list.push('cancel2');
                        if (
                            player.isDamaged() &&
                            get.recoverEffect(player) > 0 &&
                            player.countCards('hs', function (card) {
                                return card.name == 'sha' && player.hasValueTarget(card);
                            }) >= player.getCardUsable('sha')
                        ) {
                            if (player.countCards('he') > 1 && list.includes('背水！')) {
                                choice = '背水！';
                            } else {
                                choice = 'recover_hp';
                            }
                        } else {
                            choice = 'draw_card';
                        }
                        const { control } = await player
                            .chooseControl(list)
                            .set('prompt', get.prompt(event.skill))
                            .set('choiceList', choiceList)
                            .set('displayIndex', false)
                            .set('choice', choice)
                            .set('ai', () => {
                                return get.event().choice;
                            })
                            .forResult();
                        event.result = {
                            bool: control != 'cancel2',
                            cost_data: control,
                        };
                    }
                },
                async content(event, trigger, player) {
                    const result = event.cost_data;
                    if (result == '背水！' && player.skin.name === 'zshy_AAZZweiyanBSP_1') {
                        player.logSkill('zshy_SWYkuanggu');
                    } else {
                        player.logSkill('zshy_SWYkuanggu');
                    }

                    if (result == 'recover_hp' || result == '背水！') {
                        await player.recover();
                    }
                    if (result == 'draw_card' || result == '背水！') {
                        await player.draw();
                    }
                    if (result == '背水！' && player.countCards('he')) {
                        await player.addTempSkill('zshy_SWYkuanggu_effect', 'phaseChange');
                        player.addMark('zshy_SWYkuanggu_effect', 1, false);
                    }
                },
                getIndex(event, player) {
                    return event.num;
                },
            },
            skill2: {
                audio: 'ext:诸神寰宇/audio/character:4',
                trigger: {
                    source: 'damageSource',
                },
                filter(event, player) {
                    return event.num > 0;
                },
                frequent: true,
                popup: false,
                async cost(event, trigger, player) {
                    let choice,
                        list = ['draw_card'],
                        choiceList = ['选项一：回复1点体力', '选项二：摸一张牌'];
                    if (player.getStorage('zshy_SWYkuanggu', 0)) {
                        list.push('背水！');
                        choiceList.push('背水：令你本阶段使用【杀】的次数+1');
                    }
                    if (player.isDamaged()) {
                        list.unshift('recover_hp');
                    } else {
                        choiceList[0] = `<span class = 'transparent'>${choiceList[0]}</span>`;
                    }
                    if (list.length == 1) {
                        event.result = await player.chooseBool(get.prompt(event.skill), '摸一张牌').set('frequentSkill', event.skill).forResult();
                        event.result.cost_data = 'draw_card';
                    } else {
                        list.push('cancel2');
                        if (
                            player.isDamaged() &&
                            get.recoverEffect(player) > 0 &&
                            player.countCards('hs', function (card) {
                                return card.name == 'sha' && player.hasValueTarget(card);
                            }) >= player.getCardUsable('sha')
                        ) {
                            if (list.includes('背水！')) {
                                choice = '背水！';
                            } else {
                                choice = 'recover_hp';
                            }
                        } else {
                            choice = 'draw_card';
                        }
                        const { control } = await player
                            .chooseControl(list)
                            .set('prompt', get.prompt(event.skill))
                            .set('choiceList', choiceList)
                            .set('displayIndex', false)
                            .set('choice', choice)
                            .set('ai', () => {
                                return get.event().choice;
                            })
                            .forResult();
                        event.result = {
                            bool: control != 'cancel2',
                            cost_data: control,
                        };
                    }
                },
                async content(event, trigger, player) {
                    const result = event.cost_data;
                    if (result == '背水！' && player.skin.name === 'zshy_AAZZweiyanBSP_1') {
                        player.logSkill('zshy_SWYkuanggu_skill2');
                    } else {
                        player.logSkill('zshy_SWYkuanggu_skill2');
                    }

                    if (result == 'recover_hp' || result == '背水！') {
                        await player.recover();
                    }
                    if (result == 'draw_card' || result == '背水！') {
                        await player.draw();
                    }
                    if (result == '背水！' && player.countCards('he')) {
                        await player.addTempSkill('zshy_SWYkuanggu_effect', 'phaseChange');
                        player.addMark('zshy_SWYkuanggu_effect', 1, false);
                    }
                },
                getIndex(event, player) {
                    return event.num;
                },
            },
            effect: {
                charlotte: true,
                onremove: true,
                mod: {
                    cardUsable(card, player, num) {
                        if (player.countMark('zshy_SWYkuanggu_effect') && card.name == 'sha') {
                            return num + player.countMark('zshy_SWYkuanggu_effect');
                        }
                    },
                },
            },
        },
    },
    zshy_SWYkunfen: {//困奋
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'phaseJieshuBegin' },
        forced: true,
        async content(event, trigger, player) {
            await player.loseHp(), player.draw(3);
        },
        ai: { threaten: 1.5 },

    },

};
const 兵势篇节 = {
};

const skill_AH = {
    ...兵势篇奇, ...兵势篇正, ...兵势篇势, ...兵势篇节,
};


// 语音载体：仅供 audioname2 引用播放（charlotte 不可获得；audio 句数按扩展音频文件实际数量）
const 语音载体 = {
    zshy_zhuangshi_zshy_AAZZweiyanBSP_1: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_yinzhan_zshy_AAZZweiyanBSP_1: { audio: 'ext:诸神寰宇/audio/character:3', charlotte: true },
    zshy_yinzhan_zshy_AAZZweiyanBSP_2: { audio: 'ext:诸神寰宇/audio/character:3', charlotte: true },
    zshy_SWYkuanggu_zshy_AAZZweiyanBSP_2: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
};
Object.assign(skill_AH, 语音载体);
export default skill_AH;
