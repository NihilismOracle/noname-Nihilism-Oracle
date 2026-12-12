import Nihilism from './Nihilism/character.js';
import zshyjmgy from './zshyjmgy/character.js';
import zshygxzd from './zshygxzd/character.js';
import zshyshzl from './zshyshzl/character.js';
import zshyyjcm from './zshyyjcm/character.js';
import zshyccxh from './zshyccxh/character.js';
import zshywdwb from './zshywdwb/character.js';
import zshymfsz from './zshymfsz/character.js';
import zshysbfm from './zshysbfm/character.js';
import zshyxlzs from './zshyxlzs/character.js';
import zshyqyhc from './zshyqyhc/character.js';
import zshyxdzs from './zshyxdzs/character.js';
import zshyydb from './zshyydb/character.js';
import zshysjp from './zshysjp/character.js';
import zshybsp from './zshybsp/character.js';
import { rankData } from './rankData.js';

// 使用原包清单，避免双包合并或临时关闭武将包改变评级。
const packs = {
    '诸神寰宇': Nihilism,
    '烬灭古域': zshyjmgy,
    '归墟之地': zshygxzd,
    '神话再临': zshyshzl,
    '一将成名': zshyyjcm,
    '璀璨星河': zshyccxh,
    '文德武备': zshywdwb,
    '门阀士族': zshymfsz,
    '上兵伐谋': zshysbfm,
    '系列专属': zshyxlzs,
    '群英荟萃': zshyqyhc,
    '限定专属': zshyxdzs,
    '移动版': zshyydb,
    '始计篇': zshysjp,
    '兵势篇': zshybsp,
};

// 各维按武将整套技能的实际净收益评一次。复评步骤见扩展外维护工作区的《武将评级.md》。
export const rankRubric = {
    攻击: ['无额外伤害或命中收益', '依赖受击、对拼或苛刻条件', '通常每轮能补伤或改善命中', '稳定增伤、强命或多次直伤', '反复强命重创对手，或稳定致命'],
    防御: ['没有额外自保', '偶尔回复或抵挡特定牌', '常规情况下能减伤、回复或自救', '频繁免伤、回复或积累护甲', '反复防死或长期化解常规伤害'],
    爆发: ['无额外集中输出或行动', '偶尔追加一次进攻或行动', '通常能在同一阶段连续进攻', '短期多击、高额增伤或追加阶段', '可一击击溃满血目标或连续行动压场'],
    控制: ['不限制对方行动或资源', '偶尔干扰一张牌或限制选择', '稳定拆牌、改判或限制单个目标', '大量拆牌、封技或稳定跳过阶段', '持续封锁多人核心阶段或广泛否决行动'],
    辅助: ['没有对队友的直接收益', '条件苛刻或偶尔能支援', '稳定给一人补牌、回复或解围', '高频支援、解除关键限制或给出牌机会', '反复救命、大量群体补给或给予完整回合'],
    过牌: ['没有额外取牌或转化', '偶尔补牌或有限转化', '稳定补牌、换牌或常规转化', '每轮多次补换或定向获取关键牌', '能持续自循环或跨多个回合大量取牌'],
};
export const rankAxes = Object.keys(rankRubric);
export const maxLevel = 5;

export const rankRules = [
    '按多人身份局评估技能，考虑发动频率、代价和觉醒条件。每项按整套技能的实际净收益评一次，互斥效果不叠加。点击武将旁的「试评」可逐级查看标准。',
    '攻击看持续伤害和强命，防御看自保与回复，爆发看短时间内的集中伤害、连动和额外行动。',
    '控制看拆牌、封技与限制行动，辅助看救援、补给与给队友行动机会，过牌看取牌、转化与循环。',
    '1 级无明显加成，2 级受条件限制，3 级稳定有效，4 级强力或高频，5 级足以主导局势。',
    '六项相加，满分 30 分。按下列条件从高到低取首个满足的档位。',
    'SSS 需总分 ≥ 24，或总分 ≥ 21 且至少两项 5 级，或至少三项 5 级。',
    'SS 需总分 ≥ 18，或有一项 5 级且另有一项 ≥ 4 级。',
    'S 需总分 ≥ 14，或有一项 5 级，或至少两项 ≥ 4 级。其余为 A。',
    '指定档位优先。特殊传说与 SSS 均为传说品质。「仅点将可选」的四个品质开关只影响墟系列。',
];

