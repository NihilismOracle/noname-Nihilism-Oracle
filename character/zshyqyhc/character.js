import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
// 群英荟萃：按本体 huicui 的分组组织（绕庭之鸦 / 芝兰玉树）。
export const 绕庭之鸦 = {
    zshy_AAZZsunchenJMGX: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `wu`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wu`,
        skills: [`zshy_zigu`, `zshy_zuowei`],

    },
};
export const 芝兰玉树 = {
    zshy_AAZZlvlingqiJMGX: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `female`,
        group: `qun`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `qun`,
        skills: [`zshy_guowu`, `zshy_zhuangrong`],

    },
};

export const characters = {
    ...绕庭之鸦, ...芝兰玉树,
};
export default characters;
