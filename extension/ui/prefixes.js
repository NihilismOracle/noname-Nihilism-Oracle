import { lib, get } from '../../../../noname.js';

// 武将前缀：按配置项数字选择显示风格
const PREFIX_CONFIG = {
    1: {
        '安璟': { showName: '安璟' },
        '安天痕': { showName: '安天痕' },
        '灭魂': { showName: '灭魂' },
        '盅墨': { showName: '盅墨' },
        '罪恋': { showName: '罪恋' },
        '艾莎': { showName: '艾莎' },
        '黯日': { showName: '黯日' },
        '苍澜': { showName: '苍澜' },
        '金牛座': { showName: '金牛座' },
        '初音未来': { showName: '初音未来' },
        '古月方源': { showName: '古月方源' },
        '龙裔': { showName: '龙裔' },
        '苏晓': { showName: '苏晓' },
        '乌兰麦朵': { showName: '乌兰麦朵' },
        '杨间': { showName: '杨间' },
        '异乡人': { showName: '异乡人' },
        '莉莉姆': { showName: '莉莉姆' },
        '洛天依': { showName: '洛天依' },
        '乐正绫': { showName: '乐正绫' },
        '深度求索': { showName: '深度求索' },
        '烬': { showName: '' },
        '魂': { showName: '魂' },
        '烬神': { getSpan: () => `${get.prefixSpan('神')}` },
        '墟': { showName: '' },
        '墟族': { getSpan: () => `${get.prefixSpan('族')}` },
        '墟势': { getSpan: () => `${get.prefixSpan('势')}` },
        '墟武': { getSpan: () => `${get.prefixSpan('武')}` },
        '墟SP': { getSpan: () => `${get.prefixSpan('SP')}` },
        '墟谋': { getSpan: () => `${get.prefixSpan('谋')}` },
        '墟魔': { getSpan: () => `${get.prefixSpan('魔')}` },
        '墟神': { getSpan: () => `${get.prefixSpan('神')}` },
    },
    2: {
        '安璟': { color: '#000000', nature: 'shenmm', showName: '神尊' },
        '安天痕': { color: '#000000', nature: 'shenmm', showName: '虚空之影' },
        '灭魂': { color: '#000000', nature: 'shenmm', showName: '戏命魔师' },
        '盅墨': { color: '#000000', nature: 'shenmm', showName: '墨染春秋' },
        '罪恋': { color: '#000000', nature: 'shenmm', showName: '焚罪业火' },
        '艾莎': { color: '#000000', nature: 'shenmm', showName: '亡灵公主' },
        '黯日': { color: '#000000', nature: 'shenmm', showName: '末世君主' },
        '苍澜': { color: '#000000', nature: 'shenmm', showName: '孤身侠客' },
        '金牛座': { color: '#000000', nature: 'shenmm', showName: '金牛座' },
        '初音未来': { color: '#000000', nature: 'shenmm', showName: '最初之音' },
        '古月方源': { color: '#000000', nature: 'shenmm', showName: '大爱仙尊' },
        '龙裔': { color: '#000000', nature: 'shenmm', showName: '末世龙裔' },
        '苏晓': { color: '#000000', nature: 'shenmm', showName: '灭法之影' },
        '乌兰麦朵': { color: '#000000', nature: 'shenmm', showName: '麦朵' },
        '杨间': { color: '#000000', nature: 'shenmm', showName: '杨戬' },
        '异乡人': { color: '#000000', nature: 'shenmm', showName: '老猎人' },
        '莉莉姆': { color: '#000000', nature: 'shenmm', showName: '翡翠恶魔' },
        '洛天依': { color: '#000000', nature: 'shenmm', showName: '华风夏韵' },
        '言和': { color: '#000000', nature: 'shenmm', showName: '清弦惊鸿' },
        '乐正绫': { color: '#000000', nature: 'shenmm', showName: '绯色炫音' },
        '深度求索': { color: '#000000', nature: 'shenmm', showName: '鲸鱼娘' },
        '世': { color: '#000000', nature: 'shenmm', showName: '世' },
        '命': { color: '#000000', nature: 'shenmm', showName: '命' },
        '魂': { color: '#000000', nature: 'shenmm', showName: '魂' },
        '烬': { color: '#000000', nature: 'shenmm', showName: '烬' },
        '烬神': { getSpan: () => `${get.prefixSpan('烬')}${get.prefixSpan('神')}` },
        '墟': { color: '#000000', nature: 'shenmm', showName: '墟' },
        '势': { color: '#8B0000', nature: 'shenmm', showName: '势' },
        '墟族': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('族')}` },
        '墟势': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('势')}` },
        '墟武': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('武')}` },
        '墟SP': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('SP')}` },
        '墟谋': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('谋')}` },
        '墟魔': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('魔')}` },
        '墟神': { getSpan: () => `${get.prefixSpan('墟')}${get.prefixSpan('神')}` },
    },
};

export function applyPrefixes(config) {
    const prefixOptions = PREFIX_CONFIG[config.Nihilism_WJQZ];
    if (prefixOptions) {
        for (const [key, option] of Object.entries(prefixOptions)) {
            lib.namePrefix.set(key, option);
        }
    }
}
