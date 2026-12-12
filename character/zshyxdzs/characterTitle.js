import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
export const 百战虎贲 = {
    zshy_AAZZwenyangJMGX: '骁勇金衔',
};
const 奇人异士 = {
    zshy_AAZZzhangyuJMGX: `预己知命`,
};

export const 武庙 = {
    zshy_AAZZhuangfusongWMXL: `灼焰靖世`,
    zshy_AAZZluxunWMXL: `神秀峥嵘`,
    zshy_AAZZzhugeliangWMXL: '千古一相',
};
export const 皇家贵胄 = {
    zshy_AAZZcaofangJMGX: '狼觊虎迫',
};
export const 锦瑟良缘 = {
    zshy_AAZZcaojinyuJMGX: '惊鸿倩影',
    zshy_AAZZwenyuanJMGX: '秋风飒爽',
    zshy_AAZZsunyiJMGX: '腾龙翻江',
};
export const 祈福 = {
    zshy_AAZZxurongJMGX: '文和乱武',
};
export const 笔舌如椽 = {
    zshy_AAZZzhongyuJMGX: `纵笔弄潮`,
};
export const 神·武 = {
    zshy_AAZZshendengaiJMGX: '巨灵撼宇',
    zshy_AAZZshenhuangzhongLMGX: '金乌落日',
    zshy_AAZZshenjiangweiJMGX: '敕剑伏波',
    zshy_AAZZshenmachaoJMGX: '神威天将',
    zshy_AAZZshenpangtongJMGX: '臻华福天',
    zshy_AAZZshenxuzhuJMGX: '摧城拔山',
    zshy_AAZZshenzhangfeiJMGX: '两界巡使',
    zshy_AAZZshenzhangjiaoJMGX: '驭道震泽',
    zshy_AAZZshenzhonghuiJMGX: '白霜寂世',
    zshy_AAZZshencaopiJMGX: ``,
};

function setTitle(object) {
    if (object && typeof object === 'object') {
        const keys = Object.keys(object);
        for (let key of keys) {
            const string = object[key];
            if (string && typeof string === 'string') {
                object[key] = `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${string}</font></span>`;
            }
        }
    }
    return object;
}
const characterTitle = {
    ...百战虎贲, ...奇人异士, ...武庙, ...皇家贵胄, ...锦瑟良缘, ...祈福, ...笔舌如椽, ...神·武,
};
setTitle(characterTitle);
export default characterTitle;
