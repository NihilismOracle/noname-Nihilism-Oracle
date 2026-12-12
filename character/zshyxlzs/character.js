import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
// 系列专属：按本体 sp2 的分组组织（南征北战·千里单骑 / 逐鹿天下 / 文和乱武 / 武将列传·黄巾之乱）。
export const 千里单骑 = {
    zshy_AAZZdufurenJMGX: {
        hp: 3,
        maxHp: 3,
        hujia: 0,
        sex: `female`,
        group: `wei`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wei`,
        skills: [`zshy_yise`, `zshy_shunshi`],

    },
};
export const 逐鹿天下 = {
    zshy_AAZZbeimihuJMGX: {
        hp: 3,
        maxHp: 3,
        hujia: 0,
        sex: `female`,
        group: `qun`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `qun`,
        skills: [`zshy_zongkui`, `zshy_guju`, `zshy_baijia`],

    },
};
export const 文和乱武 = {
    zshy_AAZZlijueJMGX: {
        hp: 4,
        maxHp: 6,
        hujia: 0,
        sex: `male`,
        group: `qun`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `qun`,
        skills: [`zshy_langxi`, `zshy_yisuan`],

    },
};
export const 黄巾之乱 = {
    zshy_AAZZxushaoJMGX: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `qun`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `qun`,
        skills: [`zshy_pingjian`],

    },
};

export const characters = {
    ...千里单骑, ...逐鹿天下, ...文和乱武, ...黄巾之乱,
};
export default characters;
