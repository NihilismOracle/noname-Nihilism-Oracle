// 全能搜索（诗笺）五类查询。只读本局登记表，不装载其他模式、不执行输入内容。
import { lib, game, get, ui, ai } from '../../../../noname.js';
import { label, words, indexText } from './catalog.js';
import { tutorials } from './tutorials.js';

const historyKey = 'extension_诸神寰宇_searchHistory';
const lessons = tutorials.flatMap(topic => topic.codeSections.map(section => ({
    type: '教程', id: topic.name, name: section.title, code: section.code, desc: topic.description,
    search: indexText(topic.name, topic.keywords, topic.description, section.title, section.code),
})));

function methods(query) {
    const roots = {
        game, get, ai, 'ui.create': ui.create, 'ui.click': ui.click, 'lib.filter': lib.filter,
        'lib.skill': lib.skill, 'lib.card': lib.card, player: lib.element.player, card: lib.element.card,
    };
    const found = [];
    for (const [prefix, value] of Object.entries(roots)) {
        if (!value || (query.includes('.') && !query.startsWith(prefix + '.'))) continue;
        const registry = prefix === 'lib.skill' || prefix === 'lib.card';
        if (registry && !query.startsWith(prefix + '.')) continue;
        const base = query.slice(prefix.length + 1).split('.')[0];
        const nested = registry && query.slice(prefix.length + 1).includes('.');
        const id = nested ? Object.keys(value).find(key => key.toLowerCase() === base) : null;
        const source = nested ? value[id] : value;
        if (!source) continue;
        const scope = nested ? prefix + '.' + id : prefix;
        const seen = new Set();
        for (let obj = source; obj && obj !== Object.prototype; obj = Object.getPrototypeOf(obj)) {
            for (const key of Object.getOwnPropertyNames(obj)) {
                if (key === 'constructor' || key.startsWith('_') && !registry || seen.has(key)) continue;
                seen.add(key);
                const name = scope + '.' + key;
                if (!name.toLowerCase().includes(query)) continue;
                const code = Object.getOwnPropertyDescriptor(obj, key)?.value;
                if (typeof code !== 'function' && !(registry && !nested && code && typeof code === 'object')) continue;
                found.push({ name, type: '代码', id: scope, source: code });
            }
        }
    }
    return found;
}

function summary(entry) {
    if (entry.type === '武将') return [entry.title, entry.pack, entry.skills.map(label).join(' · ')].filter(Boolean).join(' ｜ ');
    if (entry.type === '卡牌') return [entry.kind, entry.desc].filter(Boolean).join(' ｜ ');
    return entry.desc || '';
}

