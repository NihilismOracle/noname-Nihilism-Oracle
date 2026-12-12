import { game, lib, get } from '../../../../noname.js';

/**
 * 十周年UI 前缀角标联动。
 *
 * 十周年UI 只在「十周年」风格下给武将卡左侧画角标，画之前先读
 * lib.translate[武将id + '_prefix'] 的文本，再到它自己的前缀表里查样式名：
 *   window.decadeModule.prefixMark.registerPrefix(前缀文本, 样式名)
 * 样式名对应它内置的 CSS 类 .{样式名}-mark，图片在 extension/十周年UI/image/ui/mark/。
 * 本扩展只做「登记」与运行时包装，不修改十周年UI 与本体的任何文件，也不新增素材。
 *
 * 注册与包装时机放在 content 阶段：window.decadeModule 是十周年UI 在它自己的
 * precontent 末尾创建的，而各扩展的 precontent 按导入顺序执行，写在
 * 诸神寰宇的 precontent 里可能早于十周年UI 而拿不到接口；content 阶段
 * 晚于全部 precontent、早于开局，是唯一不受扩展排序影响的落点。
 *
 * 为什么还要包装 showPrefixMark（2026-12-10 修复）：
 * 十周年UI 画完角标会顺手把名字文本改成 get.rawName(名字)，也就是「去掉整个前缀」的名字。
 * 旧实现关闭开关时只把前缀改登记到隐藏样式并 CSS 隐藏角标，没有撤销这一步，
 * 于是「关掉开关 → 没有角标、名字也没了前缀」；而且它挂在 showCharacterEnd 上，每局都会重跑。
 * 现在改成包装它公开的 showPrefixMark：
 *   开关关闭 → 本扩展前缀直接短路（不画角标、不动名字）；
 *   开关开启 → 照常画角标，再把名字改写成「系列字 + 去前缀名」，系列字（墟 / 烬）走
 *              get.prefixSpan，显示与否跟随「武将前缀」的隐藏/高亮设置，
 *              版本字（神 / SP / 族 / 武 / 势 / 谋 / 魔）由角标表示。
 * 「魂」不保留系列字：hun 角标本身就表示魂，名字再写一遍会重复。
 *
 * 关闭不依赖 CSS：包装里直接短路，因此旧版的隐藏样式 zshyoff 兜底已移除。
 */
const DECADE_UI = '十周年UI';

/**
 * 前缀文本 → 十周年UI 角标样式名。
 * 样式全部复用十周年UI 内置角标（sp/shen/clan/wu/pot/sb/dm/hun），无需扩展自带图片。
 * 墟谋、墟魔目前没有武将使用，先登记，后续出现「墟谋X」「墟魔X」时自动生效。
 */
const PREFIX_MARK_STYLES = {
    '墟SP': 'sp',
    '墟神': 'shen',
    '墟族': 'clan',
    '墟武': 'wu',
    '墟势': 'pot',
    '烬神': 'shen',
    '魂': 'hun',
    '墟谋': 'sb',
    '墟魔': 'dm',
};

/** 名字里保留的系列字：前缀首字是它们的，角标只表示版本，系列由文字表示。 */
const SERIES_CHARS = ['墟', '烬'];

/** 开关状态：true=显示角标（名字保留系列字）；false=完全不干预名字与角标。 */
let markEnabled = true;

/** 取十周年UI 的前缀角标接口；未安装、未启用或未初始化时返回 null。 */
function getPrefixMark() {
    const decadeModule = typeof window !== 'undefined' ? window.decadeModule : null;
    const prefixMark = decadeModule && decadeModule.prefixMark;
    if (!prefixMark || typeof prefixMark.registerPrefix !== 'function') return null;
    return prefixMark;
}

/** 当前场上玩家（含已阵亡），去重。 */
function getPlayers() {
    const players = [];
    const seen = new Set();
    const push = (player) => {
        if (!player || seen.has(player)) return;
        seen.add(player);
        players.push(player);
    };
    if (Array.isArray(game.players)) game.players.forEach(push);
    if (Array.isArray(game.dead)) game.dead.forEach(push);
    return players;
}

function translatePrefix(name) {
    if (!name || !lib || !lib.translate) return null;
    const prefix = lib.translate[`${name}_prefix`];
    return typeof prefix === 'string' && prefix ? prefix : null;
}

function isOurPrefix(prefix) {
    return prefix !== null && Object.prototype.hasOwnProperty.call(PREFIX_MARK_STYLES, prefix);
}

/** 本扩展前缀对应的角标样式名；不是本扩展前缀时为 null。 */
function markStyle(prefix) {
    return isOurPrefix(prefix) ? PREFIX_MARK_STYLES[prefix] : null;
}

/** 前缀首字若属于系列字（墟 / 烬）则返回它，否则 null。 */
function seriesChar(prefix) {
    if (typeof prefix !== 'string' || !prefix) return null;
    const head = prefix[0];
    return SERIES_CHARS.indexOf(head) >= 0 ? head : null;
}

