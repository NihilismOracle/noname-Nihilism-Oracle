import { lib, game, ui, get, ai, _status } from '../../../../noname.js'

const 始计篇智 = {
    //墟卞夫人
    zshy_wanwei: {//挽危
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'chooseToUse',
        filter(event, player) {
            if (player.hp < 1) {
                return false;
            }
            if (event.type == 'dying') {
                return event.dying != player;
            }
            if (event.type != 'phase') {
                return false;
            }
            return game.hasPlayer(current => {
                return current != player && current.isDamaged();
            });
        },
        filterTarget(card, player, target) {
            if (_status.event.type == 'dying') {
                return target == _status.event.dying;
            }
            return target.isDamaged();
        },
        selectTarget() {
            if (_status.event.type == 'dying') {
                return -1;
            }
            return 1;
        },
        prompt(event, player) {
            const num = player.getHp();
            if (event.type == 'dying') {
                const target = event.dying;
                return `令${get.translation(target)}回复${Math.max(num + 1, 1 - target.hp)}点体力，然后你失去1点体力并摸${num + 1}张牌`;
            } else {
                return `令一名角色回复${num + 1}点体力（至少回复至1），然后你失去1点体力并摸${num + 1}张牌`;
            }
        },
        manualConfirm: true,
        async content(event, trigger, player) {
            const target = event.targets[0];
            const num = player.getHp();
            const num1 = Math.max(num + 1, 1 - target.hp);
            await target.recover(num1);
            await player.draw(num1);
            await player.loseHp(1);
        },
        ai: {
            save: true,
            skillTagFilter(player, tag, target) {
                return player != target;
            },
            expose: 0.5,
            order: 6,
            result: {
                target(player, target) {
                    if (get.attitude(player, target) < 4) {
                        return 0;
                    }
                    if ((!player.hasSkill('zshy_yuejian') || player.countCards('he') < 2) && !player.hasCards('hs', card => player.canSaveCard(card, player))) {
                        return 0;
                    }
                    if (_status.event.type != 'dying') {
                        const num = player.getHp();
                        if (target.getDamagedHp() < 2) {
                            return 0;
                        }
                        return Math.max(num + 1, 1 - target.hp);
                    } else {
                        return 1;
                    }
                },
            },
        },
    },
    zshy_yuejian: {//约俭
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'dying' },
        locked: false,
        filter(event, player) {
            return player.countCards('he') > 0;
        },
        async cost(event, trigger, player) {
            event.result = await player
                .chooseToDiscard('he', 1, get.prompt(event.skill), '弃置一张牌，然后回复至满体力', 'chooseonly')
                .set('ai', card => {
                    return 1 / Math.max(0.1, get.value(card));
                })
                .forResult();
        },
        async content(event, trigger, player) {
            await player.discard(event.cards);
            await player.recoverTo(player.maxHp);
        },
        mod: {
            maxHandcardBase(player) {
                return player.maxHp;
            },
        },
    },

    //墟群杜预
    zshy_wuku: {//武库
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZduyuSJP_shadow: 'zshy_wuku_zshy_AAZZduyuSJP_shadow',
        },
        trigger: {
            global: ['useCard', 'phaseJieshuBegin'],
        },
        forced: true,
        preHidden: true,
        filter(event, player) {
            if (event.name == 'phaseJieshu') return true;
            if (get.type(event.card) != 'equip') return false;
            return true;
        },
        async content(event, trigger, player) {
            await player.addMark('zshy_wuku', 1, false);
            await player.chooseDrawRecover(true);
        },
        marktext: '库',
        intro: {
            content: 'mark',
        },
        ai: {
            combo: 'zshy_miewu',
            threaten: 3.6,
        },
        subSkill: {
            zshy_AAZZduyuSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2' },
        }
    },
    zshy_DYsanchen: {//三陈
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { global: ['useCardAfter', 'phaseZhunbeiBegin'] },
        forced: true,
        juexingji: true,
        skillAnimation: true,
        animationColor: 'gray',
        filter(event, player) {
            return player.countMark('zshy_wuku') > 2;
        },
        async content(event, trigger, player) {
            player.awakenSkill('zshy_DYsanchen');
            player.changeSkin({ characterName: 'zshy_AAZZduyuSJP' }, 'zshy_AAZZduyuSJP_shadow');
            await player.gainMaxHp();
            await player.recover();
            await player.draw(3);
            await player.addSkills('zshy_miewu');
        },
        ai: {
            combo: 'zshy_wuku',
        },
        derivation: 'zshy_miewu',
    },
    zshy_miewu: {//灭吴
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['chooseToUse', 'chooseToRespond'],
        filter(event, player) {
            if (!player.countMark('zshy_wuku') || !player.countCards('hse') || player.hasSkill('zshy_miewu2')) return false;
            for (var i of lib.inpile) {
                var type = get.type2(i);
                if ((type == 'basic' || type == 'trick') && event.filterCard(get.autoViewAs({ name: i }, 'unsure'), player, event)) return true;
            }
            return false;
        },
        chooseButton: {
            dialog(event, player) {
                var list = [];
                for (var i = 0; i < lib.inpile.length; i++) {
                    var name = lib.inpile[i];
                    if (name == 'sha') {
                        if (event.filterCard(get.autoViewAs({ name }, 'unsure'), player, event)) list.push(['基本', '', 'sha']);
                        for (var nature of lib.inpile_nature) {
                            if (event.filterCard(get.autoViewAs({ name, nature }, 'unsure'), player, event)) list.push(['基本', '', 'sha', nature]);
                        }
                    } else if (get.type2(name) == 'trick' && event.filterCard(get.autoViewAs({ name }, 'unsure'), player, event)) list.push(['锦囊', '', name]);
                    else if (get.type(name) == 'basic' && event.filterCard(get.autoViewAs({ name }, 'unsure'), player, event)) list.push(['基本', '', name]);
                }
                return ui.create.dialog('灭吴', [list, 'vcard']);
            },
            check(button) {
                if (_status.event.getParent().type != 'phase') return 1;
                var player = _status.event.player;
                if (['wugu', 'zhulu_card', 'yiyi', 'lulitongxin', 'lianjunshengyan', 'diaohulishan'].includes(button.link[2])) return 0;
                return player.getUseValue({
                    name: button.link[2],
                    nature: button.link[3],
                });
            },
            backup(links, player) {
                return {
                    filterCard: true,
                    audio: 'zshy_miewu',
                    popname: true,
                    check(card) {
                        return 8 - get.value(card);
                    },
                    position: 'hes',
                    viewAs: { name: links[0][2], nature: links[0][3] },
                    async precontent(event, trigger, player) {
                        player.removeMark('zshy_wuku', 1);
                    },
                };
            },
            prompt(links, player) {
                return '将一张牌当做' + (get.translation(links[0][3]) || '') + get.translation(links[0][2]) + '使用';
            },
        },
        hiddenCard(player, name) {
            if (!lib.inpile.includes(name)) return false;
            var type = get.type2(name);
            return (type == 'basic' || type == 'trick') && player.countMark('zshy_wuku') > 0 && player.countCards('she') > 0 && !player.hasSkill('zshy_miewu2');
        },
        ai: {
            combo: 'zshy_wuku',
            fireAttack: true,
            respondSha: true,
            respondShan: true,
            skillTagFilter(player) {
                if (!player.countMark('zshy_wuku') || !player.countCards('hse') || player.hasSkill('zshy_miewu2')) return false;
            },
            order: 1.5,
            result: {
                player(player) {
                    if (_status.event.dying) return get.attitude(player, _status.event.dying);
                    return 1;
                },
            },
        },
        group: ['zshy_miewu_after'],
        subSkill: {
            backup: { audio: 'zshy_miewu' },
            after: {
                trigger: {
                    player: ['useCardAfter', 'respondAfter'],
                },
                forced: true,
                charlotte: true,
                popup: false,
                sourceSkill: 'zshy_miewu',
                filter(event, player) {
                    return event.skill == 'zshy_miewu_backup';
                },
                async content(event, trigger, player) {
                    await player.chooseDrawRecover(true);
                },
            },
        },
    },

    //墟骆统
    zshy_qinzheng: {//勤政
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: ['useCard', 'respond'],
        },
        forced: true,
        filter(event, player) {
            let num = player.getAllHistory('useCard').length + player.getAllHistory('respond').length;
            return num % 2 == 0 || num % 3 == 0 || num % 5 == 0 || num % 7 == 0 || num % 8 == 0 || num % 9 == 0;
        },
        async content(event, trigger, player) {
            let num = player.getAllHistory('useCard').length + player.getAllHistory('respond').length;
            let cards = [];
            if (num % 2 == 0) {
                let card = get.cardPile(function (card) {
                    return card.name == 'sha';
                });
                if (card) cards.push(card);
            }
            if (num % 3 == 0) {
                let card = get.cardPile(function (card) {
                    return card.name == 'shan';
                });
                if (card) cards.push(card);
            }
            if (num % 5 == 0) {
                let card = get.cardPile(function (card) {
                    return ['jiu', 'xionghuangjiu'].includes(card.name);
                });
                if (card) cards.push(card);
            }
            if (num % 7 == 0) {
                let card = get.cardPile(function (card) {
                    return ['tao', 'zong'].includes(card.name);
                });
                if (card) cards.push(card);
            }
            if (num % 8 == 0) {
                let card = get.cardPile(function (card) {
                    return ['wuzhong', 'zengbin', 'sadouchengbing', 'tongzhougongji'].includes(card.name);
                });
                if (card) cards.push(card);
            }
            if (num % 9 == 0) {
                let card = get.cardPile(function (card) {
                    return ['juedou'].includes(card.name);
                });
                if (card) cards.push(card);
            }
            if (cards.length) player.gain(cards, 'gain2');
        },
        intro: {
            content(num) {
                let str = '<li>总次数：';
                str += num;
                str += '<br><li>杀：';
                str += num % 2;
                str += '/2<br><li>闪：';
                str += num % 3;
                str += '/3<br><li>酒：';
                str += num % 5;
                str += '/5<br><li>桃：';
                str += num % 7;
                str += '/7<br><li>无中生有：';
                str += num % 8;
                str += '/8<br><li>决斗：';
                str += num % 9;
                str += '/9';
                return str;
            },
        },
        group: ['zshy_qinzheng_count'],
        subSkill: {
            count: {
                trigger: {
                    player: ['useCard1', 'respond'],
                },
                forced: true,
                popup: false,
                silent: true,
                firstDo: true,
                noHidden: true,
                sourceSkill: 'zshy_qinzheng',
                async content(event, trigger, player) {
                    player.storage.zshy_qinzheng = player.getAllHistory('useCard').length + player.getAllHistory('respond').length;
                    player.markSkill('zshy_qinzheng');
                },
            },
        },
    },

    //墟神郭嘉
    zshy_ghuishi: {//慧识
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZshenguojiaSJP_shadow: 'zshy_ghuishi_zshy_AAZZshenguojiaSJP_shadow',
        },
        enable: 'phaseUse',
        usable: 1,
        charlotte: true,
        frequent: true,
        async content(event, trigger, player) {
            let result;
            event.cards = [];
            event.names = [];
            await player.judge(function (result) {
                var evt = _status.event.getParent('zshy_ghuishi');
                if (evt && evt.names && evt.names.includes(get.name(result))) return 0;
                return 1;
            }).set('callback', lib.skill.zshy_ghuishi.callback).set('judge2', function (result) {
                return result.bool ? true : false;
            });
            var cards = event.cards.filterInD();
            if (cards.length) result = await player.chooseTarget('将' + get.translation(cards) + '交给一名角色', true).set('ai', function (target) {
                var player = _status.event.player,
                    att = get.attitude(player, target);
                if (att <= 0) return att;
                if (target.countCards('h') + _status.event.num >= _status.event.max) att /= 3;
                if (target.hasSkillTag('nogain')) att /= 10;
                return att;
            }).set('num', cards.length).set('max', game.filterPlayer().reduce((num, i) => {
                return Math.max(num, i.countCards('h'));
            }, 0)).forResult();
            else return;
            if (result.bool) {
                var target = result.targets[0];
                event.target = target;
                player.line(target, 'green');
                await target.gain(event.cards, 'gain2').set('giver', player);
                await target.recover();
            } else return;
        },
        callback() {
            'step 0';
            var evt = event.getParent(2);
            event.getParent().orderingCards.remove(event.judgeResult.card);
            evt.cards.push(event.judgeResult.card);
            if (player.isHealthy()) {
                player.gainMaxHp();
            }
            else {
                player.recover();
            };
            if (event.getParent().result.bool) {
                evt.names.push(event.getParent().result.name);
                player.chooseBool('是否继续发动【慧识】？').set('frequentSkill', 'zshy_ghuishi');
            } else event._result = { bool: false };
            'step 1';
            if (result.bool) event.getParent(2).redo();
        },
        ai: {
            order: 9,
            result: {
                player: 1,
            },
        },
        group: ['zshy_ghuishi_damage'],
        subSkill: {
            zshy_AAZZshenguojiaSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2' },
            damage: {
                audio: 'zshy_ghuishi',
                audioname2: {
                    zshy_AAZZshenguojiaSJP_shadow: 'zshy_ghuishi_zshy_AAZZshenguojiaSJP_shadow',
                },
                trigger: { player: 'damageEnd' },
                usable: 1,
                frequent: true,
                async content(event, trigger, player) {
                    let result;
                    event.cards = [];
                    event.names = [];
                    await player.judge(function (result) {
                        var evt = _status.event.getParent('zshy_ghuishi_damage');
                        if (evt && evt.names && evt.names.includes(get.name(result))) return 0;
                        return 1;
                    }).set('callback', lib.skill.zshy_ghuishi_damage.callback).set('judge2', function (result) {
                        return result.bool ? true : false;
                    });
                    var cards = event.cards.filterInD();
                    if (cards.length) result = await player.chooseTarget('将' + get.translation(cards) + '交给一名角色', true).set('ai', function (target) {
                        var player = _status.event.player,
                            att = get.attitude(player, target);
                        if (att <= 0) return att;
                        if (target.countCards('h') + _status.event.num >= _status.event.max) att /= 3;
                        if (target.hasSkillTag('nogain')) att /= 10;
                        return att;
                    }).set('num', cards.length).set('max', game.filterPlayer().reduce((num, i) => {
                        return Math.max(num, i.countCards('h'));
                    }, 0)).forResult();
                    else return;
                    if (result.bool) {
                        var target = result.targets[0];
                        event.target = target;
                        player.line(target, 'green');
                        await target.gain(event.cards, 'gain2').set('giver', player);
                        await target.recover();
                    } else return;
                },
                callback(event) {
                    'step 0';
                    var evt = event.getParent(2);
                    event.getParent().orderingCards.remove(event.judgeResult.card);
                    evt.cards.push(event.judgeResult.card);
                    if (event.getParent().result.bool) {
                        evt.names.push(event.getParent().result.name);
                        if (player.isHealthy()) player.gainMaxHp();
                        else player.recover();
                        player.chooseBool('是否继续发动【慧识】？').set('frequentSkill', 'zshy_ghuishi_damage');
                    } else event._result = { bool: false };
                    'step 1';
                    if (result.bool) event.getParent(2).redo();
                },
                ai: {
                    order: 9,
                    result: {
                        player: 1,
                    },
                },
            },
        },
    },
    zshy_huishi: {//辉逝
        audio: 'ext:诸神寰宇/audio/character:2',
        audioname2: {
            zshy_AAZZshenguojiaSJP_shadow: 'zshy_huishi_zshy_AAZZshenguojiaSJP_shadow',
        },
        enable: 'phaseUse',
        charlotte: true,
        usable: 1,
        filterTarget: true,
        check(target) {
            if (target == player && !player.storage('zshy_SGJtianyi')) return true;
            if (get.attitude(player, target) > 0) return true;
            return false;
        },
        async content(event, trigger, player) {
            let result;
            var list = [], choiceList = [
                '令' + get.translation(event.target) + '发动武将牌上的觉醒技',
                '令' + get.translation(event.target) + '重置武将牌上的限定技',
            ];
            event.list1 = event.target.getSkills(null, false, false).filter(function (skill) {
                var info = lib.skill[skill];
                return info && info.juexingji && !event.target.awakenedSkills.includes(skill);
            });
            if (event.list1.length) list.push('选项一');
            else choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + '</span>';
            event.list2 = event.target.getSkills(null, false, false).filter(function (skill) {
                var info = lib.skill[skill];
                return info && info.limited && event.target.awakenedSkills.includes(skill);
            });
            if (event.list2.length) list.push('选项二');
            else choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + '</span>';
            if (list.length) {
                result = await player.chooseControl(list, 'cancel2').set('choiceList', choiceList).set('ai', function () {
                    if (list.includes('选项二')) return '选项二';
                    if (list.includes('选项一')) return '选项一';
                    return 'cancel2';
                }).set('prompt', get.prompt('zshy_huishi')).forResult();
                if (result.control != 'cancel2') {
                    if (result.control == '选项一') {
                        if (event.list1.length == 1) result = { control: event.list1[0] };
                        else result = await player.chooseControl(event.list1).set('prompt', '辉逝：请选择要令' + get.translation(event.target) + '发动的1个觉醒技').forResult();
                        await event.target.useSkill(result.control);
                    }
                    else {
                        if (event.list2.length == 1) result = { control: event.list2[0] };
                        else result = await player.chooseControl(event.list2).set('prompt', '辉逝：请选择要令' + get.translation(event.target) + '重置的1个限定技').forResult();
                        event.target.restoreSkill(result.control);
                    }
                }
            }
            await event.target.recover();
            await event.target.draw(event.target.maxHp);
        },
        ai: {
            order: 0.1,
            expose: 0.2,
            result: {
                target: function (player, target) {
                    if (target != player && player.hasUnknown()) return 0;
                    if (target == player && player.hasSkill('zshy_SGJtianyi') && game.hasPlayer(function (current) {
                        return current.getAllHistory('damage').length == 0;
                    })) return 2;
                    var list = target.getSkills(null, false, false).filter(function (skill) {
                        var info = lib.skill[skill];
                        return info && ((info.juexingji && !target.awakenedSkills.contains(skill)) || (info.limited && target.awakenedSkills.contains(skill)));
                    });
                    if (list.length) return 2;
                    return 1;
                },
            },
        },
        subSkill: {
            zshy_AAZZshenguojiaSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2' },
        }
    },
    zshy_SGJtianyi: {//天翊
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'damageEnd',
        },
        forced: true,
        charlotte: true,
        juexingji: true,
        skillAnimation: true,
        animationColor: 'gray',
        derivation: 'zshy_zuoxing',
        filter() {
            return !game.hasPlayer(function (current) {
                return current.getAllHistory('damage').length == 0;
            });
        },
        async content(event, trigger, player) {
            player.awakenSkill('zshy_SGJtianyi');
            player.changeSkin({ characterName: 'zshy_AAZZshenguojiaSJP' }, 'zshy_AAZZshenguojiaSJP_shadow');
            var next = game.createEvent('zshy_ghuishi');
            next.player = player, next.logSkill = 'zshy_ghuishi';
            next.setContent(lib.skill.zshy_ghuishi.content);
            await next;
            var num = Math.ceil(player.maxHp / 2);
            var str = '天翊：令一名角色获得〖佐幸〗，然后增加' + num + '点体力上限并回复' + num + '点体力';
            const result = await player.chooseTarget(true, str).set('ai', function (target) {
                return get.attitude(_status.event.player, target) > 3;
            }).forResult();
            if (result.bool) {
                var num = Math.ceil(player.maxHp / 2);
                var target = result.targets[0];
                player.line(target, 'green');
                target.storage.zshy_zuoxing = player;
                target.addSkill('zshy_zuoxing');
                await target.gainMaxHp(num);
                await target.recover(num);
            }
        },
    },
    zshy_zuoxing: {//佐幸
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['chooseToUse', 'chooseToRespond'],
        charlotte: true,
        hiddenCard(player, name) {
            var type = get.type(name);
            var target = player.storage.zshy_zuoxing;
            if (!target || !target.isAlive()) return false;
            return (type == 'basic' || type == 'trick') && lib.inpile.includes(name);
        },
        filter(event, player) {
            var target = player.storage.zshy_zuoxing;
            if (!target || !target.isAlive()) return false;
            for (var i of lib.inpile) {
                var type = get.type(i);
                if ((type == 'basic' || type == 'trick') && event.filterCard({ name: i, isCard: true }, player, event)) return true;
            }
            return false;
        },
        chooseButton: {
            dialog(event, player) {
                var list = [];
                for (var i = 0; i < lib.inpile.length; i++) {
                    var name = lib.inpile[i];
                    if (name == 'sha') {
                        if (event.filterCard({ name: name, isCard: true }, player, event)) list.push(['基本', '', 'sha']);
                        if (event.filterCard({ name: name, nature: 'fire', isCard: true }, player, event)) list.push(['基本', '', 'sha', 'fire']);
                        if (event.filterCard({ name: name, nature: 'thunder', isCard: true }, player, event)) list.push(['基本', '', 'sha', 'thunder']);
                        if (event.filterCard({ name: name, nature: 'ice', isCard: true }, player, event)) list.push(['基本', '', 'sha', 'ice']);
                    }
                    else if (get.type(name) == 'trick' && event.filterCard({ name: name, isCard: true }, player, event)) list.push(['锦囊', '', name]);
                    else if (get.type(name) == 'basic' && event.filterCard({ name: name, isCard: true }, player, event)) list.push(['基本', '', name]);
                }
                return ui.create.dialog('佐幸', [list, 'vcard']);
            },
            filter(button, player) {
                return _status.event.getParent().filterCard({ name: button.link[2] }, player, _status.event.getParent());
            },
            check(button) {
                var name = button.link[2];
                var player = _status.event.player;
                var evt = _status.event.getParent();
                var card = { name: name, nature: button.link[3], isCard: true };
                return evt.type == 'phase' ? player.getUseValue(card) : 1;
            },
            backup(links, player) {
                return {
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        suit: 'none',
                        isCard: true,
                    },
                    filterCard: () => false,
                    selectCard: -1,
                    popname: true,
                    async precontent(event, trigger, player) {
                        player.logSkill('zshy_zuoxing');
                        var target = player.storage.zshy_zuoxing;
                        if (target.isHealthy()) await target.loseHp();
                        else await target.loseMaxHp();
                    },
                }
            },
            prompt(links, player) {
                return '选择【' + get.translation(links[0][3] || '') + get.translation(links[0][2]) + '】的目标';
            },
        },
        ai: {
            save: true,
            fireAttack: true,
            respondSha: true,
            respondShan: true,
            skillTagFilter(player) {
                if (player.storage.zshy_zuoxing.maxHp < 4) return false;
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
    },

    //墟神荀彧
    zshy_tianzuo: {//天佐
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            global: 'phaseBefore',
            player: 'enterGame',
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
            return (event.name != 'phase' || game.phaseNumber == 0) && !lib.inpile.includes('qizhengxiangsheng');
        },
        async content(event, trigger, player) {
            game.addGlobalSkill('zshy_tianzuo_global');
            var cards = [];
            for (var i = 2; i < 10; i++) {
                cards.push(game.createCard2('qizhengxiangsheng', i % 2 ? 'club' : 'spade', i));
            }
            game.broadcastAll(function () {
                lib.inpile.add('qizhengxiangsheng');
            });
            await game.cardsGotoPile(cards, () => {
                return ui.cardPile.childNodes[get.rand(0, ui.cardPile.childNodes.length - 1)];
            });
        },
        mod: {
            targetInRange(card) {
                if (get.type(card) == 'trick' || get.type(card) == 'delay') return true;
            },
            cardUsable(card) {
                if (get.type(card) == 'trick' || get.type(card) == 'delay') return Infinity;
            },
        },
        group: ['zshy_tianzuo_remove'],
        subSkill: {
            remove: {
                audio: 'zshy_tianzuo',
                trigger: { target: 'useCardToBefore' },
                charlotte: true,
                forced: true,
                priority: 15,
                filter(event, player) {
                    return event.card && event.card.name == 'qizhengxiangsheng';
                },
                async content(event, trigger, player) {
                    trigger.cancel();
                },
                ai: {
                    effect: {
                        target(card, player, target) {
                            if (card && card.name == 'qizhengxiangsheng') return 'zeroplayertarget';
                        },
                    },
                },
            },
            global: {
                trigger: { player: 'useCardToPlayered' },
                charlotte: true,
                forced: true,
                popup: false,
                filter(event, player) {
                    return event.card.name == 'qizhengxiangsheng';
                },
                async content(event, trigger, player) {
                    var target = trigger.target;
                    event.target = target;
                    const result = await player
                        .chooseControl('奇兵', '正兵')
                        .set('prompt', '请选择' + get.translation(target) + '的标记')
                        .set(
                            'choice',
                            (function () {
                                var e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
                                var e2 = 0;
                                if (target.countGainableCards(player, 'h') > 0 && !target.hasSkillTag('noh')) e2 = -1;
                                var es = target.getGainableCards(player, 'e');
                                if (es.length)
                                    e2 = Math.min(
                                        e2,
                                        (function () {
                                            var max = 0;
                                            for (var i of es) max = Math.max(max, get.value(i, target));
                                            return -max / 4;
                                        })()
                                    );
                                if (Math.abs(e1 - e2) <= 0.3) return Math.random() < 0.5 ? '奇兵' : '正兵';
                                if (e1 < e2) return '奇兵';
                                return '正兵';
                            })()
                        )
                        .set('ai', function () {
                            return _status.event.choice;
                        }).forResult();
                    var map = trigger.getParent().customArgs,
                        id = event.target.playerid;
                    if (!map[id]) map[id] = {};
                    map[id].qizheng_name = result.control;
                },
            },
            rewrite: {
                audio: 'zshy_tianzuo',
                trigger: { global: 'useCardToTargeted' },
                charlotte: true,
                filter(event, player) {
                    return event.card.name == 'qizhengxiangsheng';
                },
                logTarget: 'target',
                prompt2: '观看其手牌并修改“奇正相生”标记',
                async content(event, trigger, player) {
                    var target = trigger.target;
                    event.target = target;
                    if (player != target && target.countCards('h') > 0) await player.viewHandcards(target);
                    const result = await player
                        .chooseControl('奇兵', '正兵')
                        .set('prompt', '请选择' + get.translation(target) + '的标记')
                        .set(
                            'choice',
                            (function () {
                                var shas = target.getCards('h', 'sha'),
                                    shans = target.getCards('h', 'shan');
                                var e1 = 1.5 * get.sgn(get.damageEffect(target, player, target));
                                var e2 = 0;
                                if (target.countGainableCards(player, 'h') > 0 && !target.hasSkillTag('noh')) e2 = -1;
                                var es = target.getGainableCards(player, 'e');
                                if (es.length)
                                    e2 = Math.min(
                                        e2,
                                        (function () {
                                            var max = 0;
                                            for (var i of es) max = Math.max(max, get.value(i, target));
                                            return -max / 4;
                                        })()
                                    );
                                if (get.attitude(player, target) > 0) {
                                    if (shas.length >= Math.max(1, shans.length)) return '奇兵';
                                    if (shans.length > shas.length) return '正兵';
                                    return e1 > e2 ? '奇兵' : '正兵';
                                }
                                if (shas.length) e1 = -0.5;
                                if (shans.length) e2 = -0.7;
                                if (Math.abs(e1 - e2) <= 0.3) return Math.random() < 0.5 ? '奇兵' : '正兵';
                                var rand = Math.random();
                                if (e1 < e2) return rand < 0.1 ? '奇兵' : '正兵';
                                return rand < 0.1 ? '正兵' : '奇兵';
                            })()
                        )
                        .set('ai', () => _status.event.choice).forResult();
                    var map = trigger.getParent().customArgs,
                        id = event.target.playerid;
                    if (!map[id]) map[id] = {};
                    map[id].qizheng_name = result.control;
                    map[id].qizheng_aibuff = get.attitude(player, event.target) > 0;
                },
            },
        },
    },
    zshy_lingce: {//灵策
        audio: 'ext:诸神寰宇/audio/character:2',
        init: player => {
            game.addGlobalSkill('zshy_lingce_global');
        },
        trigger: { global: 'useCard' },
        charlotte: true,
        forced: true,
        firstDo: true,
        filter(event, player) {
            return get.type(event.card) == 'trick' || get.type(event.card) == 'delay';
        },
        async content(event, trigger, player) {
            let result;
            await player.chooseDrawRecover(true);
            const str = '是否对' + get.translation(trigger.player) + '造成1点伤害？';
            if ((trigger.card.name == 'qizhengxiangsheng' || !player.getStorage('zshy_dinghan').includes(trigger.card.name)) && trigger.player != player) {
                result = await player.chooseBool().set('ai', function () {
                    var player = _status.event.player;
                    return get.damageEffect(trigger.player, player, trigger.player) > 0;
                }).set('prompt', get.prompt('zshy_lingce')).set('prompt', str).forResult();
            } else return;
            if (result.bool) await trigger.player.damage();
        },
        group: ['zshy_lingce_useCard'],
        subSkill: {
            global: {
                charlotte: true,
                ai: {
                    effect: {
                        player_use(card, player, target) {
                            if (typeof card !== 'object') return;
                            let num = 0, nohave = true;
                            game.countPlayer(i => {
                                if (i.hasSkill('zshy_lingce', null, null, false)) {
                                    nohave = false;
                                    if (i.isIn() && lib.skill.zshy_lingce.filter({
                                        card: card,
                                        cards: card.cards ? card.cards : [card],
                                    }, i)) num += get.sgnAttitude(player, i);
                                }
                            }, true);
                            if (nohave) game.removeGlobalSkill('zshy_lingce_global');
                            else return [1, 0.8 * num];
                        },
                    },
                },
            },
            useCard: {
                trigger: { global: 'useCard' },
                charlotte: true,
                forced: true,
                filter(event, player) {
                    return (get.type(event.card) == 'trick' || get.type(event.card) == 'delay') &&
                        (event.card.name == 'qizhengxiangsheng' || player.getStorage('zshy_dinghan').includes(event.card.name)) &&
                        event.player != player;
                },
                async content(event, trigger, player) {
                    const str = '是否令' + get.translation(trigger.card) + '无效？';
                    const result = await player.chooseBool().set('ai', function () {
                        var player = _status.event.player;
                        return get.effect(trigger.player, { name: trigger.card.name }, player, trigger.player) < 0;
                    }).set('prompt', get.prompt('zshy_lingce')).set('prompt2', str).forResult();
                    if (result.bool) {
                        if (trigger.targets) trigger.targets.length = 0;
                        trigger.all_excluded = true;
                    }
                },
            },
        },
    },
    zshy_dinghan: {//定汉
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            target: 'useCardToTarget',
            player: 'addJudgeBefore',
        },
        charlotte: true,
        forced: true,
        locked: false,
        filter(event, player) {
            if (event.name == 'useCardToTarget' && get.type(event.card, null, false) != 'trick') return false;
            return !player.getStorage('zshy_dinghan').includes(event.card.name);
        },
        async content(event, trigger, player) {
            player.markAuto('zshy_dinghan', [trigger.card.name]);
        },
        onremove: true,
        intro: { content: '已记录牌名：$' },
        group: ['zshy_dinghan_add'],
        subSkill: {
            add: {
                trigger: { global: 'phaseBegin' },
                charlotte: true,
                direct: true,
                async content(event, trigger, player) {
                    var dialog = [get.prompt('zshy_dinghan')];
                    const list1 = player.getStorage('zshy_dinghan');
                    const list2 = lib.inpile.filter(function (i) {
                            return get.type2(i, false) == 'trick' && !list1.includes(i);
                        });
                    if (list1.length) {
                        dialog.push('<div class="text center">已记录</div>');
                        dialog.push([list1, 'vcard']);
                    }
                    if (list2.length) {
                        dialog.push('<div class="text center">未记录</div>');
                        dialog.push([list2, 'vcard']);
                    }
                    const result = await player.chooseButton(dialog).set('ai', function (button) {
                        var player = _status.event.player,
                            name = button.link[2];
                        if (player.getStorage('zshy_dinghan').includes(name)) {
                            return get.effect(player, { name: name }, player, player);
                        } else {
                            return -get.effect(player, { name: name }, player, player) * (1 + player.countCards('hs', name));
                        }
                    }).forResult();
                    if (result.bool) {
                        player.logSkill('zshy_dinghan');
                        var name = result.links[0][2];
                        if (player.getStorage('zshy_dinghan').includes(name)) {
                            player.unmarkAuto('zshy_dinghan', [name]);
                            game.log(player, '从定汉记录中移除了', '#y' + get.translation(name));
                        } else {
                            player.markAuto('zshy_dinghan', [name]);
                            game.log(player, '向定汉记录中添加了', '#y' + get.translation(name));
                        }
                        await game.delayx();
                    }
                },
            },
        },
    },

};
const 始计篇信 = {
    //墟周处
    zshy_xianghai: {//乡害
        audio: 'ext:诸神寰宇/audio/character:2',
        mod: {
            cardname(card) {
                if (get.type(card, null, false) == 'equip') return 'jiu';
            },
        },
        global: ['zshy_xianghai_lose'],
        subSkill: {
            lose: {
                mod: {
                    maxHandcard(player, num) {
                        return (num -
                            game.countPlayer(function (current) {
                                return current != player && current.hasSkill('zshy_xianghai');
                            }) * player.hp
                        );
                    },
                },
            },
        },
    },
    zshy_chuhai: {//除害
        audio: 'ext:诸神寰宇/audio/character:2',
        dutySkill: true,
        locked: false,
        group: ['zshy_chuhai_add', 'zshy_chuhai_achieve', 'zshy_chuhai_fail', 'zshy_chuhai_chuhai'],
        derivation: 'zshy_zhangming',
        subSkill: {
            chuhai: {
                audio: 'zshy_chuhai',
                enable: 'phaseUse',
                usable: 2,
                filter(event, player) {
                    return game.hasPlayer(target => !target.hasSkill('zshy_chuhai_used') && target != player);
                },
                filterTarget(card, player, target) {
                    return !target.hasSkill('zshy_chuhai_used') && target != player;
                },
                async content(event, trigger, player) {
                    let result;
                    await player.draw();
                    if (event.target.countCards('h') == 0) await event.target.draw();
                    if (player.canCompare(event.target)) {
                        result = await player.chooseToCompare(event.target).forResult();
                        event.target.addTempSkill('zshy_chuhai_used');
                    }
                    else return;
                    if (result.bool) {
                        player.storage.zshy_chuhai_chuhai2 = event.target;
                        player.addSkill('zshy_chuhai_chuhai2');
                        if (event.target.countCards('h') > 0) {
                            await player.viewHandcards(event.target);
                            var types = [],
                                cards = [],
                                hs = event.target.getCards('h');
                            for (var i of hs) {
                                types.add(get.type2(i, event.target));
                            }
                            for (var i of types) {
                                var card = get.cardPile(function (card) {
                                    return get.type2(card, false) == i;
                                });
                                if (card) cards.push(card);
                            }
                            if (cards.length) await player.gain(cards, 'gain2', 'log');
                        }
                    }
                },
                ai: {
                    order: 9,
                    result: {
                        target(player, target) {
                            if (
                                player.countCards('hs', function (card) {
                                    return get.tag(card, 'damage') > 0 && player.canUse(card, target, null, true) && get.effect(target, card, player, player) > 0 && player.hasValueTarget(card, null, true);
                                }) > 0
                            )
                                return -3;
                            return -1;
                        },
                    },
                },
            },
            chuhai2: {
                trigger: { source: 'damageSource' },
                forced: true,
                charlotte: true,
                onremove: true,
                sourceSkill: 'zshy_chuhai_chuhai',
                filter(event, player) {
                    if (!event.player.hasSkill('zshy_chuhai_used')) return false;
                    for (var i = 1; i < 6; i++) {
                        if (player.hasEmptySlot(i)) return true;
                    }
                    return false;
                },
                async content(event, trigger, player) {
                    for (var i = 1; i < 7; i++) {
                        if (player.hasEmptySlot(i)) {
                            var sub = 'equip' + i,
                                card = get.cardPile(function (card) {
                                    return get.subtype(card, false) == sub && !get.cardtag(card, 'gifts') && player.canEquip(card);
                                });
                            if (card) {
                                player.$gain2(card);
                                await game.delayx();
                                await player.equip(card);
                                break;
                            }
                        }
                    }
                },
            },
            add: {
                trigger: { player: 'compare' },
                forced: true,
                popup: false,
                filter(event, player) {
                    return event.getParent().name == 'zshy_chuhai_chuhai';
                },
                async content(event, trigger, player) {
                    var num = player.hp;
                    game.log(player, '的拼点牌点数+', num);
                    trigger.num1 = trigger.num1 + num;
                },
            },
            achieve: {
                audio: 'zshy_chuhai2.mp3',
                trigger: { player: 'equipAfter' },
                forced: true,
                skillAnimation: true,
                animationColor: 'wood',
                filter(event, player) {
                    return player.countCards('e') > 2;
                },
                async content(event, trigger, player) {
                    player.awakenSkill('zshy_chuhai');
                    game.log(player, '成功完成使命');
                    if (player.isDamaged()) await player.recover(player.maxHp - player.hp);
                    await player.changeSkills(['zshy_zhangming'], ['zshy_xianghai']);
                },
            },
            fail: {
                audio: 'ext:诸神寰宇/audio/character:1',
                trigger: { player: 'chooseToCompareAfter' },
                forced: true,
                filter(event, player) {
                    return event.getParent().name == 'zshy_chuhai_chuhai' && event.num1 < 7 && !event.result.bool;
                },
                async content(event, trigger, player) {
                    player.awakenSkill('zshy_chuhai');
                    game.log(player, '使命失败');
                },
            },
            used: {
                charlotte: true,
            },
        },
    },
    zshy_zhangming: {//彰名
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCard' },
        forced: true,
        filter(event, player) {
            return get.suit(event.card) == 'club';
        },
        async content(event, trigger, player) {
            trigger.directHit.addArray(
                game.filterPlayer(function (current) {
                    return current != player;
                })
            );
        },
        group: ['zshy_zhangming_damage', 'zshy_zhangming_keep'],
        subSkill: {
            damage: {
                audio: 'zshy_zhangming',
                trigger: { source: 'damageEnd' },
                forced: true,
                filter(event, player) {
                    return player != event.player;
                },
                logTarget: 'player',
                async content(event, trigger, player) {
                    var list = [],
                        cards = [],
                        target = trigger.player,
                        hs = target.getCards('h');
                    if (hs.length > 0) {
                        var card = hs.randomGet();
                        list.push(get.type2(card, target));
                        player.showCards(card, get.translation(player) + '对' + get.translation(target) + '发动了〖彰名〗');
                    }
                    await target.discard(card);
                    for (var i = 0; i < ui.cardPile.childNodes.length; i++) {
                        var type = get.type2(ui.cardPile.childNodes[i], false);
                        if (!list.includes(type)) {
                            list.push(type);
                            cards.push(ui.cardPile.childNodes[i]);
                        }
                    }
                    const gainEvent = player.gain(cards, 'gain2');
                    gainEvent.gaintag.add('zshy_zhangming');
                    await gainEvent;
                },
            },
            keep: {
                charlotte: true,
                onremove(player) {
                    player.removeGaintag('zshy_zhangming');
                },
                mod: {
                    ignoredHandcard(card, player) {
                        if (card.hasGaintag('zshy_zhangming')) {
                            return true;
                        }
                    },
                    cardDiscardable(card, player, name) {
                        if (name == 'phaseDiscard' && card.hasGaintag('zshy_zhangming')) {
                            return false;
                        }
                    },
                },
            },
        },
    },

    //墟神孙策
    zshy_yingba: {//英霸
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        usable: 1,
        charlotte: true,
        locked: false,
        filter: (event, player) => game.hasPlayer(current => current != player),
        filterTarget: (card, player, target) => target != player,
        async content(event, trigger, player) {
            event.target.loseMaxHp();
            if (event.target.isIn()) {
                await event.target.addMark('zshy_yingba_mark', 1);
            }
        },
        mod: {
            targetInRange(card, player, target) {
                if (target.hasMark('zshy_yingba_mark')) {
                    return true;
                }
            },
            cardUsableTarget(card, player, target) {
                if (target.hasMark('zshy_yingba_mark')) {
                    return true;
                }
            },
            aiOrder(player, card, num) {
                if (num > 0 && _status.event && _status.event.type == 'phase' && get.tag(card, 'recover')) {
                    if (player.needsToDiscard()) {
                        return num / 3;
                    }
                    return 0;
                }
            },
        },
        ai: {
            threaten(player, target) {
                if (player === target || player.isDamaged() || get.attitude(player, target) > 0) {
                    return 1;
                }
                return 8 / player.maxHp;
            },
            order: 11,
            result: {
                player(player, target) {
                    if (player.maxHp == 1) {
                        return -2.5;
                    }
                    return -0.25;
                },
                target(player, target) {
                    if (target.isHealthy()) {
                        return -2;
                    }
                    if (!target.hasMark('zshy_yingba_mark')) {
                        return -1;
                    }
                    return -0.2;
                },
            },
        },
        subSkill: {
            mark: {
                marktext: '定',
                intro: {
                    name: '平定',
                    content: 'mark',
                    onunmark: true,
                },
                mod: {
                    maxHandcard(player, numx) {
                        var num = player.countMark('zshy_yingba_mark');
                        if (num) {
                            return (
                                numx + num * game.countPlayer(function (current) {
                                    return current.hasSkill('zshy_yingba');
                                })
                            );
                        }
                    },
                },
            },
        },
    },
    zshy_fuhai: {//覆海
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCardToPlayered' },
        charlotte: true,
        forced: true,
        filter(event, player) {
            return event.target && event.target.hasMark('zshy_yingba_mark');
        },
        logTarget: 'target',
        async content(event, trigger, player) {
            trigger.directHit.add(trigger.target);
            await player.draw();
        },
        ai: {
            directHit_ai: true,
            skillTagFilter(player, tag, arg) {
                return arg && arg.target && arg.target.hasMark('zshy_yingba_mark');
            },
            combo: 'zshy_yingba',
        },
        group: ['zshy_fuhai_die'],
        subSkill: {
            usea: {
                audio: 'zshy_fuhai',
                trigger: { player: 'useCardAfter' },
                forced: true,
                filter(event, player) {
                    return lib.skill.zshy_fuhai_usea.logTarget(event, player).length > 0;
                },
                logTarget(event, player) {
                    return event.targets.filter(function (i) {
                        return i.hasMark('zshy_yingba_mark');
                    });
                },
                async content(event, trigger, player) {
                    var num = 0;
                    for (var i of trigger.targets) {
                        var numx = i.countMark('zshy_yingba_mark');
                        if (numx) {
                            num += numx;
                            i.removeMark('zshy_yingba_mark', numx);
                        }
                    }
                    if (num) {
                        await player.gainMaxHp(num);
                    }
                },
            },
            die: {
                audio: 'zshy_fuhai',
                trigger: { global: 'die' },
                forced: true,
                filter(event, player) {
                    return event.player.countMark('zshy_yingba_mark') > 0;
                },
                async content(event, trigger, player) {
                    await player.gainMaxHp(trigger.player.countMark('zshy_yingba_mark'));
                    await player.draw(trigger.player.countMark('zshy_yingba_mark'));
                    delete player.getStat().skill.zshy_yingba;
                    game.log(player, '重置了', '#g【英霸】');
                },
            },
        },
    },
    zshy_pinghe: {//冯河
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'damageBegin2' },
        charlotte: true,
        forced: true,
        filter(event, player) {
            return event.source && event.source != player && ((player.isDamaged() && player.maxHp > 1) || player.countCards('h') > 0);
        },
        async content(event, trigger, player) {
            trigger.cancel();
            if (player.countCards('h') > 0) {
                const result = await player.chooseCardTarget({
                    prompt: '请选择【冯河】的牌和目标',
                    prompt2: '将一张手牌交给一名其他角色并防止伤害' + (player.hasSkill('zshy_yingba') ? '，然后令伤害来源获得一个“平定”标记并减少1点体力上限' : ''),
                    filterCard: true,
                    forced: true,
                    filterTarget: lib.filter.notMe,
                    ai1(card) {
                        if (get.tag(card, 'recover') && !game.hasPlayer(function (current) {
                            return get.attitude(current, player) > 0 && !current.hasSkillTag('nogain');
                        })) {
                            return 0;
                        }
                        return 1 / Math.max(0.1, get.value(card));
                    },
                    ai2(target) {
                        var player = _status.event.player,
                            att = get.attitude(player, target);
                        if (target.hasSkillTag('nogain')) {
                            att /= 9;
                        }
                        return 4 + att;
                    },
                }).forResult();
                if (result && result.bool) {
                    var target = result.targets[0];
                    player.line(target, 'green');
                    player.give(result.cards, target);
                    if (player.hasSkill('zshy_yingba')) {
                        await trigger.source.addMark('zshy_yingba_mark', 1);
                        trigger.source.loseMaxHp();
                    }
                }
            }
            else {
                await player.loseMaxHp();
                if (player.hasSkill('zshy_yingba')) {
                    await trigger.source.addMark('zshy_yingba_mark', 1);
                    trigger.source.loseMaxHp();
                }
            }
        },
        mod: {
            maxHandcardBase(player) {
                return player.maxHp;
            },
        },
        ai: {
            maixie_defend: true,
            effect: {
                target(card, player, target) {
                    if (player !== target && target.maxHp > 1 && target.countCards('h') > 0) {
                        if (get.tag(card, 'damage') && target.hasSkill('zshy_yingba')) {
                            let damage = 1.6;
                            if (target.isHealthy()) {
                                damage += 1.6;
                            }
                            if (
                                game.hasPlayer(cur => {
                                    return cur !== target && get.attitude(target, cur) > 0;
                                })
                            ) {
                                damage -= 0.9;
                            }
                            return [0, -damage, 0, -0.4];
                        }
                        if (card.name === 'tiesuo') {
                            return 0.4;
                        }
                    }
                    if (get.tag(card, 'recover') && _status.event.type == 'phase' && !player.needsToDiscard()) {
                        return 0;
                    }
                },
            },
        },
    },

    zshy_powei: {//破围
        audio: 'ext:诸神寰宇/audio/character:3',
        charlotte: true,
        dutySkill: true,
        derivation: 'zshy_shenzhuo',
        group: ['zshy_powei_init', 'zshy_powei_fail', 'zshy_powei_use', 'zshy_powei_remove'],
        subSkill: {
            remove: {
                audio: 'ext:诸神寰宇/audio/character/zshy_powei2.mp3',
                trigger: { global: 'damageEnd' },
                filter(event, player) {
                    return event.player && event.player != player && event.player.hasMark('zshy_dulie');
                },
                forced: true,
                logTarget: 'player',
                async content(event, trigger, player) {
                    player.chooseDrawRecover(true);
                    trigger.player.removeMark('zshy_dulie', 1);
                },
            },
            use: {
                audio: 'ext:诸神寰宇/audio/character/zshy_powei2.mp3',
                trigger: { global: 'phaseBegin' },
                direct: true,
                filter(event, player) {
                    return event.player != player;
                },
                async content(event, trigger, player) {
                    var list = [],
                        target = trigger.player,
                        choiceList = ['对其造成1点伤害', '获得其一张手牌'];
                    event.target = target;
                    list.push('选项一');
                    if (target.countCards('h') > 0) {
                        list.push('选项二');
                    } else {
                        choiceList[1] = '<span style="opacity: 0.5">' + choiceList[1] + '</span>';
                    }
                    const result = await player.chooseControl(list, 'cancel2')
                        .set('prompt', get.prompt('zshy_powei', target))
                        .set('choiceList', choiceList)
                        .set('ai', function () {
                            var evt = _status.event.getParent();
                            if (get.damageEffect(evt.target, evt.player, evt.player) > 0) {
                                return '选项一';
                            }
                            if (evt.target.countCards('h') > 0 && get.attitude(evt.player, evt.target) <= 0 && !evt.target.hasSkillTag('noh')) {
                                return '选项二';
                            }
                            return 'cancel2';
                        }).forResult();
                    if (result.control != 'cancel2') {
                        if (result.control == '选项二') {
                            player.logSkill('zshy_powei_use', event.target);
                            await player.gainPlayerCard(event.target, 'h', true);
                            return;
                        }
                    } else {
                        return;
                    }
                    player.logSkill('zshy_powei_use', event.target);
                    if (get.mode() != 'identity' || player.identity != 'nei') {
                        player.addExpose(0.2);
                    }
                    await event.target.damage();
                },
                ai: { expose: 0.2 },
            },
            init: {
                audio: 'ext:诸神寰宇/audio/character/zshy_powei1.mp3',
                trigger: {
                    global: 'roundStart',
                },
                forced: true,
                logTarget(event, player) {
                    return game.filterPlayer(current => current != player);
                },
                async content(event, trigger, player) {
                    let list = game.filterPlayer(current => current != player).sortBySeat();
                    for (const i of list) {
                        i.addMark('zshy_dulie', 1, false);
                    }
                },
            },
            fail: {
                audio: 'ext:诸神寰宇/audio/character/zshy_powei3.mp3',
                trigger: { player: 'dying' },
                forced: true,
                async content(event, trigger, player) {
                    if (player.hp < 1) {
                        await player.recoverTo(player.maxHp);
                    }
                    player.draw(4);
                    if (game.countPlayer(function (current) {
                        return current != player && !current.hasMark('zshy_dulie');
                    }) == 0) {
                        await player.awakenSkill('zshy_powei');
                    }
                    else {
                        let list = game.filterPlayer(current => current != player).sortBySeat();
                        for (const i of list) {
                            i.addMark('zshy_dulie', 1, false);
                        };
                    };
                },
            },
        },
    },
    zshy_dulie: {//笃烈
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { target: 'useCardToTarget' },
        charlotte: true,
        forced: true,
        logTarget: 'player',
        filter(event, player) {
            return event.card && get.tag(event.card, 'damage') > 0.5 && event.player != player;
        },
        async content(event, trigger, player) {
            let card = get.cards()[0];
            await player.showCards(card, get.translation(event.name));
            if (get.color(card) == 'red') {
                trigger.targets.remove(player);
                trigger.getParent().triggeredTargets2.remove(player);
                trigger.untrigger();
                if (get.suit(card) == 'heart') {
                    player.chooseDrawRecover(true);
                }
            };
        },
        ai: {
            effect: {
                target_use(card, player, target, current, isLink) {
                    if (get.tag(card, 'damage') && !isLink) {
                        return 0.5;
                    }
                },
            },
        },
        marktext: '围',
        intro: {
            name: '破围(围)',
            name2: '围',
            content: 'mark',
        },
    },
    zshy_shenzhuo: {//神著
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: { player: 'useCardAfter' },
        charlotte: true,
        forced: true,
        filter(event, player) {
            return get.tag(event.card, 'damage') > 0.5;
        },
        async content(event, trigger, player) {
            const result = await player.chooseControl()
                .set('choiceList', ['摸一张牌，且本回合使用【杀】的次数上限+1', '回复1点体力或摸三张牌'])
                .set('ai', () => (_status.event.player.hasSha() ? 0 : 1)).forResult();
            if (result.index == 0) {
                await player.draw();
                player.addTempSkill('zshy_shenzhuo_more');
                player.addMark('zshy_shenzhuo_more', 1, false);
            } else {
                await player.chooseDrawRecover(3, true);
            }
        },
        subSkill: {
            more: {
                charlotte: true,
                onremove: true,
                mod: {
                    cardUsable(card, player, num) {
                        if (card.name == 'sha') {
                            return num + player.countMark('zshy_shenzhuo_more');
                        }
                    },
                },
            },
        },
    },

};
const 始计篇仁 = {
};
const 始计篇勇 = {
    //墟文鸯
    zshy_quedi: {//却敌
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            player: 'useCardToTargeted',
        },
        direct: true,
        shaRelated: true,
        filter(event, player) {
            return get.tag(event.card, 'damage') == true && event.targets.length == 1 && event.target != player;
        },
        async content(event, trigger, player) {
            var target = trigger.target;
            event.target = target;
            var cardx = get.translation(trigger.card);
            var list = [], choiceList = [
                '获得' + get.translation(target) + '区域内1张牌',
                '令' + cardx + '对' + get.translation(target) + '的伤害基数+1',
                '减少1点体力上限并依次执行前2项，然后摸一张牌',
            ];
            if (target.countGainableCards(player, 'hej')) list.push('选项一');
            else choiceList[0] = '<span style="opacity: 0.5">' + choiceList[0] + '</span>';
            list.push('选项二');
            if (list.includes('选项一')) list.push('选项三');
            else choiceList[2] = '<span style="opacity: 0.5">' + choiceList[2] + '</span>';
            const result = await player.chooseControl(list, 'cancel2').set('choiceList', choiceList).set('ai', function () {
                var evt = _status.event.getTrigger(), player = evt.player, target = evt.target, card = evt.card;
                if (get.attitude(player, target) >= 0) return 'cancel2';
                var bool1 = list.includes('选项一') && get.effect(target, { name: 'shunshou_copy2' }, player, player);
                var bool2 = !target.hasSkillTag('filterDamage', null, { player: player, card: card });
                if (bool1 && bool2 && (player.isDamaged() && player.maxHp > 3 && player.group == 'wu')) return '选项三';
                if (bool1 && Math.random() < 0.88) return '选项一';
                if (bool2) return '选项二';
                return 'cancel2';
            }).set('prompt', get.prompt('zshy_quedi')).forResult();
            if (result.control != 'cancel2') {
                event.control = result.control;
                player.logSkill('zshy_quedi', event.target);
            }
            else {
                return;
            }
            if (event.control == '选项一' || event.control == '选项三') {
                if (event.target.countGainableCards(player, 'hej')) await player.gainPlayerCard(event.target, true, 'hej');
            }
            if (event.control == '选项二' || event.control == '选项三') {
                var id = event.target.playerid;
                var map = trigger.getParent().customArgs;
                if (!map[id]) map[id] = {};
                if (typeof map[id].extraDamage != 'number') {
                    map[id].extraDamage = 0;
                }
                map[id].extraDamage++;
            }
            if (event.control == '选项三') {
                await player.draw();
            }
        },
        ai: {
            directHit_ai: true,
            skillTagFilter(player, tag, arg) {
                if (tag !== 'directHit_ai' || !arg || !arg.card || !arg.target || (arg.card.name != 'sha' && arg.card.name != 'juedou')) return false;
                if (arg.target.countCards('h') == 1 && (arg.card.name != 'sha' || !arg.target.hasSkillTag('freeShan', false, {
                    player: player, card: arg.card
                }) || player.hasSkillTag('unequip', false, {
                    name: arg.card ? arg.card.name : null,
                    target: arg.target, card: arg.card
                }) || player.hasSkillTag('unequip_ai', false, {
                    name: arg.card ? arg.card.name : null,
                    target: arg.target, card: arg.card
                }))) return true;
                return false;
            },
        },
    },
    zshy_zhuifeng: {//椎锋
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: 'phaseUse',
        groupSkill: 'wei',
        filter(event, player) {
            return player.group == 'wei';
        },
        filterTarget(card, player, target) {
            return target != player;
        },
        prompt(event, player) {
            return '出牌阶段，你可以失去1点体力，然后摸等同你已损失体力值的牌，视为你对一名其他角色强制使用一张【决斗】';
        },
        async content(event, trigger, player) {
            await player.loseHp();
            await player.draw(player.getDamagedHp());
            if (event.target.isAlive()) await player.useCard({ name: 'juedou' }, event.target, false);
        },
        ai: {
            directHit: true,
            order() {
                return get.order({ name: 'juedou' }) - 0.5;
            },
            result: {
                target(player, target) {
                    if (get.attitude(player, target) >= 0) return 0;
                    var eff = get.effect(player, { name: 'losehp' }, player, player);
                    if (player.hp < 2 && !player.canSave(player) && eff < 0) return 0;
                    return get.effect(target, { name: 'juedou' }, player, target);
                },
            },
        },
    },
    zshy_chongjian: {//冲坚
        audio: 'ext:诸神寰宇/audio/character:2',
        enable: ['chooseToUse', 'chooseToRespond'],
        groupSkill: 'wu',
        locked: false,
        filter(event, player) {
            return player.group == 'wu' && player.hasCard(function (card) {
                return get.type(card) == 'equip';
            }, 'hes');
        },
        hiddenCard(player, name) {
            if (player.group == 'wu' && (name == 'sha' || name == 'jiu') && player.hasCard(function (card) {
                return get.type(card) == 'equip';
            }, 'hes')) return true;
            return false;
        },
        prompt(event, player) {
            return '当你需要使用或打出【杀】或【酒】时，你可将一张装备牌当作【杀】或【酒】使用或打出';
        },
        chooseButton: {
            dialog() {
                var list = [];
                list.push(['基本', '', 'sha']);
                for (var i of lib.inpile_nature) list.push(['基本', '', 'sha', i]);
                list.push(['基本', '', 'jiu']);
                return ui.create.dialog('冲坚', [list, 'vcard']);
            },
            filter(button, player) {
                var evt = _status.event.getParent();
                return evt.filterCard({ name: button.link[2], nature: button.link[3], isCard: true, storage: { zshy_chongjian: true } }, player, evt);
            },
            check(button) {
                if (_status.event.getParent().type != 'phase') return 1;
                var player = _status.event.player;
                if (button.link[2] == 'jiu' && (player.hasCard(function (card) {
                    return get.name(card) == 'sha';
                }, 'hs') || player.countCards('hes', function (card) {
                    if (get.type(card) != 'equip') return false;
                    if (get.position(card) == 'e') {
                        if (player.hasSkillTag('noe')) return (10 - get.value(card)) > 0;
                        var sub = get.subtype(card);
                        if (player.hasCard(function (card) {
                            return get.subtype(card) == sub && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
                        }, 'hs')) return (10 - get.value(card)) > 0;
                    }
                    return (5 - get.value(card)) > 0;
                }) > 1)) return player.getUseValue({ name: 'jiu' }) * 4;
                return player.getUseValue({ name: button.link[2], nature: button.link[3] }, false);
            },
            backup(links, player) {
                return {
                    popname: true,
                    position: 'hes',
                    filterCard: { type: 'equip' },
                    viewAs: {
                        name: links[0][2],
                        nature: links[0][3],
                        storage: { zshy_chongjian: true },
                    },
                    check(card) {
                        var player = _status.event.player;
                        if (get.position(card) == 'e') {
                            if (player.hasSkillTag('noe')) return 10 - get.value(card);
                            var sub = get.subtype(card);
                            if (player.hasCard(function (card) {
                                return get.subtype(card) == sub && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
                            }, 'hs')) return 10 - get.value(card);
                        }
                        return 5 - get.value(card);
                    },
                    async precontent(event, trigger, player) {
                        player.logSkill('zshy_chongjian');
                    },
                }
            },
            prompt(links) {
                return '将1张装备牌当作' + (links[0][3] ? get.translation(links[0][3]) : '') + '【' + get.translation(links[0][2]) + '】使用或打出';
            },
        },
        ai: {
            unequip: true,
            respondSha: true,
            skillTagFilter(player) {
                return player.group == 'wu' && player.hasCard(function (card) {
                    return get.type(card) == 'equip';
                }, 'hes');
            },
            order(item, player) {
                if (_status.event.type != 'phase') return 1;
                var player = _status.event.player;
                if (player.hasCard(function (card) {
                    if (get.value(card, player) < 0) return true;
                    var sub = get.subtype(card);
                    return player.hasCard(function (card) {
                        return get.subtype(card) == sub && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
                    }, 'hs') > 0;
                }, 'e')) return 10;
                if (player.countCards('hs', 'sha') || player.countCards('he', function (card) {
                    return get.type(card) == 'equip' && get.value(card, player) < 5;
                }) > 1) return get.order({ name: 'jiu' }) - 0.1;
                return get.order({ name: 'sha' }) - 0.1;
            },
            result: {
                player: 1,
            },
        },
        mod: {
            targetInRange(card) {
                if (card.storage && card.storage.zshy_chongjian) return true;
            },
            cardUsable(card) {
                if (card.storage && card.storage.zshy_chongjian) return true;
            },
        },
        group: ['zshy_chongjian_Damage'],
        subSkill: {
            Damage: {
                sub: true,
                trigger: {
                    source: 'damageSource',
                },
                forced: true,
                filter(event, player) {
                    if (!game.hasPlayer(function (current) {
                        return current.countCards('he');
                    })) return false;
                    return event.parent.skill == 'zshy_chongjian_backup' && get.name(event.card) == 'sha' && event.getParent().name == 'sha';
                },
                async content(event, trigger, player) {
                    var num = trigger.num;
                    const result = await player.chooseTarget(get.prompt('zshy_chongjian'), '获得一名其他角色的' + num + '张牌', (card, player, target) => {
                        return target.countGainableCards(player, 'he') && target != player;
                    }).set('ai', target => {
                        var player = _status.event.player;
                        var att = get.attitude(player, target);
                        if (att < 0 && target.countCards('he') > 0 && !target.hasSkillTag('noe')) return -1;
                        return 0;
                    }).forResult();
                    if (result.bool) await player.gainPlayerCard(result.targets[0], 'he', trigger.num, true);
                },
            },
        },
    },
    zshy_choujue: {//仇决
        audio: 'ext:诸神寰宇/audio/character:2',
        trigger: {
            source: ['damageAfter', 'dieAfter'],
            global: ['dyingBegin'],
        },
        forced: true,
        filter(event, player) {
            if (event.name == 'die') return true;
            if (event.name == 'damage') return event.num > 2;
            return event.player != player && event.source == player;
        },
        async content(event, trigger, player) {
            let result;
            if (trigger.name == 'damage') {
                await player.gainMaxHp();
                return;
            }
            else if (trigger.name == 'dying') {
                await player.gainMaxHp();
                await player.chooseDrawRecover(true);
                return;
            }
            else result = await player.chooseControl(['wei', 'wu']).set('ai', function () {
                return ['wei', 'wu'].randomGet();
            }).set('prompt', '【仇决】').set('prompt2', '请选择你要转换的阵营').forResult();
            if (result.control) {
                await player.changeGroup(result.control);
                if (get.mode() == 'guozhan') player.identity = result.control;
            }
        },
    },

};
const 始计篇严 = {
};

const skill = {
    ...始计篇仁, ...始计篇智, ...始计篇信, ...始计篇勇, ...始计篇严,
};


// 语音载体：仅供 audioname2 引用播放（charlotte 不可获得；audio 句数按扩展音频文件实际数量）
const 语音载体 = {
    zshy_wuku_zshy_AAZZduyuSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_ghuishi_zshy_AAZZshenguojiaSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
    zshy_huishi_zshy_AAZZshenguojiaSJP_shadow: { audio: 'ext:诸神寰宇/audio/character:2', charlotte: true },
};
Object.assign(skill, 语音载体);
export default skill;
