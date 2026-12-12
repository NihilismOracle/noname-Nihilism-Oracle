import { lib, game, _status } from '../../../../noname.js';
import { buildCatalog, buildIndex, words, label } from './catalog.js';
import { showRecords } from './records.js';
import { showBans } from './bans.js';
import { showSearch, showDetail } from './search.js';

const css = `
:host { display:block; height:100%; color-scheme:dark; container-type:size; }
* { box-sizing:border-box; }
main { --gold:#f3d395; --line:#384b53; --mint:#8cdcc5; height:100%; display:flex; flex-direction:column;
    background:#15212a; color:#F3F0E8; font:15px/1.55 "Microsoft YaHei",sans-serif; text-align:left; }
header,footer,.row,.bar,.item,.name,.pager { display:flex; align-items:center; gap:8px; }
header,footer,.bar,.hint { flex:none; padding:10px 16px; }
header { background:linear-gradient(115deg,#30454e,#192731); border-bottom:1px solid var(--line); }
header strong { color:var(--gold); font-size:19px; margin-right:12px; letter-spacing:2px; }
.close { margin-left:auto; }
button,input,select,textarea { font:inherit; min-width:0; color:inherit; padding:5px 10px; border:1px solid #53666d;
    background:#101b23; border-radius:7px; cursor:pointer; }
button:hover,button[aria-pressed=true],button.primary { background:var(--gold); color:#19252b; border-color:var(--gold); }
button:disabled { opacity:.42; pointer-events:none; }
button.danger { color:#ffb3a4; background:#462c2c; border-color:#ae6759; }
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible { outline:2px solid var(--gold); }
input { flex:1 1 200px; user-select:text; cursor:text; }
select { max-width:48%; text-overflow:ellipsis; }
.row,.bar { flex-wrap:wrap; }
.bar { align-content:flex-start; overflow:auto; max-height:40%; }
.bar strong { font-size:14px; color:var(--mint); }
.hint { padding-top:0; font-size:13px; color:#b6cad1; }
.list,.detail { overflow:auto; flex:1; min-height:0; overscroll-behavior:contain; touch-action:pan-y; }
.list:has(.tiles) { padding:4px 14px 12px; }
.tiles { display:grid; grid-template-columns:repeat(auto-fill,minmax(137px,1fr)); gap:8px; }
.tile { min-width:0; background:#20313c; border:1px solid var(--line); border-radius:9px; padding:6px; }
.tile.banned { background:#392629; border-color:#925d55; }
.tile .name { width:100%; justify-content:flex-start; font-size:14px; margin-bottom:5px; }
.tile .row { gap:4px; }
.tile .row button { flex:auto; padding:3px; font-size:13px; }
h2,h3,p { margin:6px 0; }
h2,h3,b,summary { color:var(--gold); }
summary { cursor:pointer; }
p,small,strong,code,.name,.link { overflow-wrap:anywhere; }
p,code { white-space:pre-wrap; user-select:text; }
small { display:block; font-size:13px; color:#b7c9d2; }
small:empty,.hint:empty { display:none; }
code { display:block; padding:12px; background:#0f1921; color:#cce6f1; border-radius:6px; font:14px/1.55 Consolas,monospace; }
.detail { padding:12px 18px 28px; }
.detail .back { position:sticky; top:0; z-index:1; }
.detail section { margin:12px 0; border-top:1px solid var(--line); padding-top:8px; }
.detail .portrait { width:76px; height:96px; }
.detail details,.more .row { margin-top:8px; }
.item,.stats { border-top:1px solid var(--line); padding:9px 16px; }
.item:nth-child(odd),.stats:nth-child(even) { background:#1c2c37; }
.body { flex:1; min-width:0; }
.clip { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; margin:3px 0; font-size:14px; }
.portrait { width:40px; height:50px; flex:none; border-radius:5px; background:#31434c center top/cover no-repeat; }
.name,.link { color:#f5dcad; background:transparent; border-color:transparent; padding:1px; text-align:left; }
.link { color:var(--mint); }
.stats { display:grid; grid-template-columns:minmax(110px,2.7fr) repeat(4,minmax(38px,1fr)) minmax(72px,1.2fr);
    align-items:center; text-align:center; font-variant-numeric:tabular-nums; }
.head { position:sticky; top:0; background:#273b45; padding-block:4px; }
.head button { background:none; border:none; padding:3px 0; color:var(--gold); }
.head button:hover { text-decoration:underline; }
.empty { text-align:center; padding:30px 16px; color:#b7c9d2; }
footer { border-top:1px solid var(--line); justify-content:space-between; font-size:14px; color:#d3dfe1; }
.pager input { width:54px; flex:none; padding:3px 2px; text-align:center; }
.pager input::-webkit-inner-spin-button { display:none; }
mark { color:var(--gold); background:#594b30; }
[hidden] { display:none !important; }
@container (max-width:620px) {
    main { font-size:14px; }
    header strong { display:none; }
    header,footer,.item,.stats,.bar,.hint { padding-inline:9px; gap:5px; }
    button,input,select { padding:5px 7px; }
    .bar input { flex-basis:145px; }
    .stats { gap:0; font-size:13px; grid-template-columns:minmax(84px,2fr) repeat(4,minmax(32px,1fr)) minmax(62px,1.2fr); }
    .stats .portrait { width:28px; height:38px; }
    .name { gap:4px; }
    footer,.pager { font-size:13px; gap:4px; }
    .pager input { width:40px; }
}
@container (max-height:510px) {
    main { font-size:14px; }
    header,footer,.bar { padding-block:5px; }
    button,input,select { padding-block:3px; }
    .hint { padding-bottom:4px; }
    .bar { gap:5px; }
}
`;

