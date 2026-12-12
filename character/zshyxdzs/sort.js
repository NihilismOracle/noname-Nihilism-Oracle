import { lib, game, ui, get, ai, _status } from '../../../../noname.js';
import {
    百战虎贲, 奇人异士, 武庙, 皇家贵胄, 锦瑟良缘, 祈福, 笔舌如椽, 神·武,
} from './character.js';

export const characterSort = {
    zshy_bzhb: Object.keys(百战虎贲),
    zshy_qrys: Object.keys(奇人异士),
    zshy_hjgz: Object.keys(皇家贵胄),
    zshy_jsly: Object.keys(锦瑟良缘),
    zshy_bsir: Object.keys(笔舌如椽),
    zshy_wm: Object.keys(武庙),
    zshy_qf: Object.keys(祈福),
    zshy_sw: Object.keys(神·武),

};

function style(str) {
    return `<span style='font-family:xinwei' data-nature='shenmm'><font color='#000000'>${str}</font></span>`
};
export const characterSortTranslate = {
    zshy_bzhb: style(`百战虎贲`),
    zshy_qrys: style(`奇人异士`),
    zshy_hjgz: style(`皇家贵胄`),
    zshy_jsly: style(`锦瑟良缘`),
    zshy_bsir: style(`笔舌如椽`),
    zshy_wm: style(`武庙`),
    zshy_qf: style(`祈福`),
    zshy_sw: style(`神·武`),
};
export const characterSortInfo = {

};
