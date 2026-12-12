/**
 * 诸神寰宇 · 门阀士族（zshymfsz）武将包入口
 * 包注册、武将名前缀补全、扩展配置项初始化；
 * 武将数据在 character.js，技能在 skill.js，翻译在 translate.js。
 */
import { lib, game, ui, get, ai, _status } from '../../../../noname.js'
import { characters } from './character.js'
import { characterSort, characterSortTranslate } from './sort.js'
import characterTitle from './characterTitle.js'
import dynamicTranslate from './dynamicTranslate.js'
import characterIntro from './intro.js'
import characterReplace from '../characterReplace.js'
import characterSubstitute from './characterSubstitute.js'
import card from './card.js'
import skill from '../zshyjmgy/skill.js'
import skill_AB from '../zshygxzd/skill.js'
import skill_AC from '../zshyshzl/skill.js'
import skill_AD from '../zshyyjcm/skill.js'
import skill_AE from '../zshywdwb/skill.js'
import skill_AF from './skill.js'
import translate from './translate.js'
import voice from './voice.js'
import pinyins from './pinyins.js'

game.import('character', function () {
    const zshy_MFSZ = {
        name: 'zshy_MFSZ',
        connect: false,
        character: characters,
        characterSort: {
            zshy_MFSZ: { ...characterSort },
        },
        characterTitle: characterTitle,
        dynamicTranslate: dynamicTranslate,
        characterIntro: characterIntro,
        characterReplace: characterReplace,
        characterSubstitute: characterSubstitute,
        card: card,
        skill: { ...skill, ...skill_AB, ...skill_AC, ...skill_AD, ...skill_AE, ...skill_AF },
        translate: { ...translate, ...voice, ...characterSortTranslate },
        pinyins: pinyins,
    };
    for (const name in zshy_MFSZ.character) {
        if (zshy_MFSZ.translate[name]) {
            if (zshy_MFSZ.translate[name].indexOf('墟') === 0) zshy_MFSZ.translate[name + '_prefix'] = '墟';
            if (zshy_MFSZ.translate[name].indexOf('墟族') === 0) zshy_MFSZ.translate[name + '_prefix'] = '墟族';
        };
    };
    if (!lib.config.zshy_MFSZ) {
        game.saveConfig('characters', lib.config.characters.concat('zshy_MFSZ')),
            game.saveConfig('zshy_MFSZ', true);
    };
    lib.translate['zshy_MFSZ_character_config'] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>门阀士族</font></span>`;
    return zshy_MFSZ;
})