export function showSearch(view) {
    const { node, button, select, input, bar, list, note, page, inspect, portrait } = view;
    const type = select('搜索类型', ['全部', '武将', '技能', '卡牌', '代码', '教程'].map(name => [name, name === '教程' ? '代码教程' : name]));
    const pack = select('武将包', [['', '全部武将包'], ...view.catalog.packs]);
    const tag = select('技能类型', [['', '全部技能类型'], ...['主动技', '触发技', '锁定技', '限定技', '觉醒技', '主公技', '转换技', '使命技', '绝恒技'].map(name => [name, name])]);
    const history = select('最近搜索', []);
    const recent = () => lib.config[historyKey] || [];
    function refreshHistory() {
        history.replaceChildren(new Option('最近搜索', ''));
        recent().forEach((text, i) => history.add(new Option(text, String(i))));
        if (recent().length) history.add(new Option('清空历史', 'clear'));
    }
    refreshHistory();
    bar.append(input, button('搜索', () => render(true), 'primary'), type, pack, tag, history);
    input.maxLength = 120;
    function render(submit = false) {
        const query = input.value.trim().toLowerCase();
        const category = type.value;
        tag.hidden = category !== '技能';
        pack.hidden = category !== '武将';
        input.placeholder = category === '代码' ? '如 player.draw、get.damageEffect、lib.skill.jianxiong' :
            category === '教程' ? '查异步、触发技、常见错误…' : '查名称、ID、描述或技能，空格分词';
        if (submit && query && category !== '教程') {
            const word = input.value.trim();
            game.saveConfig(historyKey, [word, ...recent().filter(item => item !== word)].slice(0, 15));
            refreshHistory();
        }
        const tokens = words(query);
        let rows;
        if (category === '教程') {
            note.textContent = '《全能搜索》5.4.4 教程原例，含旧式分步写法，仅供查阅。教程搜索不记入历史。';
            rows = lessons.filter(entry => tokens.every(t => entry.search.includes(t)));
        } else if (category === '代码') {
            note.textContent = '查引擎方法或已加载的技能、卡牌定义。输入路径即可，无需括号。';
            rows = query ? methods(query) : [];
        } else {
            note.textContent = '在已加载的资料中查找。点击名称查看技能、关联武将、台词和代码。';
            rows = !query && category === '全部' ? [] : view.index.entries.filter(entry => {
                if (category !== '全部' && category !== entry.type) return false;
                if (!pack.hidden && pack.value && !entry.packs.includes(pack.value)) return false;
                if (!tag.hidden && tag.value && !entry.types.includes(tag.value)) return false;
                if (!query && entry.type === '技能' && entry.name === entry.id && !entry.desc) return false;
                return tokens.every(t => entry.search.includes(t));
            });
            if (category === '全部' && query.includes('.')) rows.push(...methods(query));
        }
        if (query) {
            const rank = entry => {
                const name = entry.name.toLowerCase(), id = entry.id.toLowerCase();
                if (name === query || id === query) return 0;
                if (name.startsWith(query) || id.startsWith(query)) return 1;
                if (name.includes(query) || id.includes(query)) return 2;
                return 3;
            };
            rows.sort((a, b) => rank(a) - rank(b));
        }
        page(rows, entry => {
            const line = node('article', '', 'item');
            if (entry.type === '武将') line.append(portrait(entry));
            const body = node('div', '', 'body');
            const head = node('div', '', 'row');
            head.append(node('small', entry.type), button(entry.name, () => inspect(entry), 'name'), node('small', entry.id));
            const description = node('p', '', 'clip');
            const text = summary(entry);
            const pos = tokens.length ? text.toLowerCase().indexOf(tokens[0]) : -1;
            if (pos < 0) description.textContent = text;
            else {
                const end = pos + tokens[0].length;
                description.append(pos > 36 ? '…' + text.slice(pos - 30, pos) : text.slice(0, pos),
                    node('mark', text.slice(pos, end)), text.slice(end));
            }
            body.append(head, description);
            line.append(body, button('详情', () => inspect(entry)));
            return line;
        }, null, query || rows.length ? '没有匹配结果，试试名称、ID 或更短的关键词。' : '输入关键词开始搜索，或从分类浏览。');
        if (!query && category === '全部') {
            const examples = node('div', '', 'row empty');
            for (const term of ['诸神寰宇', '诸葛亮', '伤害 摸', '雷杀', 'player.draw']) {
                examples.append(button(term, () => { input.value = term; render(); }));
            }
            list.append(examples);
        }
    }
    type.onchange = tag.onchange = pack.onchange = () => render();
    history.onchange = () => {
        if (history.value === 'clear') {
            game.saveConfig(historyKey, []);
            refreshHistory();
        } else if (history.value !== '') {
            input.value = recent()[Number(history.value)];
            history.value = '';
            type.value = '全部';
            render();
        }
    };
    view.onSearch(() => render(), () => render(true));
    render();
}

async function copy(text, el) {
    try {
        await navigator.clipboard.writeText(text);
        el.textContent = '已复制';
    } catch {
        const area = document.createElement('textarea');
        area.value = text;
        el.after(area);
        area.select();
        if (document.execCommand('copy')) {
            el.textContent = '已复制';
            area.remove();
        } else el.textContent = '请手动复制';
    }
}

