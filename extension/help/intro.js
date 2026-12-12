import { lib, get, ui } from '../../../../noname.js';
import { updateInfo } from '../updateInfo.js';
import { versionCharacters } from '../versionCharacters.js';
import { disclosure, installMenuLayout } from '../settings/layout.js';

// 信息栏「新武将」点击：打开本体武将详情
if (typeof window != 'undefined') {
    window.zshyShowCharacter = function (id) {
        try {
            if (ui.click && ui.click.charactercard) ui.click.charactercard(id);
        } catch (e) {
            console.error(e);
        }
    };
}

// 本次版本的新武将 / 修改武将：HTML 卡片（读 lib.character/lib.translate），点击打开本体详情
function characterCards(ids) {
    return ids.map(function (id) {
        const data = lib.character[id] || {};
        const name = lib.translate[id] || get.translation(id) || id;
        let img = data.img;
        if (!img && Array.isArray(data.trashBin)) {
            const item = data.trashBin.find(x => typeof x == 'string' && x.includes('image/character'));
            if (item) img = item.replace(/^ext:/, 'extension/');
        }
        if (!img) img = 'extension/诸神寰宇/image/character/zshy_SHZL/' + id + '.jpg';
        return '<span style="display:inline-block;width:60px;margin:4px 6px 4px 0;text-align:center;vertical-align:top;cursor:pointer;" ' +
            'onclick="event.stopPropagation();if(window.zshyShowCharacter)window.zshyShowCharacter(\'' + id + '\');">' +
            '<span style="display:block;width:60px;height:82px;border-radius:6px;background-size:cover;background-position:center;' +
            'background-image:url(\'' + img + '\');border:1px solid rgba(255,255,255,0.25);"></span>' +
            '<span style="display:block;font-size:13px;line-height:1.5;color:rgba(255,255,255,0.9);">' + name + '</span>' +
            '</span>';
    }).join('');
}

function versionCharactersHtml() {
    const data = (versionCharacters && (versionCharacters[updateInfo.version] || versionCharacters[updateInfo.date])) || {};
    const added = data.new || [];
    const changed = data.changed || [];
    let html = '';
    if (added.length) {
        html += '<span style="display:block;font-size:14px;color:rgba(255,255,255,0.75);margin:2px 0;">新武将</span>' + characterCards(added);
    }
    if (changed.length) {
        html += '<span style="display:block;font-size:14px;color:rgba(255,255,255,0.75);margin:6px 0 2px;">修改武将</span>' + characterCards(changed);
    }
    return html;
}

export function buildIntro(author) {
    installMenuLayout();
    const { date, version, gameVersion, items } = updateInfo;
    const updates = items.map(text => '<li>' + text + '</li>').join('');
    const about = `
        <b>扩展介绍</b>
        <p>《诸神寰宇》为个人制作的免费扩展，包含原创及魔改武将、技能、卡牌和绝恒、状态、亡灵等机制。感到不适请直接删除，转载或二创请注明来源。</p>
        <b>下载与反馈</b>
        <p>如非云境群下载，请先入群确认版本。反馈前请关闭其他扩展，并附错误截图或日志。
        <a href="https://qm.qq.com/q/sYPeodYjt0" target="_blank" rel="noopener noreferrer">云境 QQ 群 1036913034</a></p>
        <b>更多帮助</b>
        <p>完整记录见扩展目录下的《更新日志.md》。游戏名词见「帮助 → 诸神寰宇」。</p>`;
    return `<section class="zshy-info" onclick="event.stopPropagation()" ontouchend="event.stopPropagation()">
        <header><span data-nature="shenmm">诸神寰宇</span><small>作者 · ${author}</small></header>
        <nav>
            ${disclosure('updates', '本次更新 ' + version, '<small>' + date + ' · 适配本体 ' + gameVersion + '</small><ol>' + updates + '</ol>')}
            ${disclosure('heroes', '武将', '<b>本次更新武将</b>' + (versionCharactersHtml() || '本次没有武将变动。'))}
            ${disclosure('about', '帮助', about)}
        </nav>
    </section>`;
}