/** 当前玩家显示的是不是这名武将（双将时只看主将位置，与十周年UI 的判断一致）。 */
function isDisplayedName(player, name) {
    return Boolean(player) && name === (player.name1 || player.name);
}

/** 国战暗置时不能动名字，否则会泄露真实武将名。 */
function isHidden(player) {
    return Boolean(player) && typeof player.isUnseen === 'function' && player.isUnseen(0);
}

/** 移除本扩展前缀对应的角标元素（十周年UI 把元素挂在 player[`${样式}Mark`] 上）。 */
function removeMark(player, style) {
    if (!player || !style) return;
    const node = player[`${style}Mark`];
    if (node && typeof node.remove === 'function') node.remove();
    delete player[`${style}Mark`];
}

/** 名字还原成「没开角标」时的渲染：完整前缀，隐藏/高亮跟随「武将前缀」设置。 */
function restoreName(player, name) {
    const node = player && player.node && player.node.name;
    if (!node || typeof get.slimName !== 'function') return;
    const html = get.slimName(name);
    if (html) node.innerHTML = html;
}

/** 画了角标之后的名字：系列字（墟 / 烬）+ 去掉整个前缀的武将名。 */
function restoreSeriesName(player, name, prefix) {
    const node = player && player.node && player.node.name;
    if (!node) return;
    let core = typeof get.rawName === 'function' ? get.rawName(name) : '';
    if (!core) return;
    if (typeof get.verticalStr === 'function') core = get.verticalStr(core, true);
    const series = seriesChar(prefix);
    const seriesSpan = series && typeof get.prefixSpan === 'function' ? get.prefixSpan(series, name) : '';
    node.innerHTML = `${seriesSpan}<span>${core}</span>`;
}

/**
 * 包装十周年UI 的 showPrefixMark（幂等）。
 * 只在本扩展前缀上动手，其他前缀原样透传给原函数，行为完全不改。
 */
function installShowPrefixMarkPatch() {
    const prefixMark = getPrefixMark();
    if (!prefixMark || prefixMark.zshyShowPatched) return prefixMark;
    const original = prefixMark.showPrefixMark;
    if (typeof original !== 'function') return prefixMark;
    prefixMark.showPrefixMark = function zshyShowPrefixMark(name, player, ...rest) {
        const style = markStyle(translatePrefix(name));
        if (!style) return original.call(this, name, player, ...rest);
        if (!markEnabled) {
            // 关闭：不画角标、不改名字；顺手清掉可能残留的角标元素
            if (isDisplayedName(player, name)) removeMark(player, style);
            return undefined;
        }
        const result = original.call(this, name, player, ...rest);
        // 角标画出来了才改名字，避免国战暗置、非主将位置等原函数提前返回的情况
        if (isDisplayedName(player, name) && player[`${style}Mark`]) {
            restoreSeriesName(player, name, translatePrefix(name));
        }
        return result;
    };
    prefixMark.zshyShowPatched = true;
    return prefixMark;
}

/** 把 9 个前缀登记到十周年UI 的角标表；返回登记成功的前缀列表。 */
function registerPrefixes() {
    const prefixMark = getPrefixMark();
    if (!prefixMark) return [];
    const registered = [];
    for (const [prefix, style] of Object.entries(PREFIX_MARK_STYLES)) {
        try {
            if (prefixMark.registerPrefix(prefix, style)) registered.push(prefix);
        } catch (error) {
            console.error(`诸神寰宇：注册十周年UI 前缀角标「${prefix}」失败`, error);
        }
    }
    return registered;
}

/**
 * 开关：登记并同步本扩展的武将前缀角标。
 * @param {boolean} enabled true=显示角标（名字保留墟 / 烬 系列字）；false=不画角标、名字恢复原样
 * @returns {string[]} 本次登记成功的前缀列表；未安装/未启用十周年UI 时为空数组
 */
export function applyDecadePrefixMarks(enabled = true) {
    markEnabled = enabled !== false;
    if (typeof game.hasExtension !== 'function' || !game.hasExtension(DECADE_UI)) return [];
    const prefixMark = installShowPrefixMarkPatch();
    if (!prefixMark) return [];
    const registered = registerPrefixes();
    for (const player of getPlayers()) {
        const name = player.name1 || player.name;
        const prefix = translatePrefix(name);
        const style = markStyle(prefix);
        if (!style) continue;
        if (markEnabled) {
            if (isHidden(player)) continue;
            try {
                prefixMark.showPrefixMark(name, player, true);
            } catch (error) {
                console.error('诸神寰宇：补画十周年UI 前缀角标失败', error);
            }
        } else {
            removeMark(player, style);
            if (!isHidden(player)) restoreName(player, name);
        }
    }
    return registered;
}