export function showDetail(view, target, entry) {
    const { node, button, inspect, portrait } = view;
    const header = node('div', '', 'row');
    if (entry.type === '武将') header.append(portrait(entry));
    const title = node('div', '', 'body');
    title.append(node('h2', entry.name), node('small', [entry.type, entry.id, entry.pack].filter(Boolean).join(' · ')));
    header.append(title, button('复制 ID', e => copy(entry.type === '代码' ? entry.name : entry.id, e.currentTarget)));
    target.append(header);
    function codeBlock(source, open = false) {
        if (!source) return;
        const details = node('details');
        details.append(node('summary', '查看代码'));
        function load() {
            if (!details.open || details.children.length > 1) return;
            const text = typeof source === 'string' ? source : get.stringify(source);
            if (!text) return details.append(node('p', '此项没有可展示的代码。'));
            details.append(button('复制代码', e => copy(text, e.currentTarget)), node('code', text));
        }
        details.ontoggle = load;
        details.open = open;
        load();
        target.append(details);
    }
    function audio(box, skill, player) {
        let clips;
        try {
            clips = skill ? get.Audio.skill({ skill, player }).audioList : get.Audio.die({ player }).audioList;
        } catch { return; }
        for (const [i, clip] of clips.entries()) {
            const row = node('div', '', 'row');
            const play = button((skill ? '试听 ' : '阵亡 ') + (i + 1), () => game.playAudio({
                path: clip.file, addVideo: false, onError: () => { play.textContent = '暂无音频'; },
            }));
            play.title = clip.file;
            row.append(play, node('small', clip.text || clip.file));
            box.append(row);
        }
    }
    function skillLink(parent, id, hero) {
        const skill = view.index.skills.get(id);
        if (!skill) return;
        const block = node('section');
        block.append(button(skill.name, () => inspect(skill), 'link'), node('small', id), node('p', skill.desc));
        if (hero) audio(block, id, hero);
        parent.append(block);
    }
    if (entry.type === '武将') {
        target.append(node('h3', [entry.title, label(entry.sex), label(entry.group), entry.hp + ' 体力'].filter(Boolean).join(' · ')));
        for (const id of entry.skills) skillLink(target, id, entry.id);
        if (entry.intro) target.append(node('p', entry.intro));
        audio(target, null, entry.id);
    } else if (entry.type === '技能') {
        target.append(node('b', entry.types.join(' · ')), node('p', entry.desc));
        const row = node('div', '', 'row');
        if (entry.holders.length) row.append(node('small', '拥有武将'));
        for (const hero of entry.holders) row.append(button(hero.name, () => inspect(hero), 'link'));
        target.append(row);
        audio(target, entry.id, entry.holders[0]?.id);
        const info = lib.skill[entry.id];
        codeBlock(info);
        for (const id of new Set([info?.derivation, info?.group].flat())) {
            if (typeof id === 'string' && id !== entry.id) skillLink(target, id);
        }
    } else if (entry.type === '卡牌') {
        target.append(node('b', entry.kind), node('p', entry.desc));
        const row = node('div', '', 'row');
        for (const sex of ['male', 'female']) {
            const el = button(sex === 'male' ? '男声' : '女声', () => game.playAudio({
                path: 'card/' + sex + '/' + entry.id + (entry.nature ? '_' + entry.nature : '') + '.mp3',
                addVideo: false, onError: () => { el.textContent = '暂无音频'; },
            }));
            row.append(el);
        }
        target.append(row);
        codeBlock(lib.card[entry.id]);
        for (const id of lib.card[entry.id]?.skills || []) skillLink(target, id);
    } else {
        target.append(node('p', entry.desc || ''));
        codeBlock(entry.code || entry.source, true);
    }
}
