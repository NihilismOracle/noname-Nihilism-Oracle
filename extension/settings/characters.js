import { lib, game } from '../../../../noname.js';

// 1.11.6.2 game/package.js 的本体包；不按 all.characters 猜测扩展包归属。
const BUILTIN_CHARACTER_PACKS = new Set([
    'standard', 'shenhua', 'extra', 'yijiang', 'refresh', 'sp', 'sp2', 'newjiang',
    'onlyOL', 'yingbian', 'clan', 'huicui', 'xianding', 'mobile', 'shiji', 'sb',
    'bingshi', 'tw', 'collab', 'old', 'offline', 'jsrg', 'sxrm', 'sixiang', 'diy', 'key',
]);

export const characters = {
    BZMS: {
        name: '武将包模式',
        intro: '<li>双包模式：扩展武将只显示「诸神寰宇」与「烬灭归墟」两个武将包，烬灭归墟包含其余全部扩展武将（小分包按原有顺序合并）。<li>多包模式：维持现有多个独立武将包（默认）。<li>多包模式下对武将包、小分包、单个武将的关闭设置会完整保留到双包模式，切回多包后同样生效。<li>双包模式下如需单独启停某个子包，请先切回多包模式设置。<li>双包模式下「烬灭归墟」的开关等价于全部扩展子包的快捷全开/全关。<li>重启后生效。',
        init: '2',
        restart: true,
        item: {
            '1': '双包模式',
            '2': '多包模式',
        },
    },
    JXBTWJ: {
        name: '关闭全部本体武将包',
        init: false,
        restart: true,
        intro: '<li>开启后，一键关闭所有三国杀本体武将（standard、shenhua、sp、tw、ol 等全部官方武将包），只保留扩展武将。' +
            '<li>重启后生效；关闭本项并重启即可全部恢复。' +
            '<li>只影响武将能否被选到，不会删除任何武将数据，也不会动扩展自己的武将。',
        onclick(bool) {
            // 注意：扩展自己定义了 onclick 时，引擎不会再自动保存配置，必须自己存
            const key = 'extension_诸神寰宇_JXBTWJ';
            const backupKey = `${key}_backup`;
            const wasEnabled = lib.config[key] === true;
            game.saveConfig(key, bool);
            if (bool) {
                // 每次关闭→开启都保存当次快照；重复开启不覆盖，空列表也是合法快照。
                if (!wasEnabled || !Array.isArray(lib.config[backupKey])) {
                    game.saveConfig(backupKey, lib.config.characters.slice());
                }
                const characters = lib.config.characters.filter(packName => !BUILTIN_CHARACTER_PACKS.has(packName));
                game.saveConfig('characters', characters);
                if (confirm('已关闭所有本体武将包，需要重启游戏后生效。\n是否立即重启？')) game.reload();
            } else {
                // 关闭：恢复至开启前备份的武将包设置
                const saved = lib.config[backupKey];
                if (wasEnabled && Array.isArray(saved)) game.saveConfig('characters', saved.slice());
                game.saveConfig(backupKey); // 恢复后清除旧备份，避免覆盖之后的手动配置。
                if (confirm('已恢复原本的武将包设置，需要重启游戏后生效。\n是否立即重启？')) game.reload();
            }
        },
    },
    JXYGYS: {
        name: '远古遗神始终仅限点将',
        clear: true,
        nopointer: true,
        kind: 'note',
        onclick() { return false; },
    },
    JXZSHY: {
        name: '诸神寰宇仅点将可选',
        init: false,
        restart: true,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启后，一键禁止AI选择诸神寰宇包除远古遗神外的所有非三国武将。',
    },
    JXGYCH: {
        name: '烬系武将仅点将可选',
        init: false,
        restart: true,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启后，一键禁止AI选择烬系列武将。',
    },
    JXSGCS: {
        name: '墟 · 传说（SSS）仅点将',
        restart: true,
        init: false,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启并重启后，墟系列的传说（SSS）武将仅点将可选。其他系列不受影响。',
    },
    JXSGSS: {
        name: '墟 · 史诗（SS）仅点将',
        restart: true,
        init: false,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启并重启后，墟系列的史诗（SS）武将仅点将可选。其他系列不受影响。',
    },
    JXSGXY: {
        name: '墟 · 精品（S）仅点将',
        restart: true,
        init: false,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启并重启后，墟系列的精品（S）武将仅点将可选。其他系列不受影响。',
    },
    JXSGJP: {
        name: '墟 · 平凡（A）仅点将',
        restart: true,
        init: false,
        intro: '<li>搬运魔改自《天牢令》，特此致谢！<li>开启并重启后，墟系列的平凡（A）武将仅点将可选。其他系列不受影响。',
    },
    SCWJ: {
        name: '清空武将收藏',
        clear: true,
        kind: 'caution',
        intro: '搬运魔改自《第叁幻界》，特此致谢！',
        onclick() {
            if (!lib.config.favouriteCharacter.length) {
                alert('提示：您当前没有已收藏的武将，无需操作！');
                return;
            }
            if (!confirm('请确认是否要清除当前所有已收藏的武将？')) return;
            const list = lib.config.favouriteCharacter.filter((name) => lib.character[name]);
            lib.config.favouriteCharacter.removeArray(list);
            game.saveConfig('favouriteCharacter', lib.config.favouriteCharacter);
            game.uncheck();
            game.check();
            if (confirm('清除成功，是否立即重启游戏以应用清除？')) game.reload();
        },
    },
};
