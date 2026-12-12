import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
const card = {
    zshy_cailian_w: {
        type: 'equip',
        subtype: 'equip1',
        cardcolor: 'heart',
        ai: {
            basic: {
                equipValue: 4,
            },
        },
    },
    zshy_cailian_a: {
        type: 'equip',
        subtype: 'equip2',
        cardcolor: 'heart',
        ai: {
            basic: {
                equipValue: 4,
            },
        },
    },
    zshy_cailian_t: {
        type: 'equip',
        subtype: 'equip5',
        cardcolor: 'heart',
        ai: {
            basic: {
                equipValue: 4,
            },
        },
    },
    // 墟吕玲绮·浮光掠影的专属装备：扩展内重写，不调用本体 sp 的同名装备牌。
    zshy_shufazijinguan: {
        bingzhu: ['吕布'],
        cardcolor: 'diamond',
        type: 'equip',
        subtype: 'equip5',
        ai: {
            basic: {
                equipValue: 8,
            },
        },
        skills: ['zshy_shufazijinguan_skill'],
        fullskin: true,
        image: 'ext:诸神寰宇/image/card/zshy_shufazijinguan.png',
    },
    zshy_linglongshimandai: {
        bingzhu: ['吕布'],
        cardcolor: 'spade',
        type: 'equip',
        subtype: 'equip2',
        ai: {
            basic: {
                equipValue: 5,
            },
        },
        skills: ['zshy_linglongshimandai_skill'],
        fullskin: true,
        image: 'ext:诸神寰宇/image/card/zshy_linglongshimandai.png',
    },
    zshy_hongmianbaihuapao: {
        bingzhu: ['吕布'],
        cardcolor: 'club',
        type: 'equip',
        subtype: 'equip2',
        ai: {
            basic: {
                equipValue: 4,
            },
        },
        skills: ['zshy_hongmianbaihuapao_skill'],
        fullskin: true,
        image: 'ext:诸神寰宇/image/card/zshy_hongmianbaihuapao.png',
    },
    zshy_wushuangfangtianji: {
        bingzhu: ['吕布'],
        cardcolor: 'diamond',
        type: 'equip',
        subtype: 'equip1',
        distance: {
            attackFrom: -3,
        },
        ai: {
            basic: {
                equipValue: 3,
            },
        },
        skills: ['zshy_wushuangfangtianji_skill'],
        fullskin: true,
        image: 'ext:诸神寰宇/image/card/zshy_wushuangfangtianji.png',
    },
};
export default card;
