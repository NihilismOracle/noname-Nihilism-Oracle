import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 千里单骑 = {
    zshy_AAZZdufurenJMGX: '墟杜夫人',
    zshy_yise: '异色',
    zshy_yise_info: '其余角色得到你的牌后，若这些牌中：有红色牌，你可令其回复1点体力；有黑色牌，其下次受到的伤害+1。',
    zshy_shunshi: '顺世',
    zshy_shunshi_info: '你的准备阶段或当你受到1点伤害后，你摸一张牌并可将一张牌交给一名其他角色并获得如下效果：摸牌阶段的额定摸牌数+1，使用【杀】的次数上限+1，手牌上限+1。',

};
const 逐鹿天下 = {
    zshy_AAZZbeimihuJMGX: '墟卑弥呼',
    zshy_zongkui: '纵傀',
    zshy_zongkui_info: '锁定技。其他角色的准备阶段或受到伤害后，其获得1枚「傀」。',
    zshy_guju: '骨疽',
    zshy_guju_info: '锁定技。其他角色体力值变化时，你可回复1点体力或摸一张牌。',
    zshy_baijia: '拜假',
    zshy_baijia_info: `锁定技。当其他角色体力值变化结算后，若你发动${get.poptip("zshy_guju")}的次数为7的倍数，则你增加1点体力上限并回复1点体力，然后令其他角色获得1枚「傀」，最后获得${get.poptip("zshy_BMHcanshi")}。`,
    zshy_BMHcanshi: '蚕食',
    zshy_BMHcanshi_info: '①有角色使用基本牌或普通锦囊牌指定你为唯一目标时，若其有「傀」，则你可取消之并摸一张牌，然后其失去1枚「傀」。②你使用牌仅指定一名角色为目标时，你可额外指定任意名带有「傀」的角色为目标（无距离限制），然后这些角色失去1枚「傀」，最后你摸一张牌。',

};
const 文和乱武 = {
    zshy_AAZZlijueJMGX: `墟李傕`,
    zshy_langxi: `狼袭`,
    zshy_langxi_info: `一名角色的准备/结束阶段开始时，你可以对一名其他角色造成1～X点随机伤害（X为其体力上限）。`,
    zshy_yisuan: `亦算`,
    zshy_yisuan_info: `当其他角色使用的锦囊牌结算结束后，你可获得此牌对应的所有实体牌。`,

};
const 黄巾之乱 = {
    zshy_AAZZxushaoJMGX: '墟许劭',
    zshy_pingjian: '评鉴',
    zshy_pingjian_info: '①准备/判定/摸牌/出牌/弃牌/结束阶段开始时，当你受到伤害后，或出牌阶段限一次，你可令系统随机检索出三张拥有发动时机为当前时机技能的武将牌。然后你可选择尝试发动其中一个技能并记录之。②当你因〖评鉴〗尝试发动其记录的技能时，你获得该技能，然后回复1点体力或摸一张牌。',

};

const translate = {
    ...千里单骑, ...逐鹿天下, ...文和乱武, ...黄巾之乱,
};
export default translate;
