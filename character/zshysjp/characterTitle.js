import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
export const 始计篇 = {
    zshy_AAZZbianfurenSJP: `母仪之德`,
    zshy_AAZZduyuSJP: '弼朝愽蚓',
    zshy_AAZZluotongSJP: '阊门治玉',
    zshy_AAZZshenguojiaSJP: '倚星折月',
    zshy_AAZZshenxunyuSJP: '匡汉延祚',
    zshy_AAZZzhouchuSJP: '义除三害',
    zshy_AAZZshensunceSJP: '搏浪涉江',
    zshy_AAZZshentaishiciSJP: '勇撼日月',
    zshy_AAZZwenyangSJP: '势若万钧',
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
    ...始计篇,
};
setTitle(characterTitle);
export default characterTitle;