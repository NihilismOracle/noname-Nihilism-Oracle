import { lib } from '../../../../noname.js';
import { characterFlags, characterSkillList } from '../utils.js';
import { getOriginalPack } from '../packs/packMode.js';

// 仅提取显示文本。翻译、描述和导入文件都不作为 HTML 注入。
export function clean(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/<(?:br|li)\b[^>]*>/gi, '\n').replace(/<[^>]*>/g, '')
        .replace(/&nbsp;|&#160;|[\u00a0\u200b-\u200d\ufeff]/gi, ' ').replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
}

export const label = id => clean(lib.translate[id]) || id;
export const indexText = (...parts) => parts.flat().join(' ').toLowerCase();
export const words = text => text.toLowerCase().trim().split(/[\s，、,]+/).filter(Boolean);

export function buildCatalog() {
    const heroes = new Map(), packs = new Map(), owners = new Map();
    function include(id, info, pack) {
        if (!info) return;
        const name = clean(lib.translate[id]);
        if (!name || name === id || /^(?:undefined|null|unknown\d*)$/i.test(name)) return;
        if (!heroes.has(id)) {
            const skills = characterSkillList(info);
            const group = info.group || info[1];
            const hero = {
                id, name, type: '武将', skills, packs: [], group,
                hidden: characterFlags(info).includes('unseen'), hp: info.hp ?? info[2], sex: info.sex ?? info[0],
                title: clean(lib.characterTitle?.[id]), intro: clean(lib.characterIntro?.[id]),
            };
            heroes.set(id, hero);
            for (const skill of skills) {
                if (!owners.has(skill)) owners.set(skill, []);
                owners.get(skill).push(hero);
            }
        }
        if (pack) {
            const hero = heroes.get(id);
            for (const key of new Set([pack, getOriginalPack(id)])) {
                if (!key || hero.packs.includes(key)) continue;
                hero.packs.push(key);
                packs.set(key, clean(lib.translate[key + '_character_config']) || label(key));
            }
        }
    }
    for (const [pack, data] of Object.entries(lib.characterPack)) {
        if (pack === 'mode_banned' || pack === 'mode_favourite') continue;
        for (const id of Object.keys(data || {})) include(id, lib.character[id] || data[id], pack);
    }
    for (const [id, info] of Object.entries(lib.character)) {
        if (!heroes.has(id)) include(id, info);
    }
    for (const h of heroes.values()) {
        h.pack = h.packs.map(key => packs.get(key)).join(' / ');
        h.key = indexText(h.name, h.id, h.pack, h.packs, label(h.group), h.skills, h.skills.map(label));
        h.search = indexText(h.key, h.title, h.intro);
    }
    return { heroes, packs, owners };
}

const tags = {
    forced: '锁定技', limited: '限定技', juexingji: '觉醒技', zhuSkill: '主公技', zhuanhuanji: '转换技',
    dutySkill: '使命技', frequent: '频繁技', charlotte: '夏洛特', NihilismSkill: '绝恒技', enable: '主动技', trigger: '触发技',
};

export function buildIndex({ heroes, owners }) {
    const entries = [...heroes.values()];
    const skills = new Map();
    for (const id of new Set([...Object.keys(lib.skill), ...owners.keys()])) {
        const info = lib.skill[id];
        const name = label(id);
        const desc = clean(lib.translate[id + '_info'] || lib.translate[id + '_info_origin']);
        if (!info && !desc && !owners.has(id)) continue;
        const holders = owners.get(id) || [];
        const types = Object.keys(tags).filter(k => info?.[k] && !(k === 'forced' && info.locked === false)).map(k => tags[k]);
        if (info?.locked === true && !types.includes('锁定技')) types.push('锁定技');
        const skill = { id, type: '技能', name, desc, holders, types,
            search: indexText(id, name, desc, types, holders.map(h => h.name)) };
        skills.set(id, skill);
        entries.push(skill);
    }
    const packs = new Map();
    for (const [pack, cards] of Object.entries(lib.cardPack)) {
        if (Array.isArray(cards)) for (const id of cards) packs.set(id, label(pack + '_card_config'));
    }
    for (const [id, card] of Object.entries(lib.card)) {
        if (!card || typeof card !== 'object' || Array.isArray(card)) continue;
        const name = label(id);
        const desc = clean(lib.translate[id + '_info']);
        const pack = packs.get(id);
        const kind = [card.type, card.subtype].filter(Boolean).map(label).join(' · ');
        entries.push({ type: '卡牌', id, name, desc, pack, kind, search: indexText(id, name, desc, pack, kind) });
        if (id === 'sha') {
            for (const [nature, prefix, alias] of [['fire', '火', 'huo'], ['thunder', '雷', 'lei'], ['ice', '冰', 'ice'], ['kami', '神', 'kami'], ['stab', '刺', 'ci']]) {
                entries.push({ type: '卡牌', id, nature, name: prefix + name, desc: clean(lib.translate[nature + 'sha_info']) || desc,
                    pack, kind, search: indexText(prefix + name, alias + id, nature + id, pack, kind) });
            }
        }
    }
    return { entries, skills };
}
