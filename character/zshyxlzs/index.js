/**
 * 诸神寰宇 · 系列专属（zshyxlzs）武将包入口
 * 按本体 sp2 分包组织；包注册、武将名前缀补全、扩展配置项初始化；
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
import skill_ydb from '../zshyydb/skill.js'
import skill_xlzs from './skill.js'
import translate from './translate.js'
import voice from './voice.js'
import pinyins from './pinyins.js'

game.import('character', function () {
    const zshy_XLZS = {
        name: 'zshy_XLZS',
        connect: false,
        character: characters,
        characterSort: {
            zshy_XLZS: { ...characterSort },
        },
        characterTitle: characterTitle,
        dynamicTranslate: dynamicTranslate,
        characterIntro: characterIntro,
        characterReplace: characterReplace,
        characterSubstitute: characterSubstitute,
        card: card,
        skill: { ...skill, ...skill_AB, ...skill_AC, ...skill_AD, ...skill_AE, ...skill_AF, ...skill_AG, ...skill_ccxh, ...skill_ydb, ...skill_xlzs },
        translate: { ...translate, ...voice, ...characterSortTranslate },
        pinyins: pinyins,
    };
    for (const name in zshy_XLZS.character) {
        if (zshy_XLZS.translate[name]) {
            if (zshy_XLZS.translate[name].indexOf('墟') === 0) zshy_XLZS.translate[name + '_prefix'] = '墟';
        };
        const dieAudioPath = `die:ext:诸神寰宇/audio/character/${name}.mp3`;
        const imagesPath_png = `ext:诸神寰宇/image/character/zshy_XLZS/${name}.jpg`;
        const _zch = zshy_XLZS.character[name];
        if (Array.isArray(_zch)) (_zch[4] = _zch[4] || []).push(dieAudioPath, imagesPath_png);
        else if (_zch) {
            (_zch.dieAudios = _zch.dieAudios || []).push(dieAudioPath.slice(4));
            (_zch.trashBin = _zch.trashBin || []).push(imagesPath_png);
        }
    };
    if (!lib.config.zshy_XLZS) {
        game.saveConfig('characters', lib.config.characters.concat('zshy_XLZS')),
            game.saveConfig('zshy_XLZS', true);
    };
    lib.translate['zshy_XLZS_character_config'] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>系列专属</font></span>`;
    return zshy_XLZS;
})
