// 诸神寰宇 · 跨武将包共用工具函数（2026-12-11 用户定：通用工具写在一个位置）
// 分类：① 对局与玩家（全局统计/操作者/目标条件）；② 武将牌数据（flag/技能列表）；③ 武将组专用（deepseekTools）。
// 约定：只放与对局状态/引擎交互的工具，不放具体技能规则；各包按相对路径引用本文件（如 character/Nihilism/skill.js 写作 '../../extension/utils.js'）。
import { lib, ui, game, get, ai, _status } from '../../../noname.js';

// ========== ① 对局与玩家 ==========

// 全场（未离场）手牌数最大值；口径同 game.countPlayer，跳过已离场角色
export function maxHandcardCount() {
    return game.players.reduce((max, current) => current.isOut() ? max : Math.max(max, current.countCards('h')), 0);
}

// 全场（未离场）体力最大值
export function maxHpValue() {
    return game.players.reduce((max, current) => current.isOut() ? max : Math.max(max, current.hp), 0);
}

// 这次操作是否由人类执行：自己操作（非托管）或同阵营操控；口径同 extension/packs/characterSelection.js
export function isControlledByHuman(player) {
    return (player === game.me && !_status.auto) || (player !== game.me && player.isUnderControl?.(true));
}

// 「弃置手牌数不小于你的角色一张手牌」类技能的目标条件：其他角色、有手牌、手牌数不少于你
export function isHandcardNotFewerTarget(player, target) {
    return target != player && target.countCards('h') >= player.countCards('h') && target.countCards('h') > 0;
}

// ========== ② 武将牌数据 ==========

// 新版引擎的 lib.character[i] 是 Character 对象（没有数组下标 4），旧版是六段数组；
// Character 的 [4] 是 Proxy getter，每读一次都要重建整个 trash 数组，遍历时绝不能反复读。
export function characterFlags(character) {
    if (!character) return [];
    if (Array.isArray(character)) return character[4] || [];
    const flags = [];
    if (character.isBoss) flags.push('boss');
    if (character.isMinskin) flags.push('minskin');
    if (character.isHiddenBoss) flags.push('hiddenboss');
    if (character.isHiddenInStoneMode) flags.push('stonehidden');
    if (character.isAiForbidden) flags.push('Unaffected');
    if (character.isUnseen) flags.push('unseen');
    if (character.isBossAllowed) flags.push('bossallowed');
    return flags;
}

// 选将/预告池是否跳过该武将牌：Boss、小皮肤、隐藏 Boss、禁用 AI、国战隐藏
export function shouldSkipCharacter(character) {
    const flags = characterFlags(character);
    return ['boss', 'minskin', 'hiddenboss', 'Unaffected', 'stonehidden'].some(flag => flags.includes(flag));
}

// 武将牌技能列表：兼容对象式（Character.skills）与旧版六段数组（[3]）
export function characterSkillList(character) {
    if (!character) return [];
    if (Array.isArray(character)) return character[3] || [];
    return character.skills || [];
}

// ========== ③ 武将组专用 ==========

// 深度求索（zshy_AAAFdeepseek）武将共用工具：阴阳形态、〖索答〗「浪」计数与形态立绘切换
export const deepseekTools = (() => {
    const isYin = player => Boolean(player.storage.zshy_DS_yin);
    const lang = player => player.countMark('zshy_DSsuoda_lang');
    const addLang = async (player, num) => {
        const cap = player.hasSkill('zshy_DSwuxiang') ? Infinity : 5;
        const add = Math.max(0, Math.min(num, cap - lang(player)));
        //累计数按名义获得计：上限5枚时溢出的部分也算进「累计获得」，否则觉醒条件「累计10枚」永远达不到
        player.storage.zshy_DS_langTotal = (player.storage.zshy_DS_langTotal || 0) + num;
        if (add <= 0) return 0;
        await player.addMark('zshy_DSsuoda_lang', add);
        return add;
    };
    const skinYin = 'zshy_AAAFdeepseek_yin';
    //形态立绘：写法同本体刘协曹节——changeSkin 切替身，切回原形态就传基准 id
    const syncSkin = (player, yin) => {
        player.changeSkin({ characterName: 'zshy_AAAFdeepseek' }, yin ? skinYin : 'zshy_AAAFdeepseek');
    };
    const switchTo = (player, yin) => {
        if (Boolean(player.storage.zshy_DS_yin) === yin) return false;
        player.storage.zshy_DS_yin = yin;
        player.storage.zshy_DS_switchTotal = (player.storage.zshy_DS_switchTotal || 0) + 1;
        //阴阳图标挂在〖归流〗上：翻转归流自己的转换状态，十周年UI 据此把徽标切阴/阳
        if (player.hasSkill('zshy_DSguiliu') && Boolean(player.storage.zshy_DSguiliu) !== yin) player.changeZhuanhuanji('zshy_DSguiliu');
        syncSkin(player, yin);
        return true;
    };
    return { isYin, lang, addLang, switchTo, syncSkin };
})();

// ========== ④ content 级 UI/过滤工具（2026-12-11 从 content.js 移入） ==========

// 扩展资源根路径（相对 lib.assetURL）
export const EXT_PATH = 'extension/诸神寰宇/other/';

// 在 lib.filter.characterDisabled 上叠加一层过滤：判定为 true 的武将不可选。
export function addCharacterFilter(isDisabled) {
    const previous = lib.filter.characterDisabled;
    lib.filter.characterDisabled = function (name, ...args) {
        if (lib.character[name] && isDisabled(name)) return true;
        return previous.call(this, name, ...args);
    };
}

// 按武将名前缀过滤
export const byPrefix = (prefix) => (name) => name.startsWith(prefix);

// 按评级稀有度过滤（只针对三国传说系列 zshy_AAZZ）
export function byRank(ids) {
    const disabled = new Set(ids.filter((name) => name.startsWith('zshy_AAZZ')));
    return (name) => disabled.has(name);
}

// 应用卡面/武将背景：移除旧样式后按当前配置重建
export function applyBackgroundStyle(cacheKey, selector, item, folder) {
    if (lib[cacheKey]) {
        lib[cacheKey].remove();
        delete lib[cacheKey];
    }
    if (!item || item === '默认') return;
    const style = document.createElement('style');
    style.innerHTML = `${selector}{background:url('${lib.assetURL}${EXT_PATH}Picture/${folder}/${item}.jpg');background-size:100% 100% !important;}`;
    document.head.appendChild(style);
    lib[cacheKey] = style;
}

// 供外部扩展注入游戏上下文的旧入口（保留同名别名）
export const exposeContext = (func) => func(lib, game, ui, get, ai, _status);