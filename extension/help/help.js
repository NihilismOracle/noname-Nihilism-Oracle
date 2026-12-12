// 帮助页显示名词解释，版本与更新内容由同目录的 intro.js 展示。
const terms = [
    ['〖武将包模式〗', '扩展设置可切换双包/多包。双包模式下扩展武将只显示「诸神寰宇」与「烬灭归墟」两个包，烬灭归墟包含其余全部扩展武将，小分包按原有顺序合并；多包模式维持多个独立包（默认）。两种模式共用同一份关闭设置：包级关闭、小分包关闭、单武将关闭在双包模式下同样生效，切回多包后也保留。双包模式下「烬灭归墟」的开关等价于全部扩展子包的快捷全开/全关。以后新增扩展武将包时，只需在 precontent.js 的期望位置 import，并让包名以 zshy_ 开头，即会自动并入（import 位置决定小分包顺序）；若要独立显示，把包名加入 extension/packs/packMode.js 的 STANDALONE_PACKS。'],
    ['〖绝恒技〗', '此类技能仅可由其专属武将获得，不能被移除、封禁、失效或因觉醒而关闭。扩展加载时会登记技能原ID与可信定义；登记后，即使标签被修改，或原ID被替换、删除、关键效果被注空，仍按已登记的规则生效。他技通过监听发动时机，不能强制取消、提前结束或替换其技能结算。技能自身的发动条件、合法选择与代价仍须满足，玩家仍可取消可选发动。'],
    ['〖规则技〗', 'superCharlotte 标签效果，判定等级比状态技高，此标签技能本体无法移除。'],
    ['〖状态技〗', 'charlotte 标签效果，判定等级比锁定技高，此标签本体主要用于效果类型技能。'],
    ['〖亡灵技〗', '拥有此标签技能的角色，在死亡后也可发动此标签技能。'],
    ['〖夺取〗', '你获得该项并令对方失去该项。'],
];

const termHtml = terms.map(function (item) {
    return '<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);">' +
        '<div style="font-size:18px;font-weight:bold;color:#e8d5a3;line-height:1.3;">' + item[0] + '</div>' +
        '<div style="margin-top:4px;font-size:16px;line-height:1.65;color:rgba(255,255,255,0.88);">' + item[1] + '</div>' +
        '</div>';
}).join('');

export const help = {
    诸神寰宇: '<div style="margin:4px 8px 16px 2px;padding:0;font-size:16px;color:rgba(255,255,255,0.88);">' +
        '<div style="text-align:center;line-height:1.4;padding:2px 0 10px;">' +
        '<div style="font-size:26px;font-weight:bold;letter-spacing:3px;"><span style="font-family:xinwei;" data-nature="shenmm"><font color="#000000">诸神寰宇</font></span></div>' +
        '<div style="font-size:14px;color:rgba(255,255,255,0.7);margin-top:6px;">名词解释</div>' +
        '</div>' +
        '<div style="border-top:1px solid rgba(255,255,255,0.12);margin:2px 0 8px;"></div>' +
        '<div>' + termHtml + '</div>' +
        '<div style="border-top:1px solid rgba(255,255,255,0.12);margin:16px 0 10px;"></div>' +
        '<div style="text-align:center;font-size:13px;color:rgba(255,255,255,0.6);">交流群：<a href="https://qm.qq.com/q/sYPeodYjt0" target="_blank" rel="noopener noreferrer" style="color:#8fd3ff;text-decoration:underline;">云境 1036913034</a>（点不开时直接搜群号）<br>—— 扩展「诸神寰宇」提供 ——</div>' +
        '</div>',
};
