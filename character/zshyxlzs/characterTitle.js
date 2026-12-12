import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
export const 千里单骑 = {
    zshy_AAZZdufurenJMGX: '瑞雪纷华',
};
export const 逐鹿天下 = {
    zshy_AAZZbeimihuJMGX: '殿坐回想',
};
export const 文和乱武 = {
    zshy_AAZZlijueJMGX: `狼噬火踪`,
};
export const 黄巾之乱 = {
    zshy_AAZZxushaoJMGX: '评世雕龙',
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
    ...千里单骑, ...逐鹿天下, ...文和乱武, ...黄巾之乱,
};
setTitle(characterTitle);
export default characterTitle;
