/**
 * 诸神寰宇 · 始计篇（zshysjp）武将包入口
 * 包注册、武将名前缀补全、扩展配置项初始化；
 * 武将数据在 character.js，技能定义沿用 zshygxzd/skill.js，翻译在 translate.js。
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
import skill_AF from '../zshymfsz/skill.js'
import skill_ccxh from '../zshyccxh/skill.js'
import translate from './translate.js'
import voice from './voice.js'
import pinyins from './pinyins.js'
import skill_sjp from './skill.js'

game.import('character', function () {
    const zshy_SJP = {
        name: 'zshy_SJP',
        connect: false,
        character: characters,
        characterSort: {
            zshy_SJP: { ...characterSort },
        },
        characterTitle: characterTitle,
        dynamicTranslate: dynamicTranslate,
        characterIntro: characterIntro,
        characterReplace: characterReplace,
        characterSubstitute: characterSubstitute,
        card: card,
        skill: { ...skill, ...skill_AB, ...skill_AC, ...skill_AD, ...skill_AE, ...skill_AF, ...skill_ccxh, ...skill_sjp },
        translate: { ...translate, ...voice, ...characterSortTranslate },
        pinyins: pinyins,
    };
    for (const name in zshy_SJP.character) {
        if (zshy_SJP.translate[name]) {
            if (zshy_SJP.translate[name].indexOf('墟') === 0) zshy_SJP.translate[name + '_prefix'] = '墟';
            if (zshy_SJP.translate[name].indexOf('墟神') === 0) zshy_SJP.translate[name + '_prefix'] = '墟神';
        };
    };
    if (!lib.config.zshy_SJP) {
        game.saveConfig('characters', lib.config.characters.concat('zshy_SJP')),
            game.saveConfig('zshy_SJP', true);
    };
    lib.translate['zshy_SJP_character_config'] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>始计篇</font></span>`;
    return zshy_SJP;
})