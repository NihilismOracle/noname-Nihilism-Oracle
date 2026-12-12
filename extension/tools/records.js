// 沿用点绛唇导出格式。总局数按对局计，武将统计按参战席位计，不预填整个将池。
import { lib, game, get, _status } from '../../../../noname.js';

const key = 'extension_诸神寰宇_matchStats';
const fields = ['changci', 'shengchang', 'pingju'];
const personal = fields.map(field => 'me' + field);
const validKey = id => typeof id === 'string' && id.trim() && id !== 'prototype' && !Object.hasOwn(Object.prototype, id);
const object = value => value && typeof value === 'object' && !Array.isArray(value);

function empty() {
    return { player_winner: { changci: 0, shengchang: 0 }, data: {} };
}

function add(target, source, names) {
    for (const name of names) {
        const sum = (target[name] ?? 0) + (source[name] ?? 0);
        if (!Number.isSafeInteger(sum) || sum < 0) throw Error('场次必须为非负整数');
        target[name] = sum;
    }
}

// 只拷贝战绩字段。旧版可能有大量零场次武将，或缺少个人平局数。
function combine(...sources) {
    const result = empty();
    for (const source of sources) {
        if (!object(source?.data) || !object(source.player_winner)) throw Error('战绩文件格式不正确');
        const total = source.player_winner;
        if (total.changci == null || total.shengchang == null || total.shengchang > total.changci) throw Error('个人总场次有误');
        add(result.player_winner, total, fields.slice(0, 2));
        for (const [mode, entries] of Object.entries(source.data)) {
            if (!validKey(mode) || !object(entries)) throw Error('模式数据有误');
            for (const [id, row] of Object.entries(entries)) {
                if (!validKey(id) || !object(row) || row.changci == null) throw Error('武将数据有误');
                const item = {};
                add(item, row, [...fields, ...personal]);
                if (item.shengchang + item.pingju > item.changci ||
                    item.meshengchang + item.mepingju > item.mechangci ||
                    item.mechangci > item.changci) throw Error('场次与胜平数据不符 · ' + id);
                if (item.changci) {
                    const table = result.data[mode] ??= {};
                    add(table[id] ??= {}, item, [...fields, ...personal]);
                }
            }
        }
    }
    return result;
}

function outcome(player, result, mode) {
    if (result === null || player === game.me) return result;
    if (_status.winner?.includes?.(player)) return true;
    if (_status.loser?.includes?.(player)) return false;
    // 国战的 checkOnlineResult 只检查 game.me，需按真正的获胜阵营逐人判断。
    if (mode === 'guozhan') {
        const winner = game.playerMap?.[game.winner_id] || lib.playerOL?.[game.winner_id];
        return winner?.isFriendOf(player);
    }
    if (player.side != null && game.me.side != null && ['versus', 'boss', 'chess', 'stone'].includes(mode)) {
        return player.side === game.me.side ? result : !result;
    }
    // 非标准胜利条件下不按存活情况猜测其他人的结果。
    if (game.checkOnlineResult?.(game.me) === result) return game.checkOnlineResult(player);
}

export function recordMatch(result) {
    if (lib.config.extension_诸神寰宇_recordMatches === false || _status.video || _status.connectMode ||
        game.online || !game.me || _status.zshyRecorded || ![true, false, null].includes(result)) return;
    const mode = get.mode();
    if (!validKey(mode) || mode === 'connect') return;
    const data = lib.config[key] || empty();
    const table = { ...data.data[mode] };
    const total = { ...data.player_winner };
    total.changci++;
    if (result) total.shengchang++;
    for (const player of new Set([game.me, ...game.players, ...game.dead])) {
        let won;
        try {
            won = outcome(player, result, mode);
        } catch {
            continue; // 部分模式只有联网时才提供完整胜负信息。
        }
        if (typeof won !== 'boolean' && result !== null) continue;
        const count = { changci: 1, shengchang: Number(won === true), pingju: Number(won === null) };
        for (const id of new Set([player.name1 || player.name, player.name2])) {
            if (!validKey(id) || !Object.hasOwn(lib.character, id)) continue;
            const row = table[id] = { ...table[id] };
            for (const field of fields) {
                row[field] = (row[field] || 0) + count[field];
                const mine = 'me' + field;
                row[mine] = (row[mine] || 0) + (player === game.me ? count[field] : 0);
            }
        }
    }
    game.saveConfig(key, { player_winner: total, data: { ...data.data, [mode]: table } });
    _status.zshyRecorded = true;
}

