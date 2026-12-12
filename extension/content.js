import { lib, game } from '../../../noname.js';
import { rank, registerRanks } from '../character/rank.js';
import { applyBodyReference } from './packs/bodyReference.js';
import { applyPackMode } from './packs/packMode.js';
import { installGameplay } from './rules/gameplay.js';
import { installBackgrounds } from './ui/backgrounds.js';
import { applyPrefixes } from './ui/prefixes.js';
import { applySkillScroll } from './ui/skillScroll.js';
import { applyDecadePrefixMarks } from './ui/decadePrefix.js';
import { addCharacterFilter, byPrefix, byRank } from './utils.js';

export async function content(config, pack) {
    // 武将包包装模式：双包模式下把扩展武将包合并为「烬灭归墟」，须在菜单创建前执行。
    applyPackMode();

    // 墟系列武将的本体素材引用：扩展读不到对应素材时按名字+同名武将包回退到本体（详见 bodyReference.js）。
    try {
        await applyBodyReference();
    } catch (error) {
        console.error('诸神寰宇：本体素材引用失败', error);
    }

    // 查询、选将和按品质抽取均使用同一份评级。
    registerRanks(lib.rank.rarity);

    // 远古遗神始终仅点将可选，其余类别按保存的设置过滤。
    addCharacterFilter(byPrefix('Nihilism_AAAA'));
    addCharacterFilter(byPrefix('zshy_AAAA'));

    // 武将仅点将可选设置
    if (config.JXZSHY) addCharacterFilter(byPrefix('zshy_AAA')); // 禁用诸神寰宇
    if (config.JXGYCH) addCharacterFilter(byPrefix('zshy_AAYA')); // 禁用烬系武将
    if (config.JXSGCS) addCharacterFilter(byRank(rank.SSS)); // 禁用三国传说
    if (config.JXSGSS) addCharacterFilter(byRank(rank.SS)); // 禁用三国史诗
    if (config.JXSGXY) addCharacterFilter(byRank(rank.S)); // 禁用三国精品
    if (config.JXSGJP) addCharacterFilter(byRank(rank.A)); // 禁用三国平凡

    applyPrefixes(config);
    installBackgrounds();
    installGameplay(config);

    // 技能按钮滑动：十周年UI 各风格技能栏限高可滑（默认开启，开关在扩展设置里）
    game.zshyApplySkillScroll = applySkillScroll;
    applySkillScroll(config.JNDD);

    // 十周年UI 联动：武将前缀角标（墟SP/墟神/墟族/墟武/墟势/烬神/魂/墟谋/墟魔，仅「十周年」风格显示；开关在扩展设置里）
    game.zshyApplyDecadePrefixMarks = applyDecadePrefixMarks;
    applyDecadePrefixMarks(config.QZJB !== false);
}
