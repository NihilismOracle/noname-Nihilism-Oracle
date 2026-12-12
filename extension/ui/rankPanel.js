import { lib, game } from '../../../../noname.js';
import { ratings, rankAxes, rankRubric, maxLevel, rankRules, evaluateRank } from '../../character/rank.js';

const labels = {
    Nihilism: '特殊传说', SSS: 'SSS · 传说', SS: 'SS · 史诗', S: 'S · 精品', A: 'A · 平凡',
    pending: '待评级',
};
const maxScore = rankAxes.length * maxLevel;

// 独立样式，避免本体和其他 UI 扩展对 div、button、input 的全局定位影响滚动与输入。
const template = `
<style>
    :host { display:block; height:100%; container-type:size; color-scheme:dark; }
    * { box-sizing:border-box; }
    main { display:flex; flex-direction:column; height:100%; background:#19232b;
        color:#f5f1e7; font:15px/1.55 "Microsoft YaHei",sans-serif; text-align:left; }
    header, footer, .tools, .tags { flex-shrink:0; display:flex; gap:8px; align-items:center; }
    header, footer { justify-content:space-between; padding:9px 16px; }
    header { background:linear-gradient(105deg,#2c3840,#182229); }
    h2 { margin:0; color:#f2d59d; font:700 21px/1.4 "Microsoft YaHei",sans-serif; letter-spacing:1px; }
    button, input, select { font:inherit; color:inherit; background:#111b22; border:1px solid #53636c;
        border-radius:6px; padding:5px 10px; min-width:0; }
    button, select, summary { cursor:pointer; }
    button:hover, button[aria-pressed=true] { color:#181d20; background:#e8cc95; border-color:#e8cc95; }
    :focus-visible { outline:2px solid #efd092; outline-offset:2px; }
    .tools, .tags { padding:8px 16px 0; }
    input { flex:1; user-select:text; }
    select { max-width:38%; }
    .tags { flex-wrap:wrap; padding-bottom:8px; }
    .tags button { font-size:14px; }
    .list { flex:1; overflow:auto; min-height:0; overscroll-behavior:contain; touch-action:pan-y; }
    details { flex-shrink:0; font-size:14px; color:#d3dfdf; margin:0 16px 8px; }
    details[open] { overflow:auto; max-height:28%; }
    summary { color:#e8cc95; }
    p { margin:5px 0; }
    article { display:grid; align-items:center; grid-template-columns:124px 200px minmax(0,1fr);
        column-gap:12px; row-gap:5px; padding:9px 16px; border-top:1px solid #36434a; }
    article:nth-child(odd) { background:#202c34; }
    strong, small { display:block; overflow-wrap:anywhere; }
    strong { font-size:16px; color:#fff5df; }
    small, footer { color:#b9c8cc; font-size:13px; }
    b { color:#efd099; }
    [data-grade=SS] b { color:#d9bcfc; }
    [data-grade=S] b { color:#8cd2ee; }
    [data-grade=A] b, [data-grade=pending] b { color:#cdd7d9; }
    .scores { display:grid; grid-template-columns:repeat(${rankAxes.length},1fr); gap:4px; text-align:center; }
    .scores span { color:#becbd0; font-size:13px; }
    .scores em { display:block; margin-top:3px; font:600 16px/26px Arial,sans-serif; border-radius:4px;
        background:#334650; color:#e9f1f2; }
    .scores em[data-value="4"] { color:#b0e8da; background:#264944; }
    .scores em[data-value="5"] { color:#f7d499; background:#554532; }
    .scores em[data-value="2"] { color:#c2d1d9; background:#2b3c46; }
    .scores em[data-value="1"] { color:#9facb4; background:#28343b; }
    .note { color:#e0e6e4; overflow-wrap:anywhere; }
    .try { margin-inline-start:6px; font-size:12px; padding:1px 5px; color:#e8cc95; background:none; }
    main.testing > :not(header, .trial, .actions), main:not(.testing) > :is(.trial, .actions) { display:none; }
    .trial { flex:1; min-height:0; overflow:auto; overscroll-behavior:contain; touch-action:pan-y; padding:0 16px; }
    .trial .intro { color:#d3dfdf; font-size:14px; padding:6px 0; }
    .trial .axis { display:grid; grid-template-columns:40px auto 1fr; align-items:center; gap:12px;
        border-top:1px solid #36434a; padding:8px 0; }
    .axis > span { display:flex; gap:4px; }
    .axis button { padding:3px 0; width:34px; }
    .axis small { font-size:14px; }
    .actions { gap:6px; flex-wrap:wrap; }
    .actions output { flex:1 0 210px; color:#f2d59d; font-size:15px; }
    .actions small { font-size:12px; }
    @container (max-width:575px) {
        .trial { padding-inline:12px; }
        .trial .axis { grid-template-columns:40px 1fr; gap:4px 8px; }
        .axis small { grid-column:1/-1; font-size:13px; }
        .actions output { flex-basis:100%; }
    }
    footer { border-top:1px solid #40505a; padding-block:8px; }
    .empty { text-align:center; padding:24px 10px; }
    @container (max-width:680px) {
        article { grid-template-columns:minmax(0,1fr) 200px; gap:6px; padding:10px 12px; }
        .note { grid-column:1/-1; font-size:14px; }
        header, .tools, .tags, footer { padding-inline:12px; }
        .tags { gap:5px; }
        .tags button { font-size:13px; padding:4px 7px; }
    }
    @container (max-width:400px) {
        article { grid-template-columns:minmax(0,1fr) 148px; }
        .scores { grid-template-columns:repeat(3,1fr); }
        .scores span { display:flex; align-items:center; justify-content:space-between; font-size:12px; }
        .scores em { width:20px; margin:0; font-size:14px; line-height:24px; }
    }
    @container (max-height:510px) {
        main { font-size:14px; }
        h2 { font-size:18px; }
        button, input, select, .tags button { padding:3px 7px; }
        article { padding-block:6px; }
        header, footer { padding-block:4px; }
        .tags, .tools { padding-block:4px; }
        details { margin-bottom:3px; }
        details[open] { max-height:20%; }
    }
</style>
<main>
    <header><h2>武将评级</h2><button class="close" type="button">关闭</button></header>
    <div class="tools">
        <input type="search" placeholder="查武将、技能或 ID" aria-label="搜索武将、技能或 ID">
        <select aria-label="武将包"><option value="">全部武将包</option></select>
    </div>
    <div class="tags" role="group" aria-label="评级筛选"></div>
    <details><summary>评分规则 · 每项 1～${maxLevel} 级</summary></details>
    <section class="list" tabindex="0" aria-label="评级列表"></section>
    <footer><span role="status"></span><button type="button" class="reset">清空筛选</button></footer>
    <section class="trial" aria-label="六维试评"></section>
    <footer class="actions">
        <output aria-live="polite"></output>
        <button type="button" class="restore">还原</button>
        <button type="button" class="back">返回列表</button>
    </footer>
</main>`;

