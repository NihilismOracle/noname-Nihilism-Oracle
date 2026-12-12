/**
 * 诸神寰宇 · 一将成名（zshyyjcm）武将包入口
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
import skill_AD from './skill.js'
import skill_AE from '../zshywdwb/skill.js'
import skill_AF from '../zshymfsz/skill.js'
import translate from './translate.js'
import voice from './voice.js'
import pinyins from './pinyins.js'

game.import('character', function () {
    const zshy_YJCM = {
        name: 'zshy_YJCM',
        connect: false,
        character: characters,
        characterSort: {
            zshy_YJCM: { ...characterSort },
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
    for (const name in zshy_YJCM.character) {
        if (zshy_YJCM.translate[name]) {
            if (zshy_YJCM.translate[name].indexOf('墟') === 0) zshy_YJCM.translate[name + '_prefix'] = '墟';
        };
        const dieAudioPath = `die:ext:诸神寰宇/audio/character/${name}.mp3`;
        const imagesPath_png = `ext:诸神寰宇/image/character/zshy_YJCM/${name}.jpg`;
        const _zch = zshy_YJCM.character[name];
        if (Array.isArray(_zch)) (_zch[4] = _zch[4] || []).push(dieAudioPath, imagesPath_png);
        else if (_zch) {
            (_zch.dieAudios = _zch.dieAudios || []).push(dieAudioPath.slice(4));
            (_zch.trashBin = _zch.trashBin || []).push(imagesPath_png);
        }
    };
    if (!lib.config.zshy_YJCM) {
        game.saveConfig('characters', lib.config.characters.concat('zshy_YJCM')),
            game.saveConfig('zshy_YJCM', true);
    };
    lib.translate['zshy_YJCM_character_config'] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>一将成名</font></span>`;
    return zshy_YJCM;
})
