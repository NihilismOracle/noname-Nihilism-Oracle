import { lib } from '../../../../noname.js';

/**
 * 技能按钮滑动（十周年UI 联动）。
 *
 * 十周年UI 的技能栏在技能较多时会超出屏幕、显示不全。新杀风格的原始写法
 * （原 shoushaUI/skill/main3.css）是给技能栏限高并允许滚动；本模块把这套写法
 * 做成诸神寰宇的开关，并按十周年UI 六种风格的容器结构 / 按钮尺寸分别适配。
 *
 * 实现方式：只往 <head> 注入一段 <style>（id = zshy-skill-scroll），规则统一以
 * body[data-style="..."] 为前缀，只在十周年UI 启用（它会写入 data-style）时生效；
 * 开关关闭时移除该 <style> 即可恢复原样。不修改十周年UI 与本体的任何文件。
 *
 * 布局差异：手机布局（lib.config.phonelayout）加载 ui/styles/skill/<风格>.css，
 * 非手机布局额外加载 ui/styles/skill/window/<风格>.css（按钮更小），所以这里按
 * 两种布局分别生成参数；布局切换本身需要重启，无需热切换。
 */

const STYLE_ID = 'zshy-skill-scroll';
const DECADE_UI = '十周年UI';

/** 十周年UI 是否安装并启用。 */
function decadeUIEnabled() {
    const extensions = lib.config && lib.config.extensions;
    if (!Array.isArray(extensions) || !extensions.includes(DECADE_UI)) return false;
    return lib.config[`extension_${DECADE_UI}_enable`] !== false;
}

/** 是否手机布局（十周年UI 据此决定是否额外加载 window 版样式）。 */
function isPhoneLayout() {
    return !!(lib.config && lib.config.phonelayout);
}

/* 通用：隐藏滚动条（触摸 / 滚轮仍可滑动，滚动条不占按钮布局宽度）。 */
const COMMON_CSS = `body[data-style] .skill-control,
body[data-style] .skill-controlzuoshou,
body[data-style] .skill-control > div,
body[data-style] .skill-controlzuoshou > div {
    scrollbar-width: none;
    -ms-overflow-style: none;
}
body[data-style] .skill-control::-webkit-scrollbar,
body[data-style] .skill-controlzuoshou::-webkit-scrollbar,
body[data-style] .skill-control > div::-webkit-scrollbar,
body[data-style] .skill-controlzuoshou > div::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
}
`;

/* 手机布局：按钮尺寸取自 ui/styles/skill/<风格>.css */
const PHONE_CSS = `${COMMON_CSS}/* ===== 手机布局 ===== */

/* 新杀（othersOff）：主动技 85x35、被动技 45x16；写法取自原 shoushaUI/skill/main3.css */
body[data-style="othersOff"] .skill-control > .enable,
body[data-style="othersOff"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row-reverse;
    margin: 0 0 0 auto;
    max-width: 180px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="othersOff"] .skill-control > .enable { max-height: 96px; }
body[data-style="othersOff"] .skill-control > .trigger { max-height: 56px; }
body[data-style="othersOff"] .skill-controlzuoshou > .enable,
body[data-style="othersOff"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="othersOff"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="othersOff"] .skill-controlzuoshou > .trigger { max-height: 56px; }

/* 手杀（off）：主动技 75x40、被动技 40 高 */
body[data-style="off"] .skill-control > .enable,
body[data-style="off"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row-reverse;
    margin: 0 0 0 auto;
    max-width: 170px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="off"] .skill-control > .enable { max-height: 96px; }
body[data-style="off"] .skill-control > .trigger { max-height: 80px; }
body[data-style="off"] .skill-controlzuoshou > .enable,
body[data-style="off"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 120px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="off"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="off"] .skill-controlzuoshou > .trigger { max-height: 80px; }

/* 十周年（on）：主动技 99x45、被动技 52x18 */
body[data-style="on"] .skill-control > .enable,
body[data-style="on"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row-reverse;
    margin: 0 0 0 auto;
    max-width: 200px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="on"] .skill-control > .enable { max-height: 96px; }
body[data-style="on"] .skill-control > .trigger { max-height: 60px; }
body[data-style="on"] .skill-controlzuoshou > .enable,
body[data-style="on"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="on"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="on"] .skill-controlzuoshou > .trigger { max-height: 60px; }

/* OL（onlineUI）：combined 容器；右手 144、左手 135，与十周年UI 原生 scroll-enabled 一致 */
body[data-style="onlineUI"] #arena > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 144px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="onlineUI"] #arena > .skill-controlzuoshou > .combined,
body[data-style="onlineUI"] #arena[data-right-layout="off"] > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 135px;
    overflow-y: auto;
    overflow-x: hidden;
}

/* 欢乐三国杀（babysha）：combined 容器，左右均为 140 */
body[data-style="babysha"] #arena > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="babysha"] #arena > .skill-controlzuoshou > .combined,
body[data-style="babysha"] #arena[data-right-layout="off"] > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}

/* 名将杀（codename）：单列滚动，原生 max-height: 500px；补一条不依赖 data-right-layout 的兜底规则 */
body[data-style="codename"] #arena > .skill-control > .combined {
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-end;
    flex-wrap: nowrap;
    max-height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="codename"] #arena > .skill-controlzuoshou > .combined {
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-start;
    flex-wrap: nowrap;
    max-height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
}
`;