export function openRankPanel() {
    if (document.getElementById('zshy-rank-panel')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'zshy-rank-panel';
    dialog.setAttribute('aria-label', '诸神寰宇武将评级');
    dialog.style.cssText = 'position:fixed;inset:0;margin:auto;padding:0;box-sizing:border-box;width:min(92%,800px);height:min(84%,600px);max-width:none;max-height:none;border:1px solid #907e5e;border-radius:12px;overflow:hidden;background:#19232b;box-shadow:0 16px 65px #000b;z-index:100000;';
    const host = document.createElement('section');
    dialog.append(host);
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = template;
    const find = selector => root.querySelector(selector);
    const input = find('input');
    const select = find('select');
    const list = find('.list');
    const status = find('[role=status]');
    const make = (tag, text) => {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        return node;
    };

    for (const rule of rankRules) find('details').append(make('p', rule));
    const entries = [...ratings.values()];
    for (const pack of new Set(entries.map(entry => entry.pack))) select.add(new Option(pack, pack));
    const order = Object.keys(labels);
    const rows = entries.map(entry => {
        const name = lib.translate[entry.id] || entry.id;
        const grade = entry.grade || 'pending';
        const skills = entry.skills.map(id => lib.translate[id] || id);
        const search = [name, entry.id, entry.pack, ...skills, entry.reason].join(' ').toLowerCase();
        return { entry, name, grade, search };
    }).sort((a, b) => order.indexOf(a.grade) - order.indexOf(b.grade));

    const main = find('main');
    const trial = find('.trial');
    const heading = find('h2');
    let previousFocus;
    function leaveTrial() {
        main.classList.remove('testing');
        heading.textContent = '武将评级';
        trial.replaceChildren();
        previousFocus?.focus({ preventScroll: true });
    }
    find('.back').onclick = leaveTrial;
    // 使用独立的试评分数。正式评级只读 rankData，避免对局中变更品质池。
    function tryRating(entry, name, button) {
        const initial = entry.scores || rankAxes.map(() => 1);
        const draft = [...initial];
        const current = entry.scores ? evaluateRank(entry.scores).total + ' 分 · ' + labels[entry.grade] : '待评级';
        previousFocus = button;
        heading.textContent = name + ' · 试评';
        main.classList.add('testing');
        const intro = make('section', '当前 ' + current + '　' + (entry.reason || '尚未评定'));
        intro.className = 'intro';
        trial.replaceChildren(intro);
        const axes = rankAxes.map((axis, index) => {
            const group = make('section');
            group.className = 'axis';
            const choices = make('span');
            const hint = make('small');
            rankRubric[axis].forEach((text, i) => {
                const option = make('button', i + 1);
                option.type = 'button';
                option.title = text;
                option.setAttribute('aria-label', axis + ' ' + (i + 1) + ' 级，' + text);
                option.onclick = () => { draft[index] = i + 1; update(); };
                choices.append(option);
            });
            group.append(make('b', axis), choices, hint);
            trial.append(group);
            return { choices, hint };
        });
        function update() {
            axes.forEach(({ choices, hint }, i) => {
                const value = draft[i];
                Array.from(choices.children).forEach((node, j) => node.setAttribute('aria-pressed', String(value === j + 1)));
                hint.textContent = (entry.scores && initial[i] !== value ? initial[i] + ' → ' + value + ' 级 · ' : '') + rankRubric[rankAxes[i]][value - 1];
            });
            const result = evaluateRank(draft);
            const grade = entry.fixed ? labels[entry.fixed] + '（指定）' : labels[result.grade];
            const basis = entry.fixed ? '按分数为 ' + result.grade + '，指定档位优先' : result.basis;
            const output = find('.actions output');
            output.textContent = result.total + '/' + maxScore + ' · ' + grade;
            output.append(make('small', draft.join('') + ' · ' + basis + ' · 仅预览'));
        }
        find('.restore').onclick = () => { Object.assign(draft, initial); update(); };
        update();
        trial.scrollTop = 0;
        find('.back').focus({ preventScroll: true });
    }

    function renderRow({ entry, name, grade }) {
        const row = make('article');
        row.dataset.grade = grade;
        const title = make('section');
        title.title = entry.id;
        const total = entry.scores?.reduce((sum, value) => sum + value, 0);
        const subtitle = entry.pack + (total === undefined ? '' : ' · ' + total + '/' + maxScore);
        title.append(make('strong', name), make('small', subtitle), make('b', labels[grade] + (entry.fixed ? ' · 指定' : '')));
        const test = make('button', '试评');
        test.type = 'button';
        test.className = 'try';
        test.setAttribute('aria-label', '试评' + name);
        test.onclick = () => tryRating(entry, name, test);
        title.firstChild.append(test);
        const scores = make('section');
        scores.className = 'scores';
        rankAxes.forEach((axis, index) => {
            const value = entry.scores?.[index] ?? '—';
            const label = make('span', axis);
            const score = make('em', value);
            score.dataset.value = value;
            label.append(score);
            scores.append(label);
        });
        const note = make('section', entry.reason || '尚未评定，不参与按品质筛选。');
        note.className = 'note';
        row.append(title, scores, note);
        return row;
    }

    let active = '';
    const buttons = new Map();
    for (const key of ['', ...order]) {
        if (key === 'pending' && !rows.some(row => row.grade === key)) continue;
        const button = make('button');
        button.type = 'button';
        button.onclick = () => { active = key; render(); };
        buttons.set(key, button);
        find('.tags').append(button);
    }
    function render() {
        const query = input.value.trim().toLowerCase();
        const matches = rows.filter(row => (!select.value || row.entry.pack === select.value) && row.search.includes(query));
        for (const [key, button] of buttons) {
            const count = key ? matches.filter(row => row.grade === key).length : matches.length;
            button.textContent = (labels[key] || '全部') + ' ' + count;
            button.setAttribute('aria-pressed', String(key === active));
        }
        const shown = matches.filter(row => !active || row.grade === active);
        const fragment = document.createDocumentFragment();
        for (const row of shown) fragment.append(row.node ??= renderRow(row));
        if (!shown.length) {
            const empty = make('p', '没有符合条件的武将，可清空筛选后重试。');
            empty.className = 'empty';
            fragment.append(empty);
        }
        list.replaceChildren(fragment);
        list.scrollTop = 0;
        status.textContent = '显示 ' + shown.length + ' / ' + rows.length + ' 名';
    }
    input.oninput = select.onchange = render;
    find('.reset').onclick = () => {
        input.value = select.value = active = '';
        render();
    };
    // 顶层弹窗不继承本体的 transform，但会继承十周年 UI 的 CSS zoom。只补足未生效的缩放。
    // 逻辑尺寸过小时限制面板自身的放大比例，给筛选、列表和关闭按钮留出空间。
    const fit = () => {
        const inherited = Number.parseFloat(getComputedStyle(document.body).zoom) || 1;
        const zoom = Number(game.documentZoom) || inherited;
        const { clientWidth, clientHeight } = document.documentElement;
        const scale = Math.min(zoom, clientWidth / 360, clientHeight / 400);
        if (scale > 0) dialog.style.zoom = String(scale / inherited);
    };
    const observer = new ResizeObserver(fit);
    const close = () => {
        observer.disconnect();
        if (dialog.open && dialog.close) dialog.close();
        dialog.remove();
    };
    find('.close').onclick = close;
    dialog.onclose = close;
    dialog.oncancel = event => {
        if (!main.classList.contains('testing')) return close();
        event.preventDefault();
        leaveTrial();
    };
    for (const type of ['click', 'mousedown', 'touchstart', 'touchmove', 'touchend', 'keydown', 'keyup', 'wheel']) {
        dialog.addEventListener(type, event => event.stopPropagation());
    }
    render();
    fit();
    document.body.append(dialog);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
}
