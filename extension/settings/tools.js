import { openTools } from '../tools/runtime.js';
import { openRankPanel } from '../ui/rankPanel.js';

export const tools = {
    searchPanel: {
        name: '全能搜索',
        clear: true,
        kind: 'quick',
        intro: '查武将、技能、卡牌、代码及教程。参考诗笺《全能搜索》，可查看关联武将、台词和技能代码。',
        onclick() {
            openTools('search');
            return false;
        },
    },
    matchPanel: {
        name: '胜率统计',
        clear: true,
        kind: 'quick',
        intro: '参考《点绛唇》。按模式查看个人或全场武将的战绩，可导入旧战绩。失效或缺名的武将不在列表中显示。',
        onclick() {
            openTools('records');
            return false;
        },
    },
    bansPanel: {
        name: '禁将管理',
        clear: true,
        kind: 'quick',
        intro: '参考《点绛唇》。按模式编辑禁将名单或设置仅点将可用。可保存、载入及导入导出方案。',
        onclick() {
            openTools('bans');
            return false;
        },
    },
    rankOverview: {
        name: '武将评级',
        clear: true,
        kind: 'quick',
        intro: '按武将、技能、武将包或档位查找，查看六项能力的等级（1～5 级）与评级依据。',
        onclick() {
            openRankPanel();
            return false;
        },
    },
    toolButton: {
        name: '显示诸神工具按钮',
        init: true,
        restart: true,
        intro: '在游戏系统栏提供快捷入口，重启生效。关闭后仍可从扩展设置打开。',
    },
    recordMatches: {
        name: '记录单机战绩',
        init: true,
        intro: '关闭后停止记录新对局，保留已经记录的战绩。',
    },
};
