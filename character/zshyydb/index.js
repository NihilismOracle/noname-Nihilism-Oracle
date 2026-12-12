/**
 * 诸神寰宇 · 移动版（zshyydb）武将包入口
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
import skill_AF from '../zshymfsz/skill.js'
import skill_AG from '../zshysbfm/skill.js'
import skill_ccxh from '../zshyccxh/skill.js'
import skill_ydb from './skill.js'
import translate from './translate.js'
import voice from './voice.js'
import pinyins from './pinyins.js'

game.import('character', function () {
    const zshy_YDB = {
        name: 'zshy_YDB',
        connect: false,
        character: characters,
        characterSort: {
            zshy_YDB: { ...characterSort },
        },
        characterTitle: characterTitle,
        dynamicTranslate: dynamicTranslate,
        characterIntro: characterIntro,
        characterReplace: characterReplace,
        characterSubstitute: characterSubstitute,
        card: card,
        skill: { ...skill, ...skill_AB, ...skill_AC, ...skill_AD, ...skill_AE, ...skill_AF, ...skill_AG, ...skill_ccxh, ...skill_ydb },
        translate: { ...translate, ...voice, ...characterSortTranslate },
        pinyins: pinyins,
    };
    for (const name in zshy_YDB.character) {
        if (zshy_YDB.translate[name]) {
            if (zshy_YDB.translate[name].indexOf('墟') === 0) zshy_YDB.translate[name + '_prefix'] = '墟';
        };
    };
    if (!lib.config.zshy_YDB) {
        game.saveConfig('characters', lib.config.characters.concat('zshy_YDB')),
            game.saveConfig('zshy_YDB', true);
    };
    lib.translate['zshy_YDB_character_config'] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>移动版</font></span>`;
    return zshy_YDB;
})
