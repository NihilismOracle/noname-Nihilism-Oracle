import { lib, game } from '../../../../noname.js';
import { aiKey } from './runtime.js';
import { label, words } from './catalog.js';

const plansKey = 'extension_诸神寰宇_banPlans';
const same = (a, b) => a.size === b.size && [...a].every(id => b.has(id));
function ids(value) {
    if (!Array.isArray(value) || value.some(id => typeof id !== 'string' || !id.trim() || id.length > 256)) {
        throw Error('方案应为武将 ID 数组');
    }
    return new Set(value);
}

function parsePlan(text) {
    // 点绛唇旧版 .js 只接受其导出的单引号数组，不执行文件中的脚本。
    if (/^\[\s*'(?:[^'\\\r\n]*)'(?:\s*,\s*'[^'\\\r\n]+')*\s*\]$/.test(text)) {
        return ids([...text.matchAll(/'([^']+)'/g)].map(match => match[1]));
    }
    return ids(JSON.parse(text));
}

export function showBans(view) {
    const { node, select, button, catalog, modes, bar, list, page, input, note, inspect, portrait } = view;
    const target = select('设置范围', [
        ...modes.map(([id, title]) => [id + '_banned', '单机 · ' + title]),
        ['forbidai_user', '仅点将可用'], [aiKey, '仅禁电脑选用'],
        ...modes.filter(([id]) => lib.mode[id]?.connect)
            .map(([id, title]) => ['connect_' + id + '_banned', '联机 · ' + title]),
    ]);
    const currentMode = lib.config.mode + '_banned';
    if (modes.some(([id]) => id === lib.config.mode)) target.value = currentMode;
    const pack = select('武将包', [['', '全部武将包'], ...catalog.packs]);
    const heroes = [...catalog.heroes.values()].filter(hero => !hero.hidden);
    const groups = [...new Set(heroes.map(h => h.group).filter(Boolean))];
    const group = select('势力', [['', '全部势力'], ...groups.map(id => [id, label(id)])]);
    const state = select('名单筛选', [['', '全部状态'], ['yes', '已列入'], ['no', '未列入']]);
    let key = target.value, saved = ids(lib.config[key] || []), draft = new Set(saved), filtered = [];
    const undoStack = [];
    const undo = button('撤销', () => {
        draft = undoStack.pop();
        render(true);
    });
    const save = button('保存应用', () => {
        if (!same(saved, ids(lib.config[key] || []))) {
            alert('本体设置已变化，请重新打开后再编辑，避免覆盖其他修改。');
            return;
        }
        const active = heroes.filter(h => lib.character[h.id]);
        if (active.length && active.every(h => draft.has(h.id)) && !confirm('当前启用的武将已全部列入，可能导致无法选将。仍要保存吗？')) return;
        const value = [...draft];
        game.saveConfig(key, value);
        if (key === currentMode) lib.config.banned = value;
        saved = new Set(value);
        undoStack.length = 0;
        render();
        note.textContent = '已保存到「' + target.selectedOptions[0].text + '」，重启后完整生效。';
    }, 'primary');
    function edit(next) {
        if (same(next, draft)) return;
        undoStack.push(draft);
        if (undoStack.length > 20) undoStack.shift();
        draft = next;
        render(true);
    }
    function batch(enable) {
        const changes = filtered.filter(h => draft.has(h.id) !== enable);
        if (!changes.length || !confirm('将全部筛选页中的 ' + changes.length + ' 名武将' +
            (enable ? '列入' : '移出') + '当前草稿？保存应用后才会生效。')) return;
        const next = new Set(draft);
        for (const h of changes) enable ? next.add(h.id) : next.delete(h.id);
        edit(next);
    }
    view.leave = () => same(draft, saved) || confirm('当前禁将草稿尚未保存，确定舍弃修改？');
    target.onchange = () => {
        if (!view.leave()) {
            target.value = key;
            return;
        }
        key = target.value;
        saved = ids(lib.config[key] || []);
        draft = new Set(saved);
        undoStack.length = 0;
        render();
    };
    const plans = node('details', '', 'more');
    const controls = node('div', '', 'row');
    const picker = select('已存方案', []);
    plans.append(node('summary', '方案管理'), controls);
    function choices() {
        const items = (lib.config[plansKey] || []).map(p => ({ ...p, local: true }));
        for (const name of lib.config.extension_点绛唇_plans || []) {
            const list = lib.config['extension_点绛唇_plans_' + name];
            if (Array.isArray(list)) items.push({ name: '点绛唇 · ' + name, ids: list });
        }
        return items;
    }
    function updatePicker(selected = '') {
        picker.replaceChildren(new Option('选择方案', ''));
        choices().forEach((p, i) => picker.add(new Option(p.name + ' (' + p.ids.length + ')', String(i))));
        picker.value = selected;
    }
    function selected(localOnly = false) {
        const plan = picker.value !== '' && choices()[Number(picker.value)];
        if (!plan) alert('请先选择方案。');
        else if (localOnly && !plan.local) alert('点绛唇原方案只读，载入后可另存。');
        else return plan;
    }
    const planName = node('input');
    planName.type = 'text';
    planName.maxLength = 30;
    planName.placeholder = '方案名称（最多 30 字）';
    planName.setAttribute('aria-label', '方案名称');
    picker.onchange = () => {
        planName.value = picker.value ? choices()[Number(picker.value)].name : '';
    };
    function store(rename) {
        const old = rename && selected(true);
        if (rename && !old) return;
        const name = planName.value.trim();
        if (!name) {
            planName.focus();
            return;
        }
        const items = [...(lib.config[plansKey] || [])];
        const index = items.findIndex(p => p.name === name);
        if (index >= 0 && rename) return alert('该名称已存在。');
        if (index >= 0 && !confirm('覆盖同名方案「' + name + '」？')) return;
        const pos = rename ? Number(picker.value) : index >= 0 ? index : items.length;
        items[pos] = { name, ids: rename ? old.ids : [...draft] };
        game.saveConfig(plansKey, items);
        updatePicker(String(pos));
    }
    updatePicker();
    controls.append(picker, planName,
        button('载入草稿', () => {
            const plan = selected();
            if (!plan) return;
            try { edit(ids(plan.ids)); }
            catch (error) { alert(error.message); }
        }),
        button('保存为方案', () => store(false)),
        button('改名', () => store(true)),
        button('删除', () => {
            const plan = selected(true);
            if (!plan || !confirm('删除方案「' + plan.name + '」？已应用的名单不受影响。')) return;
            game.saveConfig(plansKey, lib.config[plansKey].filter(p => p.name !== plan.name));
            updatePicker();
            planName.value = '';
        }),
        button('导入草稿', () => view.pickFile(text => edit(parsePlan(text)), '.json,.js')),
        button('导出草稿', () => game.export(JSON.stringify([...draft]), '诸神寰宇-禁将-' + key + '.json'))
    );
    input.placeholder = '查武将、技能或 ID';
    const count = node('strong');
    bar.append(target, input, pack, group, state, count, button('列入筛选结果', () => batch(true)),
        button('移出筛选结果', () => batch(false)), undo, save, plans);
    function render(keepPage = false) {
        const tokens = words(input.value);
        const dirty = !same(saved, draft);
        save.disabled = !dirty;
        undo.disabled = !undoStack.length;
        count.textContent = (dirty ? '未保存 · ' : '') + '已列入 ' + draft.size + ' 名';
        note.textContent = key === aiKey ? '仅限单机普通身份、标准斗地主的电脑选将。候选不足时保留原选将流程。' :
            key === 'forbidai_user' ? '全局仅点将可用。不会取消武将包或扩展本身的限制。' :
            '单击武将切换名单。批量操作覆盖全部筛选页，保存仅影响所选模式。';
        filtered = heroes.filter(h => (!pack.value || h.packs.includes(pack.value)) &&
            (!group.value || h.group === group.value) && (!state.value || draft.has(h.id) === (state.value === 'yes')) &&
            tokens.every(t => h.key.includes(t)));
        const scroll = list.scrollTop;
        page(filtered, h => {
            const banned = draft.has(h.id);
            const tile = node('article', '', 'tile' + (banned ? ' banned' : ''));
            function toggle() {
                const next = new Set(draft);
                banned ? next.delete(h.id) : next.add(h.id);
                edit(next);
            }
            const name = button(h.name, toggle, 'name');
            name.title = h.id + ' · ' + h.pack;
            name.prepend(portrait(h));
            const row = node('div', '', 'row');
            row.append(button(banned ? '已列入' : '未列入', toggle, banned ? 'danger' : ''), button('详情', () => inspect(h)));
            tile.append(name, row);
            return tile;
        }, () => {
            const tiles = node('div', '', 'tiles');
            list.append(tiles);
            return tiles;
        }, '没有符合条件的武将', 42, keepPage);
        if (keepPage) list.scrollTop = scroll;
    }
    pack.onchange = group.onchange = state.onchange = () => render();
    view.onSearch(render);
    render();
}
