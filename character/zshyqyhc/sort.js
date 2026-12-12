import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    绕庭之鸦, 芝兰玉树,
} from './character.js';

export const characterSort = {
    zshy_rtyy: Object.keys(绕庭之鸦),
    zshy_zlys: Object.keys(芝兰玉树),

};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_rtyy: style(`绕庭之鸦`),
    zshy_zlys: style(`芝兰玉树`),
};
export const characterSortInfo = {

};
