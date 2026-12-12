import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 百战虎贲 = {
    zshy_AAZZwenyangJMGX: '墟文鸯',
    zshy_lvli: '膂力',
    zshy_lvli_info: '锁定技。当你造成或受到伤害后，你将手牌摸至体力上限，然后将体力回复至手牌数。',
    zshy_WYchoujue: '仇决',
    zshy_WYchoujue_info: `觉醒技。一名角色失去牌或受到伤害后，若你的手牌数和体力值相差2或更多，你获得${get.poptip("zshy_beishui")}并修改${get.poptip("zshy_lvli")}。`,
    zshy_beishui: '背水',
    zshy_beishui_info: `觉醒技。一名角色失去牌或受到伤害后，若你的手牌数或体力值小于3，你获得${get.poptip("zshy_qingjiao")}并修改${get.poptip("zshy_lvli")}。`,
    zshy_qingjiao: '清剿',
    zshy_qingjiao_info: '①当你使用牌指定其他角色为目标时，你可弃置其X张牌（X为本次指定的目标数）。②出牌阶段开始时，你可弃置所有手牌并从牌堆或弃牌堆中随机获得八张牌名各不相同且副类别不同的牌。',

};
const 奇人异士 = {
    zshy_AAZZzhangyuJMGX: `墟张裕`,
    zshy_xiangchen: `相谶`,
    zshy_xiangchen_info: `出牌阶段限一次，你可选择一名角色并随机出现与其势力和初始体力值相同的武将的X个技能（X为你的体力上限），然后你选择至多两个获得之，最后你回复1点体力或摸一张牌，你的出牌阶段开始时失去以此法获得的技能。你或上次发动〖相谶〗的目标角色体力值变化后，你可发动此技能。`,
    zshy_mingding: `命定`,
    zshy_mingding_info: `限定技。你进入濒死状态时，可失去除〖命定〗外的所有技能并回复至满体力，然后直到你的下个回合结束，防止你受到的伤害。如若此做，你摸发动${get.poptip("zshy_xiangchen")}获得过的技能数张牌并获得其中所有技能。`,
};
const 武庙 = {
    zshy_AAZZhuangfusongWMXL: `墟武皇甫嵩`,
    zshy_chaozhen: '朝镇',
    zshy_chaozhen_info: '锁定技。一名角色的准备阶段或当其进入濒死状态时，你获得牌堆里与场上点数最小的牌，若牌点数为A，则你失去/回复体力至1点。',
    zshy_lianjie: '连捷',
    zshy_lianjie_info: '你使用手牌指定目标后，若你有手牌且此牌点数不大于你的所有手牌，你可令一名角色将其一张点数最小的手牌置于牌堆底，然后你摸X张牌（X为你已损失的体力值+1），以此法获得的牌无距离和次数限制。',
    zshy_jiangxian: '将贤',
    zshy_jiangxian_info: `锁定技。当你使用因${get.poptip('zshy_lianjie')}获得的牌造成伤害时，此伤害+X（X为你本回合造成伤害的次数）`,

    zshy_AAZZluxunWMXL: '墟武陆逊',
    zshy_xiongmu: '雄幕',
    zshy_xiongmu_info: '①一名角色回合开始时，你可将手牌摸至体力上限（若手牌数不小于体力上限则跳过），然后将任意张牌随机置入牌堆，从牌堆或弃牌堆中获得等量的点数为8的牌。②当你受到伤害时，此伤害-1。',
    zshy_zhangcai: '彰才',
    zshy_zhangcai_info: '①当你使用或打出点数为8的牌时，你可摸X张牌（X为你手牌区里点数为8的牌数+1）。②你手中点数为8的牌无距离与次数限制、不计入手牌上限、不可响应且伤害+1。',
    zshy_ruxian: '儒贤',
    zshy_ruxian_info: '当你使用或打出点数不为8的牌时，你可选择回复1点体力或摸X张牌（X为你手牌区里点数与此牌点数相同的牌数+1）。',

    zshy_AAZZzhugeliangWMXL: '墟武诸葛亮',
    zshy_jincui: '尽瘁',
    zshy_jincui_info: '锁定技。①一名角色回合开始时，你将手牌摸至七张。②一名角色的准备阶段，你回复X点体力（X为牌堆中点数为7的牌数且至少为1）。然后你观看牌堆顶七张牌，将这些牌以任意顺序置于牌堆顶或牌堆底。',
    zshy_qingshi: '情势',
    zshy_qingshi_info: '当你使用牌时，若你本回合未因此牌名的牌发动过该技能，你可选择一项：1.令此牌对其中一个目标角色造成的伤害+1；2.令任意名角色各摸一张牌；3.摸两张牌并回复1点体力。',
    zshy_zhizhe: '智哲',
    zshy_zhizhe_info: '①出牌阶段限一次，你可选择一张基本牌或普通锦囊牌并复制之。当复制牌A离开原区域区后，你复制之且本回合不能再使用或打出复制牌B。②你以此法复制的卡牌不计入手牌上限。',

};
const 皇家贵胄 = {
    zshy_AAZZcaofangJMGX: '墟曹芳',
    zshy_zhimin: '置民', zshy_zhimin_tag: '置民',
    zshy_zhimin_info: '①每轮开始或当你受到伤害后，你选择任意名其他角色，获得这些角色各自手牌中随机一张点数最小的牌。②当你于回合外得到牌后，你将这些牌标记为「民」。③当你失去「民」后，你摸一张牌。',
    zshy_CFjujian: '拒谏',
    zshy_CFjujian_info: '主公技。出牌阶段限一次，你可令任意名其他魏势力角色于本轮内使用的普通锦囊牌对你无效，然后你回复1点体力或摸一张牌。',


};
const 锦瑟良缘 = {
    zshy_AAZZcaojinyuJMGX: '墟曹金玉',
    zshy_yuqi: '隅泣',
    zshy_yuqi_info: '当有角色受到伤害后，若你至其的距离不大于<span class=thundertext>0</span>，则你可观看牌堆顶的<span class=firetext>3</span>张牌。你将其中至多<span class=greentext>1</span>张牌交给受伤角色，然后可获得剩余牌中的至多<span class=yellowtext>1</span>张牌，并将其余牌以原顺序放回牌堆顶。',
    zshy_shanshen: '善身',
    zshy_shanshen_info: '当有角色死亡时或每轮游戏开始时，你可令你的〖隅泣〗中的一个具有颜色的数字+2。然后你回复1点体力。',
    zshy_xianjing: '娴静',
    zshy_xianjing_info: '一名角色的准备阶段，你可令你的〖隅泣〗中的一个具有颜色的数字+1，然后你回复1点体力。',

    zshy_AAZZwenyuanJMGX: '墟文鸳',
    zshy_kengqiang: '铿锵',
    zshy_kengqiang_info: '每回合每项限一次，当你使用伤害牌时，你可以选择一项：1.回复1点体力或摸三张牌；2.令此牌基础数值+1且获得此牌。',
    zshy_kuichi: '匮饬',
    zshy_kuichi_info: '锁定技。回合结束时，若你本回合摸牌数和造成伤害值均不小于体力上限，你失去1点体力。',
    zshy_shangjue: '殇决',
    zshy_shangjue_info: `觉醒技。你进入濒死状态时，增加1点体力上限，回复至满体力并将手牌摸至体力上限，然后获得${get.poptip('zshy_kunli')}并取消〖铿锵〗次数限制。`,
    zshy_kunli: '困励',
    zshy_kunli_info: `觉醒技。你进入濒死状态时，增加1点体力上限，回复至满体力并将手牌摸至体力上限，然后失去${get.poptip('zshy_kuichi')}并修改〖铿锵〗为“当你使用基本或普通锦囊牌时”。`,

    zshy_AAZZsunyiJMGX: '墟孙翊',
    zshy_jiqiao: '激峭',
    zshy_jiqiao_info: '锁定技。①一名角色回合开始时或当你使用牌结算结束后，若你武将牌上没有「峭」，则你可将牌堆顶的X张牌置于你的武将牌上称为「峭」（X为你的体力上限）。②当你使用或打出牌时，你可获得一张「峭」，若此牌为：黑色，你摸一张牌；红色，你回复1点体力。',
    zshy_xiongyi: '凶疑',
    zshy_xiongyi_info: '限定技。当你处于濒死状态时，若场上武将：没有“墟徐氏”，则你可回复至满体力，并将此武将牌替换为“墟徐氏”；有“墟徐氏”，则你可将体力值回复至1点并获得〖魂姿〗。',
};
const 祈福 = {
    zshy_AAZZxurongJMGX: '墟徐荣',
    zshy_xionghuo: '凶镬',
    zshy_xionghuo_info: '①每轮游戏开始时，所有角色获得1枚「戾」。②出牌阶段，你可交给一名其他角色1枚「戾」。③你对有「戾」的其他角色造成的伤害+X。（X为其「戾」数）④有「戾」的其他角色出牌阶段开始时，你可获得其所有「戾」，或其移去所有「戾」并随机执行一项：1.受到Y点火焰伤害且不能对你使用【杀】；2.失去Y点体力且手牌上限-Y；3.你随机获得其2Y张牌并令其减少Y点体力上限。（Y为其移去「戾」数）',
    zshy_shajue: '杀绝',
    zshy_shajue_info: '锁定技。其他角色进入濒死状态时，你获得1枚「戾」，选择回复1点体力或摸X张牌并获得令其进入濒死状态的牌（X为其「戾」标记数+1）。',
};
const 笔舌如椽 = {
    zshy_AAZZzhongyuJMGX: `墟钟毓`,
    zshy_zhidui: '智对',
    zshy_zhidui_info: '你使用或打出牌时，若与上一张被使用或打出的牌牌名字数或类型相同，你可选择一项执行：1.回复1点体力或摸两张牌；2.令此牌不计入次数限制。',
    zshy_jiesi: '捷思',
    zshy_jiesi_info: '出牌阶段限一次，你可以获得一张指定牌名字数的牌，若本阶段未以此法获得过该牌名，你令此技能视为未发动过，然后回复1点体力或摸一张牌。',
};
const 神·武 = {
    zshy_AAZZshendengaiJMGX: '墟神邓艾',
    zshy_tuoyu: '拓域', zshy_tuoyu_fengtian: '丰田', zshy_tuoyu_qingqu: '清渠', zshy_tuoyu_junshan: '峻山', zshy_tuoyu_fengtian_tag: '<span data-nature="woodmm">丰田</span>', zshy_tuoyu_qingqu_tag: '<span data-nature="watermm">清渠</span>', zshy_tuoyu_junshan_tag: '<span data-nature="thundermm">峻山</span>',
    zshy_tuoyu_info: '状态技。当你获得牌时，你的所有手牌获得已激活的副区域标签并在使用手牌时令其获得对应效果。①丰田：伤害值或回复值+1；②清渠：无次数和距离限制；③峻山：不可被响应。',
    zshy_xianjin: '险进',
    zshy_xianjin_info: '状态技。当你造成或受到伤害后，你激活一个副区域标签并摸一张牌。',
    zshy_qijing: '奇径',
    zshy_qijing_info: `觉醒技。一名角色的回合结束后，若你的三个副区域标签均被激活，则你获得${get.poptip("zshy_cuixin")}，将座位移动至两名相邻的其他角色之间并执行一个额外回合。`,
    zshy_cuixin: '摧心',
    zshy_cuixin_info: '状态技。当你不因此技能使用的基本牌或普通锦囊牌结算结束后，若此牌的目标于你使用此牌指定第一个目标时包含你的上家或下家，则你可视为对下家或上家再使用一张牌名和元素相同的牌。',

    zshy_AAZZshenhuangzhongLMGX: '墟神黄忠',
    zshy_lieqiong: '裂穹',
    zshy_lieqiong_info: '状态技。其他角色受到伤害前，你可令其立即结算濒死，然后你增加1点体力上限，选择回复1点体力或摸三张牌。',
    zshy_SHZzhanjue: '斩决',
    zshy_SHZzhanjue_info: '状态技。①<span class=thundertext>准备</span>/<span class=firetext>结束</span>阶段开始时，你摸X张牌（X为你的<span class=thundertext>体力</span>/<span class=firetext>已损失体力</span>值）。②你使用的伤害牌无距离限制且不能响应。③当你造成伤害后，回复等量体力。',

    zshy_AAZZshenjiangweiJMGX: '墟神姜维',
    zshy_jiufa: '九伐',
    zshy_jiufa_info: '状态技。①当一名角色声明使用牌后或打出牌时，你记录此牌的牌名。②当一名角色使用或打出的牌结算结束后，若你的〖九伐〗包含至少9种不同的牌名，则你亮出牌顶的九张牌，选择并获得其中任意张点数各不相同的牌，然后清除所有记录并将其余牌置入弃牌堆，然后你增加未获得牌数点体力上限并回复等量体力。',
    zshy_tianren: '天任',
    zshy_tianren_info: '状态技。①当有一张基本或普通锦囊牌不因使用而进入弃牌堆后，你获得1枚「天任」。②当你获得「天任」或你的体力上限变化后，若你的「天任」数不小于你的体力上限，则你移去等量「天任」，增加1点体力上限、回复1点体力并摸两张牌。',
    zshy_pingxiang: '平襄',
    zshy_pingxiang_info: '状态技。①出牌阶段，若你的体力上限大于9，则你可减少9点体力上限，视为使用至多九张火【杀】。②你的手牌上限基数改为你的体力上限。',

    zshy_AAZZshenmachaoJMGX: '墟神马超',
    zshy_shouli: '狩骊', 'zshy_shouli_backup': '狩骊',
    zshy_shouli_info: '状态技。①一名角色准备阶段，你可令所有角色依次执行一项：1.使用一张装备牌并摸一张牌；2.随机使用牌堆或弃牌堆中一张装备牌。②你可将场上一张黑色装备牌当作【杀】(无视距离且不计次限)，非黑色装备牌当作【闪】使用或打出；你的进攻距离+X（X为场上有牌的角色数）。',
    zshy_hengwu: '横骛',
    zshy_hengwu_info: '状态技。①当你使用或打出牌时，满足以下条件触发指定效果：1.若你的手牌中没有与此牌花色相同的牌，则你可摸X张牌（X为场上与此牌花色相同的牌数且至少为1）；2.若此牌为基本牌，则你可令任意名其他角色非状态技失效直到其回合开始。②非锁定或状态技失效的角色即将受到伤害时，你可选择一项：①令其摸两张牌并恢复非锁定或状态技；②令其受到的伤害翻倍并改为雷属性。',

    zshy_AAZZshenpangtongJMGX: '墟神庞统',
    zshy_luansuo: '鸾锁',
    zshy_luansuo_info: '状态技。①你的回合内，所有角色不能弃置手牌。②你的回合开始时，所有角色的当前手牌视为【铁索连环】直到回合结束。',
    zshy_fengliao: '凤燎',
    zshy_fengliao_info: '状态技，转换技。你使用牌指定目标后（每执行一次效果后转换一次），阳：你摸一张牌；阴：你对其造成1点火焰伤害。',
    zshy_kunyu: '鹍浴',
    zshy_kunyu_info: '状态技①你的体力上限始终为1。②你死亡时，你将牌堆或弃牌堆中的一张火属性伤害牌移出游戏，然后防止死亡并将体力回复至1点，最后场上所有其他角色受到1点火焰伤害。',

    zshy_AAZZshenxuzhuJMGX: '墟神许褚',
    zshy_zhengqing: '争擎',
    zshy_zhengqing_info: '状态技。一名角色的回合结束时，你移去所有角色的「擎」并令此轮于一回合内造成伤害值最高的角色获得等量枚「擎」，然后你与其各摸一张牌（多名角色则随机选择，优先为你）。若该角色为你，则改为你选择回复1点体力或摸X张牌（X为你获得的「擎」数的一半且向上取整）。',
    zshy_zhuangpo: '壮魄',
    zshy_zhuangpo_info: '状态技。你可将牌名为【杀】或牌面信息中包含“【杀】”的牌当【决斗】使用，然后你获得如下效果：（X为你已损失的体力值+1）1.当此【决斗】指定目标后，你摸X张牌并令目标角色弃置等同你「擎」数张牌；2.当你使用此牌造成伤害时，此伤害+X。',

    zshy_AAZZshenzhangfeiJMGX: '墟神张飞',
    zshy_shencai: '神裁',
    zshy_shencai_info: '状态技。①<span class=thundertext>其他角色的准备阶段</span>/<span class=firetext>你的出牌阶段限一次</span>，你可对<span class=thundertext>该角色</span>/<span class=firetext>任意名其他角色</span>发动〖神裁〗判决。②一名角色的回合结束后，所有「死」数量大于体力值或存活角色数的角色依次结算死亡。③判决：令目标角色进行判定并获得判定牌和其一张牌（其无牌则你回复1点体力），然后根据判定结果令其获得以下对应效果：1.黑桃(「笞」)，当你受到1点伤害后，减少1点体力上限；2.梅花(「杖」)，你不能响应「伤害」类基本牌和普通锦囊牌；3.红桃(「流」)，回合结束时，你将武将牌翻至背面；4.方块(「徒」)，当你以此法外失去牌后，随机弃置一张牌；5.无色(「裁」)，当你回复体力时，摸一张牌并取消之。⑥重复获得，改为获得1枚「死」。',
    zshy_xunshi: '巡使',
    zshy_xunshi_info: '状态技。①你区域内的多目标锦囊牌和对应判定牌均视为无色。②你的无色牌与【杀】不计入手牌上限且无距离与次数限制。③你可将一张无色牌当做任意基本牌或延时锦囊牌使用或打出。④当你使用无色基本牌或普通锦囊牌指定目标后，你可为此牌增加或减少任意个目标。',

    zshy_AAZZshenzhangjiaoJMGX: '墟神张角',
    zshy_yizhao: '异兆',
    zshy_yizhao_info: '状态技。①一名角色使用或打出牌时，你获得等同于此牌点数枚「黄」。然后若「黄」的十位数发生变化，你获得牌堆中一张点数为你「黄」的十位数的牌。②当你的「黄」≥：36，你使用牌无距离与次数限制。',
    zshy_sanshou: '三首',
    zshy_sanshou_info: '状态技。当你受到伤害时，若本回合使用过的牌的类型小于3，防止此伤害，然后你回复1点体力或摸等同本回合使用过牌的类型数张牌。',
    zshy_sijun: '肆军',
    zshy_sijun_info: '状态技。当你的「黄」数大于184，你可移去所有「黄」并洗牌，然后随机获得任意张点数之和为36的牌。',
    zshy_tianjie: '天劫',
    zshy_tianjie_info: '状态技。一名角色的回合结束时，若本回合牌堆洗过牌，你可选择至多三名其他角色。你依次对每名目标角色造成X点雷电伤害（X为其手牌中【闪】的数量+3）。',

    zshy_AAZZshenzhonghuiJMGX: '墟神钟会',
    zshy_linjie: '凛界',
    zshy_linjie_info: '状态技。①每回合开始时，你可对任意名角色依次造成1点冰冻伤害然后令其获得1枚「凛」。②有「凛」的其他角色受到1点伤害后，随机弃置一张牌。若其因此弃置了最后一张牌，你对其造成1点冰冻伤害。',
    zshy_duzhang: '独仗',
    zshy_duzhang_info: '状态技。当你使用黑色牌指定目标或成为黑色牌的目标后，你回复1点体力或摸一张牌并获得1枚「凛」。你的手牌上限+X（X为「凛」的数量）。',
    zshy_jianghuo: '降祸',
    zshy_jianghuo_info: '觉醒技。当一名角色受到伤害后，若所有角色均受到过伤害，你将所有「凛」移动到自己的武将牌上，并摸与「凛」等量的牌，然后增加1点体力上限并回复1点体力，失去〖凛界〗，获得〖立世〗，本回合结束后，你获得额外一个回合。',
    zshy_lishi: '立世',
    zshy_lishi_info: '状态技。你的结束阶段，若你没有「凛」，你回复1点体力或摸一张牌；若你有「凛」，你失去任意个「凛」并选择等量选项令所有其他角色执行：①下个准备和结束阶段非锁定技失效；②下个判定阶段在【闪电】、【乐不思蜀】和【兵粮寸断】中选择两个并依次进行判定；③下个摸牌阶段摸到的牌若颜色相同，则全部弃置；④下个出牌阶段每种类型的牌仅能使用一张；⑤下个弃牌阶段弃置的牌改为被你获得。',

    zshy_AAZZshencaopiJMGX: `墟神曹丕`,
    zshy_yinzhi: '阴鸷',
    zshy_yinzhi_info: '状态技。出牌阶段限一次，你可选择任意名其他角色，该角色所有非状态技失效直到其回合开始，且在此期间，其每次使用或打出手牌后你回复1点体力并摸X张牌（X为本局游戏你对其发动〖阴鸷〗的次数）。最后，你摸选择角色数张牌。',
    zshy_keming: '刻名',
    zshy_keming_info: '状态技。①当你受到其他角色造成伤害后，若其武将牌上有此时机触发的技能，则你可获得此技能，若没有，则你可从“曹”姓武将中随机获得一个此时机的技能。最后你回复1点体力。②当你对其他角色造成伤害后，该角色发动准备阶段、结束阶段或出牌阶段内发动的技能后，若该角色因此技能摸牌或使用了牌，你可以摸等量同名牌并回复1点体力。',

};

const translate = {
    ...百战虎贲, ...奇人异士, ...武庙, ...皇家贵胄, ...锦瑟良缘, ...祈福, ...笔舌如椽, ...神·武,
};
export default translate;
