// 摘自用户提供的《全能搜索》5.4.4（原作者诗笺）js/jiaocheng.js 教程数据。仅作文本展示。
export const tutorials = [
    {
        "keywords": [
            "触发技",
            "trigger",
            "phaseEnd",
            "phaseBegin",
            "damageSource",
            "global",
            "source",
            "target"
        ],
        "name": "触发技教学",
        "description": "包含触发时机、触发视角、使用条件、技能组与衍生技能、标记系统的完整教程",
        "codeSections": [
            {
                "title": "触1.1：基础回合结束触发",
                "code": "{\n  trigger:{//技能的触发时机\n    player:\"phaseEnd\"//触发视角：player（拥有者），触发条件：phaseEnd（回合结束）\n  },\n  content:function(){\n    player.draw();//摸1张牌\n  },\n  \"_priority\":0,//技能优先级（默认0）\n}"
            },
            {
                "title": "触1.2：多时机触发",
                "code": "{\n  trigger:{\n    player:[\"phaseEnd\",\"phaseBegin\"],//回合结束+回合开始\n  },\n  content:function(){\n    player.draw();\n  },\n}"
            },
            {
                "title": "触2.1：多视角触发",
                "code": "{\n  trigger:{\n    player:[\"phaseEnd\",\"phaseBegin\"],//自身视角\n    global:\"phaseUseBegin\",//全局视角（全体玩家）\n    source:\"damageSource\",//伤害来源视角\n    target:\"useCardToTargeted\",//被选为目标视角\n  },\n  content:function(){\n    player.draw();\n  },\n}"
            },
            {
                "title": "触3.1：触发条件过滤",
                "code": "{\n  trigger:{\n    player:[\"phaseEnd\",\"phaseBegin\"],\n  },\n  filter:function(event,player,name){\n    return player.countCards(\"h\") < 4;//手牌＜4才能触发\n  },\n  content:function(){\n    player.draw(2);\n  },\n}"
            },
            {
                "title": "触4.1：技能组多效果",
                "code": "{\n  trigger:{\n    player:[\"phaseBegin\",\"phaseEnd\"],\n  },\n  content:function(){\n    if(event.triggername==\"phaseBegin\"){\n      player.draw();\n    }\n    if(event.triggername==\"phaseEnd\"){\n      player.draw(3);\n    }\n  },\n}"
            },
            {
                "title": "触5.1：标记系统（每轮限3次）",
                "code": "{\n  group:[\"cy_rmcfj5_1_mark\"],\n  trigger: {global: \"useCardEnd\"},\n  filter: function(event, player) {\n    return player.countMark(\"cy_rmcfj5_1\") < 3;//限3次\n  },\n  content: function() {\n    player.draw();\n    player.addMark(\"cy_rmcfj5_1\",1);//添加标记\n  },\n  mark: true,//显示标记\n  marktext: \"五\",\n  intro:{\n    name:\"触发技教学\",\n    content:function(storage,player){\n      return \"本轮已使用\" + player.countMark(\"cy_rmcfj5_1\") + \"次技能\";\n    }     \n  },\n  subSkill:{\n    \"mark\":{\n      forced: true,\n      trigger: {global: \"roundStart\"},\n      content: function() {\n        player.clearMark(\"cy_rmcfj5_1\");//清空标记\n      },\n    },\n  },\n}"
            }
        ]
    },
    {
        "keywords": [
            "主动技",
            "enable",
            "phaseUse",
            "chooseToUse",
            "selectTarget",
            "selectCard"
        ],
        "name": "主动技教学",
        "description": "包含出牌阶段使用、目标选择、卡牌选择、使用次数限制、转化牌的完整教程",
        "codeSections": [
            {
                "title": "主1.1：基础主动技（摸牌）",
                "code": "{\n  /*主动发动时机：出牌阶段（phaseUse 为出牌阶段专属标识）*/\n  enable: \"phaseUse\",\n  content: function() {\n    player.draw();//摸1张牌（默认数量为1）\n  }\n}"
            },
            {
                "title": "主2.1：选择多目标",
                "code": "{\n  enable: \"phaseUse\",\n  /*目标限制：不能选择自己（过滤自身角色）*/\n  filterTarget(card, player, target) {\n    return player != target;\n  },\n  /*目标数量：可选1-2名角色（数组表示范围）*/\n  selectTarget:[1,2],\n  content: function() {\n    target.draw();\n  }\n}"
            },
            {
                "title": "主3.1：弃牌摸牌（选择卡牌）",
                "code": "{\n  enable: \"phaseUse\",\n  filterCard: true,//无额外卡牌过滤条件（所有符合区域的牌均可选）\n  /*选牌区域：手牌（h）+装备区（e），缩写为 \"he\"*/\n  position: \"he\",\n  /*选牌数量：必须选择1张牌（无默认值，强制指定）*/\n  selectCard:1,\n  content: function() {\n    player.draw(2);//摸2张牌（指定具体数量）\n  },\n}"
            },
            {
                "title": "主4.1：出牌阶段限2次",
                "code": "{\n  enable: \"phaseUse\",\n  /*使用次数限制：出牌阶段内最多发动2次（因存在 enable: phaseUse，故限制出牌阶段）*/\n  usable:2,\n  content: function() {\n    player.draw();\n  }\n}"
            },
            {
                "title": "主5.1：转化牌（红牌当杀）",
                "code": "{\n  /*主动发动时机：可在“使用牌”（chooseToUse）和“打出牌”（chooseToRespond）时触发*/\n  enable: [\"chooseToRespond\",\"chooseToUse\"],\n  /*卡牌过滤：仅红色牌可选择（get.color(card) 获取牌的颜色）*/\n  filterCard(card, player) {\n    return get.color(card) == \"red\";\n  },\n  position: \"he\",//选牌区域：手牌+装备区\n  selectCard:1,//必须选择1张牌作为转化载体\n  /*转化规则：将选中的牌视为【杀】（name 对应卡牌标识）*/\n  viewAs: {\n    name: \"sha\",\n  },\n  /*技能按钮显示条件：手牌+装备区有红色牌才显示（避免无牌时误触发）*/\n  viewAsFilter(player) {\n    return player.countCards(\"he\", { color: \"red\" }) > 0;\n  },\n}"
            },
            {
                "title": "主5.2：转化牌（至少2张，至多3张牌当作【无中生有】使用）",
                "code": "{\n  /*主动发动时机：支持使用牌和打出牌时触发*/\n  enable: [\"chooseToRespond\",\"chooseToUse\"],\n  filterCard:true,//无卡牌过滤（任意牌均可作为转化载体）\n  position:\"he\",//选牌区域：手牌+装备区\n  /*选牌数量范围：至少2张、至多3张（数组第一个值为最小值，第二个为最大值）*/\n  selectCard:[2,3],\n  /*转化规则：将选中的多张牌视为【无中生有】（wuzhong 为无中生有的标识）*/\n  viewAs: {\n    name: \"wuzhong\",\n  },\n  /*技能按钮显示条件：手牌+装备区至少有2张牌（满足选牌数量最小值）*/\n  viewAsFilter(player) {\n    return player.countCards(\"he\") >= 2;\n  },\n}"
            }
        ]
    },
    {
        "keywords": [
            "锁定技",
            "locked",
            "forced"
        ],
        "name": "锁定技教学",
        "description": "包含锁定技（非强制）、强制触发锁定技、非锁定强制触发的区别教程",
        "codeSections": [
            {
                "title": "锁1：锁定技（非强制发动）",
                "code": "{\n  trigger:{\n    player:\"phaseEnd\"\n  },\n  locked:true,//锁定技标签\n  content:function(){\n    player.draw();\n  },\n}"
            },
            {
                "title": "锁2：强制触发锁定技",
                "code": "{\n  trigger:{\n    player:\"phaseEnd\"\n  },\n  forced:true,//强制发动标签\n  content:function(){\n    player.draw();\n  },\n}"
            },
            {
                "title": "锁3：非锁定强制触发",
                "code": "{\n  trigger:{\n    player:\"phaseEnd\"\n  },\n  forced:true,//强制发动\n  locked:false,//非锁定技\n  content:function(){\n    player.draw();\n  },\n}"
            }
        ]
    },
    {
        "keywords": [
            "标记",
            "mark",
            "storage",
            "markAuto",
            "clearMark",
            "addMark"
        ],
        "name": "标记系统教学",
        "description": "包含技能使用次数限制、状态标记、全局标记的完整教程",
        "codeSections": [
            {
                "title": "标1.1：每局每名角色限1次",
                "code": "{\n  init(player){\n    player.storage.cy_rmqtj1_1 = [];//初始化存储数组\n  },\n  enable: \"phaseUse\",\n  filterTarget(card, player, target) {\n    return !player.storage.cy_rmqtj1_1.includes(target);//排除已选目标\n  },\n  selectTarget:1,\n  content: function() {\n    player.markAuto(\"cy_rmqtj1_1\",target);//添加到标记\n    target.draw(3);\n  },\n}"
            },
            {
                "title": "标1.2：回合内无距离限制标记",
                "code": "{\n  enable: \"phaseUse\",\n  filterTarget(card, player, target) {\n    if(!player.storage.cy_rmqtj1_2_effect)return target != player;\n    return !player.storage.cy_rmqtj1_2_effect.includes(target);\n  },\n  selectTarget:1,\n  content: function() {\n    if(!player.hasSkill(\"cy_rmqtj1_2_effect\")){\n      player.addTempSkill(\"cy_rmqtj1_2_effect\");//临时技能\n    }\n    player.markAuto(\"cy_rmqtj1_2_effect\", target);\n  },\n  subSkill:{\n    effect:{\n      onremove: true,//失去技能时清空存储\n      charlotte:true,//状态技标记\n      mod: {\n        cardUsableTarget(card, player, target) {\n          if (player.getStorage(\"cy_rmqtj1_2_effect\").includes(target)) {\n            return true;//无次数限制\n          }\n        },\n        targetInRange(card, player, target) {\n          if (player.getStorage(\"cy_rmqtj1_2_effect\").includes(target)) {\n            return true;//无距离限制\n          }\n        },\n      },\n    },\n  },\n}"
            }
        ]
    },
    {
        "keywords": [
            "手牌标记",
            "牌印",
            "viewAs",
            "useCard",
            "createCard",
            "gain",
            "give"
        ],
        "name": "手牌标记与印牌教学",
        "description": "包含卡牌标记、虚拟牌生成、转化牌、牌库操作的完整教程",
        "codeSections": [
            {
                "title": "印1.1：虚拟火杀（方块花色）",
                "code": "{\n  trigger:{\n    player:\"damageEnd\",//受伤害后\n  },\n  filter:function(event,player){\n    return event.source;//存在伤害来源\n  },\n  async content(event,trigger,player){\n    await player.useCard(\n      {\n        name:\"sha\",\n        nature:\"fire\",//火属性\n        suit:\"diamond\",//方块花色\n        isCard:true,\n      },\n      trigger.source//目标：伤害来源\n    )\n  },\n}"
            },
            {
                "title": "印1.2：无实体牌印决斗",
                "code": "{\n  enable:\"chooseToUse\",\n  filterCard:() => false,//无可选实体牌\n  selectCard:-1,\n  viewAsFilter:function (player) {\n    return player.hp > 2;//体力＞2才能发动\n  },\n  viewAs:{\n    name:\"juedou\",//印【决斗】\n    isCard:true,\n  },\n}"
            },
            {
                "title": "印1.3：创建自定义牌",
                "code": "{\n  enable:\"phaseUse\",\n  async content(event,trigger,player){\n    game.broadcastAll(function () {\n      if (!lib.inpile.includes(\"dongzhuxianji\")) {lib.inpile.add(\"dongzhuxianji\");}\n    });\n    var card5 = [];\n    for(var i=0;i<200;i++){\n      card5.push(game.createCard(\"dongzhuxianji\"));//创建200张洞烛先机\n    };\n    player.gain(card5,\"gain2\",\"log\");//加入手牌\n  }\n}"
            },
            {
                "title": "标2.1：手牌标记（琴牌）",
                "code": "{\n  trigger: {\n    global: \"phaseBefore\",\n    player: \"enterGame\"\n  },\n  filter: function (event, player) {\n    return event.name != \"phase\" || game.phaseNumber == 0;\n  },\n  forced: true,\n  content: function () {\n    let cards = player.getCards(\"h\");//获取手牌\n    player.addGaintag(cards, \"dcqiqin_tag\");//添加\"琴\"标记\n    player.markAuto(\"dcqiqin\", cards);//关联标记\n  },\n  group: \"dcqiqin_restore\",\n  subSkill: {\n    restore: {\n      trigger: {player: \"phaseZhunbeiBegin\"},\n      forced: true,\n      content: function () {\n        const targets = game.players.slice().concat(game.dead);\n        const cards = targets.reduce((list, target) => list.addArray(target.getStorage(\"dcqiqin\").filterInD(\"d\")), []);\n        player.gain(cards, \"gain2\").gaintag.add(\"dcqiqin_tag\");//回收标记牌\n      },\n    },\n  },\n}"
            }
        ]
    },
    {
        "keywords": [
            "异步",
            "async",
            "await",
            "chooseCard",
            "chooseTarget",
            "cost"
        ],
        "name": "异步与选择教学",
        "description": "包含异步函数、await用法、选择目标/卡牌、cost过滤的完整教程",
        "codeSections": [
            {
                "title": "异1.1：异步主动技（交牌摸牌）",
                "code": "{\n  enable: \"phaseUse\",//主动发动时机：出牌阶段\n  filterCard: true,//无卡牌过滤条件\n  position:\"h\",//选牌区域：仅手牌（h）\n  selectCard:1,//必须选择1张牌\n  /*目标限制：不能选择自己*/\n  filterTarget(card, player, target) {\n    return player != target;\n  },\n  selectTarget:1,//必须选择1名目标角色\n  discard:false,//禁用默认弃牌逻辑（避免选择的牌被自动弃置）\n  lose:false,//禁用默认失去牌逻辑（避免选择的牌被移出游戏）\n  /*异步函数标识：async 声明content为异步函数，支持await语法*/\n  async content(event, trigger, player) {\n    /*event.cards：异步模式中获取选择的卡牌（数组形式）*/\n    /*event.target：异步模式中获取选择的目标角色*/\n    player.give(event.cards, event.target); // 将选择的牌交给目标\n    event.target.draw(); // 目标摸1张牌\n  },\n}"
            },
            {
                "title": "异2.1：await等待结算",
                "code": "{\n  enable: \"phaseUse\",\n  /*异步函数：需用async声明，才能在内部使用await*/\n  async content(event,trigger,player){\n    /*await：等待摸牌操作结算完成，确保角色状态（手牌数）更新后再执行后续代码*/\n    await player.draw(1);\n    // 此时判断的是摸牌后的手牌数（因前面用了await）\n    if(player.countCards(\"h\") >= 3){\n      /*await：等待护甲增加操作结算，避免状态同步问题*/\n      await player.changeHujia(1);\n    }\n  },\n}"
            },
            {
                "title": "选1.1：选择卡牌+目标",
                "code": "{\n  trigger: {\n    player: \"phaseBegin\",//触发时机：自身回合开始时\n  },\n  /*触发条件：手牌数≥1（确保有牌可选择）*/\n  filter(event, player){\n    return player.countCards(\"h\") >= 1;\n  },\n  async content(event, trigger, player){\n    /*chooseCard：选择卡牌函数，参数1=选牌数量，参数2=选牌区域（h=手牌）*/\n    /*set(\"prompt\")：设置选牌时的提示文本*/\n    /*forResult()：获取选择结果（返回含bool（是否选择成功）和cards（选中的牌）的对象）*/\n    var result1 = await player\n      .chooseCard(1,\"h\")\n      .set(\"prompt\", \"请选择一张牌交给其他角色\")\n      .forResult();\n    \n    if (result1.bool) { // 判断是否成功选择卡牌\n      /*chooseTarget：选择目标函数，参数1=选目标数量，参数2=目标过滤函数*/\n      var result2 = await player\n        .chooseTarget(1,function (card, player, target) {\n          return target != player; // 目标不能是自己\n        })\n        .set(\"prompt\", \"请选择接收方\")\n        .forResult();\n      \n      if (result2.bool) { // 判断是否成功选择目标\n        /*result1.cards：获取选择的卡牌（数组形式）*/\n        /*result2.targets[0]：获取选择的目标（数组形式，取第一个元素）*/\n        await player.give(result1.cards, result2.targets[0]);\n        await player.draw(2);\n      }\n    }\n  },\n}"
            },
            {
                "title": "选2.1：cost过滤（不选目标不占次数）",
                "code": "{\n  trigger:{\n    player:\"useCardEnd\",//触发时机：自身使用牌后\n  },\n  usable:2,//每回合限2次发动\n  /*cost函数：在content前执行，用于前置选择/判断，不满足则不进入content（不占使用次数）*/\n  async cost(event, trigger, player) {\n    /*选择目标：与content中选择逻辑一致，但结果存储在event.result中*/\n    var result = await player.chooseTarget({\n      prompt:\"选择一名角色令其摸1张牌\",\n      selectTarget:1,\n    }).forResult();\n    if(result.bool){event.result = result;} // 选择成功则将结果存入event，供content使用\n  },\n  async content(event,trigger,player){\n    /*event.targets[0]：获取cost中选择的目标（cost结果自动映射到event.targets）*/\n    event.targets[0].draw();\n  }\n}"
            }
        ]
    },
    {
        "keywords": [
            "分步",
            "step",
            "step 0",
            "step 1",
            "分步逻辑"
        ],
        "name": "分步逻辑教学",
        "description": "包含基础分步执行、多分支分步、数据存储与结果处理的完整教程",
        "codeSections": [
            {
                "title": "步1[基础分步]",
                "code": "\n  content() {\n    \"step 0\" // 第一步：摸2张牌\n    player.draw(2);\n    \n    \"step 1\" // 第二步：若手牌>5，弃2张牌\n    if (player.countCards('h') > 5) {\n      player.chooseToDiscard(2, true);\n    }\n  }"
            },
            {
                "title": "步2[进阶分步]",
                "code": "\n  content() {\n    \"step 0\";\n    /* 1. 存储技能相关数据到标记（ID为英文如：longdan） */\n    player.markAuto(\"技能ID\", targets);\n    /* 2. 统计双方手牌数：hs=技能持有者手牌数，ts=目标角色手牌数 */\n    var hs = player.countCards(\"h\"),\n        ts = target.countCards(\"h\");\n    /* 3. 向自定义历史记录中添加标记，用于后续检测技能触发状态 */\n    player.getHistory(\"custom\").push({ 技能ID: true });\n    \n    /* 4. 根据手牌数对比进入分支逻辑 */\n    if (hs > ts) {\n        event.utype = 1; // 分支1：持有者手牌更多\n        /* 让目标角色从手牌+装备区选1张牌，提示文本为“交给[持有者名]一张牌”（true表示强制选择） */\n        target.chooseCard(\"he\", true, \"交给\" + get.translation(player) + \"一张牌\");\n    } else if (hs == ts) {\n        event.utype = 2; // 分支2：双方手牌数相等\n        game.asyncDraw([player, target]); // 双方各摸1张牌（异步摸牌，确保结算完成）\n    } else {\n        event.utype = 3; // 分支3：目标手牌更多\n        /* 持有者直接获取目标手牌+装备区的1张牌（true表示强制获取） */\n        player.gainPlayerCard(target, true, \"he\");\n    }\n\n    \"step 1\";\n    /* 处理step 0的分支结果 */\n    if (event.utype == 2) {\n        game.delayx(); // 延迟结算\n        event.finish(); // 分支2无需后续操作，直接结束技能事件\n    } else if (!result.bool) {\n        /* result.bool：step 0中chooseCard的选择结果（false=未选择/取消），取消则结束技能 */\n        event.finish();\n    } else if (event.utype == 1) {\n        /* 分支1执行：目标将选择的牌（result.cards）交给技能持有者 */\n        target.give(result.cards, player);\n    }\n\n    \"step 2\";\n    /* 无论之前哪个分支，持有者需从手牌+装备区选1张牌交给目标（强制选择） */\n    if (player.countCards(\"he\") > 0) {\n        player.chooseCard(\"he\", true, \"交给\" + get.translation(target) + \"一张牌\");\n    } else {\n        event.finish(); // 持有者无牌可交，直接结束技能\n    }\n\n    \"step 3\";\n    /* 执行：持有者将选中的牌交给目标 */\n    if (result.bool) {\n        player.give(result.cards, target);\n    }\n}"
            }
        ]
    },
    {
        "keywords": [
            "常见错误",
            "错误",
            "trigger视角",
            "遗漏",
            "初始化"
        ],
        "name": "常见技能错误区",
        "description": "包含高频错误案例、错误原因、正确写法的对比教程",
        "codeSections": [
            {
                "title": "错1：触发视角混淆（source/target）",
                "code": "// 错误写法：用target视角监听造成伤害\n{\n  trigger: {\n    target: \"damageSource\" // 错误：target对应\"被选为目标\"\n  },\n  content: function() {\n    player.draw();\n  }\n}\n// 正确写法：用source视角监听造成伤害\n{\n  trigger: {\n    source: \"damageSource\" // 正确：source对应\"伤害来源\"\n  },\n  content: function() {\n    player.draw();\n  }\n}"
            },
            {
                "title": "错2：异步遗漏await",
                "code": "// 错误写法：无await，状态未更新\nasync content(event, trigger, player) {\n  player.draw(1);\n  if (player.countCards(\"h\") >= 3) { // 用旧状态判断\n    player.changeHujia(1);\n  }\n}\n// 正确写法：await等待结算\nasync content(event, trigger, player) {\n  await player.draw(1);\n  if (player.countCards(\"h\") >= 3) { // 用新状态判断\n    await player.changeHujia(1);\n  }\n}"
            },
            {
                "title": "错3：filter未返回布尔值",
                "code": "// 错误写法：遗漏return\nfilter: function(event, player) {\n  player.countCards(\"h\") < 4;\n}\n// 正确写法：明确返回\nfilter: function(event, player) {\n  if (player.countCards(\"h\") >= 4) return false;\n  return true;\n}"
            },
            {
                "title": "错4：storage未初始化",
                "code": "// 错误写法：直接push\n{\n  enable: \"phaseUse\",\n  filterTarget: function(card, player, target) {\n    return !player.storage.cy_limitTarget.includes(target); // 未初始化\n  },\n  content: function() {\n    player.storage.cy_limitTarget.push(target);\n  }\n}\n// 正确写法：init初始化\n{\n  init: function(player) {\n    player.storage.cy_limitTarget = []; // 初始化数组\n  },\n  enable: \"phaseUse\",\n  filterTarget: function(card, player, target) {\n    return !player.storage.cy_limitTarget.includes(target);\n  },\n  content: function() {\n    player.storage.cy_limitTarget.push(target);\n  }\n}"
            }
        ]
    }
];