/* 非手机布局：额外加载 ui/styles/skill/window/<风格>.css，按钮更小；zuoshou 样式仍来自手机版文件 */
const DESKTOP_CSS = `${COMMON_CSS}/* ===== 非手机布局（window 版样式）===== */

/* 新杀（othersOff）：window 版主动技 45x20、被动技 45x20 */
body[data-style="othersOff"] .skill-control > .enable,
body[data-style="othersOff"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    margin: 0 0 0 auto;
    max-width: 120px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="othersOff"] .skill-control > .enable { max-height: 84px; }
body[data-style="othersOff"] .skill-control > .trigger { max-height: 44px; }
body[data-style="othersOff"] .skill-controlzuoshou > .enable,
body[data-style="othersOff"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="othersOff"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="othersOff"] .skill-controlzuoshou > .trigger { max-height: 56px; }

/* 手杀（off）：window 版仍为主动技 75x40、被动技 40 高 */
body[data-style="off"] .skill-control > .enable,
body[data-style="off"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    margin: 0 0 0 auto;
    max-width: 190px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="off"] .skill-control > .enable { max-height: 96px; }
body[data-style="off"] .skill-control > .trigger { max-height: 80px; }
body[data-style="off"] .skill-controlzuoshou > .enable,
body[data-style="off"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 120px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="off"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="off"] .skill-controlzuoshou > .trigger { max-height: 80px; }

/* 十周年（on）：window 版主动技 50x23 */
body[data-style="on"] .skill-control > .enable,
body[data-style="on"] .skill-control > .trigger {
    display: flex;
    flex-wrap: wrap;
    margin: 0 0 0 auto;
    max-width: 120px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="on"] .skill-control > .enable { max-height: 96px; }
body[data-style="on"] .skill-control > .trigger { max-height: 50px; }
body[data-style="on"] .skill-controlzuoshou > .enable,
body[data-style="on"] .skill-controlzuoshou > .trigger {
    display: flex;
    flex-wrap: wrap;
    max-width: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="on"] .skill-controlzuoshou > .enable { max-height: 96px; }
body[data-style="on"] .skill-controlzuoshou > .trigger { max-height: 60px; }

/* OL（onlineUI）：window 版 combined 参数与手机版相同 */
body[data-style="onlineUI"] #arena > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 144px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="onlineUI"] #arena > .skill-controlzuoshou > .combined,
body[data-style="onlineUI"] #arena[data-right-layout="off"] > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 135px;
    overflow-y: auto;
    overflow-x: hidden;
}

/* 欢乐三国杀（babysha）：window 版 combined 参数与手机版相同 */
body[data-style="babysha"] #arena > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="babysha"] #arena > .skill-controlzuoshou > .combined,
body[data-style="babysha"] #arena[data-right-layout="off"] > .skill-control > .combined {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    align-content: flex-start;
    max-height: 140px;
    overflow-y: auto;
    overflow-x: hidden;
}

/* 名将杀（codename）：window 版同样单列滚动（max-height: 500px），兜底规则与手机版一致 */
body[data-style="codename"] #arena > .skill-control > .combined {
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-end;
    flex-wrap: nowrap;
    max-height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
}
body[data-style="codename"] #arena > .skill-controlzuoshou > .combined {
    display: flex;
    flex-direction: column-reverse;
    align-items: flex-start;
    flex-wrap: nowrap;
    max-height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
}
`;

/**
 * 应用 / 取消技能按钮滑动样式（幂等，可在设置界面反复切换）。
 * @param {boolean} enabled 开关是否开启
 */
export function applySkillScroll(enabled) {
    if (typeof document === 'undefined') return;

    const current = document.getElementById(STYLE_ID);

    if (!enabled) {
        if (current) current.remove();
        return;
    }

    // 十周年UI 未安装或未启用时 body 上没有 data-style，样式不会命中；直接跳过并清掉残留。
    if (!decadeUIEnabled()) {
        if (current) current.remove();
        return;
    }

    const css = isPhoneLayout() ? PHONE_CSS : DESKTOP_CSS;

    if (current) {
        if (current._zshyCss !== css) {
            current.textContent = css;
            current._zshyCss = css;
        }
        return;
    }

    const node = document.createElement('style');
    node.id = STYLE_ID;
    node.textContent = css;
    node._zshyCss = css;
    document.head.appendChild(node);
}