function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
}

function button(text, click, style) {
    const el = node('button', text, style);
    el.type = 'button';
    el.onclick = click;
    return el;
}

function select(title, items) {
    const el = node('select');
    el.setAttribute('aria-label', title);
    for (const [value, name] of items) el.add(new Option(name, value));
    return el;
}

function portrait(hero) {
    const el = node('div', '', 'portrait');
    try { el.setBackground(hero.id, 'character'); }
    catch { el.textContent = hero.name.slice(0, 1); }
    return el;
}

function pickFile(consume, accept = '.json') {
    const file = node('input');
    file.type = 'file';
    file.accept = accept;
    file.onchange = async () => {
        const data = file.files[0];
        if (!data) return;
        try {
            if (data.size > 16 * 1024 * 1024) throw Error('文件超过 16 MB');
            consume((await data.text()).trim());
        } catch (error) { alert('导入失败 · ' + error.message); }
    };
    file.click();
}

export function openPanel(initial) {
    if (document.getElementById('zshy-tools')) return;
    const dialog = node('dialog');
    dialog.id = 'zshy-tools';
    dialog.setAttribute('aria-label', '诸神工具');
    dialog.style.cssText = 'position:fixed;inset:0;margin:auto;padding:0;box-sizing:border-box;width:min(96%,1020px);height:min(92%,750px);max-width:none;max-height:none;border:1px solid #907e5e;border-radius:12px;overflow:hidden;background:#15212a;box-shadow:0 16px 65px #000b;z-index:100000;';
    const host = node('section');
    dialog.append(host);
    const root = host.attachShadow({ mode: 'open' });
    const main = node('main'), header = node('header'), detail = node('section', '', 'detail');
    root.append(node('style', css), main);
    main.append(header, detail);
    header.append(node('strong', '诸神工具'));
    const catalog = buildCatalog();
    let index, current, paused = false;
    const modes = [...new Set([...lib.config.all.mode, lib.config.mode])]
        .filter(mode => mode && mode !== 'connect').map(mode => [mode, label(mode)]);
    const tabs = new Map(), stack = [];
    function reveal(entry, scroll = 0) {
        for (const el of current.parts) el.hidden = !!entry;
        detail.hidden = !entry;
        detail.replaceChildren();
        if (!entry) return;
        detail.append(button('‹ 返回', back, 'back'));
        showDetail(current, detail, entry);
        detail.scrollTop = scroll;
    }
    function back() {
        stack.pop();
        const last = stack.at(-1);
        reveal(last?.entry, last?.scroll);
    }
    function inspect(entry) {
        if (stack.length) stack.at(-1).scroll = detail.scrollTop;
        stack.push({ entry });
        reveal(entry);
    }
    function activate(tab) {
        if (current?.tab === tab) {
            stack.length = 0;
            reveal();
            return;
        }
        if (current && !current.leave()) return;
        current?.dispose();
        stack.length = 0;
        detail.hidden = true;
        detail.replaceChildren();
        for (const [name, el] of tabs) el.setAttribute('aria-pressed', String(name === tab));
        const bar = node('section', '', 'bar'), note = node('div', '', 'hint'), list = node('section', '', 'list');
        const footer = node('footer'), input = node('input');
        input.type = 'search';
        input.setAttribute('aria-label', '查找');
        const parts = [bar, note, list, footer];
        main.append(...parts);
        let timer;
        const view = current = {
            tab, bar, note, list, input, parts, catalog, modes, portrait, words, select, button, node, inspect, pickFile,
            get index() { return index ??= buildIndex(catalog); },
            leave: () => true,
            dispose() {
                clearTimeout(timer);
                for (const el of parts) el.remove();
            },
            onSearch(render, submit = render) {
                input.oninput = e => {
                    clearTimeout(timer);
                    if (!e.isComposing) timer = setTimeout(render, 140);
                };
                input.onkeydown = e => {
                    if (e.key === 'Enter' && !e.isComposing) {
                        clearTimeout(timer);
                        submit();
                    }
                };
            },
            page(rows, draw, begin, empty = '没有符合条件的结果', size = 30, keepPage = false) {
                const previous = keepPage ? Number(footer.querySelector('input')?.value) : 1;
                const pages = Math.max(1, Math.ceil(rows.length / size));
                function paint(num) {
                    num = Math.max(1, Math.min(pages, Math.trunc(num) || 1));
                    list.replaceChildren();
                    const container = begin?.() || list;
                    if (!rows.length) list.append(node('p', empty, 'empty'));
                    for (const entry of rows.slice((num - 1) * size, num * size)) container.append(draw(entry));
                    list.scrollTop = 0;
                    const pager = node('div', '', 'pager');
                    const prev = button('上一页', () => paint(num - 1)), next = button('下一页', () => paint(num + 1));
                    prev.disabled = num === 1;
                    next.disabled = num === pages;
                    const jump = node('input');
                    jump.type = 'number';
                    jump.min = 1;
                    jump.max = pages;
                    jump.value = num;
                    jump.setAttribute('aria-label', '跳转页码');
                    jump.onchange = () => paint(Number(jump.value));
                    jump.onkeydown = e => { if (e.key === 'Enter') jump.blur(); };
                    pager.append(prev, jump, node('span', '/ ' + pages), next);
                    footer.replaceChildren(node('span', '共 ' + rows.length + ' 项'), pager);
                }
                paint(previous);
            },
        };
        ({ search: showSearch, records: showRecords, bans: showBans })[tab](view);
    }
    function fit() {
        const inherited = parseFloat(getComputedStyle(document.body).zoom) || 1;
        const { clientWidth, clientHeight } = document.documentElement;
        const scale = Math.min(Number(game.documentZoom) || inherited, clientWidth / 360, clientHeight / 420);
        if (scale > 0) dialog.style.zoom = String(scale / inherited);
    }
    const observer = new ResizeObserver(fit);
    function dispose() {
        observer.disconnect();
        current?.dispose();
        dialog.remove();
        if (paused) game.resume2();
        paused = false;
    }
    function close() {
        if (!current.leave()) return;
        dialog.close();
        dispose();
    }
    for (const [tab, title] of [['search', '全能搜索'], ['records', '胜率统计'], ['bans', '禁将管理']]) {
        const el = button(title, () => activate(tab));
        if (tab === initial) el.autofocus = true;
        tabs.set(tab, el);
        header.append(el);
    }
    header.append(button('关闭', close, 'close'));
    dialog.oncancel = e => {
        e.preventDefault();
        if (stack.length) back();
        else close();
    };
    dialog.onclose = dispose;
    for (const type of ['click', 'mousedown', 'touchstart', 'touchmove', 'touchend', 'keydown', 'keyup', 'wheel']) {
        dialog.addEventListener(type, e => e.stopPropagation());
    }
    activate(initial);
    fit();
    document.body.append(dialog);
    try {
        dialog.showModal();
        observer.observe(document.documentElement);
        observer.observe(document.body);
        if (!_status.paused2 && !_status.connectMode && !_status.over) {
            game.pause2();
            paused = true;
        }
    } catch (error) {
        dispose();
        throw error;
    }
}
