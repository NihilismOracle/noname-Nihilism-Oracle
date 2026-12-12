import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    袖里乾坤, SP组12, 龙血玄黄,
} from './character.js';

export const characterSort = {
    zshy_xlqk: Object.keys(袖里乾坤),
    zshy_sp12: Object.keys(SP组12),
    zshy_lhxh: Object.keys(龙血玄黄),

};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_xlqk: style(`袖里乾坤`),
    zshy_sp12: style(`SP·组12`),
    zshy_lhxh: style(`龙血玄黄`),
};
export const characterSortInfo = {

};
