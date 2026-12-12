import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const 绕庭之鸦 = {
    zshy_AAZZsunchenJMGX: '墟孙綝',
    zshy_zigu: '自固',
    zshy_zigu_info: '出牌阶段，你可获得场上的一张牌，并对该角色造成1点伤害，若其体力值小于你，则你回复1点体力或摸一张牌。',
    zshy_zuowei: '作威',
    zshy_zuowei_info: '锁定技。当你使用或打出牌时，你根据手牌数执行对应效果：（X为你装备区牌数且至少为1）大于X：令此牌不可响应；等于X：对一名其他角色造成1点伤害；小于X：摸两张牌。',

};
const 芝兰玉树 = {
    zshy_AAZZlvlingqiJMGX: '墟吕玲绮',
    zshy_guowu: '帼武',
    zshy_guowu_info: '锁定技。①你使用【杀】或普通锦囊牌可多指定两个目标。②出牌阶段开始时，你从牌堆或弃牌堆中获得一张【杀】。③当你装备区有牌时，你对攻击范围内的其他角色使用牌无次数限制。',
    zshy_zhuangrong: '妆戎',
    zshy_zhuangrong_info: `觉醒技。当你受到伤害、获得或失去手牌后，若你的体力值不大于1或手牌中没有伤害牌，则你增加1点体力上限并回复至满体力，然后摸等同体力上限张牌并获得${get.poptip(`zshy_LLQshenwei`)}${get.poptip(`zshy_LLQwushuang`)}。`,
    zshy_LLQshenwei: '神威',
    zshy_LLQshenwei_info: '锁定技。你的摸牌数与手牌上限+X（X为你已损失体力值且至少为1）。',
    zshy_LLQwushuang: '无双',
    zshy_LLQwushuang_info: '锁定技。①当你使用【杀】/【决斗】指定目标后，你令此牌需要依次使用两张【闪】/【杀】来响应。②当你使用的【杀】或【决斗】后，你摸一张牌。',

};

const translate = {
    ...绕庭之鸦, ...芝兰玉树,
};
export default translate;
