import { game } from '../../../../noname.js';
import { renderBackgroundMenu } from '../files/media.js';

export const appearance = {
    Nihilism_WJQZ: {
        name: '武将前缀',
        intro: '<li>搬运魔改自《第叁幻界》，特此致谢！<li>选择后，调整本扩展武将分包中对应武将的前缀。',
        init: '2',
        item: {
            '1': '隐藏前缀',
            '2': '高亮前缀',
        },
    },
    KPBJ: {
        name: '卡牌背面',
        intro: '<li>搬运魔改自《倾国倾城》，特此致谢！<li>选择后，可以根据自己的喜好选择卡背样式。',
        init: '默认',
        item: {
            '默认': '默认',
            '传统': '传统',
            '复古': '复古',
            '科幻': '科幻',
            '石金': '石金',
            '无名': '无名',
            '周年': '周年',
            '纯金': '纯金',
            '古典': '古典',
            '金龙': '金龙',
            '无边': '无边',
            '炫彩': '炫彩',
            '绝境': '绝境',
        },
        onclick(item) {
            game.saveConfig('extension_诸神寰宇_KPBJ', item);
            game.zshyApplyCardback(item); // 立即生效
        },
        visualMenu(node, link) {
            renderBackgroundMenu(node, link, { folder: 'Cardback', heightRatio: 1.4, className: 'button character incardback' });
        },
    },
    WJBJ: {
        name: '武将背面',
        intro: '选择后，可以根据自己的喜好选择武将背面样式。',
        init: '默认',
        item: {
            '默认': '默认',
            '复古': '复古',
            '金龙': '金龙',
            '无名': '无名',
            '银龙': '银龙',
            '纸金': '纸金',
            '周年': '周年',
            '暗影': '暗影',
            '低调': '低调',
            '耀金': '耀金',
            '朴素': '朴素',
            '男影': '男影',
            '女影': '女影',
            '炫彩': '炫彩',
        },
        onclick(item) {
            game.saveConfig('extension_诸神寰宇_WJBJ', item);
            game.zshyApplyRoleback(item); // 立即生效
        },
        visualMenu(node, link) {
            renderBackgroundMenu(node, link, { folder: 'Roleback', heightRatio: 1.4, className: 'button character inroleback' });
        },
    },
    JNDD: {
        name: '十周年 UI · 技能栏滑动',
        init: true,
        intro: '<li>搬运魔改自《十周年UI》新杀风格的技能按钮滑动写法（原 shoushaUI/skill/main3.css），特此致谢！' +
            '<li>开启后，十周年UI 的技能按钮区域超过限高时可拖动或滚动查看全部技能，支持十周年、手杀、新杀、OL、欢乐三国杀、名将杀六种风格，手机布局与桌面布局均适配。' +
            '<li>仅在安装并启用「十周年UI」时生效；关闭本项立即恢复原样，不需要重启。',
        onclick(bool) {
            game.saveConfig('extension_诸神寰宇_JNDD', bool);
            if (typeof game.zshyApplySkillScroll === 'function') game.zshyApplySkillScroll(bool);
        },
    },
    QZJB: {
        name: '十周年 UI · 前缀角标',
        init: false,
        intro: '<li>开启后，本扩展武将名前缀（墟SP、墟神、墟族、墟武、墟势、烬神、魂；墟谋、墟魔预留）会登记到「十周年UI」的前缀角标表，在「十周年」风格下显示武将卡左侧的版本角标。' +
            '<li>显示角标时，名字保留系列字：「墟」「烬」系列的武将写成「墟诸葛亮」这样的形式——系列由文字表示（是否显示跟随「武将前缀」的隐藏/高亮设置），版本（神、SP、族、武、势、谋、魔）由角标表示；「魂」前缀只由角标表示，名字不重复写「魂」。' +
            '<li>仅在安装并启用「十周年UI」且其风格选择「十周年」时显示；其它风格或未安装十周年UI 时无任何效果。' +
            '<li>关闭本项立即移除已有角标，武将名恢复为带完整前缀的显示（同样跟随「武将前缀」设置），不需要重启。',
        onclick(bool) {
            game.saveConfig('extension_诸神寰宇_QZJB', bool);
            if (typeof game.zshyApplyDecadePrefixMarks === 'function') game.zshyApplyDecadePrefixMarks(bool);
        },
    },
};
