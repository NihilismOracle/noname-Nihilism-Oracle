import { lib, game, get, ui, _status } from '../../../../noname.js';
import { recordMatch } from './records.js';

export const aiKey = 'extension_诸神寰宇_aiBans';

export async function openTools(tab = 'search') {
    try {
        const { openPanel } = await import('./panel.js');
        openPanel(tab);
    } catch (error) {
        console.error('诸神工具加载失败', error);
        alert('工具加载失败，请检查扩展文件。' + error.message);
    }
}

// 普通身份、斗地主在 chooseCharacter 事件的同步 ai 回调内确定具体武将。
// 只过滤本次电脑候选，不在 gameStart 重新初始化角色，也不改玩家点将池。
function filterAI(event, banned) {
    const choose = event.ai;
    event.ai = function (player, list, lords, back) {
        if (player === game.me || player.isOnline2?.() || _status.connectMode || _status.brawl || !Array.isArray(list)) {
            return choose.apply(this, arguments);
        }
        const variants = new Map();
        function allowed(id) {
            const family = lib.characterReplace[id];
            if (!family?.length) return !banned.has(id);
            const usable = family.filter(name => !banned.has(name));
            if (usable.length && usable.length !== family.length) variants.set(id, usable);
            return usable.length > 0;
        }
        const candidates = list.filter(allowed);
        const leaders = lords?.filter(allowed);
        const needed = get.config('double_character') ? 2 : 1;
        // 分给电脑的几张牌均被禁用时，从剩余将池补足，原来未选中的牌交还将池。
        if (back && candidates.length < needed) {
            for (const id of back) {
                if (allowed(id) && !candidates.includes(id)) candidates.push(id);
                if (candidates.length >= needed) break;
            }
        }
        if (candidates.length < needed) return choose.apply(this, arguments);
        const saved = new Map();
        try {
            // 原回调按同名组随机选版本，只在这个同步调用期间屏蔽禁用版本。
            for (const [id, usable] of variants) {
                saved.set(id, lib.characterReplace[id]);
                lib.characterReplace[id] = usable;
            }
            const result = choose.call(this, player, candidates, leaders, null);
            if (back) {
                back.push(...list);
                for (const id of [player.name1, player.name2]) {
                    if (id) back.remove(get.sourceCharacter(id));
                }
            }
            return result;
        } finally {
            for (const [id, family] of saved) lib.characterReplace[id] = family;
        }
    };
}

let installed = false;
export function installTools() {
    if (installed) return;
    installed = true;
    lib.onover.push(result => {
        try { recordMatch(result); }
        catch (error) { console.error('诸神寰宇战绩保存失败', error); }
    });
    if (lib.config.extension_诸神寰宇_toolButton !== false) {
        ui.create.system('诸神工具', () => openTools());
    }
    if (!lib.config[aiKey]?.length || !['identity', 'doudizhu'].includes(get.mode()) || _status.connectMode) return;
    const start = game.chooseCharacter;
    if (typeof start !== 'function') return;
    game.chooseCharacter = function (...args) {
        const parent = _status.eventManager.getStartedEvent();
        const count = parent?.next.length ?? 0;
        const result = start.apply(this, args);
        const event = parent?.next.slice(count).find(item => item.name === 'chooseCharacter');
        if (typeof event?.ai === 'function') filterAI(event, new Set(lib.config[aiKey]));
        return result;
    };
}
