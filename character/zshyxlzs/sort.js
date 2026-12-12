import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    千里单骑, 逐鹿天下, 文和乱武, 黄巾之乱,
} from './character.js';

export const characterSort = {
    zshy_dqdc: Object.keys(千里单骑),
    zshy_zltx: Object.keys(逐鹿天下),
    zshy_whlw: Object.keys(文和乱武),
    zshy_hjzl: Object.keys(黄巾之乱),

};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_dqdc: style(`南征北战·千里单骑`),
    zshy_zltx: style(`南征北战·逐鹿天下`),
    zshy_whlw: style(`南征北战·文和乱武`),
    zshy_hjzl: style(`武将列传·黄巾之乱`),
};
export const characterSortInfo = {

};
