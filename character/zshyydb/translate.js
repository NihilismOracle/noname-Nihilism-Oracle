import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 袖里乾坤 = {
    zshy_AAZZcaochunMB: `墟曹纯`,
    zshy_mbshanjia: `缮甲`,
    'zshy_mbshanjia_info': `①一名角色的准备阶段或当你受到伤害时，你可摸三张牌，然后弃置等量张手牌，最后你根据弃置牌依次执行以下对应效果：1.基本牌，你可视为使用一张无任何次数限制的【杀】；2.锦囊牌，你本回合使用牌无距离限制；3.装备牌：你获得1点护甲。`,

    zshy_AAZZlingcaoMB: `墟凌操`,
    zshy_dujin: '独进',
    'zshy_dujin_info': '锁定技。①摸牌阶段，你多摸X+1张牌（X为场上装备区牌数的一半且向上取整）。②当你受到伤害后，你立即执行一个摸牌阶段。③摸牌阶段结束时，你可以视为使用一张无距离限制的【杀】。④你的手牌上限+2。',

    zshy_AAZZsimashiMB: `墟司马师`,
    zshy_baiyi: '败移',
    'zshy_baiyi_info': '准备阶段或当你受到伤害后，你可交换两名角色的座次，然后摸两者座位号之和张牌。',
    zshy_jinglve: '景略',
    'zshy_jinglve_info': '锁定技。一名角色的出牌阶段开始时，若该角色<span class=thundertext>为你</span>/<span class=firetext>不为你</span>，则你<span class=thundertext>选择一名角色并</span>观看其手牌，然后可以将其中一张牌标记为「死士」。当其使用对应的实体牌中包含「死士」的牌时，你取消此牌的所有目标，然后其进入濒死状态，最后你执行一个出牌阶段。当「死士」牌不因使用而进入弃牌堆，或一名角色的回合结束后，若「死士」牌仍在其区域内，则你获得此牌，最后你执行一个出牌阶段。',
    zshy_shanli: '擅立',
    'zshy_shanli_info': `锁定技。每轮游戏开始时，你选择一名角色，令其增加1点体力上限。然后其获得系统随机选择三个主公技。`,

    zshy_AAZZsunhanhuaMB: `墟孙寒华`,
    zshy_chongxu: '冲虚',
    'zshy_chongxu_info': `锁定技。准备阶段或当你受到伤害后，你选择修改${get.poptip('zshy_miaojian')}或${get.poptip('zshy_lianhua')}并摸一张牌，或回复1点体力并摸三张牌。最后若你选择修改技能，则你增加1点体力上限并回复1点体力。`,
    zshy_miaojian: '妙剑',
    'zshy_miaojian_info': '出牌阶段限一次。你可将一张基本牌当做刺【杀】使用，或将一张非基本牌当做【洞烛先机】使用。',
    zshy_lianhua: '莲华',
    'zshy_lianhua_info': '当你成为伤害牌的目标时，你回复1点体力或摸一张牌。',

    zshy_AAZZsunruMB: `墟孙茹`,
    zshy_yingjian: '影箭',
    zshy_yingjian_info: '一名角色的准备阶段开始时，或当你受到伤害后，你可以视为使用一张无距离限制的【杀】。',
    zshy_shixin: '释衅',
    zshy_shixin_info: '锁定技。当你受到火属性伤害或伤害值大于1时，你防止此伤害。',

    zshy_AAZZliuzanMB: `墟留赞`,
    zshy_fenyin: '奋音',
    zshy_fenyin_info: '当你使用或打出牌时，若此牌与你使用或打出的上一张牌的颜色不同，则你可以回复1点体力或摸一张牌。',

    zshy_AAZZpangdegongMB: `墟庞德公`,
    zshy_pingcai: '评才',
    zshy_pingcai_info: '出牌阶段限一次，你可以挑选一个宝物并擦拭掉其上面的灰尘。然后，你可以根据宝物类型执行对应的效果。',
    zshy_pdgyingshi: '隐世',
    zshy_pdgyingshi_info: '锁定技。你始终跳过准备阶段，判定阶段，结束阶段。你不能被选择为延时锦囊牌的目标。',

    zshy_AAZZmihengMB: `墟祢衡`,
    zshy_kuangcai: '狂才',
    zshy_kuangcai_info: '出牌阶段开始时，你可以令你此阶段内的主动出牌时间变为5秒。若如此做，你于此阶段内使用牌没距离和次数限制，且每当你于此阶段内使用牌时，你摸一张牌且主动出牌时间-1秒。若主动出牌时间减至0，则你结束出牌阶段。',
    zshy_shejian: '舌剑',
    zshy_shejian_info: '弃牌阶段结束时，若你于此阶段弃置过至少两张牌且这些牌花色均不相同，则你可以弃置一名其他角色的一张牌。',

    zshy_AAZZmajunMB: `墟马钧`,
    zshy_jingxie: '精械',
    zshy_jingxie_info: '出牌阶段，你可以展示一张未强化过的【诸葛连弩】或标准包/军争包/SP包中的防具牌，然后对其进行强化。当你处于濒死状态时，你可以重铸一张防具牌，然后将体力回复至1点。',
    zshy_qiaosi: '巧思',
    zshy_qiaosi_info: '出牌阶段限一次，你可以表演「大键角色图」并根据表演结果获得相应的牌。然后，你选择一项：1.弃置X张牌。2.将X张牌交给一名其他角色。（X为你以此法得到的牌数）',

    zshy_AAZZzhengxuanMB: `墟郑玄`,
    zshy_zhengjing: '整经',
    zshy_zhengjing_info: '出牌阶段，你可以整理卡牌。然后，你将整理出的卡牌中的至少一张作为“经”置于一名角色的武将牌上，然后获得其余的牌。该角色的准备阶段获得这些牌，且跳过此回合的判定和摸牌阶段。',

    zshy_AAZznanhualaoxianMB: `墟南华老仙`,
    zshy_yufeng: '御风',
    zshy_yufeng_info: '出牌阶段限一次，你可以表演“御风飞行”。若表演失败，则你摸X张牌。若表演成功，则你可以选择至多X名其他角色获得“御风”效果，然后摸X-Y张牌（准备阶段开始时，你进行判定。若结果为：红色，你跳过摸牌阶段；黑色，你跳过出牌阶段和弃牌阶段。X为你的得分。Y为你选择的角色数）。',
    zshy_tianshu: '天书',
    zshy_tianshu_info: '出牌阶段开始时，若场上没有【太平要术】，则你可以弃置一张牌并选择一名角色。该角色获得并使用【太平要术】。',

    zshy_AAZZshichangshiMB: `墟十常侍`,
    zshy_danggu: '党锢',
    zshy_danggu_info: '锁定技。①游戏开始时，你获得十张“常侍”牌，然后你进行一次结党。②当你修整结束后，你进行一次结党并摸一张牌。③若你有亮出的“常侍”牌，你视为拥有这些牌的技能。',
    zshy_mowang: '殁亡',
    zshy_mowang_info: '锁定技。①当你死亡前，若你有未亮出的“常侍”牌且体力上限大于0，你将死亡改为修整至你的下个回合开始前，然后你复原武将牌，且不于此次死亡事件中进行展示身份牌、检测游戏胜利条件与执行奖惩的流程。②回合结束后，你死亡。',

    zshy_AAZZzhangfenMB: `墟张奋`,
    zshy_quchong: '渠冲',
    zshy_quchong_info: `①出牌阶段，你可以重铸装备牌。②一名角色的回合结束时，你将弃牌堆中的所有装备移出游戏，然后获得等量的铸造值。③出牌阶段开始时，若场上：没有【大攻车】，则你可以依次消耗0、2、5、5点铸造值，从${get.poptip("dagongche_attack")}和${get.poptip("dagongche_defend")}中选择一个令一名角色获得（你任选此牌花色和点数）并令其使用此牌；有【大攻车】，则你可以将场上的一张【大攻车】交给不为此牌拥有者的一名角色并令其使用此牌。`,
    zshy_xunjie: '逊节',
    zshy_xunjie_info: '锁定技。当你受到有来源的伤害时，若其体力值大于你且场上没有【大攻车】，则你进行一次判定，若结果为红色，则此伤害-1。',

    zshy_AAZZcuilingyiMB: `墟崔令仪`,
    zshy_caiqiu: '裁裘',
    zshy_caiqiu_info: '①每轮开始时，你观看牌堆顶X张牌（X为游戏人数），然后可以获得其中任意张牌。②每轮限一次，其他角色使用牌结算结束后，若你本轮因〖裁裘〗获得过同名牌，你失去1点体力。',
    zshy_xishang: '袭裳',
    zshy_xishang_info: `锁定技。①游戏开始时，你选择本局形象并获得${get.poptip("mbweizhuang")}。②你不因摸牌而获得牌时，明置之。`,

    zshy_AAZZzhujiMB: `墟朱绩`,
    zshy_jiezhu: '竭逐',
    zshy_jiezhu_info: '每回合限一次，你可将手牌弃置至最接近的唯一值，视为使用一张指定至多X名角色为目标，无距离限制的普通【杀】（X为弃置牌数）。此【杀】结算后，若此【杀】目标数为X且对所有目标造成伤害，你将手牌摸至最接近的唯一值。',
    zshy_mbhuanshi: '还施',
    zshy_mbhuanshi_info: `使命技。你每回合使用首张【杀】伤害+1；你于非濒死状态时无法使用但可重铸【酒】。成功：你造成或受到伤害后，若本次伤害值等于你体力值，你获得${get.poptip("potjianlv")}。`,

    zshy_AAZZcaoxingMB: `墟射曹性`,
    zshy_jinzu: '劲镞',
    zshy_jinzu_info: '出牌阶段限一次，你可以选择一名其他角色，与其分别同时展示一/两张手牌，若你的展示牌点数在所有牌中：为最值，你弃置所有展示牌，重置此技能；不为唯一最值，你本回合使用的下一张【杀】对其造成伤害+1且其不可响应。',
    zshy_anxian: '暗弦',
    zshy_anxian_info: '你每回合首次弃置手牌时，可以获得并使用其中的一张【杀】（无距离次数限制）。',

    zshy_AAZZluyuMB: `墟礼卢毓`,
    zshy_bingfa: '秉法',
    zshy_bingfa_info: `每轮开始时，你可选择两条${get.poptip({
        id: "bingfa_lvfa",
        name: "律法",
        type: "character",
        info: `<li>本轮造成伤害最多者受到2点无来源伤害<br><li>本轮获得牌数最多者手牌上限-2<br><li>本轮体力变化次数最多者减少1点体力上限<br><li>区域内牌数最多者交给每名其他角色各一张牌`
    })}并令所有未翻面的角色投票，得票最多的${get.poptip("bingfa_lvfa")}于本轮结束时执行。`,
    zshy_shuxing: '束刑',
    zshy_shuxing_info: '你的回合内每名角色限一次，一名其他角色成为【杀】的目标时，你可令此【杀】对其无效并展示其手牌，若其中有【闪】，你令其选择一项：1.失去1点体力；2.交给你其手牌中【闪】和其下次〖秉法〗的投票权。',

    zshy_AAZZzhangzhiMB: `墟书张芝`,
    zshy_shiju: '势举',
    zshy_shiju_info: `锁定技。你使用牌结算结束后，若此牌与上一张被使用的牌：1.类型相同，你获得牌堆顶一张牌；2.花色相同，你获得牌堆底一张牌；${get.poptip("rule_chengshi")}：若牌名也相同，你获得或升级${get.poptip("mbkubai")}。`,

    zshy_AAZZcaozhiMB: `墟御曹植`,
    zshy_chongsi: '冲司',
    zshy_chongsi_info: `出牌阶段，若你本轮未选择过最后一项，你可选择一名其他角色并执行一项，然后令其选择一项执行：1.使用一张【杀】；2.弃置两张手牌；3.对自己或装备${get.poptip("cz_liulongcanjia")}的角色造成1点伤害。`,
    zshy_peidong: '辔东',
    zshy_peidong_info: `你可按以下方式操作${get.poptip("cz_liulongcanjia")}并视为使用对应牌：【杀】，从装备区移动至下家；【闪】，从其他角色场上获得；【桃】，从手牌或牌堆中亮出；【酒】，从游戏外置入宝物栏。`,

    zshy_AAZZzhouyuMB: `墟乐周瑜`,
    zshy_shouyue: '授乐',
    zshy_shouyue_info: `摸牌阶段开始时，或你的体力值减少后，你可选择一项：1.摸一张牌，令一名角色获得${get.poptip("qinyin")}（已有则改为摸一张牌）；2.令一名角色复原武将牌。`,
    zshy_dieyin: '叠音',
    zshy_dieyin_info: '出牌阶段限一次，你可将武将牌翻至背面，于此阶段结束后执行一个指定的额外阶段。',

    zshy_AAZZliuhuiMB: `墟数刘徽`,
    zshy_geyuan: '割圆',
    zshy_geyuan_info: '当你使用点数为X的牌时（X为圆周率中小数点后第一位的值），你可以摸Y张牌并令X改为后移一位的值（Y为你本回合本技能发动的次数+1，且至多为π)。',
    zshy_chongcha: '重差',
    zshy_chongcha_info: '①你的点数大于等于10的牌不计入手牌上限，且使用时视为满足〖割圆〗中的点数0。②出牌阶段限一次，你可以弃置一张牌，令〖割圆〗中的X改为后移一位的值。',

    zshy_AAZZchelijiMB: `墟彻里吉`,
    zshy_qucheng: '驱乘',
    zshy_qucheng_info: '锁定技。你使用【杀】无距离限制，且不因此技能使用的【杀】只能指定上家/下家为目标；当你使用指定唯一目标的【杀】结算后，若此【杀】目标角色的上家/下家不是你且未造成伤害，此【杀】不计入次数，然后你视为对其的上家/下家使用一张普通【杀】。',
    zshy_qiangyong: '羌勇',
    zshy_qiangyong_info: '锁定技。你使用【杀】造成伤害时，弃置受伤角色的X张牌（X为本回合你使用【杀】的次数），然后若其没有手牌，此【杀】伤害+1。',

};
const SP组12 = {
    zshy_AAZZsimazhaoLXXH: '墟司马昭', zshy_AAZZsimazhaoLXXH_shadow: '墟司马昭',
    zshy_xiezheng: '挟征',
    zshy_xiezheng_info: '一名角色的结束阶段，你可选择至多三名其他角色并将其手牌中所有【杀】置于牌堆顶，若有角色因此失去牌，则你视为使用一张【兵临城下】（若使用此牌未造成伤害，则你对自己造成1点伤害），否则你观看并获得目标角色至多两张牌。',
    zshy_qiantun: '谦吞',
    zshy_qiantun_info: '魏势力技。出牌阶段限一次，你可令一名其他角色展示至少一张手牌，然后你与其进行拼点，其本次拼点牌只能从展示牌中选择：你赢，则你获得其展示牌，否则你获得其未展示牌。最后你展示手牌。',
    zshy_weisi: '威肆',
    zshy_weisi_info: '晋势力技。出牌阶段限一次，你可选择一名其他角色，令其将任意张手牌移出游戏直到回合结束，然后视为对其使用一张【决斗】；此牌对其造成伤害后，你获得其所有手牌。',
    zshy_zhaoxiong: '昭凶',
    zshy_zhaoxiong_info: `持恒技，限定技。当你受到伤害后，你可变更势力为晋，然后获得技能${get.poptip("zshy_dangyi")}。`,
    zshy_dangyi: '荡异',
    zshy_dangyi_info: '持恒技，主公技，锁定技。当你造成伤害时，你令此伤害+X（X为你已损失体力值+1）。',

};
// 未启用（注释武将）技能条目
// 龙血玄黄（手杀曹髦）
const 龙血玄黄 = {
    zshy_AAZZcaomaoLXXH: '墟曹髦',
    zshy_qianlong: '潜龙',
    zshy_qianlong_info: `持恒技。①游戏开始时，你获得25枚「道心」标记。②当你得到牌后/受到1点伤害后/造成1点伤害后，你获得10/15/20枚「道心」（上限为100枚）。③若你的「道心」数不小于25/50/75/100，你视为拥有${get.poptip("zshy_qingzheng")}/${get.poptip("zshy_jiushi")}/${get.poptip("zshy_fangzhu")}/${get.poptip("zshy_juejin")}。`,
    zshy_weitong: '卫统',
    zshy_weitong_info: '持恒技，主公技。游戏开始时，若你有〖潜龙〗且场上有其他魏势力角色，你因〖潜龙〗于游戏开始时获得的「道心」标记数修改为100枚。',
    zshy_qingzheng: '清正',
    zshy_qingzheng_info: '持恒技。出牌阶段开始时，你可观看一名其他角色的手牌，你弃置其中一种花色的所有牌并对其造成1点伤害。',
    zshy_juejin: '决进',
    zshy_juejin_info: '持恒技，限定技。出牌阶段，你可令所有角色依次将体力调整至1并获得X点护甲（X为一名角色以此法变化的体力值且你以此法获得的护甲数额外+你的体力上限）。然后你将牌堆、弃牌堆、场上及所有角色手牌中的【闪】、【桃】和【酒】移出游戏且增加如下“向死存魏”的全局技能：当有牌进入弃牌堆后，系统将这些牌中的【闪】、【桃】和【酒】移出游戏。',
};

const 未启用 = {
    zshy_kubai: '枯白',
    zshy_kubai_info: '你于回合内使用每种颜色的第一张牌时，摸一张牌；你的回合内，其他角色只能使用你使用过的颜色的牌。',
    zshy_pdgyingshi2: '隐世',
    zshy_zhengjing2: '整经',
    zshy_pdgyingshi2_info: '锁定技。你跳过判定阶段、准备阶段和结束阶段。',
};
const translate = {
    ...袖里乾坤, ...SP组12, ...龙血玄黄, ...未启用,
};
export default translate;