export function showRecords(view) {
    const { node, button, select, bar, input, list, page, portrait, pickFile, catalog, inspect } = view;
    const mode = select('统计模式', [['', '全部模式'], ...view.modes]);
    const scope = select('统计范围', [['me', '我使用的'], ['', '全场武将']]);
    const threshold = select('最少场次', [[1, '至少 1 场'], [5, '至少 5 场'], [10, '至少 10 场'], [30, '至少 30 场']]);
    const summary = node('strong');
    const tools = node('details', '', 'more');
    const actions = node('div', '', 'row');
    tools.append(node('summary', '管理战绩'), actions);
    bar.append(input, mode, scope, threshold, tools, summary);
    input.placeholder = '查武将、武将包或 ID';
    let order = 'changci', ascending = false;
    const columns = { changci: '场次', shengchang: '胜场', losses: '败场', pingju: '平局', rate: '胜率' };
    const read = () => lib.config[key] || empty();
    function render() {
        const { player_winner: total, data } = read();
        const rate = total.changci ? (100 * total.shengchang / total.changci).toFixed(2) + '%' : '—';
        summary.textContent = '个人累计 · ' + total.changci + ' 场  ' + total.shengchang + ' 胜  ' + rate;
        const rows = new Map();
        const tokens = view.words(input.value);
        for (const [name, table] of Object.entries(data)) {
            if (mode.value && name !== mode.value) continue;
            for (const [id, record] of Object.entries(table)) {
                // 先确认 ID 和有效译名，再搜索、排序、分页。失效记录仍随备份导出。
                const hero = catalog.heroes.get(id);
                if (!hero || !lib.character[id] || !tokens.every(t => hero.key.includes(t))) continue;
                if (!rows.has(id)) rows.set(id, { hero, changci: 0, shengchang: 0, pingju: 0 });
                for (const field of fields) rows.get(id)[field] += record[scope.value + field] || 0;
            }
        }
        const visible = [...rows.values()].filter(r => r.changci >= Number(threshold.value));
        for (const r of visible) {
            r.losses = r.changci - r.shengchang - r.pingju;
            r.rate = r.shengchang / r.changci;
        }
        visible.sort((a, b) => (ascending ? 1 : -1) * (a[order] - b[order]) || b.changci - a.changci);
        page(visible, row => {
            const line = node('div', '', 'stats');
            const hero = button(row.hero.name, () => inspect(row.hero), 'name');
            hero.prepend(portrait(row.hero));
            line.append(hero);
            for (const field in columns) line.append(node(field === 'rate' ? 'b' : 'span',
                field === 'rate' ? (100 * row.rate).toFixed(2) + '%' : row[field]));
            return line;
        }, () => {
            const head = node('div', '', 'stats head');
            head.append(node('span', '武将'));
            for (const [field, label] of Object.entries(columns)) {
                head.append(button(label + (order === field ? ascending ? '↑' : '↓' : ''), () => {
                    ascending = field === order && !ascending;
                    order = field;
                    render();
                }));
            }
            list.append(head);
        }, '暂无符合条件的战绩。完成一局或导入历史战绩后再查看。');
    }
    function restore(data, merge) {
        const next = merge ? combine(read(), data) : combine(data);
        if (!confirm((merge ? '累加战绩，重复导入会重复计数。' : '替换诸神寰宇的全部战绩。') +
            '操作后个人共 ' + next.player_winner.changci + ' 场，确认继续？')) return;
        game.saveConfig(key, next);
        tools.open = false;
        render();
    }
    actions.append(
        button('导出', () => game.export(JSON.stringify(read()), '诸神寰宇-战绩-' + Date.now() + '.json')),
        button('导入替换', () => pickFile(text => restore(JSON.parse(text), false))),
        button('导入合并', () => pickFile(text => restore(JSON.parse(text), true))),
        button('清空', () => {
            if (confirm('清空诸神寰宇的所有战绩？建议先导出备份。此操作无法撤销。')) {
                game.saveConfig(key, empty());
                render();
            }
        }, 'danger')
    );
    if (lib.config.extension_点绛唇_winner) actions.append(button('合并点绛唇旧战绩', () => {
        try {
            restore({ data: lib.config.extension_点绛唇_winner, player_winner: lib.config.extension_点绛唇_winner_player }, true);
        } catch (error) { alert(error.message); }
    }));
    view.note.textContent = '胜率按胜场 ÷ 场次计算，含平局。双将分别统计，个人每局只算一场。仅记录胜负可判定的席位。';
    mode.onchange = scope.onchange = threshold.onchange = render;
    view.onSearch(render);
    render();
}
