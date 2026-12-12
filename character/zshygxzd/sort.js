import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    蜀汉虎将, 贤君明主, 勇冠三军, 帷幄千里, 巾帼红颜,
    SP系列,
    魔乱九州,
} from './character.js';

export const characterSort = {
    zshy_shhj: Object.keys(蜀汉虎将),
    zshy_xjmz: Object.keys(贤君明主),
    zshy_ygsj: Object.keys(勇冠三军),
    zshy_wwql: Object.keys(帷幄千里),
    zshy_jghy: Object.keys(巾帼红颜),
    zshy_spxl: Object.keys(SP系列),
    zshy_mljz: Object.keys(魔乱九州),

};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_shhj: style(`蜀汉虎将`),
    zshy_xjmz: style(`贤君明主`),
    zshy_ygsj: style(`勇冠三军`),
    zshy_wwql: style(`帷幄千里`),
    zshy_jghy: style(`巾帼红颜`),
    zshy_spxl: style(`SP系列`),
    zshy_mljz: style(`魔乱九州`),

};
export const characterSortInfo = {
};
