/**
 * 武将包包装模式：双包 / 多包。
 *
 * 双包模式下，扩展的 zshy_ 前缀武将包（STANDALONE_PACKS 除外）合并为「烬灭归墟」一个包，
 * 「诸神寰宇」(Nihilism) 保持独立；本体武将包与其他扩展的武将包不受影响。
 *
 * 合并只发生在显示层：包级启用仍由 lib.config.characters 控制，小分包/单武将禁用仍由
 * lib.config[模式 + '_banned'] 控制，因此多包模式的设置会完整继承到双包模式，切回多包后也一致。
 *
 * 以后新增武将包：在 precontent.js 的期望位置 import，包名以 zshy_ 开头即会自动并入
 * （import 位置决定它在烬灭归墟里的小分包顺序）；若要独立显示，把包名加入 STANDALONE_PACKS。
 */
import { lib, game } from '../../../../noname.js';

export const MERGED_PACK_NAME = '烬灭归墟';
const PACK_PREFIX = 'zshy_';
const STANDALONE_PACKS = new Set(['Nihilism']);
const MERGED_CONFIG_STYLE = '<span style="font-family:xinwei;" data-nature="shenmm"><font color="#000000">烬灭归墟</font></span>';

let mergedPacks = [];
let saveConfigHooked = false;
let lastCharacters = null;
// 合并前的「武将 id → 原包名」，供 bodyReference 等按原包归属工作的模块使用。
const ORIGINAL_PACK_OF = new Map();

function sameList(a, b) {
    return a.length === b.length && a.every((value, index) => value === b[index]);
}

/** 武将合并前的原包名；多包模式或未参与合并时返回 undefined。 */
export function getOriginalPack(id) {
    return ORIGINAL_PACK_OF.get(id);
}

/** 双包模式是否启用（配置项 extension_诸神寰宇_BZMS === '1'）。 */
export function isDualPackMode() {
    return String(lib.config.extension_诸神寰宇_BZMS ?? '2') === '1';
}

/**
 * 收集需要并入烬灭归墟的包：zshy_ 前缀、非独立、非本体。
 * 返回顺序即 lib.characterPack 的注册顺序（= precontent.js 的 import 顺序）。
 */
export function collectMergePacks() {
    return Object.keys(lib.characterPack).filter((name) => {
        if (name === MERGED_PACK_NAME || STANDALONE_PACKS.has(name)) return false;
        if (!name.startsWith(PACK_PREFIX)) return false;
        // 本体包已在 lib.config.all.characters 中登记，扩展包不会出现在那里。
        if (lib.config.all.characters.includes(name)) return false;
        return true;
    });
}

/**
 * 合并包视图。必须在全部武将包加载完成、武将包菜单创建之前调用（即扩展 content 阶段），
 * 此时 lib.characterPack 已完整，而菜单尚未渲染。
 */
export function applyPackMode() {
    if (!isDualPackMode()) return;
    mergedPacks = collectMergePacks();
    if (!mergedPacks.length) return;

    // 按包注册顺序拼接武将与小分包，小分包键序即合并后的显示顺序。
    const character = {};
    const characterSort = {};
    for (const pack of mergedPacks) {
        const packCharacters = lib.characterPack[pack] || {};
        for (const id of Object.keys(packCharacters)) {
            if (!ORIGINAL_PACK_OF.has(id)) ORIGINAL_PACK_OF.set(id, pack);
        }
        Object.assign(character, packCharacters);
        Object.assign(characterSort, lib.characterSort[pack] || {});
    }
    lib.characterPack[MERGED_PACK_NAME] = character;
    lib.characterSort[MERGED_PACK_NAME] = characterSort;
    lib.translate[MERGED_PACK_NAME + '_character_config'] = MERGED_CONFIG_STYLE;
    for (const pack of mergedPacks) {
        delete lib.characterPack[pack];
        delete lib.characterSort[pack];
    }

    // 菜单勾选状态：任一原包启用即视为烬灭归墟开启；持久化仍只保存原包名。
    if (!lib.config.characters.includes(MERGED_PACK_NAME) && mergedPacks.some((pack) => lib.config.characters.includes(pack))) {
        lib.config.characters = lib.config.characters.concat(MERGED_PACK_NAME);
    }
    lastCharacters = lib.config.characters.slice();
    installSaveConfigHook();
}

/**
 * 拦截武将包列表保存：把「烬灭归墟」的勾选/取消翻译成全部原包的启用/禁用，
 * 持久化时去掉虚拟包名，保证重启后仍按原包加载。
 * 只有「全部关闭」「恢复默认」这类全局操作才移除原包，避免误伤其他扩展的保存。
 */
function installSaveConfigHook() {
    if (saveConfigHooked) return;
    saveConfigHooked = true;
    const originalSaveConfig = game.saveConfig;
    game.saveConfig = function (key, value, local, callback) {
        if (key !== 'characters' || local || !Array.isArray(value) || !mergedPacks.length) {
            return originalSaveConfig.call(game, key, value, local, callback);
        }
        const want = value.includes(MERGED_PACK_NAME);
        const base = value.filter((name) => name !== MERGED_PACK_NAME);
        const prev = Array.isArray(lastCharacters) ? lastCharacters : [];
        // 菜单「关闭烬灭归墟」：value 恰好是上次保存值去掉虚拟包名，其余内容不变。
        const turnedOff = !want && prev.includes(MERGED_PACK_NAME) && sameList(value, prev.filter((name) => name !== MERGED_PACK_NAME));
        const isAllOff = value.length === 0;
        const isDefault = Array.isArray(lib.config.defaultcharacters) && sameList(value, lib.config.defaultcharacters);
        // 「全部开启」只提交菜单中可见的包名，不含已经合并的原包名。
        const turnedOn = want && !prev.includes(MERGED_PACK_NAME);
        const allOn = want && !mergedPacks.some(pack => base.includes(pack)) &&
            Object.keys(lib.characterPack).every(pack => pack.startsWith('mode_') || value.includes(pack));
        if (turnedOn || allOn) {
            for (const pack of mergedPacks) {
                if (!base.includes(pack)) base.push(pack);
            }
        } else if (turnedOff || isAllOff || isDefault) {
            for (const pack of mergedPacks) {
                const index = base.indexOf(pack);
                if (index >= 0) base.splice(index, 1);
            }
        } else if (!mergedPacks.some(pack => base.includes(pack))) {
            // 其他菜单只提交可见包时，沿用原来的子包选择。
            for (const pack of mergedPacks) {
                if (prev.includes(pack)) base.push(pack);
            }
        }
        originalSaveConfig.call(game, key, base, local, callback);
        const enabled = mergedPacks.some(pack => base.includes(pack));
        lib.config.characters = enabled ? base.concat(MERGED_PACK_NAME) : base;
        lastCharacters = lib.config.characters.slice();
    };
}