export function evaluateRank(scores) {
    const total = scores.reduce((sum, value) => sum + value, 0);
    const dominant = scores.filter(value => value === maxLevel).length;
    const strong = scores.filter(value => value >= 4).length;
    const result = (grade, basis) => ({ total, grade, basis });
    if (total >= 24) return result('SSS', '总分 ≥ 24');
    if (dominant >= 3) return result('SSS', '至少三项 5 级');
    if (total >= 21 && dominant >= 2) return result('SSS', '总分 ≥ 21 且至少两项 5 级');
    if (total >= 18) return result('SS', '总分 ≥ 18');
    if (dominant >= 1 && strong >= 2) return result('SS', '一项 5 级，另有一项 ≥ 4 级');
    if (total >= 14) return result('S', '总分 ≥ 14');
    if (dominant >= 1) return result('S', '至少一项 5 级');
    if (strong >= 2) return result('S', '至少两项 ≥ 4 级');
    return result('A', '未达到 S 档');
}

export function gradeFor(scores) {
    return evaluateRank(scores).grade;
}

export function buildRanks(packs, rows) {
    const rank = { Nihilism: [], SSS: [], SS: [], S: [], A: [] };
    const entries = new Map();
    const issues = [];
    for (const [pack, characters] of Object.entries(packs)) {
        for (const [id, character] of Object.entries(characters)) {
            if (entries.has(id)) {
                issues.push('重复武将 ' + id);
                continue;
            }
            entries.set(id, { id, pack, skills: character.skills || [], grade: null });
        }
    }
    for (const row of rows) {
        if (!Array.isArray(row)) {
            issues.push('评级记录格式无效');
            continue;
        }
        const [id, scores, reason, fixed] = row;
        const entry = entries.get(id);
        if (!entry || entry.grade) {
            issues.push((entry ? '重复评级 ' : '无对应武将 ') + id);
            continue;
        }
        if (!Array.isArray(scores) || scores.length !== rankAxes.length ||
            ![...scores].every(n => Number.isInteger(n) && n >= 1 && n <= maxLevel) ||
            typeof reason !== 'string' || !reason.trim()) {
            issues.push('评分或依据无效 ' + id);
            continue;
        }
        if (fixed !== undefined && (typeof fixed !== 'string' || !Object.hasOwn(rank, fixed))) {
            issues.push('指定档位无效 ' + id);
            continue;
        }
        const grade = fixed ?? gradeFor(scores);
        Object.assign(entry, { scores, reason, fixed, grade });
        rank[grade].push(id);
    }
    for (const { id, grade } of entries.values()) {
        if (!grade) issues.push('待评级 ' + id);
    }
    return { rank, entries, issues };
}

export const { rank, entries: ratings, issues: rankIssues } = buildRanks(packs, rankData);
if (rankIssues.length) console.warn('诸神寰宇：请检查武将评级', rankIssues);

// 原地更新四个品质池，保留本体和其他扩展的条目与数组引用。旧档残留会影响按品质抽将。
export function registerRanks(rarity) {
    const pools = { legend: [...rank.Nihilism, ...rank.SSS], epic: rank.SS, rare: rank.S, junk: rank.A };
    for (const [key, ids] of Object.entries(pools)) {
        const pool = rarity[key] ??= [];
        for (let i = pool.length - 1; i >= 0; i--) {
            if (ratings.has(pool[i])) pool.splice(i, 1);
        }
        pool.push(...ids);
    }
}
