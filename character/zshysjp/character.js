import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
export const 始计篇仁 = {
};
export const 始计篇智 = {

    zshy_AAZZbianfurenSJP: {
        hp: 3,
        maxHp: 3,
        hujia: 0,
        sex: `female`,
        group: `wei`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wei`,
        skills: [`zshy_wanwei`, `zshy_yuejian`],

    },

    zshy_AAZZduyuSJP: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `qun`,
        doubleGroup: [],
        groupBorder: `jin`,
        groupInGuozhan: `qun`,
        skills: [`zshy_wuku`, `zshy_DYsanchen`],

    },

    zshy_AAZZluotongSJP: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `wu`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wu`,
        skills: [`zshy_qinzheng`],

    },

    zshy_AAZZshenguojiaSJP: {
        hp: 3,
        maxHp: 3,
        hujia: 0,
        sex: `male`,
        group: `shen`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wei`,
        skills: [`zshy_ghuishi`, `zshy_huishi`, `zshy_SGJtianyi`],

    },

    zshy_AAZZshenxunyuSJP: {
        hp: 3,
        maxHp: 3,
        hujia: 0,
        sex: `male`,
        group: `shen`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wei`,
        skills: [`zshy_tianzuo`, `zshy_lingce`, `zshy_dinghan`],

    },

};
export const 始计篇信 = {

    zshy_AAZZzhouchuSJP: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `wu`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wu`,
        skills: [`zshy_xianghai`, `zshy_chuhai`],

    },

    zshy_AAZZshensunceSJP: {
        hp: 1,
        maxHp: 6,
        hujia: 0,
        sex: `male`,
        group: `shen`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wu`,
        skills: [`zshy_yingba`, `zshy_fuhai`, `zshy_pinghe`],

        isZhugong: true,

    },

    zshy_AAZZshentaishiciSJP: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `shen`,
        doubleGroup: [],
        groupBorder: ``,
        groupInGuozhan: `wu`,
        skills: [`zshy_powei`, `zshy_dulie`, `zshy_shenzhuo`],

    },

};
export const 始计篇勇 = {

    zshy_AAZZwenyangSJP: {
        hp: 4,
        maxHp: 4,
        hujia: 0,
        sex: `male`,
        group: `wei`,
        doubleGroup: [`wei`, `wu`],
        groupBorder: ``,
        skills: [`zshy_quedi`, `zshy_zhuifeng`, `zshy_chongjian`, `zshy_choujue`],

    },

};
export const 始计篇严 = {
};

export const characters = {
    ...始计篇仁, ...始计篇智, ...始计篇信, ...始计篇勇, ...始计篇严,
};

// 始计篇：使用扩展素材（zshy_SJP 目录）；缺图/缺音频的由全局「本体素材引用」回退到本体。
for (const name in characters) {
    characters[name].img = `extension/诸神寰宇/image/character/zshy_SJP/${name}.jpg`;
    characters[name].dieAudios = [`ext:诸神寰宇/audio/character/${name}.mp3`];
}

export default characters;